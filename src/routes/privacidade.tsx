import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/PageHeader";
import { Prose } from "@/components/site/Prose";
export const Route = createFileRoute("/privacidade")({
  head: () => ({ meta: [
    { title: "Política de privacidade — NostalTV" }, { name: "description", content: "Como o NostalTV trata seus dados pessoais." },
    { property: "og:title", content: "Privacidade — NostalTV" }, { property: "og:description", content: "Como tratamos seus dados (LGPD)." },
  ] }),
  component: () => (
    <div>
      <PageHeader eyebrow="Legal" title="Política de privacidade" />
      <Prose>
        <p>Esta política explica quais dados coletamos e como usamos, conforme a Lei Geral de Proteção de Dados (LGPD).</p>
        <h2>Dados que coletamos</h2>
        <ul>
          <li><strong>Conta:</strong> e-mail, nome de exibição e senha (guardada de forma criptografada).</li>
          <li><strong>Histórico:</strong> canais e conteúdos assistidos, visível apenas para você.</li>
          <li><strong>Chat:</strong> mensagens publicadas, visíveis a todos.</li>
          <li><strong>Notificações:</strong> o endereço técnico do seu navegador para envio de alertas, sem vínculo com seu nome.</li>
          <li><strong>Suporte:</strong> nome, e-mail e mensagem enviados no formulário.</li>
        </ul>
        <h2>Como usamos</h2><p>Para operar o serviço, responder ao suporte e enviar alertas autorizados. Não vendemos seus dados.</p>
        <h2>Seus direitos</h2><p>Você pode acessar, corrigir ou pedir a exclusão dos seus dados pela página de suporte.</p>
        <h2>Segurança</h2><p>Os dados ficam em servidores com controle de acesso por usuário. Chaves e credenciais nunca são enviadas ao navegador.</p>
      </Prose>
    </div>
  ),
});
