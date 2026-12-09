import { Link } from "@tanstack/react-router";
import { Logo } from "./Logo";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border/60">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-[1.6fr_1fr_1fr]">
        <div className="flex max-w-sm flex-col gap-4">
          <Logo subtitle />
          <p className="text-sm leading-relaxed text-muted-foreground">
            Canais de TV online e filmes em um só lugar. Todo o catálogo aberto para você assistir quando quiser.
          </p>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Precisa de ajuda? Consulte a{" "}
            <Link to="/ajuda" className="text-signal hover:underline">Central de ajuda</Link> ou fale com o{" "}
            <Link to="/suporte" className="text-signal hover:underline">Suporte</Link>.
          </p>
        </div>
        <FooterCol
          title="Plataforma"
          links={[["/conteudo", "Conteúdo"], ["/programacao", "Programação"], ["/noticias", "Alertas"], ["/plataforma", "Retromemorial"], ["/entrar", "Entrar"], ["/entrar", "Criar conta"]]}
        />
        <FooterCol
          title="Suporte"
          links={[["/minha-conta", "Minha conta"], ["/ajuda", "Central de ajuda"], ["/termos", "Termos de uso"], ["/privacidade", "Privacidade"]]}
        />
      </div>
      <div className="border-t border-border/60">
        <p className="py-6 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} NostalTV Channel Site. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div>
      <h3 className="mb-4 text-sm font-semibold">{title}</h3>
      <ul className="flex flex-col gap-2.5 text-sm text-muted-foreground">
        {links.map(([to, label]) => (
          <li key={label}><Link to={to} className="transition-colors hover:text-foreground">{label}</Link></li>
        ))}
      </ul>
    </div>
  );
}
