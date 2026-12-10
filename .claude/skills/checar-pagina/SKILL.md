---
name: checar-pagina
description: Checklist de entrega de página, painel ou componente do rodneyrinaldi.dev.br (protótipo, temas, idiomas, celular, sem JavaScript, movimento reduzido, acessibilidade, CSP, tokens, rotas). Use antes de dizer que uma mudança visível está pronta.
---

# Checar página

Conferir cada item e dizer ao autor o que foi visto (e como). Item não conferido é dito como não conferido.

1. **Protótipo:** bate com `prototipo/` (versão aprovada mais recente) no computador e no celular.
2. **Dois temas:** claro e escuro, inclusive o claro no celular (ficou apático no .adv.br, D-038 de lá).
3. **Três idiomas:** pt, en, es; nenhum texto fixo fora de `src/lib/texts.ts` ou `content.ts`; o seletor de
   idioma leva à mesma página.
4. **Celular:** barra inferior, menu "Mais", nada vazando na largura de 390 px; alvos de toque com 44 px.
5. **Sem JavaScript:** conteúdo e links funcionam; painel aberto direto vira página inteira; formulário envia.
6. **Movimento reduzido:** cena parada, trilho cheio, nada essencial depende de animação.
7. **Acessibilidade:** um h1 por página, ordem de títulos, foco visível, rótulos, `npm run e2e` (axe) limpo.
8. **CSP e terceiros:** nenhuma requisição fora do próprio domínio; `npm run check:config` passa.
9. **Tokens:** nenhuma cor, espaço, raio ou fonte solta nos módulos CSS.
10. **Rotas:** endereços só por `pathOf`/`sectionOf`/`alternatesOf`; painéis novos em `PANEL_SECTIONS`,
    `views.tsx`, sitemap e imagem de compartilhamento (`card.tsx`).
11. **Verificação final:** `npm run check` (ou ao menos `typecheck`, `test`, `lint`, `build`).

Captura de tela: `npm run build`, `npx next start -p <porta>` e Chrome headless com `--force-dark-mode`
para o escuro. Parar o servidor pelo PID ao terminar.
