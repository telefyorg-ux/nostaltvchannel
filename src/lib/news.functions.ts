import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { assertStaff } from "./staff";

export const fetchNewsNow = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: unknown) => z.object({ sourceId: z.string().uuid().optional() }).parse(d ?? {}))
  .handler(async ({ data, context }) => {
    await assertStaff(context.supabase, context.userId);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { runNewsFetch } = await import("@/server/news.server");
    return runNewsFetch(supabaseAdmin, data.sourceId ? { sourceId: data.sourceId } : {});
  });

export const rewriteArticle = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: unknown) => z.object({ id: z.string().uuid() }).parse(d))
  .handler(async ({ data, context }) => {
    await assertStaff(context.supabase, context.userId);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { rewriteArticleWithAI } = await import("@/server/news.server");
    return rewriteArticleWithAI(supabaseAdmin, data.id);
  });

export const setArticleStatus = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: unknown) => z.object({ id: z.string().uuid(), status: z.enum(["draft", "published", "rejected"]) }).parse(d))
  .handler(async ({ data, context }) => {
    await assertStaff(context.supabase, context.userId);
    const { data: art, error } = await context.supabase.from("news_articles")
      .update({ status: data.status, published_at: data.status === "published" ? new Date().toISOString() : null })
      .eq("id", data.id).select("id, title, slug").single();
    if (error || !art) throw new Error(error?.message ?? "Falha ao atualizar");
    let pushed = false;
    if (data.status === "published") {
      const { data: s } = await context.supabase.from("site_settings").select("auto_push_on_publish").eq("id", 1).single();
      if (s?.auto_push_on_publish) {
        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
        const { sendPushToAll } = await import("@/server/push.server");
        await sendPushToAll(supabaseAdmin, { title: "NostalTV Notícias", body: art.title, url: `/noticias/${art.slug}`, articleId: art.id, trigger: "auto", createdBy: context.userId });
        pushed = true;
      }
    }
    return { ok: true, pushed };
  });
