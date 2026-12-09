📺 # NostalTV Channel Site #

TV Online ao Vivo — Entretenimento, informação e tecnologia em um só lugar.

O NostalTV é uma plataforma independente de televisão online, desenvolvida para reunir transmissões ao vivo, programação, notícias e recursos interativos em uma experiência moderna e responsiva.

🌐 Plataforma original: https://nostaltv-channel-site.base44.app

---

🚀 Funcionalidades

📡 Televisão online

- Catálogo de canais organizado por categorias.
- Reprodução de transmissões HLS (".m3u8").
- Suporte a players externos por iframe HTTPS.
- Player adaptado para dispositivos móveis.
- Página individual para cada canal.
- Programação e informações sobre o que está no ar.
- Suporte planejado para dois streams simultâneos em tela dividida.

📰 Central de notícias

- Integração com fontes RSS e APIs.
- Coleta automatizada de notícias.
- Inteligência artificial para resumir e categorizar conteúdos.
- Identificação e link para a fonte original.
- Controle de publicação automática ou aprovação administrativa.
- Proteção contra notícias duplicadas.

🔔 Notificações inteligentes

- Notificações Web Push.
- Inscrição voluntária dos visitantes.
- Envio de comunicados personalizados.
- Divulgação de notícias.
- Modelos de mensagens.
- Histórico de campanhas.
- Automação de notificações após publicação de notícias.

👤 Contas e usuários

- Cadastro e autenticação.
- Recuperação de senha.
- Área pessoal.
- Controle de permissões.
- Acesso administrativo protegido.

🛠️ Painel administrativo

- Gerenciamento de canais.
- Gerenciamento de programação.
- Gerenciamento de notícias.
- Configuração das fontes de notícias.
- Administração de notificações.
- Gerenciamento de usuários.
- Configurações gerais da plataforma.

---

🧰 Tecnologias

Tecnologia| Finalidade
React| Interface
TypeScript| Tipagem e organização
Vite| Desenvolvimento e build
Tailwind CSS| Estilização
TanStack Router| Navegação
Supabase| Banco de dados e autenticação
HLS.js| Reprodução de transmissões
Vercel| Hospedagem e publicação
GitHub| Versionamento do código

---

📂 Estrutura do projeto

nostaltvchannel/
├── public/
├── src/
│   ├── components/
│   │   ├── player/
│   │   ├── site/
│   │   └── ui/
│   ├── integrations/
│   ├── lib/
│   ├── routes/
│   ├── server/
│   └── styles.css
├── package.json
├── vite.config.ts
├── tsconfig.json
└── README.md

---

🔐 Segurança

- Segredos e credenciais devem permanecer no servidor.
- Políticas RLS devem proteger os dados do Supabase.
- Operações administrativas exigem autenticação e autorização.
- Inscrições de notificações devem ser armazenadas com segurança.
- Nenhuma chave privada deve ser publicada no repositório.

Importante: nunca envie arquivos ".env" com credenciais privadas ao GitHub.

---

⚙️ Desenvolvimento

Requisitos:

- Node.js
- npm
- Conta Supabase configurada

Instalação:

git clone https://github.com/telefyorg-ux/nostaltvchannel.git
cd nostaltvchannel
npm install
npm run dev

Build de produção:

npm run build

---

🗺️ Roadmap

- [x] Estrutura inicial da plataforma.
- [x] Catálogo e player de canais.
- [x] Base de integração com notícias e IA.
- [x] Base de integração com notificações push.
- [ ] Reconstrução completa do painel administrativo.
- [ ] Implementação da tela dividida com dois streams.
- [ ] Revisão e conclusão das integrações.
- [ ] Auditoria de segurança.
- [ ] Testes completos de produção.
- [ ] Publicação independente na Vercel.
- [ ] Migração completa para infraestrutura própria.

---

🎯 Objetivo

Construir uma plataforma de televisão online independente, confiável, expansível e acessível em celulares, tablets, computadores e televisores.

O NostalTV não deve ser apenas uma demonstração visual: suas funcionalidades precisam ser implementadas, testadas e documentadas.

---

NostalTV Channel Site — Sua televisão, do seu jeito.
