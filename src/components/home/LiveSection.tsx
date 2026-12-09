import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Radio, Tag, Tv } from "lucide-react";
import { channelsQuery, nowPlayingQuery, settingsQuery } from "@/lib/queries";
import { ChannelPlayer } from "@/components/player/ChannelPlayer";
import { LiveChat } from "@/components/site/LiveChat";
import { EmptyState } from "@/components/site/PageHeader";
import { Skeleton } from "@/components/ui/skeleton";
import { fmtTime } from "@/lib/format";
import { useAuth } from "@/lib/auth";

export function LiveSection() {
  const { data: channels, isLoading } = useQuery(channelsQuery);
  const { data: settings } = useQuery(settingsQuery);
  const { data: now } = useQuery(nowPlayingQuery);
  const { isStaff } = useAuth();
  const featured =
    channels?.find((c) => c.id === settings?.featured_channel_id) ??
    channels?.find((c) => c.is_featured) ??
    channels?.[0];
  const onAir = now?.find((p) => p.channel_id === featured?.id);
  const category = (featured as { categories?: { name?: string } | null } | undefined)?.categories?.name;

  return (
    <section className="mx-auto max-w-6xl px-4 pt-8" aria-labelledby="live-title">
      <h2 id="live-title" className="mb-4 flex items-center gap-2 text-lg font-extrabold">
        <Radio className="h-4 w-4 text-signal" aria-hidden="true" /> Transmissão ao vivo
      </h2>

      {isLoading ? (
        <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
          <Skeleton className="aspect-video w-full rounded-2xl" />
          <Skeleton className="h-[420px] rounded-2xl lg:h-auto" />
        </div>
      ) : featured ? (
        <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
          <div className="flex flex-col gap-4">
            <div className="relative overflow-hidden rounded-2xl">
              <span className="pointer-events-none absolute left-3 top-3 z-10 flex items-center gap-1.5 rounded-full bg-live px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-destructive-foreground shadow-lg">
                <span className="h-1.5 w-1.5 rounded-full bg-destructive-foreground" aria-hidden="true" /> Ao vivo
              </span>
              <ChannelPlayer channel={featured} />
            </div>

            <div className="flex items-center gap-4 rounded-2xl border border-border bg-card/55 p-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-secondary">
                {featured.logo_url ? (
                  <img src={featured.logo_url} alt="" className="h-full w-full object-contain p-1.5" />
                ) : (
                  <Tv className="h-6 w-6 text-muted-foreground" aria-hidden="true" />
                )}
              </div>
              <div className="flex min-w-0 flex-col gap-1.5">
                <Link to="/canal/$slug" params={{ slug: featured.slug }} className="truncate font-display text-lg font-bold hover:underline">
                  {featured.name}
                </Link>
                <div className="flex flex-wrap items-center gap-2 text-[11px] text-muted-foreground">
                  <span className="rounded-full bg-secondary px-2 py-0.5">Canal principal</span>
                  {category && (
                    <span className="flex items-center gap-1 rounded-full bg-secondary px-2 py-0.5">
                      <Tag className="h-3 w-3" aria-hidden="true" /> {category}
                    </span>
                  )}
                  {onAir && <span className="truncate">Agora: <span className="text-foreground">{onAir.title}</span> · até {fmtTime(onAir.ends_at)}</span>}
                </div>
              </div>
            </div>
          </div>
          <LiveChat channelId={featured.id} />
        </div>
      ) : (
        <EmptyState title="Nenhum canal no ar ainda">
          {isStaff ? (
            <Link to="/admin" className="text-signal underline">Cadastre o primeiro canal no painel.</Link>
          ) : (
            "Volte em breve: a grade está sendo montada."
          )}
        </EmptyState>
      )}
    </section>
  );
}
