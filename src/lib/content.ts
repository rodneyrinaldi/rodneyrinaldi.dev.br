/**
 * Content of the site, in the three languages (D-007, D-009): the challenges (AI first), the technical notes,
 * the monthly support profiles and the projects. Texts of the approved prototype, provisional until the author
 * reviews them against the current technology site (P-01).
 */
import type { Tr } from "./i18n";

export type ChallengeTag = "ai" | "automation" | "integration" | "legacy" | "data" | "web" | "product";

export type Challenge = {
  id: string;
  slug: Tr;
  tag: ChallengeTag;
  text: Tr<{ title: string; summary: string; stake: string; how: string; bring: readonly string[] }>;
  /** Opens the estimator from the panel. */
  estimator?: boolean;
  /** Notes that explain the subject better. */
  notes?: readonly string[];
};

export type Note = {
  id: string;
  slug: Tr;
  tag: string;
  challenge?: string;
  text: Tr<{ title: string; summary: string; paragraphs: readonly string[] }>;
};

export type Profile = { id: string; text: Tr<{ title: string; text: string }> };

/** `id` also names the thumbnail of the project's home page: public/projetos/<id>.webp (D-038). */
/** `product`: id of a product with its landing page on this site (D-050); the card links there, `url` is unused. */
export type Project = { id: string; host: string; url: string; product?: string; tags: readonly string[]; text: Tr };

export const TAG_LABEL: Record<ChallengeTag, Tr> = {
  ai: ["IA", "AI", "IA"],
  automation: ["automação", "automation", "automatización"],
  integration: ["integração · MCP", "integration · MCP", "integración · MCP"],
  legacy: ["legado", "legacy", "legado"],
  data: ["dados", "data", "datos"],
  web: ["web", "web", "web"],
  product: ["produto", "product", "producto"],
};

export const challenges: readonly Challenge[] = [
  {
    id: "comecar-com-ia",
    slug: ["comecar-com-ia", "getting-started-with-ai", "empezar-con-ia"],
    tag: "ai",
    notes: ["ia-que-cita-a-fonte"],
    text: [
      {
        title: "Quero usar IA, mas não sei por onde começar",
        summary: "Todo mundo fala de IA e você não sabe o que ela resolve no seu dia a dia.",
        stake: "Gastar tempo e dinheiro com ferramentas que não encaixam no trabalho, ou ficar para trás enquanto os concorrentes aprendem.",
        how: "Olho como o trabalho acontece hoje, separo as tarefas em que a IA ajuda de verdade e começo por uma, pequena e mensurável. Você vê funcionando antes de decidir ir adiante.",
        bring: ["As três tarefas que mais tomam tempo da equipe", "Exemplos reais de documentos ou mensagens", "O que já foi tentado"],
      },
      {
        title: "I want to use AI but don't know where to start",
        summary: "Everyone's talking about AI, and you don't know what it would actually solve in your daily work.",
        stake: "Spending time and money on tools that don't fit the work, or falling behind while competitors learn.",
        how: "I look at how the work gets done today, pick out the tasks where AI really helps and start with one that is small and measurable. You see it working before you decide to go further.",
        bring: ["The three tasks that take up most of your team's time", "Real examples of documents or messages", "What has already been tried"],
      },
      {
        title: "Quiero usar IA, pero no sé por dónde empezar",
        summary: "Todos hablan de IA y usted no sabe qué resuelve en su día a día.",
        stake: "Gastar tiempo y dinero en herramientas que no encajan en el trabajo, o quedarse atrás mientras la competencia aprende.",
        how: "Observo cómo se hace el trabajo hoy, separo las tareas en las que la IA ayuda de verdad y empiezo por una, pequeña y medible. Usted la ve funcionando antes de decidir avanzar.",
        bring: ["Las tres tareas que más tiempo le quitan al equipo", "Ejemplos reales de documentos o mensajes", "Lo que ya se intentó"],
      },
    ],
  },
  {
    id: "ia-sem-expor-dados",
    slug: ["ia-sem-expor-dados", "ai-without-exposing-data", "ia-sin-exponer-datos"],
    tag: "ai",
    notes: ["o-que-nao-colar-numa-ia"],
    text: [
      {
        title: "Usar IA sem expor dados da empresa",
        summary: "A equipe já cola contratos e planilhas em ferramentas de IA, e ninguém sabe para onde isso vai.",
        stake: "Dados de clientes fora de controle, risco perante a LGPD e sigilo profissional em jogo.",
        how: "Defino quais ferramentas podem ser usadas e com quais dados, configuro contas corporativas que não treinam com os seus dados e, quando faz sentido, monto a solução dentro da sua própria infraestrutura. Regras simples, escritas, que a equipe consegue seguir.",
        bring: ["A lista das ferramentas que a equipe usa", "Os tipos de dados que circulam", "Contratos ou políticas que já existem"],
      },
      {
        title: "Using AI without exposing company data",
        summary: "Your team already pastes contracts and spreadsheets into AI tools, and nobody knows where that goes.",
        stake: "Client data out of control, exposure under Brazil's data protection law (LGPD) and professional confidentiality at stake.",
        how: "I define which tools can be used and with which data, set up business accounts that don't use your data for training and, when it makes sense, build the solution inside your own infrastructure. Simple written rules your team can actually follow.",
        bring: ["The list of tools your team uses", "The kinds of data being shared", "Contracts or policies that already exist"],
      },
      {
        title: "Usar IA sin exponer los datos de la empresa",
        summary: "Su equipo ya pega contratos y planillas en herramientas de IA, y nadie sabe adónde va eso.",
        stake: "Datos de clientes fuera de control, riesgo frente a la LGPD (la ley brasileña de protección de datos) y secreto profesional en juego.",
        how: "Defino qué herramientas se pueden usar y con qué datos, configuro cuentas corporativas que no usan sus datos para entrenar modelos y, cuando conviene, monto la solución dentro de su propia infraestructura. Reglas simples, por escrito, que el equipo puede seguir.",
        bring: ["La lista de herramientas que usa el equipo", "Los tipos de datos que circulan", "Contratos o políticas que ya existen"],
      },
    ],
  },
  {
    id: "atendimento-e-triagem",
    slug: ["atendimento-e-triagem", "customer-service-and-triage", "atencion-y-clasificacion"],
    tag: "ai",
    text: [
      {
        title: "Atendimento e triagem que se repetem o dia inteiro",
        summary: "As mesmas perguntas, os mesmos pedidos, a mesma triagem, todos os dias.",
        stake: "Gente qualificada presa em tarefa repetitiva e cliente esperando resposta.",
        how: "Construo um agente que responde o que é previsível, organiza o pedido e passa para uma pessoa quando precisa de julgamento. Ele usa só as informações que você autorizar e deixa registro do que fez.",
        bring: ["Exemplos de mensagens recebidas", "As respostas que a equipe costuma dar", "Os canais (WhatsApp, e-mail, site)"],
      },
      {
        title: "The same customer service and triage, all day long",
        summary: "The same questions, the same requests, the same triage, every day.",
        stake: "Skilled people stuck on repetitive work and clients waiting for an answer.",
        how: "I build an agent that handles the predictable questions, organizes each request and hands it to a person when judgment is needed. It only uses the information you authorize and keeps a record of what it did.",
        bring: ["Examples of messages you receive", "The answers your team usually gives", "The channels (WhatsApp, email, website)"],
      },
      {
        title: "Atención y clasificación de pedidos que se repiten todo el día",
        summary: "Las mismas preguntas, los mismos pedidos, la misma clasificación, todos los días.",
        stake: "Personas calificadas atrapadas en tareas repetitivas y clientes esperando respuesta.",
        how: "Construyo un agente que responde lo previsible, organiza el pedido y lo pasa a una persona cuando hace falta criterio. Usa solo la información que usted autorice y deja registro de lo que hizo.",
        bring: ["Ejemplos de mensajes recibidos", "Las respuestas que suele dar el equipo", "Los canales (WhatsApp, correo, sitio web)"],
      },
    ],
  },
  {
    id: "conhecimento-espalhado",
    slug: ["conhecimento-espalhado", "scattered-knowledge", "conocimiento-disperso"],
    tag: "ai",
    notes: ["ia-que-cita-a-fonte"],
    text: [
      {
        title: "Documentos e conhecimento espalhados",
        summary: "A resposta existe, mas está num PDF, num e-mail antigo ou na cabeça de alguém.",
        stake: "Retrabalho, respostas diferentes para a mesma pergunta e dependência de quem sabe onde está cada coisa.",
        how: "Reúno as fontes, organizo e monto uma busca com IA que responde citando o documento de onde tirou a resposta. É o RAG, geração aumentada por recuperação: a IA consulta os seus documentos antes de responder, em vez de inventar.",
        bring: ["Onde ficam os documentos hoje", "Quem pergunta o quê", "Exemplos de perguntas frequentes"],
      },
      {
        title: "Documents and knowledge scattered everywhere",
        summary: "The answer exists, but it's buried in a PDF, an old email or someone's head.",
        stake: "Rework, different answers to the same question and dependence on whoever knows where things are.",
        how: "I gather the sources, organize them and build an AI search that cites the document behind each answer. This is RAG, retrieval-augmented generation: the AI checks your documents before answering instead of making things up.",
        bring: ["Where documents live today", "Who asks what", "Examples of common questions"],
      },
      {
        title: "Documentos y conocimiento dispersos",
        summary: "La respuesta existe, pero está en un PDF, en un correo antiguo o en la cabeza de alguien.",
        stake: "Retrabajo, respuestas distintas para la misma pregunta y dependencia de quien sabe dónde está todo.",
        how: "Reúno las fuentes, las organizo y monto una búsqueda con IA que responde citando el documento de donde sacó la respuesta. Es RAG, generación aumentada por recuperación: la IA consulta sus documentos antes de responder, en lugar de inventar.",
        bring: ["Dónde están hoy los documentos", "Quién pregunta qué", "Ejemplos de preguntas frecuentes"],
      },
    ],
  },
  {
    id: "processo-manual",
    slug: ["processo-manual", "manual-work", "trabajo-manual"],
    tag: "automation",
    estimator: true,
    notes: ["automatizar-sem-monstro"],
    text: [
      {
        title: "Processo manual demais",
        summary: "Copiar de um lugar, colar em outro, conferir, mandar por e-mail. Toda semana.",
        stake: "Horas que somem, erros de digitação e um processo que para quando alguém sai de férias.",
        how: "Mapeio o passo a passo, elimino o que não precisa existir e automatizo o resto, com IA onde há texto ou documento para ler. O estimador de automação ajuda a ver quanto tempo isso devolve.",
        bring: ["O processo descrito do jeito que acontece, não do jeito que deveria", "As planilhas e os sistemas envolvidos"],
      },
      {
        title: "Too much manual work",
        summary: "Copy from one place, paste into another, check, send by email. Every week.",
        stake: "Hours that disappear, data entry errors and a process that stops when someone goes on vacation.",
        how: "I map the steps, remove what doesn't need to exist and automate the rest, with AI wherever there is text or a document to read. The automation estimator helps you see how much time that saves.",
        bring: ["The process as it actually happens, not the way it's supposed to", "The spreadsheets and systems involved"],
      },
      {
        title: "Demasiado trabajo manual",
        summary: "Copiar de un lugar, pegar en otro, revisar, enviar por correo. Todas las semanas.",
        stake: "Horas que desaparecen, errores de digitación y un proceso que se detiene cuando alguien sale de vacaciones.",
        how: "Mapeo los pasos, elimino lo que no necesita existir y automatizo el resto, con IA donde hay texto o documentos que leer. El estimador de automatización ayuda a ver cuánto tiempo ahorra.",
        bring: ["El proceso descrito como realmente ocurre, no como debería", "Las planillas y sistemas involucrados"],
      },
    ],
  },
  {
    id: "sistemas-que-nao-conversam",
    slug: ["sistemas-que-nao-conversam", "systems-that-dont-talk", "sistemas-que-no-se-comunican"],
    tag: "integration",
    notes: ["mcp-em-uma-pagina"],
    text: [
      {
        title: "Sistemas que não conversam",
        summary: "O financeiro não fala com o comercial, que não fala com o atendimento.",
        stake: "Dados digitados duas vezes, números que não batem e decisões tomadas no escuro.",
        how: "Ligo os sistemas pelas APIs que eles oferecem e, para a IA, uso o MCP, o protocolo que permite a um assistente consultar e agir nos seus sistemas com permissões definidas. Cada ligação fica registrada e tem um plano para quando falhar.",
        bring: ["A lista dos sistemas e de quem os fornece", "O que precisa passar de um para outro"],
      },
      {
        title: "Systems that don't talk to each other",
        summary: "Finance doesn't talk to sales, which doesn't talk to support.",
        stake: "Data typed twice, numbers that don't match and decisions made in the dark.",
        how: "I connect the systems through the APIs they offer and, for AI, I use MCP, the protocol that lets an assistant query and act on your systems with defined permissions. Every connection is logged and has a fallback plan for when it fails.",
        bring: ["The list of systems and who provides them", "What needs to pass from one system to another"],
      },
      {
        title: "Sistemas que no se comunican",
        summary: "Finanzas no habla con ventas, que no habla con atención al cliente.",
        stake: "Datos cargados dos veces, números que no cuadran y decisiones tomadas a ciegas.",
        how: "Conecto los sistemas a través de las API que ofrecen y, para la IA, uso MCP, el protocolo que permite a un asistente consultar y actuar en sus sistemas con permisos definidos. Cada conexión queda registrada y tiene un plan de contingencia por si falla.",
        bring: ["La lista de sistemas y de quién los provee", "Lo que necesita pasar de uno a otro"],
      },
    ],
  },
  {
    id: "sistema-antigo",
    slug: ["sistema-antigo", "legacy-system", "sistema-antiguo"],
    tag: "legacy",
    text: [
      {
        title: "Sistema antigo travando o negócio",
        summary: "Funciona, mas ninguém tem coragem de mexer, e cada mudança custa caro.",
        stake: "Dependência de uma pessoa ou fornecedor, risco de parar e dificuldade de crescer.",
        how: "Entendo o que o sistema faz de fato, protejo os dados e substituo por partes, sem trocar tudo de uma vez. O sistema velho continua rodando até o novo provar que dá conta.",
        bring: ["Acesso ao sistema ou uma demonstração", "Quem usa e para quê", "O que mais incomoda hoje"],
      },
      {
        title: "An old system holding the business back",
        summary: "It works, but nobody dares to touch it, and every change is expensive.",
        stake: "Dependence on one person or vendor, risk of downtime and trouble growing.",
        how: "I work out what the system really does, protect the data and replace it piece by piece, without swapping everything at once. The old system keeps running until the new one proves it can handle the load.",
        bring: ["Access to the system or a demo", "Who uses it and for what", "What bothers you most right now"],
      },
      {
        title: "Un sistema antiguo que frena el negocio",
        summary: "Funciona, pero nadie se atreve a tocarlo y cada cambio cuesta caro.",
        stake: "Dependencia de una persona o proveedor, riesgo de que se detenga y dificultad para crecer.",
        how: "Entiendo lo que el sistema hace de verdad, protejo los datos y lo reemplazo por partes, sin cambiar todo de una vez. El sistema viejo sigue funcionando hasta que el nuevo demuestre que está a la altura.",
        bring: ["Acceso al sistema o una demostración", "Quién lo usa y para qué", "Lo que más molesta hoy"],
      },
    ],
  },
  {
    id: "dados-sem-leitura",
    slug: ["dados-sem-leitura", "unreadable-data", "datos-sin-lectura"],
    tag: "data",
    text: [
      {
        title: "Dados que ninguém consegue ler",
        summary: "Os números existem em planilhas e sistemas, mas ninguém tem uma visão clara.",
        stake: "Decidir no feeling quando a informação já está aí.",
        how: "Junto as fontes, defino poucos indicadores que importam e monto painéis simples. Com IA, qualquer pessoa pode perguntar em linguagem comum e receber o número com a origem.",
        bring: ["As perguntas que você gostaria de responder toda segunda-feira", "Onde estão os dados"],
      },
      {
        title: "Data nobody can make sense of",
        summary: "The numbers exist in spreadsheets and systems, but nobody has a clear view.",
        stake: "Deciding on gut feeling when the information is already there.",
        how: "I bring the sources together, define a few indicators that matter and build simple dashboards. With AI, anyone can ask in plain language and get the number with its source.",
        bring: ["The questions you'd like answered every Monday", "Where the data is"],
      },
      {
        title: "Datos que nadie logra interpretar",
        summary: "Los números existen en planillas y sistemas, pero nadie tiene una visión clara.",
        stake: "Decidir por intuición cuando la información ya está ahí.",
        how: "Junto las fuentes, defino pocos indicadores que importan y armo tableros simples. Con IA, cualquiera puede preguntar en lenguaje cotidiano y recibir el número con su origen.",
        bring: ["Las preguntas que le gustaría responder cada lunes", "Dónde están los datos"],
      },
    ],
  },
  {
    id: "site-lento-ou-inseguro",
    slug: ["site-lento-ou-inseguro", "slow-or-insecure-website", "sitio-lento-o-inseguro"],
    tag: "web",
    text: [
      {
        title: "Site lento, inseguro ou desatualizado",
        summary: "O site demora, ninguém sabe atualizar e o navegador avisa que não é seguro.",
        stake: "Cliente que desiste antes de ler, risco de invasão e imagem de empresa parada no tempo.",
        how: "Reviso desempenho, segurança e privacidade, e reconstruo quando vale mais que remendar: rápido no celular, sem rastreadores desnecessários e fácil de manter.",
        bring: ["O endereço do site", "Acesso à hospedagem e ao domínio", "O que o site precisa fazer"],
      },
      {
        title: "A slow, insecure or outdated website",
        summary: "The site is slow, nobody knows how to update it and the browser warns that it isn't secure.",
        stake: "Visitors who give up before reading, risk of a breach and the image of a company stuck in the past.",
        how: "I review performance, security and privacy, and rebuild when that makes more sense than patching: fast on mobile, free of unnecessary trackers and easy to maintain.",
        bring: ["The site address", "Access to the hosting and the domain", "What the site needs to do"],
      },
      {
        title: "Un sitio lento, inseguro o desactualizado",
        summary: "El sitio tarda, nadie sabe actualizarlo y el navegador avisa que no es seguro.",
        stake: "Visitantes que se van antes de leer, riesgo de intrusión e imagen de empresa detenida en el tiempo.",
        how: "Reviso rendimiento, seguridad y privacidad, y reconstruyo cuando vale más que remendar: rápido en el celular, sin rastreadores innecesarios y fácil de mantener.",
        bring: ["La dirección del sitio", "Acceso al hosting y al dominio", "Lo que el sitio necesita hacer"],
      },
    ],
  },
  {
    id: "ideia-de-produto",
    slug: ["ideia-de-produto", "product-idea", "idea-de-producto"],
    tag: "product",
    text: [
      {
        title: "Ideia de produto parada",
        summary: "Você sabe o que quer construir, mas não sabe por onde começar nem quanto custa.",
        stake: "A ideia envelhece, alguém faz antes ou o orçamento vai embora num projeto grande demais.",
        how: "Recorto a menor versão que prova a ideia, construo em entregas curtas e coloco nas mãos de usuários reais cedo. Foi assim que nasceram o herdei, o enviar.app.br e o pesquisar.app.br.",
        bring: ["A ideia em poucas linhas", "Para quem é", "O que já existe parecido"],
      },
      {
        title: "A product idea that's stalled",
        summary: "You know what you want to build, but not where to start or how much it costs.",
        stake: "The idea gets stale, someone else gets there first or the budget disappears into a project that's too big.",
        how: "I scope the smallest version that proves the idea, build it in short iterations and get it into the hands of real users early. That's how herdei, enviar.app.br and pesquisar.app.br got started.",
        bring: ["The idea in a few lines", "Who it's for", "What's already out there that's similar"],
      },
      {
        title: "Una idea de producto estancada",
        summary: "Usted sabe lo que quiere construir, pero no por dónde empezar ni cuánto cuesta.",
        stake: "La idea envejece, alguien la hace antes o el presupuesto se va en un proyecto demasiado grande.",
        how: "Defino la versión más pequeña que prueba la idea, la construyo en entregas cortas y la pongo pronto en manos de usuarios reales. Así nacieron herdei, enviar.app.br y pesquisar.app.br.",
        bring: ["La idea en pocas líneas", "Para quién es", "Lo que ya existe de parecido"],
      },
    ],
  },
];

export const notes: readonly Note[] = [
  {
    id: "ia-que-cita-a-fonte",
    slug: ["ia-que-cita-a-fonte", "ai-that-cites-its-source", "ia-que-cita-la-fuente"],
    tag: "RAG",
    challenge: "conhecimento-espalhado",
    text: [
      {
        title: "IA que cita a fonte",
        summary: "Por que uma resposta com a origem vale mais que uma resposta bonita.",
        paragraphs: [
          "Um assistente de IA comum responde com confiança mesmo quando não sabe. Para uma empresa, isso é perigoso: uma resposta errada sobre um contrato ou um procedimento interno pode custar caro.",
          'Quando a IA consulta os seus documentos antes de responder e mostra de onde tirou cada informação, a pessoa confere em segundos. Se o documento não diz, a resposta certa é "não encontrei", e o sistema deve ser montado para dizer isso.',
          "Na prática, eu peço três coisas a qualquer solução desse tipo: citar a fonte, recusar quando não há fonte e registrar as perguntas que ficaram sem resposta, porque elas mostram o que falta documentar.",
        ],
      },
      {
        title: "AI that cites its source",
        summary: "Why an answer with its source is worth more than a polished one.",
        paragraphs: [
          "An ordinary AI assistant answers confidently even when it doesn't know. For a business, that's dangerous: a wrong answer about a contract or an internal procedure can be costly.",
          "When the AI checks your documents before answering and shows where each piece of information came from, people can verify it in seconds. If the document doesn't say it, the right answer is \"I didn't find it\", and the system must be built to say so.",
          "In practice, I ask three things of any solution like this: cite the source, refuse when there is no source, and log the questions that went unanswered, because they show what still needs to be documented.",
        ],
      },
      {
        title: "IA que cita la fuente",
        summary: "Por qué una respuesta con su origen vale más que una respuesta bonita.",
        paragraphs: [
          "Un asistente de IA común responde con seguridad incluso cuando no sabe. Para una empresa, eso es peligroso: una respuesta equivocada sobre un contrato o un procedimiento interno puede salir cara.",
          'Cuando la IA consulta sus documentos antes de responder y muestra de dónde sacó cada dato, la persona lo verifica en segundos. Si el documento no lo dice, la respuesta correcta es "no lo encontré", y el sistema debe estar armado para decirlo.',
          "En la práctica, le pido tres cosas a cualquier solución de este tipo: citar la fuente, negarse cuando no hay fuente y registrar las preguntas que quedaron sin respuesta, porque muestran lo que falta documentar.",
        ],
      },
    ],
  },
  {
    id: "o-que-nao-colar-numa-ia",
    slug: ["o-que-nao-colar-numa-ia", "what-not-to-paste-into-ai", "que-no-pegar-en-una-ia"],
    tag: "LGPD",
    challenge: "ia-sem-expor-dados",
    text: [
      {
        title: "O que não colar numa IA",
        summary: "Uma lista curta para a equipe, que cabe numa folha.",
        paragraphs: [
          "Em ferramentas gratuitas ou em contas pessoais, não cole: dados de clientes que identifiquem alguém, documentos sob sigilo, senhas e chaves de acesso, dados de saúde e informações financeiras de terceiros.",
          "Em contas corporativas bem configuradas o risco cai bastante, mas a regra continua: mande o mínimo necessário para a tarefa. Trocar nomes por iniciais já resolve boa parte dos casos.",
          "O mais importante é a regra estar escrita e ser conhecida. Uma folha clara funciona melhor que uma política de vinte páginas que ninguém lê.",
        ],
      },
      {
        title: "What not to paste into an AI",
        summary: "A short list for your team that fits on one page.",
        paragraphs: [
          "In free tools or personal accounts, don't paste: client data that identifies someone, confidential documents, passwords and access keys, health data or other people's financial information.",
          "In well-configured business accounts, the risk drops considerably, but the rule still applies: send only what the task needs. Replacing names with initials takes care of most cases.",
          "What matters most is that the rule is written down and known. One clear page works better than a twenty-page policy nobody reads.",
        ],
      },
      {
        title: "Qué no pegar en una IA",
        summary: "Una lista corta para el equipo, que cabe en una hoja.",
        paragraphs: [
          "En herramientas gratuitas o cuentas personales, no pegue: datos de clientes que identifiquen a alguien, documentos confidenciales, contraseñas y claves de acceso, datos de salud ni información financiera de terceros.",
          "En cuentas corporativas bien configuradas, el riesgo baja mucho, pero la regla sigue: envíe lo mínimo que la tarea necesita. Cambiar nombres por iniciales ya resuelve buena parte de los casos.",
          "Lo más importante es que la regla esté escrita y sea conocida. Una hoja clara funciona mejor que una política de veinte páginas que nadie lee.",
        ],
      },
    ],
  },
  {
    id: "mcp-em-uma-pagina",
    slug: ["mcp-em-uma-pagina", "mcp-on-one-page", "mcp-en-una-pagina"],
    tag: "MCP",
    challenge: "sistemas-que-nao-conversam",
    text: [
      {
        title: "MCP em uma página",
        summary: "Como um assistente de IA passa a consultar os seus sistemas, com permissão.",
        paragraphs: [
          "MCP (Model Context Protocol) é um padrão aberto para ligar assistentes de IA a sistemas: agenda, CRM, banco de dados, pasta de documentos. Em vez de copiar e colar, o assistente consulta direto, dentro dos limites que você definiu.",
          "Cada ligação é um pequeno servidor que diz ao assistente o que ele pode ler e o que pode fazer. Ler a agenda é uma coisa; marcar um compromisso é outra, e pode exigir confirmação de uma pessoa.",
          "O ganho é grande, e o cuidado também: permissões mínimas, registro de tudo o que foi feito e nada de chave de acesso exposta.",
        ],
      },
      {
        title: "MCP on one page",
        summary: "How an AI assistant gets to query your systems, with permission.",
        paragraphs: [
          "MCP (Model Context Protocol) is an open standard for connecting AI assistants to systems: calendar, CRM, database, document folders. Instead of copying and pasting, the assistant queries them directly, within the limits you set.",
          "Each connection is a small server that tells the assistant what it may read and what it may do. Reading the calendar is one thing; booking an appointment is another, and may require a person to confirm.",
          "The payoff is big, and so is the care it requires: minimal permissions, a record of everything that was done and no exposed access keys.",
        ],
      },
      {
        title: "MCP en una página",
        summary: "Cómo un asistente de IA pasa a consultar sus sistemas, con permiso.",
        paragraphs: [
          "MCP (Model Context Protocol) es un estándar abierto para conectar asistentes de IA a sistemas: agenda, CRM, base de datos, carpeta de documentos. En lugar de copiar y pegar, el asistente consulta directamente, dentro de los límites que usted definió.",
          "Cada conexión es un pequeño servidor que le dice al asistente qué puede leer y qué puede hacer. Leer la agenda es una cosa; agendar una cita es otra, y puede requerir la confirmación de una persona.",
          "La ganancia es grande, y el cuidado también: permisos mínimos, registro de todo lo que se hizo y ninguna clave de acceso expuesta.",
        ],
      },
    ],
  },
  {
    id: "automatizar-sem-monstro",
    slug: ["automatizar-sem-criar-um-monstro", "automating-without-building-a-monster", "automatizar-sin-crear-un-monstruo"],
    tag: "automação",
    challenge: "processo-manual",
    text: [
      {
        title: "Automatizar sem criar um monstro",
        summary: "Três regras para a automação não virar o próximo sistema legado.",
        paragraphs: [
          "Primeira regra: simplifique o processo antes de automatizar. Automatizar um passo que não precisava existir só o torna mais rápido e mais difícil de remover.",
          "Segunda: cada automação tem um dono, um registro do que fez e um aviso quando falha. Automação silenciosa que quebra numa sexta-feira é pior que trabalho manual.",
          "Terceira: documente em uma página o que ela faz e como desligar. Se só uma pessoa entende, você trocou um problema por outro.",
        ],
      },
      {
        title: "Automating without building a monster",
        summary: "Three rules so automation doesn't become the next legacy system.",
        paragraphs: [
          "First rule: simplify the process before automating it. Automating a step that didn't need to exist only makes it faster and harder to remove.",
          "Second: every automation has an owner, a record of what it did and an alert when it fails. Silent automation that breaks on a Friday is worse than manual work.",
          "Third: document on one page what it does and how to turn it off. If only one person understands it, you've just traded one problem for another.",
        ],
      },
      {
        title: "Automatizar sin crear un monstruo",
        summary: "Tres reglas para que la automatización no se convierta en el próximo sistema legado.",
        paragraphs: [
          "Primera regla: simplifique el proceso antes de automatizarlo. Automatizar un paso que no necesitaba existir solo lo vuelve más rápido y más difícil de eliminar.",
          "Segunda: cada automatización tiene un responsable, un registro de lo que hizo y un aviso cuando falla. Una automatización silenciosa que se rompe un viernes es peor que el trabajo manual.",
          "Tercera: documente en una página lo que hace y cómo apagarla. Si solo una persona la entiende, usted solo cambió un problema por otro.",
        ],
      },
    ],
  },
];

export const profiles: readonly Profile[] = [
  {
    id: "advocacia",
    text: [
      { title: "Escritórios de advocacia", text: "Prazos, documentos e sigilo, com IA usada com cuidado." },
      { title: "Law firms", text: "Deadlines, documents and confidentiality, with AI used carefully." },
      { title: "Despachos de abogados", text: "Plazos, documentos y secreto profesional, con IA usada con cuidado." },
    ],
  },
  {
    id: "saude",
    text: [
      { title: "Clínicas e consultórios", text: "Agenda, atendimento e dados de saúde protegidos." },
      { title: "Clinics and practices", text: "Scheduling, patient service and protected health data." },
      { title: "Clínicas y consultorios", text: "Agenda, atención y datos de salud protegidos." },
    ],
  },
  {
    id: "contabilidade",
    text: [
      { title: "Contabilidades", text: "Rotinas mensais repetitivas, prontas para automação." },
      { title: "Accounting firms", text: "Repetitive monthly routines, ready for automation." },
      { title: "Firmas contables", text: "Rutinas mensuales repetitivas, listas para automatizar." },
    ],
  },
  {
    id: "comercio",
    text: [
      { title: "Comércio e serviços", text: "Vendas, estoque e atendimento conversando entre si." },
      { title: "Retail and services", text: "Sales, inventory and customer service talking to each other." },
      { title: "Comercio y servicios", text: "Ventas, inventario y atención comunicándose entre sí." },
    ],
  },
  {
    id: "startups",
    text: [
      { title: "Startups", text: "Decisões de arquitetura antes de contratar o time." },
      { title: "Startups", text: "Architecture decisions before you hire the team." },
      { title: "Startups", text: "Decisiones de arquitectura antes de contratar al equipo." },
    ],
  },
  {
    id: "terceiro-setor",
    text: [
      { title: "ONGs e associações", text: "Pouco orçamento, muito impacto, ferramentas certas." },
      { title: "NGOs and associations", text: "Small budget, big impact, the right tools." },
      { title: "ONG y asociaciones", text: "Poco presupuesto, mucho impacto, herramientas adecuadas." },
    ],
  },
  {
    id: "industria",
    text: [
      { title: "Pequena indústria", text: "Produção, pedidos e qualidade com dados confiáveis." },
      { title: "Small manufacturers", text: "Production, orders and quality, backed by reliable data." },
      { title: "Pequeña industria", text: "Producción, pedidos y calidad con datos confiables." },
    ],
  },
  {
    id: "liberais",
    text: [
      { title: "Profissionais liberais", text: "Menos tempo em tarefa administrativa, mais no que só você faz." },
      { title: "Independent professionals", text: "Less time on admin, more on what only you can do." },
      { title: "Profesionales independientes", text: "Menos tiempo en tareas administrativas, más en lo que solo usted puede hacer." },
    ],
  },
];

export const projects: readonly Project[] = [
  {
    id: "herdei",
    host: "herdei.adv.br",
    url: "https://herdei.adv.br",
    tags: ["Next.js", "conteúdo", "sem rastreadores"],
    text: [
      "Explica inventário e herança em linguagem simples para quem acabou de perder alguém.",
      "Explains probate and inheritance in plain language for people who have just lost someone.",
      "Explica sucesiones y herencias en lenguaje simple para quien acaba de perder a alguien.",
    ],
  },
  {
    id: "patinhas",
    host: "patinhas.adv.br",
    url: "https://patinhas.adv.br",
    tags: ["direito dos pets", "conteúdo", "plano de convivência"],
    text: [
      "Explica em linguagem simples, para tutores de pets, o que a lei diz em cada fase dessa convivência, da chegada à despedida.",
      "Explains to pet owners, in plain language, what Brazilian law says at each stage of life with a pet, from arrival to farewell.",
      "Explica en lenguaje simple, para dueños de mascotas, lo que dice la ley brasileña en cada etapa de esa convivencia, de la llegada a la despedida.",
    ],
  },
  {
    id: "enviar",
    host: "enviar.app.br",
    url: "https://enviar.app.br",
    tags: ["Next.js", "OCI", "segurança"],
    text: [
      "Coleta segura e temporária de documentos para escritórios de advocacia, com link assinado e sem banco de dados.",
      "Secure, temporary document collection for law firms, with signed links and no database.",
      "Recolección segura y temporal de documentos para despachos de abogados, con enlace firmado y sin base de datos.",
    ],
  },
  {
    id: "pesquisar",
    host: "pesquisar.app.br",
    url: "https://pesquisar.app.br",
    tags: ["dados para IA", "API", "motor próprio"],
    text: [
      "Documentos jurídicos oficiais obtidos nas fontes públicas, em texto limpo, com versões e o que mudou, para advogados e para sistemas.",
      "Official legal documents fetched from public sources, as clean text, with every version and what changed, for lawyers and for software.",
      "Documentos jurídicos oficiales obtenidos de fuentes públicas, en texto limpio, con versiones y lo que cambió, para abogados y para sistemas.",
    ],
  },
  {
    id: "adv",
    host: "rodneyrinaldi.adv.br",
    url: "https://rodneyrinaldi.adv.br",
    tags: ["3 idiomas", "privacidade", "acessibilidade"],
    text: [
      "Site profissional de advocacia em três idiomas, sem rastreadores, com um simulador que calcula no navegador.",
      "A professional law practice site in three languages, with no trackers and a simulator that runs in the browser.",
      "Sitio profesional de abogacía en tres idiomas, sin rastreadores, con un simulador que calcula en el navegador.",
    ],
  },
  {
    id: "responsavel",
    host: "responsavel.social.br",
    url: "https://responsavel.social.br",
    tags: ["quadrinhos", "educação", "fonte oficial"],
    text: [
      "Direitos explicados em quadrinhos com o Cinco, para quem nunca estudou direito. Gratuito, sem cadastro e com a fonte oficial de cada tema.",
      "Rights explained in comics with Cinco, for people who never studied law. Free, no sign-up, with the official source for every topic.",
      "Derechos explicados en historietas con Cinco, para quien nunca estudió derecho. Gratuito, sin registro y con la fuente oficial de cada tema.",
    ],
  },
  {
    id: "jogue",
    host: "jogue.responsavel.social.br",
    url: "https://jogue.responsavel.social.br",
    tags: ["jogo", "celular", "base legal"],
    text: [
      "Jornadas curtas de educação cidadã para o celular: a pessoa decide, vê o que acontece e descobre de onde vem cada direito.",
      "Short civic education journeys designed for phones: you decide, see what happens and find out where each right comes from.",
      "Jornadas cortas de educación cívica para el celular: usted decide, ve lo que pasa y descubre de dónde viene cada derecho.",
    ],
  },
  {
    id: "pessoal",
    host: "rodneyrinaldi.com.br",
    url: "https://rodneyrinaldi.com.br",
    tags: ["cartão pessoal", "direito e tecnologia"],
    text: [
      "Meu cartão pessoal: onde o direito e a tecnologia se encontram, com o Responsável Social como a junção dos dois.",
      "My personal page: where law and technology meet, with Responsável Social bringing the two together.",
      "Mi página personal: donde el derecho y la tecnología se encuentran, con Responsável Social como punto de unión entre ambos.",
    ],
  },
  {
    id: "aty",
    host: "aty-mcp",
    url: "",
    product: "aty",
    tags: ["MCP", "RAG local", "em desenvolvimento"],
    text: [
      "Servidor MCP local que vira a base de conhecimento de cada pessoa para o Claude, com embeddings e MySQL no próprio computador. Em desenvolvimento.",
      "A local MCP server that becomes each person's knowledge base for Claude, with embeddings and MySQL on the computer itself. In development.",
      "Servidor MCP local que se convierte en la base de conocimiento de cada persona para Claude, con embeddings y MySQL en la propia computadora. En desarrollo.",
    ],
  },
  {
    id: "taskpilot",
    host: "servicos.adv.br/taskpilot",
    url: "https://www.servicos.adv.br/taskpilot",
    tags: ["automação", "notificações", "consulta"],
    text: [
      "TaskPilot: consulta as notificações judiciais de um advogado pelo número da OAB e pelo período, numa tela só.",
      "TaskPilot: looks up a lawyer's court notifications by bar number (OAB) and date range, on a single screen.",
      "TaskPilot: consulta las notificaciones judiciales de un abogado por su número de inscripción en la OAB y por período, en una sola pantalla.",
    ],
  },
  {
    id: "feepilot",
    host: "servicos.adv.br/feepilot",
    url: "https://www.servicos.adv.br/feepilot",
    tags: ["busca", "honorários", "tabela OAB/SP"],
    text: [
      "FeePilot: busca na tabela de honorários da OAB/SP por atividade ou assunto, em segundos.",
      "FeePilot: searches the OAB/SP fee table by activity or subject, in seconds.",
      "FeePilot: busca en la tabla de honorarios de la OAB/SP por actividad o asunto, en segundos.",
    ],
  },
  {
    id: "stj-mcp",
    host: "stj-mcp",
    url: "https://rodneyrinaldi.adv.br/b2b/stj-mcp",
    tags: ["MCP", "on-premise", "busca semântica"],
    text: [
      "Base de julgados do STJ instalada no computador do escritório e entregue ao Claude por MCP: a pergunta vai em linguagem natural e o precedente volta com a citação pronta. A base e a busca rodam na própria máquina.",
      "A database of rulings from the STJ (Brazil's Superior Court of Justice), installed on the firm's computer and made available to Claude over MCP: ask in plain language and get precedents back with the citation ready to use. The database and the search run on the machine itself.",
      "Base de decisiones del STJ (Superior Tribunal de Justicia de Brasil) instalada en la computadora del despacho y puesta a disposición de Claude por MCP: usted pregunta en lenguaje natural y recibe el precedente con la cita lista. La base y la búsqueda funcionan en la propia máquina.",
    ],
  },
];

export const challengeById = (id: string) => challenges.find((c) => c.id === id);
export const noteById = (id: string) => notes.find((n) => n.id === id);
