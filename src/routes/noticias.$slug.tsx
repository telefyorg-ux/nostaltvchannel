import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ExternalLink } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { EmptyState } from "@/components/site/PageHeader";
import { Button } from "@/components/ui/button";
import { fmtDateTime } from "@/lib/format";

export const Route = createFileRoute("/noticias/$slug")({
  head: () => ({ meta: [
    { title: "Notícia — NostalTV" }, { name: "description", content: "Resumo da notícia com link para a fonte original." },
    { property: "og:title", content: "Notícia — NostalTV" }, { property: "og:description", content: "Resumo com link para a fonte original." },
  ] }),
  component: Article,
});

function Article() {
  const { slug } = Route.useParams();
  const { data: a, isLoading } = useQuery({ queryKey: ["article", slug], queryFn: async () => (await supabase.from("news_articles").select("*, news_categories(name)").eq("slug", slug).maybeSingle()).data });
  if (isLoading) return <p className="p-10 text-center text-muted-foreground">Carregando…</p>;
  if (!a) return <div className="mx-auto max-w-3xl px-4 py-10"><EmptyState title="Notícia não encontrada"><Link to="/noticias" className="text-primary">Ver notícias</Link></EmptyState></div>;
  return (
    <article className="mx-auto max-w-3xl px-4 py-10">
      <Link to="/noticias" className="text-sm text-primary">← Notícias</Link>
      <p className="mt-6 font-mono text-xs uppercase tracking-wider text-signal">{a.news_categories?.name ?? "Geral"}</p>
      <h1 className="mt-2 text-3xl font-bold sm:text-4xl">{a.title}</h1>
      <p className="mt-3 text-sm text-muted-foreground">Fonte: {a.source_name}{a.published_at ? ` · ${fmtDateTime(a.published_at)}` : ""}</p>
      {a.image_url && <img src={a.image_url} alt="" className="mt-6 w-full rounded-xl" />}
      {a.summary && <p className="mt-6 whitespace-pre-line text-lg leading-relaxed">{a.summary}</p>}
      {a.ai_processed && <p className="mt-4 text-xs text-muted-foreground">Resumo gerado com auxílio de inteligência artificial a partir da matéria original.</p>}
      <Button asChild variant="ember" className="mt-8"><a href={a.original_url} target="_blank" rel="noopener noreferrer">Ler a matéria completa em {a.source_name} <ExternalLink /></a></Button>
    </article>
  );
}
