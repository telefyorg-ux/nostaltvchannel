import { Link } from "@tanstack/react-router";

export function Logo({ subtitle = false }: { subtitle?: boolean }) {
  return (
    <Link to="/" className="flex items-center gap-2.5" aria-label="NostalTV — início">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-secondary ring-1 ring-border/70">
        <img src="/logo-nostaltv.png" alt="" className="h-full w-full object-cover" />
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-lg font-extrabold tracking-tight">
          <span className="text-ember">Nostal</span>
          <span className="text-chart-3">TV</span>
        </span>
        {subtitle && <span className="mt-1 text-[10px] uppercase tracking-[0.25em] text-muted-foreground">Channel Site</span>}
      </span>
    </Link>
  );
}
