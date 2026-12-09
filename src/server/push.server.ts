// Server-only helpers. Import dynamically from inside server handlers.
import { buildPushHTTPRequest } from "@pushforge/builder";
import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";

type Admin = SupabaseClient<Database>;
export type PushInput = { title: string; body: string; url?: string | null | undefined; articleId?: string | null | undefined; trigger: "manual" | "auto"; createdBy?: string | null | undefined; urgent?: boolean | undefined };

export async function sendPushToAll(admin: Admin, input: PushInput) {
  const jwk = process.env["VAPID_PRIVATE_JWK"];
  if (!jwk) throw new Error("Chave VAPID não configurada no servidor.");
  const privateJWK = JSON.parse(jwk) as JsonWebKey;

  const { data: campaign, error: cErr } = await admin.from("push_campaigns").insert({
    title: input.title, body: input.body, url: input.url ?? null, article_id: input.articleId ?? null,
    trigger: input.trigger, created_by: input.createdBy ?? null, status: "sending",
  }).select("id").single();
  if (cErr || !campaign) throw new Error(cErr?.message ?? "Falha ao registrar envio");

  let sent = 0, failed = 0, from = 0;
  const payload = { title: input.title, body: input.body, url: input.url || "/", urgent: !!input.urgent };
  for (;;) {
    const { data: subs, error } = await admin.from("push_subscriptions").select("id, endpoint, p256dh, auth").range(from, from + 499);
    if (error) throw new Error(error.message);
    if (!subs?.length) break;
    for (let i = 0; i < subs.length; i += 50) {
      const chunk = subs.slice(i, i + 50);
      const results = await Promise.allSettled(chunk.map(async (s) => {
        const req = await buildPushHTTPRequest({
          privateJWK,
          subscription: { endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } },
          message: { payload, adminContact: "mailto:contato@nostaltv.app", options: { ttl: 3600, urgency: input.urgent ? "high" : "normal" } },
        });
        const res = await fetch(req.endpoint, { method: "POST", headers: req.headers, body: req.body });
        if (res.status === 404 || res.status === 410) { await admin.from("push_subscriptions").delete().eq("id", s.id); throw new Error("expired"); }
        if (!res.ok) throw new Error(`status ${res.status}`);
        await admin.from("push_subscriptions").update({ last_success_at: new Date().toISOString() }).eq("id", s.id);
      }));
      for (const r of results) r.status === "fulfilled" ? sent++ : failed++;
    }
    if (subs.length < 500) break;
    from += 500;
  }
  await admin.from("push_campaigns").update({ sent_count: sent, failed_count: failed, status: sent === 0 && failed > 0 ? "failed" : "sent" }).eq("id", campaign.id);
  return { campaignId: campaign.id, sent, failed };
}
