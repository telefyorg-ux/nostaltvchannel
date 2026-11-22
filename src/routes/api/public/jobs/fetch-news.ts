import { createFileRoute } from "@tanstack/react-router";
import { authenticateCronRequest } from "@/integrations/supabase/cron-auth";

export const Route = createFileRoute("/api/public/jobs/fetch-news")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const authFailure = await authenticateCronRequest(request);
        if (authFailure) return authFailure;
        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
        const { data: s } = await supabaseAdmin.from("site_settings").select("news_fetch_enabled").eq("id", 1).single();
        if (!s?.news_fetch_enabled) return Response.json({ skipped: true });
        const { runNewsFetch } = await import("@/server/news.server");
        const report = await runNewsFetch(supabaseAdmin);
        return Response.json({ ok: true, report });
      },
    },
  },
});
