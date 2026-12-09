import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/PageHeader";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";

const FAQ: [string, [string, string][]][] = [
  ["Assistir aos canais", [
    ["Preciso de conta para assistir?", "Não. Os canais do catálogo abrem direto no navegador. A conta só é necessária para participar do chat e guardar seu histórico."],
    ["Um canal não abre. O que fazer?", "Recarregue a página e verifique sua conexão. Se continuar, a transmissão pode estar fora do ar no momento. Avise pelo suporte informando o nome do canal."],
    ["Consigo assistir pelo celular?", "Sim. O site funciona em celulares e tablets, e você pode instalá-lo na tela inicial pelo menu do navegador."],
  ]],
  ["Programação e grade", [
    ["Onde vejo a grade de programação?", "Na página Programação, ou na página de cada canal, logo abaixo do player."],
    ["A grade pode mudar sem aviso?", "Sim. As emissoras podem alterar horários. Atualizamos a grade assim que possível."],
    ["O horário de um programa está errado. Como aviso?", "Envie uma mensagem pelo suporte com o canal, o programa e o horário correto."],
  ]],
  ["Conta e acesso", [
    ["Como crio minha conta?", "Clique em Entrar e depois em Criar conta. Você pode usar e-mail e senha ou sua conta Google."],
    ["Esqueci minha senha.", "Na tela de entrada, clique em Esqueci a senha. Enviaremos um link para você criar uma nova."],
    ["Como altero ou excluo meus dados?", "Em Minha conta você altera seu nome. Para excluir a conta, envie um pedido pelo suporte."],
  ]],
  ["Notificações", [
    ["Como ativo os alertas?", "Toque no ícone de sino no topo do site e autorize as notificações no navegador."],
    ["Como desativo?", "Toque no sino novamente ou bloqueie as notificações nas configurações do navegador."],
  ]],
];

export const Route = createFileRoute("/ajuda")({
  head: () => ({ meta: [
    { title: "Central de ajuda — NostalTV" }, { name: "description", content: "Respostas rápidas para as dúvidas mais comuns sobre o NostalTV." },
    { property: "og:title", content: "Central de ajuda — NostalTV" }, { property: "og:description", content: "Dúvidas frequentes sobre canais, programação e conta." },
  ] }),
  component: () => (
    <div>
      <PageHeader eyebrow="Ajuda" title="Central de ajuda">Respostas rápidas para as dúvidas mais comuns.</PageHeader>
      <div className="mx-auto max-w-3xl space-y-10 px-4">
        {FAQ.map(([group, items]) => (
          <section key={group}>
            <h2 className="mb-2 text-lg font-bold">{group}</h2>
            <Accordion type="single" collapsible className="rounded-xl border border-border bg-card px-4">
              {items.map(([q, a]) => <AccordionItem key={q} value={q}><AccordionTrigger>{q}</AccordionTrigger><AccordionContent className="text-muted-foreground">{a}</AccordionContent></AccordionItem>)}
            </Accordion>
          </section>
        ))}
        <div className="rounded-xl border border-border bg-card p-6 text-center">
          <p className="font-semibold">Ainda precisa de ajuda?</p>
          <Button asChild variant="ember" className="mt-3"><Link to="/suporte">Falar com o suporte</Link></Button>
        </div>
      </div>
    </div>
  ),
});
