# Decisões rodneyrinaldi.dev.br

Uma linha por decisão, em ordem. Mudou de ideia? Acrescente uma nova que substitui a antiga (diga qual);
não apague a antiga. Origem: `docs/brainstorm.md` (fase 1 do bootstrap) e o protótipo aprovado.

| # | Data | Decisão | Por quê |
|---|---|---|---|
| D-001 | 10/12/2026 | Propósito: página profissional de Rodney Rinaldi como desenvolvedor, com foco em IA aplicada; mostra como ele entende um problema de tecnologia e conduz a solução, do diagnóstico à operação. Critério de tudo: "Quem chega aqui sente que o problema técnico foi entendido e que está diante de alguém capaz de resolvê-lo?" | Mesmo método do .adv.br (um critério decide cada detalhe); IA é o assunto que mais traz conversa hoje (B-04, ainda texto proposto, a confirmar com o site atual). |
| D-002 | 10/12/2026 | Projeto independente, irmão do rodneyrinaldi.adv.br (direito). O rodneyrinaldi.com.br vira cartão pessoal que aponta para os dois. Nada é importado do .adv.br; o que serve foi copiado e adaptado. | Cada site com um público e uma voz; sem acoplamento entre repositórios (B-01). |
| D-003 | 10/12/2026 | Público: pequenas e médias empresas, profissionais liberais e escritórios. | Quem precisa de tecnologia e não tem time técnico (B-02). |
| D-004 | 10/12/2026 | Oferta: desenvolvimento sob medida; automação e IA (agentes, RAG, MCP); consultoria e acompanhamento mensal; projetos próprios como portfólio. | B-03. |
| D-005 | 10/12/2026 | Painéis com endereço real: desafios, notas, estimador, acompanhamento, quem sou, ajuda e privacidade abrem sobre a página com `pushState`; o mesmo conteúdo (`views.tsx`) vira página inteira quando o endereço é aberto direto. | Mecânica que funcionou no .adv.br: navegação leve sem perder link, busca e funcionamento sem JavaScript. |
| D-006 | 10/12/2026 | Home, nesta ordem: abertura, Qual é o seu desafio?, Como eu trabalho, Um responsável de ponta a ponta, Acompanhamento mensal, Projetos, Notas técnicas, Estimador, Quem sou, Como posso ajudar? | B-07, conferido no protótipo. |
| D-007 | 10/12/2026 | Dez desafios, os de IA primeiro (`src/lib/content.ts`), cada um com o que está em jogo, como atuo e o que levar. | Começar pelo problema do visitante, não pela tecnologia (B-13). |
| D-008 | 10/12/2026 | Três idiomas: pt sem prefixo, `/en` e `/es` (espanhol com "usted"); endereços traduzidos; `proxy.ts` reescreve pt para `/pt/...` por dentro e redireciona `/pt/...` para o endereço sem prefixo. | B-08; mesmo modelo do .adv.br. |
| D-009 | 10/12/2026 | Projetos: herdei.adv.br, enviar.app.br, pesquisar.app.br e rodneyrinaldi.adv.br, com link. | Casos reais e verificáveis (B-14). |
| D-010 | 10/12/2026 | Voz: primeira pessoa, simples, sem jargão na superfície; detalhe técnico dentro dos painéis. Sem emojis e sem travessão. | B-09. |
| D-011 | 10/12/2026 | Ética de site de serviço comum; a OAB não aparece no .dev.br. Assuntos jurídicos apontam para o .adv.br. | Separar as atividades (B-05). |
| D-012 | 10/12/2026 | Estimador de automação no navegador (`src/lib/estimate.ts`): pessoas, minutos, vezes por semana, custo da hora e parte automatizável dão horas e custo por mês e horas por ano. Nada é enviado. | Ferramenta útil e honesta que abre conversa (B-11). |
| D-013 | 10/12/2026 | Identidade: mesma família do .adv.br (petróleo, areia, terracota), escuro como ponto de partida visual, acento próprio verde-água (`--signal`), JetBrains Mono para detalhes; selo "rr" com cursor desenhado em CSS. | B-06; parentesco visível, sotaque técnico. |
| D-014 | 10/12/2026 | Formulário só envia um e-mail (Resend), com campo-isca, tempo mínimo e limite por IP; nada é guardado e o conteúdo nunca vai para log. Telefone opcional. Funciona sem JavaScript. | Privacidade (mesma regra do .adv.br). |
| D-015 | 10/12/2026 | Stack: Next.js 16 (App Router, Turbopack), React 19, TypeScript estrito, CSS Modules com um único `tokens.css`, Node 24, dependências com versão fixa. | B-12; mesma base do .adv.br. |
| D-016 | 10/12/2026 | Serviços: domínio rodneyrinaldi.dev.br (Registro.br), remetente `site@rodneyrinaldi.dev.br` (Resend), schema Supabase `rodneyrinaldidev`, mesmo telefone e e-mail de contato do .adv.br. | C-16. |
| D-017 | 10/12/2026 | Qualidade: ESLint, Prettier, testes unitários (`node:test` + `tsx`), Playwright com axe no computador e no celular, `npm run check` agregando tudo e GitHub Actions rodando o check. | B-12. |
| D-018 | 10/12/2026 | Figuras geométricas determinísticas em cada cartão (`src/lib/motif.ts`), discretas; movem no hover e, no toque, enquanto o cartão cruza a tela. | Herança visual do .adv.br. |
| D-019 | 10/12/2026 | Imagens de compartilhamento por página e idioma, geradas no build (`next/og`), sem foto: selo, título e figura da página. | Links bonitos no WhatsApp e LinkedIn sem depender de terceiros. |
| D-020 | 10/12/2026 | Contagem anônima de acessos (`/api/acesso`, Supabase `rodneyrinaldidev`): só endereço, tipo de aparelho e domínio de origem; sem IP, cookie ou identificador. `/status` mostra os números, só em pt, sem índice. | Saber o que é lido sem vigiar ninguém. |
| D-021 | 10/12/2026 | 404 própria (`global-not-found`) nos três idiomas, com a página real mais parecida com o endereço digitado. | Herança do .adv.br. |
| D-022 | 10/12/2026 | Dois temas com `light-dark()`; sem escolha salva segue o sistema; a escolha fica só no navegador e é aplicada antes da pintura (sem piscar). | Mesmo modelo do .adv.br. |
| D-023 | 10/12/2026 | Slogan: "Do problema ao sistema funcionando." | B-10. |
| D-024 | 10/12/2026 | Protótipo v1 (`prototipo/index.html`) aprovado como referência visual ("gostei geral, talvez depois pequenos ajustes"). Ajustes vão para `prototipo/v2.html` em diante. | Fase 2 do bootstrap. |
| D-025 | 10/12/2026 | Versão 1.0: tudo o que está no protótipo, com 4 notas técnicas; textos de "Quem sou" provisórios até a avaliação do site atual de tecnologia. | C-17. |
| D-026 | 10/12/2026 | Abertura: malha de nós em três camadas com sinais percorrendo conexões, sobre o horizonte quente da família; move com o ponteiro e a rolagem; parada com movimento reduzido. | Tema do nicho, aprovado no protótipo. |
| D-027 | 10/12/2026 | Acompanhamento técnico mensal apresentado por perfis (escritórios, clínicas, contabilidades, comércio, startups, ONGs, indústria, profissionais liberais), em faixa petróleo nos dois temas. | Cada visitante se reconhece num perfil. |
| D-028 | 10/12/2026 | No tema claro, `--signal` passa a `#0a6b5d` e `--warm` a `#9a5a30` (contraste AA em textos pequenos, apontado pelo axe). | Acessibilidade (D-017). |
