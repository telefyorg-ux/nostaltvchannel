import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/PageHeader";
import { Prose } from "@/components/site/Prose";
export const Route = createFileRoute("/termos")({
  head: () => ({ meta: [
    { title: "Termos de uso — NostalTV" }, { name: "description", content: "Termos de uso do NostalTV Channel Site." },
    { property: "og:title", content: "Termos de uso — NostalTV" }, { property: "og:description", content: "Regras de uso da plataforma." },
  ] }),
  component: () => (
    <div>
      <PageHeader eyebrow="Legal" title="Termos de uso" />
      <Prose>
        <p>Ao usar o NostalTV Channel Site você concorda com estes termos.</p>
        <h2>1. Serviço</h2><p>O NostalTV reúne transmissões ao vivo, programação e notícias. A disponibilidade de cada canal depende da fonte de transmissão e pode mudar sem aviso.</p>
        <h2>2. Conta</h2><p>Você é responsável pelas informações da sua conta e pelo sigilo da sua senha. Podemos suspender contas que violem estes termos.</p>
        <h2>3. Chat e conduta</h2><p>É proibido publicar conteúdo ilegal, ofensivo, discriminatório, spam ou dados pessoais de terceiros. Mensagens podem ser removidas pela moderação.</p>
        <h2>4. Conteúdo de terceiros</h2><p>Notícias são resumos com link para a matéria original; os direitos pertencem às respectivas fontes. Transmissões pertencem aos seus titulares. Para solicitar a remoção de um conteúdo, use a página de suporte.</p>
        <h2>5. Notificações</h2><p>Alertas são enviados apenas a quem autorizou no navegador e podem ser desativados a qualquer momento.</p>
        <h2>6. Alterações</h2><p>Estes termos podem ser atualizados. A versão vigente estará sempre nesta página.</p>
      </Prose>
    </div>
  ),
});
