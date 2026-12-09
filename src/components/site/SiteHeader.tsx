import { Link } from "@tanstack/react-router";
import { Menu, User, Shield } from "lucide-react";
import { useState } from "react";
import { Logo } from "./Logo";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { useAuth } from "@/lib/auth";
import { PushToggle } from "./PushToggle";

const NAV = [
  { to: "/", label: "Início" },
  { to: "/conteudo", label: "Conteúdo" },
  { to: "/programacao", label: "Programação" },
  { to: "/noticias", label: "Alertas" },
] as const;

export function SiteHeader() {
  const { user, isStaff } = useAuth();
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-sidebar/60 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-6 px-4">
        <Logo />
        <nav className="mx-auto hidden items-center gap-1 md:flex" aria-label="Principal">
          {NAV.map((n) => (
            <Link key={n.to} to={n.to} activeOptions={{ exact: n.to === "/" }}
              className="rounded-xl px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground data-[status=active]:bg-secondary data-[status=active]:text-foreground">
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2 md:ml-0">
          <PushToggle compact />
          {isStaff && (
            <Button asChild variant="ghost" size="sm" className="hidden sm:inline-flex"><Link to="/admin"><Shield /> Painel</Link></Button>
          )}
          {user ? (
            <Button asChild variant="secondary" size="sm"><Link to="/minha-conta"><User /> <span className="hidden sm:inline">Minha conta</span></Link></Button>
          ) : (
            <Button asChild variant="ghost" size="sm" className="rounded-xl"><Link to="/entrar">Entrar</Link></Button>
          )}
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild><Button variant="ghost" size="icon" className="md:hidden" aria-label="Abrir menu"><Menu /></Button></SheetTrigger>
            <SheetContent side="right" className="w-72">
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <nav className="mt-8 flex flex-col gap-1">
                {NAV.map((n) => (
                  <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="rounded-md px-3 py-3 text-base hover:bg-secondary">{n.label}</Link>
                ))}
                <Link to="/plataforma" onClick={() => setOpen(false)} className="rounded-md px-3 py-3 text-base hover:bg-secondary">A plataforma</Link>
                <Link to="/suporte" onClick={() => setOpen(false)} className="rounded-md px-3 py-3 text-base hover:bg-secondary">Suporte</Link>
                {isStaff && <Link to="/admin" onClick={() => setOpen(false)} className="rounded-md px-3 py-3 text-base text-primary hover:bg-secondary">Painel administrativo</Link>}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
