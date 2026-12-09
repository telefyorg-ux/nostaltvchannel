import { Link } from "@tanstack/react-router";
import { ArrowRight, Play, RefreshCw, ShieldCheck, Sparkles, Tv } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export function HomeHero() {
  return (
    <section className="mx-auto max-w-6xl px-4 pt-20">
      <span className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-card/55 px-3 py-1 text-xs text-muted-foreground">
        <Sparkles className="h-3.5 w-3.5 text-chart-3" aria-hidden="true" /> Catálogo aberto para todos
      </span>
      <h1 className="mt-5 max-w-3xl text-balance text-4xl font-extrabold leading-[1.05] sm:text-6xl">
        Canais de TV Online <br className="hidden sm:block" />
        <span className="text-ember">ao vivo</span> em um só lugar.
      </h1>
      <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
        O NostalTV Channel Site reúne canais de TV online, filmes e entretenimento em um catálogo organizado. É só entrar e assistir.
      </p>
      <Button asChild variant="ember" size="lg" className="mt-8 h-12 px-6 text-base">
        <Link to="/conteudo">Assistir agora <ArrowRight /></Link>
      </Button>
    </section>
  );
}

const FEATURES = [
  { icon: Play, title: "Acesso aberto", text: "Assista aos canais de TV online e filmes do catálogo direto no navegador." },
  { icon: Tv, title: "Catálogo organizado", text: "Canais separados por categoria: esportes, infantil, notícias, variedades e mais." },
  { icon: RefreshCw, title: "Atualização constante", text: "Novos conteúdos sincronizados automaticamente via Agente IA EmbedTV." },
  { icon: ShieldCheck, title: "Acesso simples", text: "Basta entrar no catálogo e assistir. Sem cadastro obrigatório." },
];

export function WhyWatch() {
  return (
    <section className="mx-auto max-w-6xl px-4 pt-28" aria-labelledby="why-title">
      <div className="text-center">
        <h2 id="why-title" className="text-3xl font-extrabold sm:text-4xl">Por que assistir aqui?</h2>
        <p className="mt-3 text-muted-foreground">Tudo organizado e sempre atualizado.</p>
      </div>
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {FEATURES.map(({ icon: Icon, title, text }) => (
          <div key={title} className="flex flex-col gap-3 rounded-2xl border border-border/80 bg-card/55 p-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/15">
              <Icon className="h-5 w-5 text-signal" aria-hidden="true" />
            </div>
            <h3 className="mt-2 font-semibold">{title}</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function CtaBanner() {
  return (
    <section className="mx-auto max-w-6xl px-4 pt-28">
      <div className="flex flex-col items-center gap-4 rounded-3xl bg-ember px-6 py-14 text-center text-primary-foreground">
        <h2 className="text-3xl font-extrabold sm:text-4xl">Pronto para assistir?</h2>
        <p className="max-w-lg text-pretty leading-relaxed text-primary-foreground/85">
          Explore o catálogo de canais de TV online e filmes. Sem cadastro, é só entrar e assistir.
        </p>
        <Button asChild size="lg" className="mt-2 h-12 rounded-xl bg-background px-7 text-base text-foreground hover:bg-background/85">
          <Link to="/conteudo">Ver catálogo <ArrowRight /></Link>
        </Button>
      </div>
    </section>
  );
}

const FAQ = [
  { q: "Preciso me cadastrar para assistir?", a: "Não. O catálogo é aberto: é só escolher um canal e assistir. A conta só é necessária para participar do chat ao vivo." },
  { q: "Como o conteúdo é atualizado?", a: "Os canais e conteúdos são sincronizados automaticamente pelo Agente IA EmbedTV, então o catálogo está sempre em dia." },
  { q: "Onde vejo a grade de programação?", a: "Na página Programação você encontra a grade de cada canal, com o que está passando agora e o que vem a seguir." },
  { q: "Posso assistir no celular?", a: "Sim. O site funciona no navegador do celular, tablet ou TV, e você pode adicioná-lo à tela inicial como um app." },
];

export function HomeFaq() {
  return (
    <section className="mx-auto max-w-3xl px-4 pt-28" aria-labelledby="faq-title">
      <h2 id="faq-title" className="text-center text-3xl font-extrabold sm:text-4xl">Perguntas frequentes</h2>
      <Accordion type="single" collapsible className="mt-10 flex flex-col gap-3">
        {FAQ.map((item) => (
          <AccordionItem key={item.q} value={item.q} className="rounded-2xl border border-border/80 bg-card/55 px-5 last:border-b">
            <AccordionTrigger className="py-5 text-left text-base font-semibold hover:no-underline">{item.q}</AccordionTrigger>
            <AccordionContent className="leading-relaxed text-muted-foreground">{item.a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
