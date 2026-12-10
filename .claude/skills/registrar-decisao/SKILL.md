---
name: registrar-decisao
description: Registra uma decisão de projeto do rodneyrinaldi.dev.br como D-xxx em docs/decisoes.md e atualiza docs/requisitos.md. Use quando o autor decidir algo sobre conteúdo, visual, técnica, serviços ou escopo.
---

# Registrar decisão

1. Ler `docs/decisoes.md` e pegar o próximo número (D-xxx, três dígitos).
2. Acrescentar uma linha no fim da tabela: `| D-xxx | dd/mm/aaaa | Decisão | Por quê |`.
   - Data de hoje, no formato brasileiro.
   - Decisão: o quê, de forma que alguém aplique sem perguntar.
   - Por quê: o motivo em uma frase (de onde veio: pedido do autor, teste, lição).
3. Se substitui uma anterior, dizer "Substitui D-yyy" na decisão nova. Não apagar nem reescrever a antiga.
4. Atualizar `docs/requisitos.md` para descrever o site como fica (requisitos é o estado atual; decisões é o
   histórico). Se mudar comando ou regra de trabalho, atualizar `CLAUDE.md` também.
5. Citar o número nos comentários do código que a decisão governa, como `(D-xxx)`.

Texto em português, sem emojis e sem travessão.
