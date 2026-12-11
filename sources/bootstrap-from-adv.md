# Bootstrap a partir do rodneyrinaldi.adv.br

Documento de partida para o **rodneyrinaldi.dev.br**, projeto novo e independente, análogo ao site de
advocacia **rodneyrinaldi.adv.br**, mas voltado a assuntos de tecnologia. Reúne o que o projeto de origem é,
como foi construído e o que se aprendeu, e define o roteiro de trabalho em três fases:

1. **Perguntas:** o que muda no conceito e na técnica (seção 8).
2. **Protótipo:** uma página em arquivo único (HTML, CSS e JavaScript) para o nicho de tecnologia, mostrada
   ao autor para aprovação (seção 9).
3. **Inicialização completa:** só depois do protótipo confirmado, o projeto inteiro com todos os controles
   de boas práticas (seção 10).

Escrito em 10/12/2026, com o rodneyrinaldi.adv.br na versão 1.0.0 (Next.js 16 na Vercel, 40 decisões
registradas). Repositório de origem: `rodneyrinaldi/rodneyrinaldi.adv.br`, cópia local em
`D:\Trabalho\Spaces\work-space\pip\rodneyrinaldi.adv.br`. Nada aqui contém segredos: só nomes de variáveis e
caminhos.

---

## 0. Instruções para o Claude (ler primeiro)

- **Não comece pelo código.** A primeira resposta da sessão é a **fase 1**: apresentar as perguntas da
  seção 8, em blocos curtos, cada uma com uma proposta padrão que o autor pode só aceitar. Use a ferramenta
  de perguntas quando a resposta for uma escolha entre opções; texto livre quando for conteúdo.
- Registre as respostas em `docs/brainstorm.md` (Decidido, Rascunho, Pendente) à medida que chegam. Os
  números provisórios são B-01, B-02...; na fase 3 viram D-001 em diante em `docs/decisoes.md`.
- **Fase 2 só começa** quando as perguntas marcadas como *bloqueantes* estiverem respondidas. As outras podem
  seguir com a proposta padrão, anotada como Rascunho.
- **Fase 3 só começa** quando o autor disser, com essas ou outras palavras, que o protótipo está aprovado.
  Ajustes no protótipo geram `prototipo/v2.html`, `v3.html`..., nunca sobrescrevem a versão anterior.
- O projeto de origem é **consulta**, não dependência: copie e adapte o que servir, sem importar nada dele e
  sem alterar nada lá.
- Respostas curtas, dev para dev. Sem excesso de engenharia. Commit e push só quando o autor pedir.
- **Regra de exclusividade de produtos** (diretiva do autor, 11/12/2026, texto sem mudança de palavras):

  > Cada produto deve possuir apenas uma landing page oficial.
  >
  > O site pessoal apenas referencia produtos.
  >
  > Landing pages jurídicas pertencem ao site jurídico.
  >
  > Landing pages tecnológicas pertencem ao site de desenvolvimento.

  Na prática: landing page de produto **tecnológico** mora aqui, numa área de produtos própria. Produto
  **jurídico** (para advogados, escritórios, departamentos jurídicos, compliance, LGPD, contratos ou
  atividades jurídicas) tem a landing na página B2B do **rodneyrinaldi.adv.br**, em `/b2b/<produto>` (D-041 a
  D-044 de lá) e aqui aparece no máximo como link. O **rodneyrinaldi.com.br** só referencia. Nenhuma landing
  é duplicada entre os sites. Não se pergunta se a regra vale, só como se aplica (pergunta C-18).

---

## 1. O que é o rodneyrinaldi.adv.br (a origem)

- **Propósito:** página profissional de Rodney Rinaldi, advogado (OAB/SP 417.198). Mostra quem ele é, como
  entende o problema de cada pessoa e como conduz a solução. Generalista que sabe fazer, centrado na pessoa.
- **Critério de tudo:** "A pessoa que chega aqui sente que o problema dela foi entendido e que está diante
  de alguém capaz de resolvê-lo?"
- **Para quem:** a pessoa com um problema jurídico que chega por indicação, busca ou pelo herdei, e quer
  decidir com calma se confia antes de escrever. Celular primeiro.
- **O que o site oferece:**
  - **Abertura** com cena em camadas que se move com o mouse e a rolagem, e uma luz que segue o cursor.
  - **"O que está acontecendo com você?"**: 12 situações da vida (não ramos do Direito), cada uma com o que
    está em jogo, como eu atuo e o que levar.
  - **"Como eu trabalho"**: 4 etapas com um trilho que avança com a rolagem.
  - **"Uma pessoa responde por tudo"**: recursos de apoio e uma órbita com "você" no centro.
  - **Assessoria mensal** para quem trabalha (8 perfis), em faixa própria.
  - **Leituras** estratégicas, ligadas às situações nos dois sentidos.
  - **Simulador de partilha** no divórcio, calculado no navegador.
  - **Quem sou**, **Como posso ajudar?** (WhatsApp, e-mail, ligar, formulário que só envia e-mail),
    **Privacidade**, **404 própria** com sugestões, **/status** com a contagem anônima de acessos.
- **Três idiomas** (pt sem prefixo, `/en`, `/es`) e **dois temas** (claro e escuro, seguindo o sistema).

---

## 2. Princípios do projeto de origem

### 2.1 Conteúdo
- Site autossuficiente: **sem CMS, sem banco de conteúdo, sem fluxo de postagens.** Poucos textos
  estratégicos, escritos no repositório (`src/lib/content.ts` e `src/lib/texts.ts`).
- Todo texto do visitante em tuplas `[pt, en, es]` (tipo `Tr<T>`); espanhol com "usted".
- Textos do autor entram sem mudar palavras; resumos só quando pedidos.

### 2.2 Ética da advocacia
- Nome e OAB sempre visíveis. Proibido: preço, promessa de resultado, depoimento, captação, comparação,
  "especialista". Parceiros nunca aparecem.
- No site de tecnologia isso **precisa ser rediscutido** (pergunta C-07): as regras da OAB valem para a
  publicidade da advocacia, mas o autor continua sendo advogado e os sites se cruzam.

### 2.3 Voz
- Primeira pessoa, falando com "você". Frases curtas; termo técnico explicado na primeira vez.
- **Sem emojis. Sem o caractere travessão.** Vírgula, ponto ou dois-pontos.

### 2.4 Privacidade e segurança
- Nada de terceiros no navegador: sem rastreadores, pixels, CDNs, fontes externas. Fontes e ícones
  empacotados (`@fontsource/*`, `lucide-react`).
- CSP restrita ao próprio domínio (`default-src 'self'`, `frame-ancestors 'none'`, `form-action 'self'`...)
  e cabeçalhos de segurança em `next.config.ts`.
- Formulário só envia e-mail; nada guardado; nada do conteúdo em logs.
- Ferramentas (simulador) rodam no navegador; nada do que a pessoa digita sai do aparelho.
- Contagem de acessos anônima: sem IP, cookie ou identificador; gravada só pelo servidor.

### 2.5 Identidade visual
- Paleta: petróleo `#1F5C6B`, terracota `#D4956A`, areia `#E9D8C4`, sálvia `#8FA98F`, teal `#3A8E9E`.
  Texto `#1C2A30` / `#F2EDE5`.
- Tipografia: **Manrope** (títulos) + **Nunito Sans** (texto), servidas pelo próprio domínio.
- Marca: selo "rr" (petróleo na barra, vermelho no logo com texto e nas miniaturas).
- Cartões com **figuras geométricas** quase transparentes, geradas a partir do id do cartão (sempre a mesma
  composição), que se movem no hover e, no celular, enquanto o cartão cruza a tela.
- Cantos suaves, nada de pílula; ilustrações em SVG; sem imagens de banco.

### 2.6 Navegação
- Painéis por cima da página (situações, leituras, assessoria, simulador, quem sou, ajuda, privacidade), com
  trilha, Voltar e Fechar no topo e Anterior/Próxima embaixo. Cada painel tem **endereço próprio**, que abre
  como página completa para quem chega de fora. Esc e Fechar devolvem ao mesmo ponto.
- Celular: barra com selo, Situações, Ajuda e "Mais", que abre uma segunda linha com o resto, o idioma e o
  tema.

### 2.7 Código e CSS
- Next.js App Router + TypeScript estrito. **CSS Modules** ao lado de cada componente. **Sem Tailwind.**
- **Um único arquivo de tokens** (`src/styles/tokens.css`): nenhuma cor, espaço ou sombra solta fora dele.
  Cor de tema sempre com `light-dark(claro, escuro)`.
- **Todo endereço sai de `src/lib/routes.ts`**; nunca caminho escrito à mão.
- Código, identificadores e commits em inglês; textos do visitante nos três idiomas.

### 2.8 Movimento e desempenho
- O texto nunca depende de animação; sem JavaScript tudo aparece; `prefers-reduced-motion` desliga o
  movimento.
- Leve em 4G: SVG, imagens otimizadas, JavaScript só onde há interação.
- Alvos de toque de 44 px, foco visível, painel com foco no título e de volta a quem abriu.

---

## 3. Arquitetura e técnicas

### 3.1 Stack (dezembro de 2026)
- Next.js 16.4 (App Router, Turbopack), React 19.3, TypeScript 5.9, Node 20 ou mais novo (testado no 24).
- Dependências: `@fontsource/manrope`, `@fontsource/nunito-sans`, `lucide-react`, `server-only`, `sharp`.
- Dev: `tsx` (scripts e testes com `node:test`), `typescript`, `@types/*`.
- **Next.js 16 difere do que os modelos conhecem:** middleware se chama `proxy.ts`; `PageProps` e
  `LayoutProps` são globais gerados por `next typegen`. Consultar `node_modules/next/dist/docs/`.
- Hospedagem: Vercel, publicação a cada push no `main`.

### 3.2 Estrutura de pastas

```text
.
├── src/
│   ├── app/
│   │   ├── [lang]/                 layout, home, [...slug] (todas as páginas e painéis), status, not-found
│   │   ├── api/contato, api/acesso formulário (Resend) e contagem (Supabase)
│   │   ├── og/[lang]/[name]/       miniaturas 1200 x 630 geradas no build
│   │   ├── global-not-found.tsx    404 para endereços sem rota
│   │   └── sitemap.ts, robots.ts
│   ├── components/                 layout, home, panel, cards, notfound, shared, Brand, Motif, icons.ts
│   ├── lib/
│   │   ├── i18n.ts                 Locale, Tr<T>, pick(), prefix()
│   │   ├── routes.ts               fonte única de endereços nos três idiomas (views, pathOf, resolvePath)
│   │   ├── content.ts, texts.ts    conteúdo e textos da interface em [pt, en, es]
│   │   ├── site.ts                 autor, contato, redes, sites relacionados
│   │   ├── seo.ts, motif.ts        metadados e figuras geométricas
│   │   ├── contact.ts, analytics.ts
│   │   └── division.ts             regra do simulador (pura, testada)
│   ├── styles/tokens.css, base.css
│   └── proxy.ts                    pt sem prefixo (rewrite), /pt/... redireciona 308
├── scripts/check-config.ts         confere a configuração antes do build
├── tests/                          node:test (rotas, contato, simulador)
├── supabase/migracoes/             SQL da contagem de acessos
├── docs/                           brainstorm.md, decisoes.md, requisitos.md, marca
└── prototipo/                      index.html, v2... v4.html (v4 aprovada)
```

### 3.3 Mecânicas que valem a pena trazer
- **Rotas como dados:** cada página é uma *view* (`"home"`, `"situation:<id>"`...). `pathOf(view, lang)` dá
  o endereço; `resolvePath()` volta do endereço para a view. Links, painéis, sitemap, hreflang e menu de
  idioma usam a mesma tabela. Teste em `tests/routes.test.ts` garante ida e volta nos três idiomas.
- **Painéis com endereço real:** clique interceptado vira `history.pushState` (integrado ao roteador), com a
  profundidade no estado; uma única função transforma endereço em conteúdo, usada pelo painel e pela página
  completa (no painel o título é `h2`, na página é `h1`).
- **Tema sem piscar:** script curto no `<head>` aplica a escolha salva (`localStorage`) em `data-mode` antes
  de desenhar; sem escolha, `color-scheme` do sistema decide.
- **Figuras geométricas determinísticas** (`motif.ts`): composição gerada de uma semente (o id do cartão).
- **Miniaturas por página** (`next/og`), em JPEG abaixo de 300 KB.
- **SEO:** título perto de 60 caracteres, canonical absoluto, `hreflang` + `x-default`, JSON-LD (`WebSite`,
  `Person`, serviço), sitemap e robots por código.
- **404 própria** com até três sugestões parecidas com o endereço digitado.
- **Contagem de acessos:** `sendBeacon` para `/api/acesso`; o servidor descarta robôs e desenvolvimento e
  grava no Supabase num **schema próprio do projeto**, exposto na Data API; `/status` lê as visões.
- **Formulário:** valida no servidor, envia um e-mail pelo Resend com "responder para" a pessoa;
  campo-armadilha, tempo mínimo e limite por endereço; funciona sem JavaScript.
- **check-config:** confere, antes de todo build, que o indicador flutuante do Next está desligado e o que
  mais não pode regredir.

---

## 4. Processo de trabalho do autor

- **Fontes de verdade, nesta ordem:** `docs/requisitos.md` → `docs/decisoes.md` → protótipo aprovado → código.
- **Decisões numeradas** (D-001...) com data, o quê e o porquê. Decisão registrada não se reabre sem o autor
  pedir. Mudança de comportamento atualiza `requisitos.md` na mesma entrega.
- **O autor decide vendo:** mudança visual relevante passa por captura no computador e no celular antes de
  seguir.
- **Protótipo primeiro**, em HTML estático, até a aprovação.
- **Antes de entregar:** checar tipos, testes e build sem erro.
- **Commits** em inglês, pequenos e por assunto; e-mail noreply do GitHub; commit e push só quando pedido.
- **Segredos** só em `.env.local` (ignorado), com cópia em `D:\Sincronizado\tecnologia\envs\<projeto>\`;
  `.env.example` com valores fictícios. Repositório tratado como possivelmente público.
- **README** sempre com as rotinas de iniciar, executar, parar e buildar.

---

## 5. Decisões de origem que mais pesam aqui

| Origem | Decisão | Para o .dev.br |
|---|---|---|
| D-002 | Sem CMS; textos no repositório | Provável herança |
| D-006 | Home organizada pelas situações da pessoa, não por ramo | Adaptar: problemas, não tecnologias |
| D-007 | Painéis com endereço próprio | Herança |
| D-008 | Abertura em camadas com luz do cursor | Adaptar o desenho ao nicho |
| D-009, D-016 | Dois temas com `light-dark()` e sem piscar | Herança |
| D-010, D-017 | Três idiomas, pt sem prefixo | Perguntar (C-05) |
| D-012, D-013 | Stack e tipografia | Herança, tipografia a confirmar |
| D-015 | Formulário que só envia e-mail | Herança |
| D-020 | Figuras geométricas nos cartões | Herança ou variação |
| D-022 | Miniatura por página | Herança |
| D-024 | Contagem anônima e /status | Herança, schema novo |
| D-025 | 404 própria com sugestões | Herança |
| D-028 | Simulador no navegador | Adaptar: ferramenta do nicho |
| D-032 | Assessoria mensal por perfis | Adaptar: acompanhamento técnico |

---

## 6. Integrações e lições aprendidas

| Serviço | Para quê | Observação |
|---|---|---|
| GitHub | Repositório, ramo `main` | Criar vazio (sem README) para o primeiro push entrar limpo |
| Vercel | Build e hospedagem | Variáveis de ambiente cadastradas lá também |
| Registro.br | DNS do `.dev.br` | `A @` para a Vercel; registros do Resend |
| Hostinger | Redirecionamentos de domínios antigos | Usado para `advogado.rodneyrinaldi.com.br` |
| Resend | E-mail do formulário | Remetente de domínio verificado |
| Supabase | Contagem de acessos | Schema próprio do projeto |

Variáveis (nomes): `RESEND_API_KEY`, `CONTACT_FROM`, `CONTACT_TO`, `SUPABASE_URL`, `SUPABASE_SECRET_KEY`,
`SUPABASE_SCHEMA`.

**Lições:**
- **Resend e DKIM:** o painel mostra o valor abreviado (`p=MIGf...`). Copiar sempre com o ícone de copiar; a
  chave completa tem cerca de 200 caracteres e termina com `IDAQAB`. Conferir com
  `nslookup -type=TXT resend._domainkey.<domínio> e.sec.dns.br`. Registros MX e SPF ficam no subdomínio
  `send`; escolher a região `us-east-1`.
- **Resend:** o remetente precisa ser do domínio verificado; o destino pode ser qualquer um.
- **Supabase:** schema novo é criado por SQL e acrescentado em *Exposed schemas*; a chave do servidor não
  cria tabelas pela API.
- **Domínio:** um endereço principal; os outros redirecionam (308). Canonical, sitemap e miniaturas apontam
  só para o principal.
- **Renomear projeto:** nome do pacote, README, `.env.example`, cabeçalhos de SQL e docs mudam juntos;
  decisões antigas mantêm o nome da época. Trocar o remoto com `git remote set-url`, sem apagar o `.git`.
- **Windows:** o git avisa de LF para CRLF em todo commit; fixar `* text=auto eol=lf` no `.gitattributes`
  desde o primeiro dia. `next start` pode deixar o processo vivo na porta: parar pelo PID.
- **Next.js:** `useSearchParams` no layout precisa de `Suspense`; `globalNotFound` é necessário quando o
  layout raiz fica sob `[lang]`.
- **Celular no tema claro** ficou apático na primeira versão (D-038): testar o claro no celular cedo.
- **Miniaturas:** WhatsApp ignora imagem acima de uns 300 KB; LinkedIn guarda prévia (Post Inspector).

---

## 7. O que reaproveitar e o que muda

**Reaproveitável quase sem mudança:** stack, estrutura de pastas, `i18n.ts`, `routes.ts` (com outras
seções), tokens e organização do CSS, painéis, tema, proxy de idioma, SEO, miniaturas, 404, formulário,
contagem de acessos e /status, check-config, processo de decisões.

**Muda com o nicho (decidir na fase 1):**

| No .adv.br | Proposta para o .dev.br |
|---|---|
| Situações da vida ("O que está acontecendo com você?") | Problemas de tecnologia que a pessoa ou a empresa vive ("Qual é o seu desafio?"): processo manual demais, sistema legado, dados espalhados, quer usar IA com segurança, site lento ou inseguro, integração entre sistemas, LGPD na prática... |
| Como eu trabalho (4 etapas) | Diagnóstico, proposta e escopo, construção em entregas curtas, operação e evolução |
| Uma pessoa responde por tudo (órbita) | Um responsável técnico de ponta a ponta, com recursos externos sem nomeá-los |
| Assessoria mensal por perfis | Acompanhamento técnico mensal (CTO fracionário) por perfis: escritórios, clínicas, comércio, startups, ONGs... |
| Leituras jurídicas | Notas técnicas curtas e práticas |
| Simulador de partilha | Ferramenta no navegador: estimador de automação (horas poupadas), diagnóstico de maturidade digital ou checklist de LGPD técnica |
| (não existe) | **Produtos tecnológicos:** uma landing oficial por produto não jurídico; produtos jurídicos só como link para o .adv.br |
| Quem sou (advogado) | Quem sou (desenvolvedor, com o advogado como diferencial) |
| Ética da OAB | A definir (C-07) |
| Selo "rr" petróleo | A definir (C-08) |

---

## 8. Fase 1: perguntas ao autor

Apresentar em blocos, uma rodada por vez, sempre com a proposta padrão. **(B)** marca as bloqueantes para o
protótipo.

### 8.1 Conceito
- **C-01 (B) A que o site se presta.** Em três a cinco linhas: o que é, para quem, por quê, critério de tudo.
  Proposta: *"Página profissional de Rodney Rinaldi como desenvolvedor: mostra como ele entende um problema de
  tecnologia e conduz a solução, do diagnóstico à operação. Para quem tem um processo, sistema ou ideia
  travada e quer decidir com calma se confia antes de escrever."* Critério: *"Quem chega aqui sente que o
  problema técnico foi entendido e que está diante de alguém capaz de resolvê-lo?"*
- **C-02 (B) Relação com o rodneyrinaldi.com.br.** Aquele já mostra direito e tecnologia lado a lado. O
  .dev.br substitui a parte de tecnologia, aprofunda e passa a ser o destino dos serviços técnicos, ou é
  outra coisa? Proposta: o .com.br segue como cartão pessoal e aponta para o .adv.br (direito) e o .dev.br
  (tecnologia).
- **C-03 (B) Público principal.** Pequenas empresas e profissionais liberais, startups, outros escritórios
  de advocacia (legaltech), ou desenvolvedores (portfólio)? Proposta: pequenas e médias empresas e escritórios.
- **C-04 (B) O que se oferece.** Desenvolvimento sob medida, automação e IA (agentes, RAG, MCP), consultoria,
  acompanhamento mensal, portfólio de projetos próprios (herdei, enviar.app.br, pesquisar.app.br...)?
  Quais projetos podem aparecer como casos?
- **C-05 Idiomas.** Manter pt, en e es? Proposta: manter os três (o mercado de tecnologia é internacional).
- **C-06 Voz.** Mesma voz (primeira pessoa, simples, sem jargão) ou mais técnica? Proposta: simples por
  padrão, com detalhe técnico guardado nos painéis.
- **C-07 (B) Ética.** O site não é publicidade de advocacia, mas o autor é advogado. Manter as restrições
  (sem preço, sem promessa, sem depoimento, sem "especialista")? Mostrar a OAB? Proposta: manter o tom sem
  promessa e sem depoimento; OAB só em "Quem sou" e no rodapé; serviço jurídico só aponta para o .adv.br.
- **C-08 (B) Identidade.** Mesma paleta e selo "rr", uma variação (por exemplo, base escura com um acento
  novo) ou identidade nova? Proposta: mesma família (petróleo, areia, terracota) com tema escuro como padrão
  visual de partida e um acento próprio do .dev.br; tipografia com uma monoespaçada para detalhes de código.
- **C-09 Slogan.** Ideias: "Tecnologia com clareza." · "Eu explico. Você decide." · "Do problema ao sistema
  funcionando."

### 8.2 Estrutura
- **C-10 (B) Seções da home.** Confirmar a tabela da seção 7 ou ajustar.
- **C-11 Lista de desafios.** Quantos e quais (proposta: 9 a 12, com o que está em jogo, como eu atuo e o que
  levar para a primeira conversa).
- **C-12 Ferramenta própria.** Qual das três propostas da seção 7, ou nenhuma na primeira versão.
- **C-13 Casos e portfólio.** Mostrar projetos reais com link? Quais?

### 8.3 Técnica
- **C-14 Stack.** Mesma do .adv.br? Proposta: sim, Next.js 16 + TypeScript + CSS Modules + tokens.
- **C-15 Controles de qualidade.** Proposta: além de typecheck, testes e build, trazer do .com.br ESLint,
  Prettier, Playwright com axe (computador e celular) e `npm run check` agregando tudo; GitHub Actions
  rodando o `check` em cada push.
- **C-16 Serviços.** Domínio `rodneyrinaldi.dev.br` no Registro.br; remetente `site@rodneyrinaldi.dev.br`
  no Resend; schema Supabase `rodneyrinaldidev`; contato no mesmo telefone e e-mail do .adv.br?
- **C-17 Primeira versão.** O que entra na 1.0 e o que fica para depois.
- **C-18 (B) Produtos tecnológicos.** Quais produtos não jurídicos do autor ganham landing aqui, qual o modelo
  comum da landing (problema, para quem, como funciona, recursos, privacidade, situação, chamada principal,
  perguntas frequentes) e onde a área fica no menu e na home. Produto jurídico não entra: só link para o
  .adv.br.

---

## 9. Fase 2: protótipo em arquivo único

**Onde:** `prototipo/index.html` (versões seguintes: `v2.html`, `v3.html`...).

**Restrições:**
- Um arquivo só, com HTML, CSS e JavaScript embutidos. Nenhum recurso externo (sem CDN, sem fonte do
  Google, sem imagem remota). Fontes do sistema no protótipo, com a pilha final anotada em comentário.
- Todas as cores, espaços, cantos e sombras como variáveis CSS num bloco `:root` no topo, já com
  `light-dark()`; esse bloco vira o `tokens.css` na fase 3.
- Dois temas (segue o sistema, botão alterna e lembra) e seletor de idioma funcionando ao menos em
  português, com en e es nos textos principais se C-05 confirmar os três.
- Sem emojis, sem travessão, ícones em SVG inline.
- `prefers-reduced-motion` respeitado; tudo legível sem JavaScript.

**Conteúdo mínimo (adaptado conforme as respostas):**
1. Cabeçalho com selo, menu com ícones, tema e idioma; barra de celular com "Mais".
2. Abertura em camadas no tema do nicho (por exemplo, uma malha de nós e conexões ou camadas de um sistema)
   reagindo ao mouse e à rolagem, com a luz do cursor.
3. "Qual é o seu desafio?" com os cartões de desafios e figuras geométricas determinísticas.
4. "Como eu trabalho" com o trilho que avança com a rolagem.
5. "Um responsável de ponta a ponta" com a ilustração em órbita adaptada.
6. Acompanhamento mensal por perfis, em faixa própria.
7. Casos e projetos (se C-13), notas técnicas.
8. "Sou Rodney Rinaldi" e "Como posso ajudar?" com os canais e o formulário (sem envio real).
9. Rodapé com marca, contato, links e o link para o .adv.br e o .com.br.
10. Painéis com endereço por hash (`#desafio/<id>`), trilha, Voltar, Fechar, Anterior/Próxima e Esc.
11. A ferramenta do nicho (C-12), com a conta rodando no navegador.
12. Se C-18 confirmar produtos: a vitrine e uma landing completa, por hash (`#produto/<slug>`).

**Como mostrar:** abrir o arquivo no navegador do autor e fazer capturas em 1440 px e 390 px, nos dois
temas. Listar em poucas linhas o que foi adaptado do .adv.br e o que é novo, e perguntar o que ajustar.

---

## 10. Fase 3: inicialização completa (depois do protótipo aprovado)

Fazer na ordem, conferindo cada item. Ao final, nada pode ficar com nome, domínio, schema ou texto do
.adv.br por engano.

### 10.1 Documentos
1. `docs/brainstorm.md` fechado; Decidido vira `docs/decisoes.md` (D-001 em diante, data, o quê, porquê),
   começando por propósito, relação com os outros sites, stack e o que se herda do .adv.br.
2. `docs/requisitos.md` com propósito, critério de tudo, tabela de páginas nos idiomas, painéis, tema,
   contato, ética, privacidade, desempenho, acessibilidade e pendências.
3. `docs/integracoes.md` com cada serviço, para que serve e onde se configura.
4. `prototipo/` com as versões; a aprovada registrada como decisão.

### 10.2 Controles do Claude
5. `CLAUDE.md` curto e normativo: o que ler antes, critério de tudo, fontes de verdade, regras que não se
   negociam (voz, ética, privacidade, tokens, rotas, terceiros, segredos), comandos de entrega, aviso sobre o
   Next.js 16. `AGENTS.md` apontando para ele, se outras ferramentas forem usadas.
6. `.claude/settings.json` (versionado) com permissões para os comandos de rotina (`npm run *`, `git status`,
   `git diff`, `git log`) e bloqueio de leitura de `.env.local`; `.claude/settings.local.json` ignorado.
7. Skills do projeto em `.claude/skills/`:
   - `registrar-decisao`: acrescenta D-xxx em `decisoes.md` e atualiza `requisitos.md`.
   - `checar-pagina`: checklist de entrega (protótipo, dois temas, três idiomas, celular, sem JavaScript,
     movimento reduzido, acessibilidade, CSP, sem valor solto fora dos tokens, rotas pelo `routes.ts`).
   - `revisar-texto`: voz, ética, sem emojis, sem travessão, tuplas completas nos três idiomas.
   - `adicionar-produto`: aplica a regra de exclusividade (produto jurídico vai para o .adv.br, aqui só link;
     produto tecnológico ganha a landing oficial aqui), cria o registro, a rota, a miniatura e a decisão.
   O `CLAUDE.md` repete a regra de exclusividade entre as regras que não se negociam.
8. Hook opcional (perguntar ao autor) que roda `npm run typecheck` ao fim de cada edição em `src/`.

### 10.3 Projeto
9. `git init`, ramo `main`, `.gitignore` (mesmo do .adv.br), `.gitattributes` com `* text=auto eol=lf`,
   `.editorconfig`, `.nvmrc` (24).
10. Next.js 16 + TypeScript estrito com a estrutura da seção 3.2; `package.json` com nome
    `rodneyrinaldi-dev-br`, versão `0.1.0` e dependências com versão fixa.
11. `src/styles/tokens.css` a partir do bloco `:root` do protótipo; `base.css`; fontes empacotadas.
12. `src/lib/i18n.ts`, `routes.ts`, `site.ts`, `texts.ts`, `content.ts` adaptados; `proxy.ts`.
13. Componentes trazidos do .adv.br e adaptados: layout, painéis, cartões, Motif, 404, StructuredData,
    formulário, contador de acessos.
14. `next.config.ts` com a CSP e os cabeçalhos; `scripts/check-config.ts`.
15. `supabase/migracoes/001_acessos.sql` com o schema novo.

### 10.4 Qualidade
16. Testes unitários (`node:test` + `tsx`): rotas (ida e volta nos idiomas), contato, ferramenta do nicho,
    tuplas completas.
17. Se C-15 confirmar: ESLint, Prettier, Playwright + axe (computador e celular), `npm run check` agregando
    formato, lint, tipos, testes, build e ponta a ponta; `.github/workflows/check.yml`.
18. `npm run typecheck`, `npm test` e `npm run build` sem erro antes de declarar pronto.

### 10.5 Operação
19. `.env.example` com valores fictícios; `.env.local` criado pelo autor, com cópia em
    `D:\Sincronizado\tecnologia\envs\rodneyrinaldi.dev.br\`.
20. `README.md` com o que é, rotinas (instalar, desenvolver, parar, testar, buildar, rodar o build),
    variáveis e onde fica cada coisa.
21. Lista para o autor fazer fora do código: repositório no GitHub (vazio), projeto na Vercel com as
    variáveis, DNS no Registro.br, domínio no Resend (DKIM completo, ver seção 6), schema no Supabase.
22. Primeiro commit (`Bootstrap rodneyrinaldi.dev.br`) só quando o autor pedir.

**Pronto quando:** o site em desenvolvimento reproduz o protótipo aprovado nos dois temas e no celular, todas
as verificações passam, e `CLAUDE.md`, `decisoes.md`, `requisitos.md` e `README.md` descrevem o projeto
como ele está.
