# Requisitos rodneyrinaldi.dev.br

Como o site é hoje. Decisões e motivos em `docs/decisoes.md`.

## Propósito e critério

Página profissional de Rodney Rinaldi como desenvolvedor, com foco em inteligência artificial aplicada
(D-001). Público: pequenas e médias empresas, profissionais liberais e escritórios (D-003).

**Critério de tudo:** quem chega aqui sente que o problema técnico foi entendido e que está diante de
alguém capaz de resolvê-lo?

## Páginas

| Vista | pt | en | es | Painel |
|---|---|---|---|---|
| Início | `/` | `/en` | `/es` | não |
| Desafios | `/desafios` | `/en/challenges` | `/es/desafios` | sim |
| Um desafio | `/desafios/<slug>` | `/en/challenges/<slug>` | `/es/desafios/<slug>` | sim |
| Notas técnicas | `/notas` | `/en/notes` | `/es/notas` | sim |
| Uma nota | `/notas/<slug>` | `/en/notes/<slug>` | `/es/notas/<slug>` | sim |
| Estimador | `/estimador-de-automacao` | `/en/automation-estimator` | `/es/estimador-de-automatizacion` | sim |
| Acompanhamento | `/acompanhamento` | `/en/ongoing-support` | `/es/acompanamiento` | sim |
| Quem sou | `/quem-sou` | `/en/about` | `/es/quien-soy` | sim |
| Como posso ajudar? | `/como-posso-ajudar` | `/en/how-can-i-help` | `/es/como-puedo-ayudar` | sim |
| Privacidade | `/privacidade` | `/en/privacy` | `/es/privacidad` | sim |
| Mensagem enviada / não enviada | `/mensagem-enviada`, `/mensagem-nao-enviada` | `/en/message-sent`, `/en/message-not-sent` | `/es/mensaje-enviado`, `/es/mensaje-no-enviado` | não |
| Estatísticas | `/status` (só pt, sem índice) | | | não |

Fonte única: `src/lib/routes.ts`. Nenhum endereço escrito à mão em componente.

## Painéis (D-005)

- Abrem sobre a página com endereço próprio; Voltar, trilha, Fechar, Anterior/Próxima; Esc fecha.
- O botão Voltar do navegador percorre os passos; fechar volta exatamente onde o visitante estava.
- Aberto direto (busca, link, sem JavaScript), o mesmo conteúdo vira página inteira com um único h1.

## Tema e identidade (D-022, D-030 a D-032)

- Paleta: grafite azulado e cinza-aço; laranja só para ação (botão, links, ícones); azul-aço como sinal.
  Referência: `prototipo/v2.html`.
- Faixa do acompanhamento e rodapé sempre escuros, nos dois temas (classe `.scheme-dark` em `tokens.css`).
- Cartões de perfis com o mesmo desenho dos outros cartões.
- Cartões de projeto com miniatura da página inicial do projeto, servida pelo próprio domínio (D-038).
- Figuras dos cartões sorteadas a cada visita, sempre inteiras dentro do cartão, paradas em repouso e passeando no hover (no toque, com a rolagem); sem movimento com movimento reduzido (D-034, D-035, D-037).
- Dois temas por `light-dark()`; segue o sistema até o visitante escolher; escolha salva só no navegador.
- Todas as cores, espaços, raios, sombras e fontes em `src/styles/tokens.css`; nenhum valor solto em módulo.
- Fontes empacotadas (Manrope, Nunito Sans, JetBrains Mono); nada carregado de terceiros.

## Conteúdo e voz (D-010, D-011)

- Primeira pessoa, simples; detalhe técnico nos painéis. Sem emojis e sem travessão (teste automático).
- Todo texto ao visitante é uma tupla `[pt, en, es]`; espanhol com "usted".
- Sem OAB no .dev.br; assuntos jurídicos apontam para o .adv.br.

## Contato (D-014)

- WhatsApp, e-mail e telefone; formulário que só envia um e-mail (Resend). Telefone opcional.
- Anti-spam: campo-isca, tempo mínimo de preenchimento, limite por IP. Nada guardado, nada em log.
- Funciona sem JavaScript (post normal e página de resultado no idioma).

## Privacidade e segurança

- CSP só do próprio domínio, `frame-ancestors 'none'`, sem `X-Powered-By`; conferido no build
  (`scripts/check-config.ts`) e no teste ponta a ponta.
- Nenhuma requisição a terceiros no navegador.
- Contagem anônima (D-020): endereço, tipo de aparelho e domínio de origem; sem IP, cookie ou identificador.
- Segredos só em `.env.local` (ignorado) e nas variáveis da Vercel.

## Desempenho e movimento

- Páginas estáticas (SSG); imagens de compartilhamento geradas no build.
- Animações só com transform/opacity; com movimento reduzido a cena fica parada, o trilho cheio e os
  satélites somem.

## Acessibilidade

- axe sem violações WCAG 2.1 AA nas páginas principais, no computador e no celular, nos dois temas.
- Foco visível; alvos de toque com 44 px; um h1 por página; painel com `role="dialog"` e foco no título.

## Pendências

- Avaliar o site atual de tecnologia (o autor vai fornecer) e revisar "Quem sou" (marcado como provisório).
- Confirmar o texto de propósito (D-001).
- Ajustes pequenos do protótipo, se houver, em `prototipo/v2.html`.
