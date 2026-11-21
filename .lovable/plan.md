# NostalTV Channel Site — levantamento e arquitetura

## 1. Levantamento do site original (Base44)
Mapeado pelo site publicado (sem acesso ao código nem ao banco):
- **Início**: player "Ao vivo" em destaque, chat ao vivo (exige login), seções "Por que assistir aqui?", chamada para o catálogo e perguntas frequentes.
- **/conteudo**: catálogo com cerca de 80 canais, filtros por categoria (Esportes, Infantil, Documentários, Filmes e Séries, Notícias, Canais Abertos, Variedades, Outros), logo, status "Ativo" e botão "Assistir".
- **/ajuda**: perguntas frequentes em 4 grupos (assistir, programação, conta, catálogo) e link para o suporte.
- **/suporte**: formulário de contato respondido por e-mail.
- **/plataforma**: não existe hoje (dá erro 404). Será criada.
- **Sincronização "Agente IA EmbedTV"**: importa canais automaticamente de um agregador externo.
- **Conta**: login e cadastro, usados no chat.

Itens novos que não existem no original: notícias com IA, notificações push, programação (EPG) com bloqueio de conflitos, tela dividida, painel administrativo completo.

## 2. Ponto de atenção: direitos dos canais
Os canais do catálogo atual (ESPN, Disney Plus, AXN, HBO, Cinemax, Combate e outros) vêm de um agregador sem autorização dos donos. **Não vou importar esses links.** A plataforma terá todo o sistema de cadastro, e você adiciona pelo painel apenas transmissões que tem direito de exibir (canais próprios, canais públicos e abertos que permitem incorporação, parceiros licenciados). A sincronização com o EmbedTV não será recriada.

## 3. Hospedagem e tecnologia
- React, TypeScript, Vite e Tailwind, usando o framework TanStack Start (padrão fixo do Lovable).
- Banco, contas, armazenamento e funções do servidor ficam no **Lovable Cloud**, que inclui PostgreSQL, autenticação e regras de acesso por linha (RLS).
- A publicação é feita pelo Lovable, com domínio próprio opcional. O código sincroniza com o GitHub. Vercel não faz parte deste fluxo.
- PWA instalável e com push. Nenhuma chave privada vai para o navegador.

## 4. Páginas
Públicas: `/` (destaque ao vivo, categorias, "no ar agora"), `/conteudo`, `/canal/$slug` (player, programação, histórico), `/programacao`, `/noticias`, `/noticias/$slug`, `/plataforma`, `/ajuda`, `/suporte`, `/termos`, `/privacidade`.
Conta: `/entrar`, `/criar-conta`, `/esqueci-a-senha`, `/redefinir-senha`, `/minha-conta`.
Admin (`/admin`, só para administradores): canais, programação, conteúdo, notícias, fontes e APIs, IA, notificações, modelos, histórico de envios, automação, suporte, usuários e configurações.

## 5. Banco de dados
`profiles`, `user_roles` (admin/editor), `categories`, `channels` (fonte principal e uma segunda fonte opcional para tela dividida, tipo HLS ou iframe HTTPS), `programs` (grade com bloqueio de horários sobrepostos direto no banco), `contents` (filmes e conteúdos), `watch_history`, `chat_messages`, `news_sources` (RSS ou API, ativa/inativa), `news_articles` (link original, fonte, categoria, controle de duplicadas, rascunho ou publicada), `news_categories`, `push_subscriptions` (somente o servidor lê), `push_templates`, `push_campaigns` (histórico e resultado dos envios), `support_tickets`, `site_settings` (automação, publicação automática ou com revisão, envio automático de push).

## 6. Integrações
- **Player**: hls.js para links .m3u8, iframe protegido para HTTPS, tela dividida com dois players.
- **Notícias**: leitura de RSS e APIs no servidor, execução agendada a cada 15 minutos, eliminação de duplicadas por link e título. A IA (Lovable AI) resume, categoriza e cria títulos.
- **Push**: Web Push com chaves VAPID guardadas como segredo, service worker só para notificações, envio pelo servidor para todos os inscritos ou por seleção, com remoção de inscrições expiradas.
- **Chat ao vivo**: mensagens em tempo real, só para quem está logado.

## 7. Etapas (cada uma testada antes da próxima)
1. Visual, PWA, páginas públicas fixas e autenticação com perfis e permissões.
2. Canais, categorias, player (HLS, iframe, tela dividida), catálogo e admin de canais.
3. Programação (EPG) com bloqueio de conflitos, conteúdos e histórico.
4. Notícias: fontes, coleta agendada, IA, revisão e página pública.
5. Notificações push: inscrição, modelos, envio manual e automático, histórico.
6. Suporte, usuários, configurações, chat ao vivo e documentação (README de instalação e configuração).

O site antigo no Base44 continua no ar sem alterações.
