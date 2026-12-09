import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/PageHeader";
import { Prose } from "@/components/site/Prose";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/plataforma")({
  head: () => ({ meta: [
    { title: "A plataforma — NostalTV" }, { name: "description", content: "Conheça o NostalTV: canais ao vivo, programação, notícias e alertas." },
    { property: "og:title", content: "A plataforma NostalTV" }, { property: "og:description", content: "Como o NostalTV funciona." },
  ] }),
  component: () => (
    <div>
      <PageHeader eyebrow="Sobre" title="A plataforma NostalTV">Uma TV online feita para abrir e assistir.</PageHeader>
      <Prose>
        <h2>O que você encontra</h2>
        <ul>
          <li><strong>Canais ao vivo</strong> com player no navegador e, em alguns canais, dois sinais lado a lado.</li>
          <li><strong>Programação</strong> de cada canal, com o que está no ar agora e o que vem a seguir.</li>
          <li><strong>Notícias</strong> resumidas, sempre com a fonte original e o link da matéria.</li>
          <li><strong>Alertas</strong> no celular ou computador, só se você autorizar.</li>
          <li><strong>Chat ao vivo</strong> para quem tem conta.</li>
        </ul>
        <h2>Funciona em qualquer tela</h2>
        <p>Celular, tablet, computador ou TV com navegador. No celular, você pode instalar o NostalTV na tela inicial pelo menu do navegador ("Adicionar à tela inicial").</p>
        <h2>Conteúdo</h2>
        <p>Exibimos apenas transmissões que temos autorização para disponibilizar. Se você é dono de um conteúdo e tem alguma questão, fale com o suporte.</p>
        <div className="flex gap-3 pt-4"><Button asChild variant="ember"><Link to="/conteudo">Ver catálogo</Link></Button><Button asChild variant="secondary"><Link to="/suporte">Falar com o suporte</Link></Button></div>
      </Prose>
    </div>
  ),
});
