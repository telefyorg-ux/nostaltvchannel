import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { newsCategoriesQuery } from "@/lib/queries";
import { PageHeader, EmptyState } from "@/components/site/PageHeader";
import { PushToggle } from "@/components/site/PushToggle";
import { fmtDateTime } from "@/lib/format";

export const Route = createFileRoute("/noticias/")({
  head: () => ({ meta: [
    { title: "Notícias — NostalTV" }, { name: "description", content: "Notícias resumidas por categoria, sempre com link para a matéria original." },
    { property: "og:title", content: "Notícias — NostalTV" }, { property: "og:description", content: "Resumos de notícias com a fonte original." },
  ] }),
  component: News,
});

function News() {
  const [cat, setCat] = useState<string | null>(null);
  const { data: cats } = useQuery(newsCategoriesQuery);
  const { data, isLoading } = useQuery({
    queryKey: ["news", cat],
    queryFn: async () => {
      let q = supabase.from("news_articles").select("id, slug, title, summary, image_url, source_name, published_at, news_categories(name)").eq("status", "published").order("published_at", { ascending: false }).limit(60);
      if (cat) q = q.eq("category_id", cat);
      return (await q).data ?? [];
    },
  });
  return (
    <div>
      <PageHeader eyebrow="Notícias" title="Últimas notícias">
        <div className="flex flex-wrap items-center gap-3"><span>Receba alertas quando sair algo importante.</span><PushToggle /></div>
      </PageHeader>
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-6 flex gap-2 overflow-x-auto pb-1">
          <button onClick={() => setCat(null)} className={`shrink-0 rounded-full border px-4 py-1.5 text-sm ${!cat ? "border-primary bg-primary text-primary-foreground" : "border-border"}`}>Todas</button>
          {cats?.map((c) => <button key={c.id} onClick={() => setCat(c.id)} className={`shrink-0 rounded-full border px-4 py-1.5 text-sm ${cat === c.id ? "border-primary bg-primary text-primary-foreground" : "border-border"}`}>{c.name}</button>)}
        </div>
        {isLoading ? <p className="text-muted-foreground">Carregando…</p> : !data?.length ? <EmptyState title="Nenhuma notícia publicada ainda" /> : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {data.map((a) => (
              <Link key={a.id} to="/noticias/$slug" params={{ slug: a.slug }} className="group overflow-hidden rounded-xl border border-border bg-card hover:border-primary/60">
                {a.image_url && <img src={a.image_url} alt="" loading="lazy" className="aspect-video w-full object-cover" />}
                <div className="p-4">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-signal">{a.news_categories?.name ?? "Geral"} · {a.source_name}</p>
                  <h2 className="mt-2 font-sans text-lg font-bold leading-snug group-hover:text-primary">{a.title}</h2>
                  {a.summary && <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">{a.summary}</p>}
                  {a.published_at && <p className="mt-3 text-xs text-muted-foreground">{fmtDateTime(a.published_at)}</p>}
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
