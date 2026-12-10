# rodneyrinaldi.dev.br

Página profissional de Rodney Rinaldi como desenvolvedor, com foco em inteligência artificial aplicada.
Três idiomas (pt, en, es), dois temas, painéis com endereço próprio, estimador de automação no navegador.
Irmão do rodneyrinaldi.adv.br; o rodneyrinaldi.com.br aponta para os dois.

Regras de trabalho: [CLAUDE.md](CLAUDE.md). Como o site é: [docs/requisitos.md](docs/requisitos.md).
Por quê: [docs/decisoes.md](docs/decisoes.md). Serviços: [docs/integracoes.md](docs/integracoes.md).

## Rotinas

Node 24 (`.nvmrc`).

| Para | Comando |
|---|---|
| Instalar | `npm install` (e `npx playwright install chromium` para os testes ponta a ponta) |
| Desenvolver | `npm run dev` e abrir http://localhost:3000 |
| Parar | `Ctrl+C`; se a porta ficar presa no Windows, `Get-NetTCPConnection -LocalPort 3000` e parar o processo pelo PID |
| Testar | `npm test` (unitários), `npm run e2e` (Playwright + axe, precisa de build) |
| Conferir tudo | `npm run check` (formato, lint, tipos, testes, build, ponta a ponta) |
| Buildar | `npm run build` (confere a configuração de segurança antes) |
| Rodar o build | `npm start` |
| Formatar | `npm run format` |

## Variáveis

Copie `.env.example` para `.env.local` e preencha (cópia de segurança em
`D:\Sincronizado\tecnologia\envs\rodneyrinaldi.dev.br\`). Na Vercel, as mesmas variáveis.

| Nome | Uso |
|---|---|
| `RESEND_API_KEY`, `CONTACT_FROM`, `CONTACT_TO` | Formulário de contato (Resend) |
| `SUPABASE_URL`, `SUPABASE_SECRET_KEY`, `SUPABASE_SCHEMA` | Contagem anônima de acessos |

Sem as variáveis o site funciona: o formulário responde que não conseguiu enviar e a contagem fica desligada.

## Onde fica cada coisa

| O quê | Onde |
|---|---|
| Endereços, idiomas | `src/lib/routes.ts`, `src/lib/i18n.ts`, `src/proxy.ts` |
| Textos | `src/lib/texts.ts`, `src/lib/content.ts` |
| Contato | `src/lib/site.ts` |
| Visual | `src/styles/tokens.css`, `src/styles/base.css`, módulos CSS ao lado de cada componente |
| Home | `src/components/home/` |
| Painéis | `src/components/panel/` (`views.tsx` tem o conteúdo de cada um) |
| APIs | `src/app/api/contato`, `src/app/api/acesso` |
| Estatísticas | `/status` (`src/app/[lang]/status`) |
| Imagens de compartilhamento | `src/app/og/[lang]/[name]` |
| Banco | `supabase/migracoes/` |
| Protótipos | `prototipo/` (o aprovado é a referência visual) |
| Testes | `tests/` (unitários), `e2e/` (Playwright) |

## Fora do código (para o autor)

- [ ] **GitHub:** criar o repositório vazio (sem README) e apontar o remoto.
- [ ] **Vercel:** importar o repositório; cadastrar as seis variáveis; domínio `rodneyrinaldi.dev.br` como
      principal (o `www` redireciona com 308).
- [ ] **Registro.br:** `A @` e `CNAME www` para a Vercel; registros do Resend.
- [ ] **Resend:** domínio `rodneyrinaldi.dev.br` na região `us-east-1`; DKIM copiado inteiro (termina com
      `IDAQAB`), MX e SPF no subdomínio `send`; remetente `site@rodneyrinaldi.dev.br`.
- [ ] **Supabase:** rodar `supabase/migracoes/001_acessos.sql` no SQL Editor; acrescentar `rodneyrinaldidev`
      em Settings › API › Exposed schemas.
- [ ] **rodneyrinaldi.com.br:** transformar em cartão que aponta para o .adv.br e o .dev.br (D-002).
