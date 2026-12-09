import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { PageHeader, EmptyState } from "@/components/site/PageHeader";
import { fmtTime } from "@/lib/format";

export const Route = createFileRoute("/programacao")({
  head: () => ({ meta: [
    { title: "Programação dos canais — NostalTV" }, { name: "description", content: "Grade de programação de todos os canais do NostalTV." },
    { property: "og:title", content: "Programação — NostalTV" }, { property: "og:description", content: "O que passa em cada canal hoje e amanhã." },
  ] }),
  component: Guide,
});

function dayRange(offset: number) {
  const s = new Date(); s.setHours(0, 0, 0, 0); s.setDate(s.getDate() + offset);
  const e = new Date(s); e.setDate(e.getDate() + 1);
  return [s, e] as const;
}

function Guide() {
  const [day, setDay] = useState(0);
  const { data, isLoading } = useQuery({
    queryKey: ["guide", day],
    queryFn: async () => {
      const [s, e] = dayRange(day);
      return (await supabase.from("programs").select("*, channels!inner(name, slug, logo_url, is_active)").eq("channels.is_active", true).lt("starts_at", e.toISOString()).gt("ends_at", s.toISOString()).order("starts_at")).data ?? [];
    },
  });
  const byChannel = new Map<string, { name: string; slug: string; items: NonNullable<typeof data> }>();
  for (const p of data ?? []) {
    const k = p.channel_id;
    if (!byChannel.has(k)) byChannel.set(k, { name: p.channels.name, slug: p.channels.slug, items: [] });
    byChannel.get(k)!.items.push(p);
  }
  const now = Date.now();
  return (
    <div>
      <PageHeader eyebrow="Grade" title="Programação">Horários no fuso do seu aparelho.</PageHeader>
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-6 flex gap-2">
          {["Ontem", "Hoje", "Amanhã"].map((l, i) => (
            <button key={l} onClick={() => setDay(i - 1)} className={`rounded-full border px-4 py-1.5 text-sm ${day === i - 1 ? "border-primary bg-primary text-primary-foreground" : "border-border"}`}>{l}</button>
          ))}
        </div>
        {isLoading ? <p className="text-muted-foreground">Carregando…</p> : byChannel.size === 0 ? <EmptyState title="Nenhum programa neste dia" /> : (
          <div className="space-y-6">
            {[...byChannel.entries()].map(([id, c]) => (
              <section key={id}>
                <Link to="/canal/$slug" params={{ slug: c.slug }} className="mb-2 inline-block font-display font-bold hover:text-primary">{c.name}</Link>
                <div className="flex gap-3 overflow-x-auto pb-2">
                  {c.items.map((p) => {
                    const live = Date.parse(p.starts_at) <= now && Date.parse(p.ends_at) > now;
                    return (
                      <div key={p.id} className={`w-56 shrink-0 rounded-xl border p-3 ${live ? "border-live bg-live/10" : "border-border bg-card"}`}>
                        <p className="font-mono text-xs text-muted-foreground">{fmtTime(p.starts_at)} – {fmtTime(p.ends_at)}</p>
                        <p className="mt-1 line-clamp-2 font-semibold">{p.title}</p>
                        {p.genre && <p className="mt-1 text-xs text-muted-foreground">{p.genre}</p>}
                      </div>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
