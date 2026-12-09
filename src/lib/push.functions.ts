import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { assertStaff } from "./staff";

const subSchema = z.object({
  endpoint: z.string().url().max(1000).refine((u) => u.startsWith("https://")),
  keys: z.object({ p256dh: z.string().min(10).max(200), auth: z.string().min(8).max(100) }),
  userAgent: z.string().max(300).optional(),
});

/** Public: a visitor who allowed notifications registers their browser. Stores only push keys. */
export const subscribePush = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => subSchema.parse(d))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("push_subscriptions").upsert(
      { endpoint: data.endpoint, p256dh: data.keys.p256dh, auth: data.keys.auth, user_agent: data.userAgent ?? null },
      { onConflict: "endpoint" },
    );
    if (error) throw new Error("Não foi possível salvar a inscrição.");
    return { ok: true };
  });

/** Public: removing requires knowing the endpoint secret URL, which only that browser has. */
export const unsubscribePush = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => z.object({ endpoint: z.string().url().max(1000) }).parse(d))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    await supabaseAdmin.from("push_subscriptions").delete().eq("endpoint", data.endpoint);
    return { ok: true };
  });

export const sendPushNow = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: unknown) => z.object({
    title: z.string().min(1).max(80), body: z.string().min(1).max(240),
    url: z.string().max(500).regex(/^(\/|https:\/\/)/).optional().nullable(),
    articleId: z.string().uuid().optional().nullable(), urgent: z.boolean().optional(),
  }).parse(d))
  .handler(async ({ data, context }) => {
    await assertStaff(context.supabase, context.userId);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { sendPushToAll } = await import("@/server/push.server");
    return sendPushToAll(supabaseAdmin, { ...data, trigger: "manual", createdBy: context.userId });
  });
