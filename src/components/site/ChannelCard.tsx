import { Link } from "@tanstack/react-router";
import { Tv } from "lucide-react";
type C = { id: string; slug: string; name: string; logo_url: string | null; categories?: { name: string } | null };
export function ChannelCard({ channel, live }: { channel: C; live?: boolean }) {
  return (
    <Link to="/canal/$slug" params={{ slug: channel.slug }}
      className="group relative flex flex-col overflow-hidden rounded-xl border border-border bg-card shadow-card transition hover:-translate-y-0.5 hover:border-primary/60">
      <div className="grid aspect-video place-items-center bg-secondary/60 p-4">
        {channel.logo_url ? <img src={channel.logo_url} alt="" loading="lazy" className="max-h-full max-w-[75%] object-contain" /> : <Tv className="h-8 w-8 text-muted-foreground" />}
      </div>
      <div className="flex items-center gap-2 p-3">
        <span className="truncate text-sm font-semibold">{channel.name}</span>
        {live && <span className="live-dot ml-auto shrink-0" aria-label="No ar" />}
      </div>
      {channel.categories?.name && <span className="absolute left-2 top-2 rounded bg-background/80 px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider">{channel.categories.name}</span>}
    </Link>
  );
}
