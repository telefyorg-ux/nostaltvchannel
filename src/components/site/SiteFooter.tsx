import { Link } from "@tanstack/react-router";
import { Logo } from "./Logo";
export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border/60">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-3">
          <Logo />
          <p className="text-sm text-muted-foreground">TV Online ao Vivo. Canais, programação e notícias em um só lugar.</p>
        </div>
        <FooterCol title="Assistir" links={[["/", "Ao vivo"], ["/conteudo", "Catálogo"], ["/programacao", "Programação"], ["/noticias", "Notícias"]]} />
        <FooterCol title="Ajuda" links={[["/plataforma", "A plataforma"], ["/ajuda", "Central de ajuda"], ["/suporte", "Suporte"]]} />
        <FooterCol title="Legal" links={[["/termos", "Termos de uso"], ["/privacidade", "Privacidade"]]} />
      </div>
      <p className="pb-8 text-center text-xs text-muted-foreground">© {new Date().getFullYear()} NostalTV Channel Site</p>
    </footer>
  );
}
function FooterCol({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div>
      <h3 className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">{title}</h3>
      <ul className="space-y-2 text-sm">
        {links.map(([to, label]) => (
          <li key={to}><Link to={to} className="hover:text-primary">{label}</Link></li>
        ))}
      </ul>
    </div>
  );
}
