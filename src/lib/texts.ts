/**
 * Interface texts, as [pt, en, es] tuples (D-008). Voice (D-010): first person, talking to "you" ("usted" in
 * Spanish), short sentences, a technical term explained the first time. No emojis, no em dash.
 * Texts of the approved prototype; "Quem sou" is provisional until the author reviews it (P-01).
 */
import type { Tr } from "./i18n";

export const t = {
  // meta and frame
  homeTitle: ["Rodney Rinaldi · IA aplicada e desenvolvimento", "Rodney Rinaldi · Applied AI and software", "Rodney Rinaldi · IA aplicada y desarrollo"],
  homeDescription: [
    "Ajudo pequenas e médias empresas e escritórios a usar inteligência artificial onde ela de fato resolve, e construo o software em volta dela. Da ideia à solução em produção.",
    "I help small and mid-sized companies and firms use artificial intelligence where it actually solves something, and I build the software around it. From the idea to a solution in production.",
    "Ayudo a pequeñas y medianas empresas y despachos a usar la inteligencia artificial donde de verdad resuelve, y construyo el software a su alrededor. De la idea a la solución en producción.",
  ],
  skip: ["Pular para o conteúdo", "Skip to content", "Saltar al contenido"],
  homeLabel: ["Rodney Rinaldi, página inicial", "Rodney Rinaldi, home page", "Rodney Rinaldi, página de inicio"],
  mainNav: ["Principal", "Main", "Principal"],
  role: ["IA aplicada e desenvolvimento", "Applied AI and software", "IA aplicada y desarrollo"],
  slogan: ["Da ideia à solução em produção.", "From the idea to a solution in production.", "De la idea a la solución en producción."],

  // navigation
  navChallenges: ["Desafios", "Challenges", "Desafíos"],
  navMethod: ["Como trabalho", "How I work", "Cómo trabajo"],
  navProjects: ["Casos", "Projects", "Proyectos"],
  navEstimator: ["Estimador", "Estimator", "Estimador"],
  navNotes: ["Notas", "Notes", "Notas"],
  navSupport: ["Acompanhamento", "Ongoing support", "Acompañamiento"],
  navAbout: ["Quem sou", "About", "Quién soy"],
  navHelp: ["Como posso ajudar?", "How can I help?", "¿Cómo puedo ayudar?"],
  navHelpShort: ["Fale comigo", "Talk to me", "Hablemos"],
  navMore: ["Mais", "More", "Más"],
  navLess: ["Fechar", "Close", "Cerrar"],
  language: ["Idioma", "Language", "Idioma"],
  modeToLight: ["Usar tema claro", "Use light theme", "Usar tema claro"],
  modeToDark: ["Usar tema escuro", "Use dark theme", "Usar tema oscuro"],

  // hero
  heroEyebrow: ["IA aplicada · desenvolvimento sob medida", "Applied AI · custom software", "IA aplicada · desarrollo a medida"],
  heroTitleA: ["Da ideia à ", "From the idea to a ", "De la idea a la "],
  heroTitleB: ["solução em produção.", "solution in production.", "solución en producción."],
  heroLead: [
    "Ajudo pequenas e médias empresas e escritórios a usar inteligência artificial onde ela de fato resolve, e construo o software em volta dela. Eu entendo o seu problema, explico as opções e você decide.",
    "I help small and mid-sized companies and firms use artificial intelligence where it actually solves something, and I build the software around it. I understand your problem, explain the options and you decide.",
    "Ayudo a pequeñas y medianas empresas y despachos a usar la inteligencia artificial donde de verdad resuelve, y construyo el software a su alrededor. Entiendo su problema, le explico las opciones y usted decide.",
  ],
  heroNote: [
    "Uma pessoa responde por tudo, do diagnóstico à operação.",
    "One person answers for everything, from diagnosis to operation.",
    "Una sola persona responde por todo, del diagnóstico a la operación.",
  ],

  // challenges
  challengesTitle: ["Qual é o seu desafio?", "What is your challenge?", "¿Cuál es su desafío?"],
  challengesLead: [
    "Comece pelo que está acontecendo, não pela tecnologia. Escolha o que mais se parece com o seu caso.",
    "Start with what is happening, not with the technology. Pick the one closest to your situation.",
    "Empiece por lo que está pasando, no por la tecnología. Elija el que más se parezca a su caso.",
  ],
  challengesDescription: [
    "Dez desafios de tecnologia que empresas e escritórios vivem, com o que está em jogo e como eu atuo, começando pela IA.",
    "Ten technology challenges companies and firms face, with what is at stake and how I work on each, starting with AI.",
    "Diez desafíos de tecnología que viven empresas y despachos, con lo que está en juego y cómo actúo, empezando por la IA.",
  ],
  open: ["Ver como eu atuo", "See how I work on it", "Ver cómo actúo"],
  atStake: ["O que está em jogo", "What is at stake", "Lo que está en juego"],
  howIHandle: ["Como eu atuo", "How I work on it", "Cómo actúo"],
  bring: ["O que levar para a primeira conversa", "What to bring to the first conversation", "Qué traer a la primera conversación"],
  relatedNotes: ["Para entender melhor", "To understand it better", "Para entenderlo mejor"],
  talkAboutThis: ["Conversar sobre isso", "Talk about this", "Conversar sobre esto"],

  // method
  methodEyebrow: ["Método", "Method", "Método"],
  methodTitle: ["Como eu trabalho", "How I work", "Cómo trabajo"],
  methodLead: [
    "Quatro etapas, sempre nesta ordem. Você sabe em que ponto está e o que vem depois.",
    "Four stages, always in this order. You know where you are and what comes next.",
    "Cuatro etapas, siempre en este orden. Usted sabe en qué punto está y qué viene después.",
  ],
  methodSteps: [
    [
      [
        "Diagnóstico",
        "Entendo o problema do jeito que ele acontece, com quem vive o dia a dia. Saio com um retrato claro e com o que vale a pena atacar primeiro.",
      ],
      ["Proposta e escopo", "Um documento curto: o que será feito, o que fica de fora, em quanto tempo e como medir se deu certo."],
      ["Construção em entregas curtas", "A cada uma ou duas semanas você vê algo funcionando e pode corrigir o rumo. Nada de meses no escuro."],
      ["Operação e evolução", "Coloco no ar, acompanho, documento e ensino a equipe. O sistema continua melhorando depois da entrega."],
    ],
    [
      [
        "Diagnosis",
        "I understand the problem the way it happens, with the people who live it every day. I come out with a clear picture and what is worth tackling first.",
      ],
      ["Proposal and scope", "A short document: what will be done, what is left out, how long it takes and how to measure whether it worked."],
      ["Building in short deliveries", "Every week or two you see something working and can change course. No months in the dark."],
      ["Operation and evolution", "I put it live, monitor it, document it and train the team. The system keeps improving after delivery."],
    ],
    [
      ["Diagnóstico", "Entiendo el problema como ocurre, con quienes lo viven a diario. Salgo con un retrato claro y con lo que conviene atacar primero."],
      ["Propuesta y alcance", "Un documento corto: qué se hará, qué queda fuera, en cuánto tiempo y cómo medir si funcionó."],
      ["Construcción en entregas cortas", "Cada una o dos semanas usted ve algo funcionando y puede corregir el rumbo. Nada de meses a ciegas."],
      ["Operación y evolución", "Lo pongo en marcha, lo acompaño, lo documento y capacito al equipo. El sistema sigue mejorando después de la entrega."],
    ],
  ],

  // end to end
  endEyebrow: ["Responsabilidade", "Accountability", "Responsabilidad"],
  endTitle: ["Um responsável de ponta a ponta", "One person, end to end", "Un responsable de punta a punta"],
  endLead: [
    "Você fala com uma pessoa só, do primeiro diagnóstico ao sistema em produção. Quando o projeto pede mais mãos, eu trago e coordeno, e continuo respondendo por tudo.",
    "You talk to one person, from the first diagnosis to the system in production. When a project needs more hands, I bring them in and coordinate, and I keep answering for everything.",
    "Usted habla con una sola persona, del primer diagnóstico al sistema en producción. Cuando el proyecto necesita más manos, las traigo y coordino, y sigo respondiendo por todo.",
  ],
  endList: [
    [
      "Arquitetura e código",
      "IA, agentes e RAG",
      "Dados e integrações",
      "Segurança e LGPD",
      "Infraestrutura e nuvem",
      "Contrato e risco, com olhar de advogado",
    ],
    [
      "Architecture and code",
      "AI, agents and RAG",
      "Data and integrations",
      "Security and data protection",
      "Infrastructure and cloud",
      "Contracts and risk, with a lawyer's eye",
    ],
    [
      "Arquitectura y código",
      "IA, agentes y RAG",
      "Datos e integraciones",
      "Seguridad y protección de datos",
      "Infraestructura y nube",
      "Contratos y riesgo, con mirada de abogado",
    ],
  ],
  orbitYou: ["você", "you", "usted"],
  orbitLabels: [
    ["IA", "Dados", "Integrações", "Segurança", "Nuvem", "Código"],
    ["AI", "Data", "Integrations", "Security", "Cloud", "Code"],
    ["IA", "Datos", "Integraciones", "Seguridad", "Nube", "Código"],
  ],

  // monthly support
  supportEyebrow: ["Acompanhamento", "Ongoing support", "Acompañamiento"],
  supportTitle: ["Acompanhamento técnico mensal", "Monthly technical support", "Acompañamiento técnico mensual"],
  supportLead: [
    "Um responsável técnico ao seu lado, sem contratar um time inteiro. Há quem chame de CTO fracionário: decisões de tecnologia e de IA tomadas com alguém que conhece o seu negócio.",
    "A technical lead by your side, without hiring a whole team. Some call it a fractional CTO: technology and AI decisions made with someone who knows your business.",
    "Un responsable técnico a su lado, sin contratar un equipo entero. Algunos lo llaman CTO fraccional: decisiones de tecnología e IA tomadas con alguien que conoce su negocio.",
  ],
  supportDescription: [
    "Acompanhamento técnico mensal para pequenas e médias empresas e escritórios: decisões de tecnologia e de IA com um responsável que conhece o negócio.",
    "Monthly technical support for small and mid-sized companies and firms: technology and AI decisions with a lead who knows the business.",
    "Acompañamiento técnico mensual para pequeñas y medianas empresas y despachos: decisiones de tecnología e IA con un responsable que conoce el negocio.",
  ],
  supportItems: [
    [
      "Conversa fixa, semanal ou quinzenal",
      "Decisões sobre ferramentas, fornecedores e IA",
      "Contas, acessos e dados em ordem",
      "Pequenas melhorias contínuas",
      "Um plano escrito para os próximos meses",
    ],
    [
      "A fixed weekly or biweekly conversation",
      "Decisions on tools, vendors and AI",
      "Accounts, access and data in order",
      "Small continuous improvements",
      "A written plan for the coming months",
    ],
    [
      "Conversación fija, semanal o quincenal",
      "Decisiones sobre herramientas, proveedores e IA",
      "Cuentas, accesos y datos en orden",
      "Pequeñas mejoras continuas",
      "Un plan escrito para los próximos meses",
    ],
  ],
  supportFor: ["Para quem", "Who it is for", "Para quién"],
  supportHow: ["Como começa", "How it starts", "Cómo empieza"],
  supportSteps: [
    [
      "Uma conversa para entender o negócio e o que mais incomoda hoje.",
      "Um retrato escrito: sistemas, contas, dados, riscos e prioridades.",
      "Um combinado simples de frequência e canal, revisto a cada três meses.",
    ],
    [
      "A conversation to understand the business and what bothers you most today.",
      "A written picture: systems, accounts, data, risks and priorities.",
      "A simple agreement on frequency and channel, reviewed every three months.",
    ],
    [
      "Una conversación para entender el negocio y lo que más molesta hoy.",
      "Un retrato escrito: sistemas, cuentas, datos, riesgos y prioridades.",
      "Un acuerdo simple de frecuencia y canal, revisado cada tres meses.",
    ],
  ],
  supportCta: ["Ver como funciona", "See how it works", "Ver cómo funciona"],

  // projects
  projectsTitle: ["Projetos que construí", "Projects I built", "Proyectos que construí"],
  projectsLead: [
    "Produtos meus, no ar, feitos do mesmo jeito que trabalho para clientes.",
    "My own products, live, made the same way I work for clients.",
    "Productos míos, en línea, hechos del mismo modo que trabajo para clientes.",
  ],
  visit: ["Visitar", "Visit", "Visitar"],

  // products (D-039, D-042)
  navProducts: ["Produtos", "Products", "Productos"],
  productsTitle: ["Produtos", "Products", "Productos"],
  productsLead: [
    "Ferramentas minhas para quem trabalha com IA, cada uma com a sua página.",
    "My own tools for people who work with AI, each with its own page.",
    "Herramientas mías para quien trabaja con IA, cada una con su página.",
  ],
  productsDescription: [
    "Ferramentas de IA e tecnologia criadas por Rodney Rinaldi, cada uma com a sua página oficial.",
    "AI and technology tools built by Rodney Rinaldi, each with its official page.",
    "Herramientas de IA y tecnología creadas por Rodney Rinaldi, cada una con su página oficial.",
  ],
  productSee: ["Conhecer", "Learn more", "Conocer"],
  productHow: ["Como funciona", "How it works", "Cómo funciona"],
  productData: ["Onde ficam os seus dados", "Where your data stays", "Dónde quedan sus datos"],
  productStatus: ["Situação e preço", "Status and price", "Situación y precio"],
  productFaq: ["Perguntas frequentes", "Frequently asked questions", "Preguntas frecuentes"],
  productTalk: ["Falar sobre o produto", "Talk about the product", "Hablar sobre el producto"],
  productTalkLead: [
    "Conte o que você quer guardar e como pretende usar. Eu respondo pessoalmente.",
    "Tell me what you want to keep and how you plan to use it. I answer personally.",
    "Cuénteme qué quiere guardar y cómo piensa usarlo. Le respondo personalmente.",
  ],
  productBy: ["Um produto de Rodney Rinaldi", "A product by Rodney Rinaldi", "Un producto de Rodney Rinaldi"],
  productNavData: ["Seus dados", "Your data", "Sus datos"],
  productNavPrice: ["Preço", "Price", "Precio"],
  productNavFaq: ["Perguntas", "Questions", "Preguntas"],
  productNavContact: ["Contato", "Contact", "Contacto"],

  // notes
  notesTitle: ["Notas técnicas", "Technical notes", "Notas técnicas"],
  notesLead: [
    "Textos curtos e práticos, para decidir melhor.",
    "Short, practical texts to help you decide better.",
    "Textos cortos y prácticos, para decidir mejor.",
  ],
  notesDescription: [
    "Notas curtas sobre IA, dados e automação, escritas para quem decide e não para quem programa.",
    "Short notes on AI, data and automation, written for people who decide, not for people who code.",
    "Notas cortas sobre IA, datos y automatización, escritas para quien decide y no para quien programa.",
  ],
  read: ["Ler", "Read", "Leer"],
  seeChallenge: ["Ver o desafio", "See the challenge", "Ver el desafío"],
  askAboutThis: ["Perguntar sobre isso", "Ask about this", "Preguntar sobre esto"],

  // estimator
  estEyebrow: ["Ferramenta", "Tool", "Herramienta"],
  estTitle: ["Quanto tempo a automação devolve?", "How much time does automation give back?", "¿Cuánto tiempo devuelve la automatización?"],
  estShort: ["Estimador de automação", "Automation estimator", "Estimador de automatización"],
  estLead: [
    "Escolha uma tarefa repetitiva e preencha os números. A conta roda no seu navegador: nada do que você digita sai daqui.",
    "Pick a repetitive task and fill in the numbers. The math runs in your browser: nothing you type leaves this page.",
    "Elija una tarea repetitiva y complete los números. El cálculo se hace en su navegador: nada de lo que escribe sale de aquí.",
  ],
  estDescription: [
    "Estimador de automação: quantas horas e quanto custo uma tarefa repetitiva consome e quanto a automação devolve. Calcula no navegador.",
    "Automation estimator: how many hours and how much cost a repetitive task takes and how much automation gives back. Runs in the browser.",
    "Estimador de automatización: cuántas horas y cuánto costo consume una tarea repetitiva y cuánto devuelve la automatización. Calcula en el navegador.",
  ],
  estPeople: ["Pessoas que fazem a tarefa", "People who do the task", "Personas que hacen la tarea"],
  estMinutes: ["Minutos cada vez", "Minutes each time", "Minutos cada vez"],
  estTimes: ["Vezes por semana, por pessoa", "Times per week, per person", "Veces por semana, por persona"],
  estCost: ["Custo da hora (R$)", "Hourly cost (R$)", "Costo por hora (R$)"],
  estShare: ["Quanto dá para automatizar", "How much can be automated", "Cuánto se puede automatizar"],
  estHoursMonth: ["horas por mês", "hours per month", "horas al mes"],
  estPerMonth: ["por mês", "per month", "al mes"],
  estHoursYear: ["horas por ano", "hours per year", "horas al año"],
  estNote: [
    "Estimativa simples, para conversar. Não substitui o diagnóstico.",
    "A simple estimate, to start the conversation. It does not replace a diagnosis.",
    "Una estimación simple, para conversar. No reemplaza el diagnóstico.",
  ],
  estCta: ["Conversar sobre essa tarefa", "Talk about this task", "Conversar sobre esta tarea"],
  estOpen: ["Abrir o estimador", "Open the estimator", "Abrir el estimador"],

  // about
  aboutTitle: ["Sou Rodney Rinaldi", "I am Rodney Rinaldi", "Soy Rodney Rinaldi"],
  aboutP1: [
    "Trabalho com tecnologia há décadas. Vi a passagem do cliente-servidor para a web, da web para a nuvem e, agora, da nuvem para a inteligência artificial. Cada mudança trouxe a mesma pergunta das empresas: o que disso resolve o meu problema?",
    "I have worked with technology for decades. I saw the move from client-server to the web, from the web to the cloud and now from the cloud to artificial intelligence. Every shift brought the same question from companies: which part of this solves my problem?",
    "Trabajo con tecnología desde hace décadas. Vi el paso del cliente-servidor a la web, de la web a la nube y, ahora, de la nube a la inteligencia artificial. Cada cambio trajo la misma pregunta de las empresas: ¿qué de esto resuelve mi problema?",
  ],
  aboutP2: [
    "Hoje construo com IA todos os dias, nos meus produtos e nos dos clientes. Também sou advogado, e isso pesa: leio contrato, risco e dados pessoais com o mesmo cuidado com que leio código.",
    "Today I build with AI every day, in my products and in my clients'. I am also a lawyer, and that matters: I read contracts, risk and personal data with the same care I read code.",
    "Hoy construyo con IA todos los días, en mis productos y en los de mis clientes. También soy abogado, y eso pesa: leo contratos, riesgos y datos personales con el mismo cuidado con que leo código.",
  ],
  aboutLegal: ["Para assuntos jurídicos, o endereço é o", "For legal matters, the address is", "Para asuntos jurídicos, la dirección es"],
  aboutFacts: [
    ["IA aplicada · agentes · RAG · MCP", "Next.js · TypeScript · nuvem", "São Paulo, atendimento remoto"],
    ["Applied AI · agents · RAG · MCP", "Next.js · TypeScript · cloud", "São Paulo, remote work"],
    ["IA aplicada · agentes · RAG · MCP", "Next.js · TypeScript · nube", "São Paulo, atención remota"],
  ],
  aboutDescription: [
    "Rodney Rinaldi, desenvolvedor: décadas de tecnologia, IA aplicada no dia a dia e o olhar de advogado sobre contrato, risco e dados pessoais.",
    "Rodney Rinaldi, developer: decades of technology, applied AI every day and a lawyer's eye on contracts, risk and personal data.",
    "Rodney Rinaldi, desarrollador: décadas de tecnología, IA aplicada a diario y la mirada de abogado sobre contratos, riesgo y datos personales.",
  ],
  aboutButton: ["Mais sobre mim", "More about me", "Más sobre mí"],
  aboutHow: ["Como trabalho com você", "How I work with you", "Cómo trabajo con usted"],
  aboutHowList: [
    [
      "Explico as opções em linguagem simples e você decide.",
      "Digo o que não vale a pena fazer, mesmo quando seria mais trabalho para mim.",
      "Deixo tudo documentado e em nome da sua empresa: contas, código e acessos.",
    ],
    [
      "I explain the options in plain language and you decide.",
      "I tell you what is not worth doing, even when it would mean more work for me.",
      "I leave everything documented and in your company's name: accounts, code and access.",
    ],
    [
      "Le explico las opciones en lenguaje simple y usted decide.",
      "Le digo lo que no vale la pena hacer, aunque signifique más trabajo para mí.",
      "Dejo todo documentado y a nombre de su empresa: cuentas, código y accesos.",
    ],
  ],
  aboutDraft: [
    "Texto provisório, a revisar com o conteúdo do site atual.",
    "Provisional text, to be reviewed against the current site.",
    "Texto provisional, a revisar con el contenido del sitio actual.",
  ],

  // help and contact
  helpEyebrow: ["Contato", "Contact", "Contacto"],
  helpLead: [
    "Conte em poucas linhas o que está acontecendo. Eu respondo pessoalmente.",
    "Tell me in a few lines what is happening. I answer personally.",
    "Cuénteme en pocas líneas lo que está pasando. Respondo personalmente.",
  ],
  helpDescription: [
    "WhatsApp, e-mail, telefone ou uma mensagem por aqui. Eu respondo pessoalmente.",
    "WhatsApp, email, phone or a message from here. I answer personally.",
    "WhatsApp, correo, teléfono o un mensaje desde aquí. Respondo personalmente.",
  ],
  leaveMessage: ["Deixar uma mensagem", "Leave a message", "Dejar un mensaje"],
  waTitle: ["WhatsApp", "WhatsApp", "WhatsApp"],
  waSub: ["mensagem pronta para editar", "ready message to edit", "mensaje listo para editar"],
  waMessage: [
    "Olá, Rodney. Vim pelo rodneyrinaldi.dev.br e gostaria de conversar sobre um projeto.",
    "Hello, Rodney. I found you through rodneyrinaldi.dev.br and would like to talk about a project.",
    "Hola, Rodney. Llegué por rodneyrinaldi.dev.br y me gustaría conversar sobre un proyecto.",
  ],
  mailTitle: ["E-mail", "Email", "Correo"],
  callTitle: ["Ligar", "Call", "Llamar"],
  callSub: ["dias úteis, horário comercial", "weekdays, business hours (Brazil)", "días hábiles, horario comercial (Brasil)"],
  orMessage: ["ou deixe uma mensagem", "or leave a message", "o deje un mensaje"],

  // form
  fName: ["Nome", "Name", "Nombre"],
  fEmail: ["E-mail", "Email", "Correo electrónico"],
  fPhone: ["Telefone ou WhatsApp (opcional)", "Phone or WhatsApp (optional)", "Teléfono o WhatsApp (opcional)"],
  fMessage: ["O que está acontecendo?", "What is happening?", "¿Qué está pasando?"],
  fPlaceholder: [
    "Conte o desafio em poucas linhas: o que acontece hoje e o que você gostaria que acontecesse.",
    "Describe the challenge in a few lines: what happens today and what you would like to happen.",
    "Cuente el desafío en pocas líneas: qué ocurre hoy y qué le gustaría que ocurriera.",
  ],
  fNoSecrets: [
    "Não envie senhas, chaves de acesso nem dados de clientes por aqui.",
    "Do not send passwords, access keys or client data here.",
    "No envíe contraseñas, claves de acceso ni datos de clientes por aquí.",
  ],
  fConsent: [
    "Concordo que meus dados sejam usados só para responder a esta mensagem.",
    "I agree that my data will be used only to answer this message.",
    "Acepto que mis datos se usen solo para responder a este mensaje.",
  ],
  fSeePolicy: ["Ver a política de privacidade", "See the privacy policy", "Ver la política de privacidad"],
  fTrap: ["Não preencha este campo", "Do not fill in this field", "No complete este campo"],
  fSend: ["Enviar mensagem", "Send message", "Enviar mensaje"],
  fSending: ["Enviando...", "Sending...", "Enviando..."],
  fSentTitle: ["Mensagem enviada", "Message sent", "Mensaje enviado"],
  fSentText: [
    "Recebi a sua mensagem e respondo pessoalmente, em geral no mesmo dia útil.",
    "I received your message and will answer personally, usually on the same business day.",
    "Recibí su mensaje y respondo personalmente, en general el mismo día hábil.",
  ],
  fFailedA: ["Não consegui enviar agora. Fale comigo pelo", "I could not send it right now. Reach me on", "No pude enviarlo ahora. Escríbame por"],
  fFailedB: ["ou pelo e-mail", "or by email at", "o por correo a"],
  errName: ["Escreva o seu nome.", "Please write your name.", "Escriba su nombre."],
  errEmail: ["Confira o e-mail.", "Please check the email.", "Revise el correo."],
  errPhone: ["Confira o telefone ou deixe em branco.", "Please check the phone or leave it blank.", "Revise el teléfono o déjelo en blanco."],
  errShort: ["Conte um pouco mais, em algumas palavras.", "Tell me a little more, in a few words.", "Cuénteme un poco más, en algunas palabras."],
  errLong: [
    "A mensagem ficou longa demais; resuma um pouco.",
    "The message is too long; please shorten it.",
    "El mensaje quedó demasiado largo; resúmalo un poco.",
  ],
  errConsent: ["Marque a concordância para enviar.", "Please tick the consent box to send.", "Marque la aceptación para enviar."],

  // after sending without JavaScript
  sentPageTitle: ["Mensagem enviada", "Message sent", "Mensaje enviado"],
  errorPageTitle: ["Mensagem não enviada", "Message not sent", "Mensaje no enviado"],
  errorPageHeading: ["Não consegui enviar a mensagem", "I could not send the message", "No pude enviar el mensaje"],
  errorPageText: [
    "Confira os campos e tente de novo, ou fale comigo direto pelo WhatsApp ou pelo e-mail.",
    "Check the fields and try again, or reach me directly on WhatsApp or by email.",
    "Revise los campos e intente de nuevo, o escríbame directamente por WhatsApp o por correo.",
  ],
  tryAgain: ["Tentar de novo", "Try again", "Intentar de nuevo"],
  backHome: ["Voltar ao início", "Back to home", "Volver al inicio"],

  // panels
  home: ["Início", "Home", "Inicio"],
  back: ["Voltar", "Back", "Volver"],
  close: ["Fechar", "Close", "Cerrar"],
  previous: ["Anterior", "Previous", "Anterior"],
  next: ["Próxima", "Next", "Siguiente"],
  youAreHere: ["Você está em", "You are here", "Usted está en"],
  prevNext: ["Anterior e próxima", "Previous and next", "Anterior y siguiente"],

  // footer
  footerAbout: [
    "IA aplicada e desenvolvimento sob medida para pequenas e médias empresas e escritórios. Uma pessoa responde por tudo.",
    "Applied AI and custom software for small and mid-sized companies and firms. One person answers for everything.",
    "IA aplicada y desarrollo a medida para pequeñas y medianas empresas y despachos. Una sola persona responde por todo.",
  ],
  footerContact: ["Contato", "Contact", "Contacto"],
  footerSite: ["Neste site", "On this site", "En este sitio"],
  footerOther: ["Outros sites", "Other sites", "Otros sitios"],
  advLink: ["advocacia", "law practice", "abogacía"],
  comLink: ["cartão pessoal", "personal card", "tarjeta personal"],
  legal: ["Sem rastreadores. Sem cookies.", "No trackers. No cookies.", "Sin rastreadores. Sin cookies."],

  // privacy
  privacy: ["Privacidade", "Privacy", "Privacidad"],
  privacyDescription: [
    "O que este site guarda (quase nada) e o que não guarda: sem rastreadores, sem cookies, formulário que só envia e-mail.",
    "What this site keeps (almost nothing) and what it does not: no trackers, no cookies, a form that only sends an email.",
    "Lo que este sitio guarda (casi nada) y lo que no: sin rastreadores, sin cookies, un formulario que solo envía un correo.",
  ],
  privacyBlocks: [
    [
      ["Quem cuida dos dados", "Rodney Rinaldi, responsável por este site. Dúvidas e pedidos sobre os seus dados:"],
      [
        "O que o site não faz",
        "Não usa rastreadores, pixels, cookies nem fontes ou scripts de terceiros. Nada do que você faz aqui é enviado a outras empresas.",
      ],
      [
        "Formulário de contato",
        "A mensagem vira um e-mail para mim, enviado por um serviço de e-mail transacional. Nada fica guardado no site e o conteúdo não vai para registros. Uso os seus dados só para responder.",
      ],
      ["Estimador de automação", "A conta roda no seu navegador. Os números que você digita não saem do aparelho."],
      [
        "Contagem de acessos",
        "Conto quantas vezes cada página é aberta, de forma anônima: endereço da página, data, celular ou computador e o site de onde você veio. Sem IP, sem cookie e sem identificador.",
      ],
      ["Tema e idioma", "A escolha de tema claro ou escuro fica guardada só no seu navegador. O idioma vem do endereço da página."],
    ],
    [
      ["Who looks after the data", "Rodney Rinaldi, responsible for this site. Questions and requests about your data:"],
      ["What the site does not do", "It uses no trackers, pixels, cookies, or third-party fonts or scripts. Nothing you do here is sent to other companies."],
      [
        "Contact form",
        "Your message becomes an email to me, sent through a transactional email service. Nothing is stored on the site and the content does not go into logs. I use your data only to answer.",
      ],
      ["Automation estimator", "The math runs in your browser. The numbers you type never leave your device."],
      [
        "Visit counting",
        "I count how many times each page is opened, anonymously: page address, date, phone or computer, and the site you came from. No IP, no cookie and no identifier.",
      ],
      ["Theme and language", "Your light or dark theme choice is kept only in your browser. The language comes from the page address."],
    ],
    [
      ["Quién cuida los datos", "Rodney Rinaldi, responsable de este sitio. Dudas y pedidos sobre sus datos:"],
      [
        "Lo que el sitio no hace",
        "No usa rastreadores, píxeles, cookies ni fuentes o scripts de terceros. Nada de lo que hace aquí se envía a otras empresas.",
      ],
      [
        "Formulario de contacto",
        "Su mensaje se convierte en un correo para mí, enviado por un servicio de correo transaccional. Nada queda guardado en el sitio y el contenido no va a registros. Uso sus datos solo para responder.",
      ],
      ["Estimador de automatización", "El cálculo se hace en su navegador. Los números que escribe no salen de su dispositivo."],
      [
        "Conteo de visitas",
        "Cuento cuántas veces se abre cada página, de forma anónima: dirección de la página, fecha, móvil o computadora y el sitio del que vino. Sin IP, sin cookie y sin identificador.",
      ],
      ["Tema e idioma", "Su elección de tema claro u oscuro queda guardada solo en su navegador. El idioma viene de la dirección de la página."],
    ],
  ],
  privacyUpdated: ["Atualizada em dezembro de 2026.", "Updated in December 2026.", "Actualizada en diciembre de 2026."],

  // 404
  notFoundEyebrow: ["Erro 404", "Error 404", "Error 404"],
  notFoundTitle: ["Esta página não existe", "This page does not exist", "Esta página no existe"],
  notFoundText: [
    "O endereço pode ter mudado ou ter sido digitado com algum erro. Os caminhos abaixo levam ao que existe.",
    "The address may have changed or been mistyped. The paths below lead to what exists.",
    "La dirección puede haber cambiado o haberse escrito con algún error. Los caminos de abajo llevan a lo que existe.",
  ],
  notFoundMaybe: ["Talvez você procurasse", "Maybe you were looking for", "Quizás buscaba"],
  notFoundStart: ["Por onde começar", "Where to start", "Por dónde empezar"],
} as const satisfies Record<string, Tr<unknown>>;

export type TextKey = keyof typeof t;
