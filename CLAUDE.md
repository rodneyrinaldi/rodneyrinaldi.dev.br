# rodneyrinaldi.dev.br

Página profissional de Rodney Rinaldi como desenvolvedor, com foco em IA aplicada. Projeto independente,
irmão do rodneyrinaldi.adv.br (só referência: nada se importa de lá, nada se muda lá).

## Antes de mexer

1. `docs/requisitos.md` (como o site é) e `docs/decisoes.md` (por quê). Decisão nova: skill
   `registrar-decisao`.
2. `prototipo/v2.html` é a referência visual aprovada (D-030); `prototipo/index.html` (v1) fica como
   histórico. Ajuste de visual vai para `prototipo/v3.html` em diante, nunca sobrescreve versão anterior.
3. **Next.js 16:** APIs mudaram (middleware se chama `proxy.ts`; `PageProps`/`LayoutProps` vêm do
   `next typegen`). Na dúvida, ler `node_modules/next/dist/docs/` antes de escrever código.

**Critério de tudo:** quem chega aqui sente que o problema técnico foi entendido e que está diante de
alguém capaz de resolvê-lo?

## Fontes de verdade

| O quê | Onde |
|---|---|
| Endereços e idiomas | `src/lib/routes.ts`, `src/lib/i18n.ts` |
| Textos de interface | `src/lib/texts.ts` (tuplas `[pt, en, es]`) |
| Desafios, notas, perfis, projetos | `src/lib/content.ts` |
| Produtos e landing pages | `src/lib/products.ts` (rotas em `app/(landing)`, D-043) |
| Contato e links | `src/lib/site.ts` |
| Cores, espaços, fontes | `src/styles/tokens.css` |
| Conteúdo dos painéis | `src/components/panel/views.tsx` |

## Regras que não se negociam

- **Voz:** primeira pessoa, simples; detalhe técnico nos painéis. Sem emojis, sem travessão (– —).
  Espanhol com "usted". Todo texto ao visitante nos três idiomas. Código, nomes e commits em inglês.
- **Ética:** sem OAB no .dev.br; jurídico aponta para o .adv.br.
- **Produtos (D-039):** produto não jurídico tem a única landing page oficial aqui, na área de produtos;
  produto exclusivamente jurídico fica no .adv.br; outros sites só referenciam.
- **Privacidade:** formulário só envia e-mail, nada guardado, conteúdo nunca em log. Contagem de acessos
  sem IP, cookie ou identificador.
- **Terceiros:** nada de terceiros no navegador (fonte, script, pixel, iframe). A CSP só permite o próprio
  domínio; `npm run build` falha se isso mudar.
- **Tokens:** nenhum valor solto de cor, espaço, raio ou fonte fora de `tokens.css`. Cores só com
  `light-dark()` (ela aceita só cores).
- **Rotas:** nenhum endereço escrito à mão; sempre `pathOf`, `sectionOf`, `alternatesOf`. Caminho vindo de
  `usePathname()` passa por `sitePath()`.
- **Segredos:** só em `.env.local` (nunca ler, nunca versionar). `.env.example` só com valores fictícios.
  Tratar o repositório como público.
- **Git:** commit e push só quando o autor pedir.

## Comandos

```
npm run dev        # desenvolvimento
npm run check      # formato, lint, tipos, testes, build e ponta a ponta (antes de entregar)
npm run typecheck  # rápido, depois de mudar código
npm test           # testes unitários
```

Entrega de página ou componente: skill `checar-pagina`. Texto novo ou alterado: skill `revisar-texto`.
No Windows, `next start` pode deixar o processo vivo na porta: parar pelo PID.
