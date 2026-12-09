# Nostaltvchannel

PROJETO: RECONSTRUÇÃO COMPLETA DO NOSTALTV CHANNEL SITE



Quero reconstruir completamente meu projeto NostalTV Channel Site do zero, criando uma plataforma profissional de televisão online.



O projeto deverá ser desenvolvido para funcionar de forma independente do Base44, com código-fonte próprio, organizado e preparado para integração com GitHub e publicação na Vercel.



1. IDENTIDADE E DESIGN



- Nome: NostalTV Channel Site.

- Título: TV Online ao Vivo.

- Interface moderna, profissional e responsiva.

- Tema escuro, com identidade visual própria.

- Navegação intuitiva em celulares, tablets e computadores.

- PWA instalável.

- Excelente desempenho e carregamento rápido.

- Não utilizar marcas ou textos antigos de Prime Stream.



2. PLATAFORMA PÚBLICA



Reconstruir as páginas:



- /plataforma

- /conteudo

- /ajuda

- /suporte

- /termos

- /privacidade



Criar uma página inicial com catálogo de canais, programação e players de vídeo.



3. SISTEMA DE CANAIS E TRANSMISSÃO



- Cadastro e gerenciamento de canais.

- Player compatível com HLS (.m3u8).

- Suporte a transmissões por iframe HTTPS.

- Possibilidade de adicionar dois links de transmissão simultâneos na mesma área, com tela dividida.

- Controles de reprodução.

- Organização por categorias.

- Programação dos canais (EPG).

- Histórico e informações dos conteúdos.

- Bloqueio de conflitos na grade de programação.



4. SISTEMA DE NOTÍCIAS COM INTELIGÊNCIA ARTIFICIAL



Criar um sistema próprio de notícias dentro da plataforma.



- Integração com APIs de notícias e feeds RSS autorizados.

- Painel para cadastrar, ativar e desativar fontes.

- Busca e atualização automática de notícias.

- Inteligência artificial para resumir, categorizar e criar títulos.

- Notícias organizadas por categorias.

- Página pública de notícias.

- Evitar notícias duplicadas.

- Identificar a fonte original e disponibilizar o link da matéria.

- Permitir publicação automática ou revisão administrativa.



5. NOTIFICAÇÕES PUSH



Criar um sistema completo de notificações push semelhante ao funcionamento dos alertas da Defesa Civil.



O administrador poderá:



- Enviar mensagens para todos os usuários que autorizaram notificações.

- Enviar notificações personalizadas.

- Selecionar notícias específicas para divulgação.

- Escolher modelos de mensagens previamente definidos.

- Ativar envio automático quando uma nova notícia for publicada.

- Ativar ou desativar o envio automático.

- Visualizar histórico de notificações enviadas.

- Configurar título, mensagem e destino da notificação.



Os visitantes deverão poder autorizar ou recusar notificações.



Implementar Web Push com Service Worker, VAPID e armazenamento seguro das inscrições.



6. AUTENTICAÇÃO



Criar:



- /entrar

- /criar-conta

- /esqueci-a-senha

- /redefinir-senha

- /minha-conta



Utilizar Supabase Auth.



7. PAINEL ADMINISTRATIVO



Criar um painel completo em /admin com:



- /admin/canais

- /admin/programacao

- /admin/conteudo

- /admin/suporte

- /admin/usuarios

- /admin/configuracoes



Adicionar também seções administrativas para:



- Gerenciamento de notícias.

- Inteligência artificial.

- Fontes e APIs de notícias.

- Notificações push.

- Modelos de mensagens.

- Histórico de envios.

- Configurações de automação.



Todas as alterações devem ser salvas no banco de dados sem precisar republicar o site.



8. BANCO DE DADOS E SEGURANÇA



Utilizar Supabase:



- PostgreSQL.

- Autenticação.

- Row Level Security (RLS).

- Controle de permissões administrativas.

- Armazenamento de configurações.

- Inscrições de notificações.

- Histórico de notícias e transmissões.



Todas as chaves privadas e tokens de APIs devem permanecer no servidor, nunca expostos no navegador.



9. TECNOLOGIAS



- React.

- TypeScript.

- Vite.

- Tailwind CSS.

- Supabase.

- Vercel.

- GitHub.



Utilizar funções server-side para integrações que exijam segredos, automações e envio de notificações.



10. REGRAS IMPORTANTES



1. Não criar apenas um protótipo visual.

2. Todos os botões e funcionalidades precisam funcionar.

3. Não utilizar dados fictícios como se fossem reais.

4. Não deixar funcionalidades importantes apenas como demonstração.

5. Criar estrutura organizada e código reutilizável.

6. Preparar o projeto para GitHub e Vercel.

7. Criar documentação de instalação e configuração.

8. Não colocar credenciais diretamente no código.

9. Não remover funcionalidades existentes sem antes mapeá-las.

10. Preservar a versão antiga enquanto a nova estiver em desenvolvimento.



11. ETAPA INICIAL



Antes de começar a implementação, faça um levantamento da estrutura e das funcionalidades do NostalTV original.



Apresente a arquitetura proposta, as páginas, os componentes, o banco de dados e as integrações necessárias.



Depois, desenvolva o projeto em etapas, testando cada funcionalidade.



OBJETIVO FINAL: entregar um NostalTV independente do Base44, funcional, seguro, escalável e pronto para publicação na Vercel.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/9d271c96-bfb7-4843-b144-fd1f4656b3a2).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
