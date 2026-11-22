import { Link } from "@tanstack/react-router";
export function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2" aria-label="NostalTV — início">
      <img src="/icons/icon-192.png" alt="" className="h-8 w-8 rounded-lg" />
      <span className="font-display text-lg font-bold tracking-tight">Nostal<span className="text-ember">TV</span></span>
    </Link>
  );
}
