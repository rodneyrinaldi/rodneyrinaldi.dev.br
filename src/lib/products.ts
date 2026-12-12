/**
 * Products with their single official landing page on this site (D-039, D-042). Only products that are not
 * exclusively legal: those have their landing page on rodneyrinaldi.adv.br. Every visitor text is [pt, en, es].
 */
import type { Tr } from "./i18n";

export type ProductText = {
  /** What it is, in one line (cards, share image, page description). */
  tagline: string;
  /** Where the name comes from (D-044). */
  nameNote: string;
  /** Opening paragraph of the landing page. */
  lead: string;
  /** Call to action of the opening. */
  cta: string;
  problemTitle: string;
  problem: readonly string[];
  steps: readonly (readonly [string, string])[];
  forTitle: string;
  audience: readonly string[];
  data: readonly string[];
  status: string;
  faq: readonly (readonly [string, string])[];
  /** Picture of the product inside Claude (D-045): title, caption and description for screen readers. */
  shot: { title: string; caption: string; alt: string; guideTitle: string; guide: readonly string[] };
  /** Labels of the diagram: your content, the product parts, the assistant. */
  diagram: { content: string; parts: readonly string[]; link: string; assistant: string; local: string };
};

export type Product = {
  id: string;
  name: string;
  /** Address after /produtos, /en/products, /es/productos. */
  slug: Tr;
  /** Short state shown as a label (in development, beta, available). */
  stage: Tr;
  tags: readonly string[];
  /** Logo (stacked), served from public/marcas (D-046). */
  logo: { src: string; width: number; height: number };
  /** Screen of the product inside Claude, served from public/telas (D-045). */
  screen: { src: string; width: number; height: number };
  /** Operating system of the first version (structured data). */
  platform: string;
  text: Tr<ProductText>;
};

export const products: readonly Product[] = [
  {
    id: "aty",
    name: "ATY-MCP",
    slug: ["aty-mcp", "aty-mcp", "aty-mcp"],
    stage: ["Em desenvolvimento", "In development", "En desarrollo"],
    tags: ["MCP", "RAG local", "embeddings", "MySQL"],
    platform: "Windows",
    logo: { src: "/marcas/aty-mcp.webp", width: 491, height: 346 },
    screen: { src: "/telas/aty-mcp-claude.webp", width: 802, height: 355 },
    text: [
      {
        tagline: "Sua base de conhecimento, no seu computador, à disposição do Claude.",
        nameNote: "Aty, nas línguas tupi-guarani, quer dizer assembleia, encontro: o ponto onde os seus conhecimentos se reúnem.",
        lead: "O ATY-MCP é um servidor MCP que você instala no Windows. Ele chega vazio: você vai colocando textos, documentos e anotações, ele organiza tudo numa base sua, e o Claude passa a consultar essa base quando precisa, sem você copiar e colar nada.",
        cta: "Quero testar a primeira versão",
        problemTitle: "O Claude não conhece o que só você sabe",
        problem: [
          "Procedimentos internos, modelos, anotações de anos, a documentação de um sistema antigo. Isso mora em pastas e e-mails, e a cada conversa você precisa achar o trecho certo e colar de novo.",
          "Mandar tudo para um serviço na nuvem resolve a busca, mas tira o material das suas mãos. O ATY-MCP faz a busca no seu computador e entrega ao Claude só o que a pergunta pede.",
        ],
        steps: [
          [
            "Instale",
            "Um instalador para Windows. Ele traz o modelo de embeddings, que transforma texto em números que guardam o sentido, e prepara um banco MySQL local.",
          ],
          ["Alimente", "Adicione o que quiser: textos, documentos, anotações, páginas. Cada conteúdo é dividido em trechos e indexado no próprio computador."],
          ["Conecte", "O ATY-MCP aparece para o Claude Desktop ou o Claude Code como um servidor MCP, sem conta nova e sem chave."],
          ["Pergunte", "Na conversa, o Claude busca na sua base pelo sentido, não só pela palavra, e responde dizendo de onde tirou cada trecho."],
        ],
        forTitle: "Serve para qualquer assunto",
        audience: [
          "Quem tem documentação interna espalhada e quer que o Claude a conheça.",
          "Consultores e profissionais com anos de material próprio.",
          "Equipes pequenas que querem um manual vivo, consultável na conversa.",
          "Quem desenvolve e quer um RAG local sem montar a infraestrutura.",
        ],
        data: [
          "A base, os embeddings e a busca ficam no seu computador.",
          "Nada é enviado a servidor meu ou de terceiros para indexar.",
          "Para o Claude vão só os trechos que ele busca durante uma conversa, como um texto que você colaria nela.",
          "Você apaga um conteúdo e ele sai da base.",
        ],
        status:
          "O ATY-MCP está em desenvolvimento. Ainda não há versão para baixar nem preço definido. Se quiser testar a primeira versão, me escreva: aviso quando estiver pronta.",
        faq: [
          [
            "Preciso saber programar?",
            "Não. Instalar e adicionar conteúdos será feito por telas simples. Quem programa pode ir além, porque a base é um MySQL comum.",
          ],
          ["Funciona sem internet?", "A indexação e a busca, sim. Quem precisa de internet é o Claude, como já precisa hoje."],
          [
            "Funciona com outros assistentes?",
            "O MCP é um protocolo aberto. O foco é o Claude, mas outro cliente compatível com MCP também poderá se conectar.",
          ],
          ["Por que MySQL?", "Porque é um banco conhecido, estável e fácil de copiar, abrir e guardar em backup. A base continua sua, mesmo fora do ATY-MCP."],
          ["E Mac ou Linux?", "A primeira versão é para Windows. As outras dependem de quem pedir."],
        ],
        shot: {
          title: "Como fica no Claude",
          caption: "Simulação: o ATY-MCP na lista de plugins do Claude Desktop, ativo como servidor MCP local.",
          guideTitle: "Onde encontrar",
          guide: [
            "Abra o Claude Desktop, clique no seu nome no canto inferior esquerdo e escolha Configurações.",
            "No menu lateral, entre em Plugins.",
            "Em Ativos, procure aty-mcp, marcado como Servidor MCP local. Se ele aparece ali, o Claude já enxerga a sua base.",
            "Não apareceu? Feche o Claude Desktop por completo: fechar a janela não basta. Clique com o botão direito no ícone do Claude perto do relógio, no canto inferior direito da tela, escolha Sair e abra o Claude de novo. Ele lê a lista de servidores ao iniciar.",
          ],
          alt: "Configurações do Claude Desktop, em Plugins: entre os ativos aparece o aty-mcp, marcado como servidor MCP local.",
        },
        diagram: {
          content: "Seus conteúdos",
          parts: ["modelo de embeddings", "MySQL local"],
          link: "MCP",
          assistant: "Claude",
          local: "No seu computador",
        },
      },
      {
        tagline: "Your knowledge base, on your computer, available to Claude.",
        nameNote: "Aty, in the Tupi-Guarani languages, means assembly, gathering: the point where your knowledge comes together.",
        lead: "ATY-MCP is an MCP server you install on Windows. It starts out empty: you add texts, documents and notes, it organizes them into a knowledge base of your own, and Claude consults it whenever it needs to, with no copying and pasting.",
        cta: "I want to try the first version",
        problemTitle: "Claude doesn't know what only you know",
        problem: [
          "Internal procedures, templates, years of notes, the documentation of an old system. It all lives in folders and emails, and in every conversation you have to find the right passage and paste it again.",
          "Sending everything to a cloud service solves the search, but it takes the material out of your hands. ATY-MCP searches on your computer and gives Claude only what the question calls for.",
        ],
        steps: [
          [
            "Install",
            "A Windows installer. It includes the embedding model, which turns text into numbers that capture its meaning, and sets up a local MySQL database.",
          ],
          ["Feed it", "Add whatever you want: texts, documents, notes, pages. Each item is split into passages and indexed on the computer itself."],
          ["Connect", "ATY-MCP shows up in Claude Desktop or Claude Code as an MCP server, with no new account and no key."],
          ["Ask", "During the conversation, Claude searches your knowledge base by meaning, not just by keyword, and tells you where each passage came from."],
        ],
        forTitle: "It works for any subject",
        audience: [
          "Anyone with scattered internal documentation who wants Claude to know it.",
          "Consultants and professionals with years of their own material.",
          "Small teams that want a living manual they can consult right in the conversation.",
          "Developers who want local RAG without building the infrastructure.",
        ],
        data: [
          "The knowledge base, the embeddings and the search stay on your computer.",
          "Nothing is sent to my servers or anyone else's for indexing.",
          "Claude only receives the passages it retrieves during a conversation, just like text you would paste into it.",
          "Delete an item and it's removed from the knowledge base.",
        ],
        status:
          "ATY-MCP is in development. There's no version to download and no price yet. If you'd like to try the first version, write to me and I'll let you know when it's ready.",
        faq: [
          [
            "Do I need to know how to code?",
            "No. Installing it and adding content will be done through simple screens. If you code, you can go further, because the knowledge base is a standard MySQL database.",
          ],
          ["Does it work offline?", "Indexing and search do. Claude is what needs an internet connection, just as it does today."],
          [
            "Does it work with other assistants?",
            "MCP is an open protocol. The focus is Claude, but other MCP-compatible clients will be able to connect too.",
          ],
          [
            "Why MySQL?",
            "Because it's a well-known, stable database that's easy to copy, open and back up. Your knowledge base stays yours, even outside ATY-MCP.",
          ],
          ["What about Mac or Linux?", "The first version is for Windows. Others will depend on demand."],
        ],
        shot: {
          title: "How it looks in Claude",
          caption: "Mockup: ATY-MCP in the Claude Desktop plugin list, active as a local MCP server.",
          guideTitle: "Where to find it",
          guide: [
            "Open Claude Desktop, click your name in the bottom left corner and choose Settings.",
            "In the side menu, go to Plugins.",
            "Under Active, look for aty-mcp, marked as a local MCP server. If it's there, Claude can already see your knowledge base.",
            "Not there? Quit Claude Desktop completely: closing the window isn't enough. Right-click the Claude icon near the clock, in the bottom right corner of the screen, choose Quit and open Claude again. It reads the list of servers when it starts.",
          ],
          alt: "Claude Desktop settings, under Plugins: aty-mcp is listed among the active ones, marked as a local MCP server.",
        },
        diagram: {
          content: "Your content",
          parts: ["embedding model", "local MySQL"],
          link: "MCP",
          assistant: "Claude",
          local: "On your computer",
        },
      },
      {
        tagline: "Su base de conocimiento, en su computadora, a disposición de Claude.",
        nameNote: "Aty, en las lenguas tupí-guaraní, quiere decir asamblea, encuentro: el punto donde sus conocimientos se reúnen.",
        lead: "ATY-MCP es un servidor MCP que usted instala en Windows. Llega vacío: usted va agregando textos, documentos y notas, ATY-MCP los organiza en una base de conocimiento propia, y Claude la consulta cuando lo necesita, sin que usted copie y pegue nada.",
        cta: "Quiero probar la primera versión",
        problemTitle: "Claude no conoce lo que solo usted sabe",
        problem: [
          "Procedimientos internos, modelos, años de notas, la documentación de un sistema antiguo. Todo eso vive en carpetas y correos, y en cada conversación usted tiene que encontrar el fragmento correcto y pegarlo otra vez.",
          "Enviar todo a un servicio en la nube resuelve la búsqueda, pero saca el material de sus manos. ATY-MCP busca en su computadora y le entrega a Claude solo lo que la pregunta pide.",
        ],
        steps: [
          [
            "Instale",
            "Un instalador para Windows. Trae el modelo de embeddings, que convierte el texto en números que guardan su sentido, y prepara una base de datos MySQL local.",
          ],
          [
            "Aliméntelo",
            "Agregue lo que quiera: textos, documentos, notas, páginas. Cada contenido se divide en fragmentos y se indexa en la propia computadora.",
          ],
          ["Conéctelo", "ATY-MCP aparece en Claude Desktop o Claude Code como un servidor MCP, sin cuenta nueva y sin clave."],
          [
            "Pregunte",
            "En la conversación, Claude busca en su base de conocimiento por el sentido, no solo por la palabra, y responde diciendo de dónde sacó cada fragmento.",
          ],
        ],
        forTitle: "Sirve para cualquier tema",
        audience: [
          "Quien tiene documentación interna dispersa y quiere que Claude la conozca.",
          "Consultores y profesionales con años de material propio.",
          "Equipos pequeños que quieren un manual vivo, consultable en la conversación.",
          "Desarrolladores que quieren RAG local sin montar la infraestructura.",
        ],
        data: [
          "La base, los embeddings y la búsqueda quedan en su computadora.",
          "Nada se envía a servidores míos ni de terceros para indexar.",
          "A Claude solo le llegan los fragmentos que busca durante una conversación, como un texto que usted pegaría en ella.",
          "Si borra un contenido, sale de la base.",
        ],
        status:
          "ATY-MCP está en desarrollo. Todavía no hay versión para descargar ni precio definido. Si quiere probar la primera versión, escríbame: le aviso cuando esté lista.",
        faq: [
          [
            "¿Necesito saber programar?",
            "No. Instalar y agregar contenidos se hará con pantallas simples. Quien programa puede ir más allá, porque la base de conocimiento es una base de datos MySQL estándar.",
          ],
          ["¿Funciona sin internet?", "La indexación y la búsqueda, sí. Quien necesita internet es Claude, como ya lo necesita hoy."],
          ["¿Funciona con otros asistentes?", "MCP es un protocolo abierto. El foco es Claude, pero otro cliente compatible con MCP también podrá conectarse."],
          [
            "¿Por qué MySQL?",
            "Porque es una base conocida, estable y fácil de copiar, abrir y respaldar. La base sigue siendo suya, incluso fuera de ATY-MCP.",
          ],
          ["¿Y Mac o Linux?", "La primera versión es para Windows. Las demás dependerán de la demanda."],
        ],
        shot: {
          title: "Cómo se ve en Claude",
          caption: "Simulación: ATY-MCP en la lista de plugins de Claude Desktop, activo como servidor MCP local.",
          guideTitle: "Dónde encontrarlo",
          guide: [
            "Abra Claude Desktop, haga clic en su nombre en la esquina inferior izquierda y elija Configuración.",
            "En el menú lateral, entre en Plugins.",
            "En Activos, busque aty-mcp, marcado como servidor MCP local. Si aparece ahí, Claude ya ve su base de conocimiento.",
            "¿No aparece? Cierre Claude Desktop por completo: cerrar la ventana no basta. Haga clic con el botón derecho en el ícono de Claude cerca del reloj, en la esquina inferior derecha de la pantalla, elija Salir y abra Claude otra vez. Claude lee la lista de servidores al iniciarse.",
          ],
          alt: "Configuración de Claude Desktop, en Plugins: entre los activos aparece aty-mcp, marcado como servidor MCP local.",
        },
        diagram: {
          content: "Sus contenidos",
          parts: ["modelo de embeddings", "MySQL local"],
          link: "MCP",
          assistant: "Claude",
          local: "En su computadora",
        },
      },
    ],
  },
];

export const productById = (id: string) => products.find((p) => p.id === id);
