import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { ChannelPlayer } from "@/components/player/ChannelPlayer";
import { LiveChat } from "@/components/site/LiveChat";
import { EmptyState } from "@/components/site/PageHeader";
import { Skeleton } from "@/components/ui/skeleton";
import { fmtTime } from "@/lib/format";
import { useAuth } from "@/lib/auth";
import { useQuery as useQ } from "@tanstack/react-query";
import { settingsQuery } from "@/lib/queries";

export const Route = createFileRoute("/canal/$slug")({
  head: () => ({ meta: [
    { title: "Canal ao vivo — NostalTV" }, { name: "description", content: "Assista ao canal ao vivo e veja a programação." },
    { property: "og:title", content: "Canal ao vivo — NostalTV" }, { property: "og:description", content: "Transmissão ao vivo e programação do canal." },
  ] }),
  component: ChannelPage,
});

function ChannelPage() {
  const { slug } = Route.useParams();
  const { user } = useAuth();
  const { data: settings } = useQ(settingsQuery);
  const { data: ch, isLoading } = useQuery({ queryKey: ["channel", slug], queryFn: async () => (await supabase.from("channels").select("*, categories(name)").eq("slug", slug).maybeSingle()).data });
  const { data: progs } = useQuery({
    enabled: !!ch, queryKey: ["programs", ch?.id],
    queryFn: async () => {
      const from = new Date(Date.now() - 6 * 3600e3).toISOString();
      const to = new Date(Date.now() + 36 * 3600e3).toISOString();
      return (await supabase.from("programs").select("*").eq("channel_id", ch!.id).gte("ends_at", from).lte("starts_at", to).order("starts_at")).data ?? [];
    },
    refetchInterval: 60_000,
  });
  useEffect(() => { if (user && ch) void supabase.from("watch_history").insert({ user_id: user.id, channel_id: ch.id }); }, [user, ch]);

  if (isLoading) return <div className="mx-auto max-w-7xl px-4 py-8"><Skeleton className="aspect-video" /></div>;
  if (!ch) return <div className="mx-auto max-w-7xl px-4 py-8"><EmptyState title="Canal não encontrado"><Link to="/conteudo" className="text-primary">Ver catálogo</Link></EmptyState></div>;
  const now = Date.now();
  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <div className="mb-4 flex items-center gap-3">
        {ch.logo_url && <img src={ch.logo_url} alt="" className="h-10 w-10 rounded-lg bg-secondary object-contain p-1" />}
        <div><h1 className="text-2xl font-bold">{ch.name}</h1><p className="text-xs text-muted-foreground">{ch.categories?.name}</p></div>
      </div>
      <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
        <div className="space-y-6">
          <ChannelPlayer channel={ch} />
          {ch.description && <p className="text-muted-foreground">{ch.description}</p>}
          <section>
            <h2 className="mb-3 text-lg font-bold">Programação</h2>
            {progs?.length ? (
              <ol className="divide-y divide-border rounded-xl border border-border bg-card">
                {progs.map((p) => {
                  const live = Date.parse(p.starts_at) <= now && Date.parse(p.ends_at) > now;
                  const past = Date.parse(p.ends_at) <= now;
                  return (
                    <li key={p.id} className={`flex gap-4 p-4 ${past ? "opacity-50" : ""}`}>
                      <span className="w-24 shrink-0 font-mono text-sm text-muted-foreground">{fmtTime(p.starts_at)}–{fmtTime(p.ends_at)}</span>
                      <div className="min-w-0"><p className="font-semibold">{p.title} {live && <span className="ml-2 rounded bg-live px-1.5 py-0.5 text-[10px] font-bold uppercase text-destructive-foreground">No ar</span>}</p>{p.description && <p className="text-sm text-muted-foreground">{p.description}</p>}</div>
                    </li>
                  );
                })}
              </ol>
            ) : <EmptyState title="Sem programação cadastrada" />}
          </section>
        </div>
        {settings?.chat_enabled !== false && <LiveChat channelId={ch.id} />}
      </div>
    </div>
  );
}
