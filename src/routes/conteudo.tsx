import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Search, Film } from "lucide-react";
import { categoriesQuery, channelsQuery, nowPlayingQuery } from "@/lib/queries";
import { supabase } from "@/integrations/supabase/client";
import { PageHeader, EmptyState } from "@/components/site/PageHeader";
import { ChannelCard } from "@/components/site/ChannelCard";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";

export const Route = createFileRoute("/conteudo")({
  head: () => ({ meta: [
    { title: "Catálogo de canais e conteúdos — NostalTV" },
    { name: "description", content: "Escolha um canal de TV online ou conteúdo do catálogo, organizado por categoria." },
    { property: "og:title", content: "Catálogo — NostalTV" },
    { property: "og:description", content: "Canais e conteúdos organizados por categoria." },
  ] }),
  component: Catalog,
});

function Catalog() {
  const { data: cats } = useQuery(categoriesQuery);
  const { data: channels, isLoading } = useQuery(channelsQuery);
  const { data: now } = useQuery(nowPlayingQuery);
  const { data: contents } = useQuery({ queryKey: ["contents", "published"], queryFn: async () => (await supabase.from("contents").select("*").eq("is_published", true).order("created_at", { ascending: false })).data ?? [] });
  const [cat, setCat] = useState<string | null>(null);
  const [q, setQ] = useState("");
  const match = (name: string, catId: string | null) => (!cat || catId === cat) && name.toLowerCase().includes(q.toLowerCase());
  const list = (channels ?? []).filter((c) => match(c.name, c.category_id));
  const clist = (contents ?? []).filter((c) => match(c.title, c.category_id));

  return (
    <div>
      <PageHeader eyebrow="Catálogo" title="Canais e conteúdos">Escolha um canal ou conteúdo e aproveite.</PageHeader>
      <div className="mx-auto max-w-7xl px-4">
        <div className="sticky top-16 z-10 -mx-4 mb-6 space-y-3 bg-background/85 px-4 py-3 backdrop-blur">
          <div className="relative max-w-md"><Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" /><Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar canal ou conteúdo" className="pl-9" aria-label="Buscar" /></div>
          <div className="flex gap-2 overflow-x-auto pb-1">
            <Chip active={!cat} onClick={() => setCat(null)}>Todos</Chip>
            {cats?.map((c) => <Chip key={c.id} active={cat === c.id} onClick={() => setCat(c.id)}>{c.name}</Chip>)}
          </div>
        </div>
        {isLoading ? (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6">{Array.from({ length: 12 }).map((_, i) => <Skeleton key={i} className="aspect-[4/3]" />)}</div>
        ) : list.length === 0 && clist.length === 0 ? (
          <EmptyState title="Nada encontrado">Tente outra categoria ou busca.</EmptyState>
        ) : (
          <>
            {list.length > 0 && <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6">{list.map((c) => <ChannelCard key={c.id} channel={c} live={!!now?.find((p) => p.channel_id === c.id)} />)}</div>}
            {clist.length > 0 && (
              <>
                <h2 className="mb-4 mt-12 text-xl font-bold">Filmes, séries e programas</h2>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6">
                  {clist.map((c) => (
                    <Link key={c.id} to="/assistir/$slug" params={{ slug: c.slug }} className="overflow-hidden rounded-xl border border-border bg-card hover:border-primary/60">
                      <div className="grid aspect-[2/3] place-items-center bg-secondary/60">{c.poster_url ? <img src={c.poster_url} alt="" loading="lazy" className="h-full w-full object-cover" /> : <Film className="h-8 w-8 text-muted-foreground" />}</div>
                      <div className="p-3"><p className="truncate text-sm font-semibold">{c.title}</p><p className="text-xs capitalize text-muted-foreground">{c.kind}{c.release_year ? ` · ${c.release_year}` : ""}</p></div>
                    </Link>
                  ))}
                </div>
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}

function Chip({ active, children, onClick }: { active: boolean; children: React.ReactNode; onClick: () => void }) {
  return <button onClick={onClick} className={`shrink-0 rounded-full border px-4 py-1.5 text-sm transition ${active ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-primary/60"}`}>{children}</button>;
}
