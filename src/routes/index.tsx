import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, Radio, CalendarClock, Newspaper, Smartphone } from "lucide-react";
import { channelsQuery, nowPlayingQuery, settingsQuery } from "@/lib/queries";
import { ChannelPlayer } from "@/components/player/ChannelPlayer";
import { LiveChat } from "@/components/site/LiveChat";
import { ChannelCard } from "@/components/site/ChannelCard";
import { EmptyState } from "@/components/site/PageHeader";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { fmtTime } from "@/lib/format";
import { useAuth } from "@/lib/auth";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "NostalTV Channel Site — TV Online ao Vivo" },
      { name: "description", content: "Assista canais de TV online ao vivo, veja a programação e acompanhe as notícias no NostalTV." },
      { property: "og:title", content: "NostalTV Channel Site — TV Online ao Vivo" },
      { property: "og:description", content: "Canais ao vivo, programação e notícias em um só lugar." },
    ],
  }),
  component: Home,
});

function Home() {
  const { data: channels, isLoading } = useQuery(channelsQuery);
  const { data: settings } = useQuery(settingsQuery);
  const { data: now } = useQuery(nowPlayingQuery);
  const { isStaff } = useAuth();
  const featured = channels?.find((c) => c.id === settings?.featured_channel_id) ?? channels?.find((c) => c.is_featured) ?? channels?.[0];
  const onAir = now?.find((p) => p.channel_id === featured?.id);

  return (
    <div>
      {settings?.announcement && (
        <div className="border-b border-border bg-secondary/60 px-4 py-2 text-center text-sm">{settings.announcement}</div>
      )}
      <section className="mx-auto max-w-7xl px-4 pt-8">
        <div className="mb-4 flex items-center gap-3">
          <span className="flex items-center gap-2 rounded-full bg-live/15 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-widest text-live"><span className="live-dot" /> Ao vivo</span>
          {featured && <h1 className="truncate text-xl font-bold sm:text-2xl">{featured.name}</h1>}
        </div>
        {isLoading ? (
          <Skeleton className="aspect-video w-full rounded-xl" />
        ) : featured ? (
          <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
            <div className="space-y-3">
              <ChannelPlayer channel={featured} />
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm text-muted-foreground">
                  {onAir ? <>Agora: <span className="text-foreground">{onAir.title}</span> · até {fmtTime(onAir.ends_at)}</> : featured.description ?? "Transmissão ao vivo"}
                </p>
                <Button asChild variant="link" size="sm"><Link to="/canal/$slug" params={{ slug: featured.slug }}>Página do canal <ArrowRight /></Link></Button>
              </div>
            </div>
            <LiveChat channelId={featured.id} />
          </div>
        ) : (
          <EmptyState title="Nenhum canal no ar ainda">
            {isStaff ? <Link to="/admin/canais" className="text-primary underline">Cadastre o primeiro canal no painel.</Link> : "Volte em breve: a grade está sendo montada."}
          </EmptyState>
        )}
      </section>

      {channels && channels.length > 1 && (
        <section className="mx-auto mt-14 max-w-7xl px-4">
          <div className="mb-5 flex items-end justify-between">
            <h2 className="text-2xl font-bold">Canais</h2>
            <Link to="/conteudo" className="text-sm text-primary hover:underline">Ver catálogo completo</Link>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {channels.slice(0, 12).map((c) => <ChannelCard key={c.id} channel={c} live={!!now?.find((p) => p.channel_id === c.id)} />)}
          </div>
        </section>
      )}

      <section className="mx-auto mt-20 max-w-7xl px-4">
        <div className="relative overflow-hidden rounded-3xl border border-border bg-card p-8 shadow-card sm:p-12">
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.25em] text-signal">{settings?.tagline ?? "TV Online ao Vivo"}</p>
          <h2 className="max-w-2xl text-3xl font-extrabold sm:text-5xl">Canais ao vivo <span className="text-ember">em um só lugar.</span></h2>
          <p className="mt-4 max-w-xl text-muted-foreground">Abra o catálogo e assista direto no navegador, no celular ou na TV. Sem instalar nada.</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Feature icon={<Radio />} title="Ao vivo" text="Players compatíveis com HLS e tela dividida." />
            <Feature icon={<CalendarClock />} title="Programação" text="Grade de cada canal, sempre atualizada." />
            <Feature icon={<Newspaper />} title="Notícias" text="Resumos com link para a fonte original." />
            <Feature icon={<Smartphone />} title="Instale o app" text="Adicione à tela inicial e receba alertas." />
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild variant="ember" size="lg"><Link to="/conteudo">Ver catálogo</Link></Button>
            <Button asChild variant="secondary" size="lg"><Link to="/programacao">Programação</Link></Button>
          </div>
        </div>
      </section>
    </div>
  );
}

function Feature({ icon, title, text }: { icon: React.ReactNode; title: string; text: string }) {
  return (
    <div className="rounded-xl border border-border/70 bg-background/40 p-4">
      <div className="mb-3 grid h-9 w-9 place-items-center rounded-lg bg-primary/15 text-primary [&_svg]:size-4">{icon}</div>
      <h3 className="font-sans font-semibold">{title}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{text}</p>
    </div>
  );
}
