import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { VideoPlayer } from "@/components/player/VideoPlayer";
import { EmptyState } from "@/components/site/PageHeader";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuth } from "@/lib/auth";

export const Route = createFileRoute("/assistir/$slug")({
  head: () => ({ meta: [
    { title: "Assistir — NostalTV" }, { name: "description", content: "Assista ao conteúdo no NostalTV." },
    { property: "og:title", content: "Assistir — NostalTV" }, { property: "og:description", content: "Conteúdo do catálogo NostalTV." },
  ] }),
  component: Watch,
});

function Watch() {
  const { slug } = Route.useParams();
  const { user } = useAuth();
  const { data, isLoading } = useQuery({ queryKey: ["content", slug], queryFn: async () => (await supabase.from("contents").select("*, channels(name, slug)").eq("slug", slug).maybeSingle()).data });
  useEffect(() => { if (user && data) void supabase.from("watch_history").insert({ user_id: user.id, content_id: data.id }); }, [user, data]);
  if (isLoading) return <div className="mx-auto max-w-5xl px-4 py-10"><Skeleton className="aspect-video" /></div>;
  if (!data) return <div className="mx-auto max-w-5xl px-4 py-10"><EmptyState title="Conteúdo não encontrado"><Link to="/conteudo" className="text-primary">Voltar ao catálogo</Link></EmptyState></div>;
  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      {data.source_url ? <VideoPlayer source={{ type: data.source_type === "iframe" ? "iframe" : "hls", url: data.source_url }} title={data.title} poster={data.poster_url} />
        : <EmptyState title="Sem transmissão disponível">Este conteúdo ainda não tem um link de exibição.</EmptyState>}
      <h1 className="mt-6 text-3xl font-bold">{data.title}</h1>
      <p className="mt-1 text-sm capitalize text-muted-foreground">{data.kind}{data.release_year ? ` · ${data.release_year}` : ""}{data.channels ? <> · <Link to="/canal/$slug" params={{ slug: data.channels.slug }} className="text-primary">{data.channels.name}</Link></> : null}</p>
      {data.description && <p className="mt-4 max-w-3xl whitespace-pre-line text-muted-foreground">{data.description}</p>}
    </div>
  );
}
