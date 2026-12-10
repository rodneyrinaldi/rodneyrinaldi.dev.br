---
name: revisar-texto
description: Revisa textos ao visitante do rodneyrinaldi.dev.br (voz, ética, sem emojis, sem travessão, tuplas completas em pt, en e es). Use ao escrever ou mudar qualquer texto em src/lib/texts.ts ou src/lib/content.ts.
---

# Revisar texto

Para cada texto novo ou alterado:

1. **Critério:** ajuda o visitante a sentir que o problema foi entendido? Se não, cortar.
2. **Voz:** primeira pessoa, frases curtas, sem jargão na superfície (sigla técnica só com explicação ou
   dentro do painel). Nada de promessa de resultado, superlativo ou urgência.
3. **Ética:** sem OAB e sem oferta jurídica (isso é do .adv.br); sem citar clientes sem autorização.
4. **Forma:** sem emojis; sem travessão (– ou —): trocar por vírgula, dois-pontos, ponto ou parênteses.
5. **Idiomas:** tupla `[pt, en, es]` completa; listas com o mesmo número de itens; espanhol com "usted";
   inglês natural, não tradução literal.
6. **Endereços:** slug traduzido nos três idiomas, sem acento, sem repetir outro endereço.
7. Rodar `npm test` (o teste `texts.test.ts` confere tuplas, travessão e emoji).
