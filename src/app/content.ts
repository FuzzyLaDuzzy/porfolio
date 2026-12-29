// All site text and data lives here, so updating the portfolio
// (new project, new job, new skill) never requires touching the layout code.

export type Lang = "en" | "pt";

// Files in public/ with the site's prefix (/porfolio on GitHub Pages, none locally): next/image,
// <video> and plain links don't add it themselves. See next.config.ts.
export const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;

export const links = {
  email: "silvaflavio820@gmail.com",
  github: "https://github.com/FuzzyLaDuzzy",
  githubUsername: "FuzzyLaDuzzy",
  linkedin: "https://www.linkedin.com/in/flávio-alex-silva/",
  cv: asset("/cv.pdf"),
  jobradar: "https://github.com/FuzzyLaDuzzy/jobradar",
  jobradarInstall: "https://github.com/FuzzyLaDuzzy/jobradar/releases/latest",
  // JobRadar itself, running in the browser with made-up jobs (built from the jobradar repo: demo/build.py)
  jobradarDemo: asset("/jobradar-demo/"),
  dqvouch: "https://github.com/FuzzyLaDuzzy/dqvouch",
  // dqvouch's interface in the browser, replaying a recorded run of its fictional example (built from the dqvouch repo: demo/build.py)
  dqvouchDemo: asset("/dqvouch-demo/"),
  dqvouchInstall: "https://pypi.org/project/dqvouch/",
  courtside: "https://github.com/FuzzyLaDuzzy/courtside",
  courtsideLive: "https://courtside-ik18.onrender.com/", // Render's free plan: the first visit can take a few seconds
};

export const text = {
  en: {
    nav: {
      about: "About",
      skills: "Skills",
      projects: "Projects",
      education: "Education",
      contacts: "Contact",
    },
    switchLang: "PT",
    switchLangLabel: "Mudar para Português",
    switchTheme: "Switch between light and dark",
    menu: "Open menu",
    closeMenu: "Close menu",
    name: "Flávio Silva",
    titles: ["Software Engineer", "Python · Full-Stack", "Data & LLMs"],
    tagline:
      "Master's student in Informatics Engineering at the University of Minho.",
    openToWork: "Open to junior roles · Braga",
    downloadResume: "Download CV",
    contactMe: "Get in touch",
    aboutTitle: "About Me",
    aboutMe: [
      "I'm a Master's student in Informatics Engineering at the University of Minho in Braga, Portugal, finishing my thesis on a framework in which LLMs propose data quality checks that are validated before they are used — now an open-source tool, dqvouch.",
      "Lately I built JobRadar, an open-source job finder for Portugal that runs on Windows, macOS, Linux and Android, and Courtside, a basketball stats app that works offline on desktop and phone. I enjoy working across the stack — from C to Python, Vue.js, React Native and Node.js — and shipping what I build, with CI, installers, Docker and Kubernetes.",
      "I'm looking for a junior role or a professional internship in the Braga area.",
    ],
    skillsTitle: "Skills",
    skillGroups: {
      languages: "Languages",
      frameworks: "Frameworks & Libraries",
      tools: "Databases & Tools",
    },
    projectsTitle: "Projects",
    seeCode: "See code",
    tryDemo: "Try it live",
    install: "Install",
    readMore: "Read more",
    readLess: "Read less",
    inProgress: "In progress",
    moreProjects: "More university projects",
    enlarge: "Enlarge video",
    closeVideo: "Back to the page",
    allProjects: "All",
    filterLabel: "Show projects by technology",
    stats: {
      sites: "job sites", tests: "automated tests", platforms: "platforms", seconds: "seconds per search",
      found: "of the engineers' tests found", databases: "databases", stages: "stages, from context to verdict",
    },
    educationTitle: "Education",
    bachelors: "Bachelor's Degree in Informatics Engineering",
    masters: "Master's Degree in Informatics Engineering",
    present: "Present",
    contactsTitle: "Contact",
    contactHeadline: "Let's work together",
    contactIntro:
      "The best way to reach me is by email — I usually reply within a day.",
    copy: "Copy",
    copied: "Copied!",
    copyLink: "Copy the link to this project",
    rights: "All rights reserved.",
    backToTop: "Back to top",
    projects: {
      jobradar: {
        title: "JobRadar · Job Finder for Portugal",
        summary: "Finds jobs in Portugal on 30+ sites and scores each one against your profile.",
        points: [
          "Optional AI explains each score and writes cover letters",
          "One Python codebase for Windows, macOS, Linux and Android",
          "Every release installed and tested by GitHub Actions",
        ],
        desc: [
          "Finds jobs at any level, from internships to senior and lead roles, on 30+ job boards and company careers sites at once, keeps the ones that fit your area, the roles you're after and your level, and scores each one against your profile. It also watches the careers pages of companies with no job board and tells you when a new job title appears.",
          "Optional AI (Gemini or Claude) explains each score and powers Bliss, an assistant you can talk to, with a voice, that answers questions about your search and writes cover letters, application messages and follow-up emails; applications are tracked through interview, offer or rejection.",
          "Python, FastAPI and SQLite with a Vue 3 interface. Ships as a Windows installer, one-line installers for macOS and Linux, and an Android app that runs the same Python code on the phone — every release is installed and tested on an emulator and on Windows by GitHub Actions.",
        ],
      },
      dqvouch: {
        title: "dqvouch · LLM Data Quality Tests · MSc Thesis",
        summary: "An open-source tool where an LLM proposes data quality tests and a person confirms them.",
        points: [
          "The model never writes SQL: code validates every proposal",
          "Confirmed tests keep running, with alerts when one fails",
          "Released on PyPI and evaluated on a real data pipeline",
        ],
        flow: {
          who: [["Model", "proposes"], ["Code", "checks"], ["A person", "decides"]],
          stages: [
            ["Context", "Reads the tables, comments and SQL"],
            ["Dimensions", "Proposes what to check, and on which columns"],
            ["Profiling", "Measures the data with read-only queries"],
            ["SQL guarantees", "Lists what the SQL of each table guarantees"],
            ["Proposed tests", "Proposes tests, and code validates each one"],
            ["Review", "Confirms, edits or excludes each test"],
            ["Results", "Runs only the confirmed tests"],
          ],
        },
        desc: [
          "The model (Gemini, or a local one through Ollama) works from what the pipeline already says about each table: its schema, column comments, the SQL that builds it and its lineage. It never writes SQL: code checks every proposal against the schema and the data, and turns the confirmed tests into read-only queries on PostgreSQL or ClickHouse, run on demand, on a schedule or from cron and CI.",
          "Python and FastAPI with a Vue 3 interface. On a real data pipeline, with the rules it reads from the SQL, it found two thirds of the tests its data engineers had written.",
        ],
      },
      courtside: {
        title: "Courtside · Basketball Stats App",
        summary: "Live scores, shot charts and standings, in the browser or as an app.",
        points: [
          "Playoff odds from 10,000 simulated seasons",
          "Pages already opened keep working offline",
          "Built with an AI coding agent from my spec and reviews",
        ],
        desc: [
          "Live scores, box scores, shot charts, standings and player stats. One codebase runs in the browser, installs as an app on desktop and phone (Android through Capacitor) and keeps working offline for pages already opened.",
          "Simulations that run on the device: playoff odds from 10,000 simulated seasons, checked by replaying last season through the same model (accuracy, Brier score), a possession-by-possession matchup sim and the draft lottery. Optional free AI (Gemini or Groq) writes game recaps from the app's own data only.",
          "Python and FastAPI with a Vue 3 and TypeScript interface, deployed with Docker. Built with an AI coding agent from my spec, product decisions and reviews; tested with pytest, Vitest and Playwright on desktop and phone.",
        ],
      },
      f3m: {
        title: "F3M · Medication Care App",
        summary: "Helps patients with mild to moderate dementia manage their medication.",
        points: [
          "My part: the REST API and the database",
          "Family members can follow and help with the schedules",
          "University project, in React Native and Node.js",
        ],
        desc: [
          "Mobile app built for a university course project to help patients with mild to moderate dementia manage their medication.",
          "Includes a caregiver support system so family members can track and help with medication schedules.",
          "React Native (Expo) app on a Node.js/Express/TypeScript backend with PostgreSQL and Prisma. My part: the REST API and the database — schedules, prescriptions, pill reminders, alarms and notifications.",
        ],
      },
      picturas: {
        title: "PictuRAS · Image Editor",
        summary: "Web application to edit and showcase images, with filters applied in the browser.",
        points: [
          "My part: the project screens in Vue.js — home, trash, multi-image upload with drag-and-drop ordering, and mobile menus",
          "Frontend, backend API and email with Mailhog",
          "Deployed on Kubernetes with Minikube and Helm",
        ],
      },
      li3: {
        title: "Data Reader & Organizer",
        summary: "Program that stores and organizes large datasets and runs a list of user-provided queries from a file.",
        points: [
          "Data is stored and indexed with hash tables and structs for fast lookups.",
          "Includes an interface that displays the results of each query.",
        ],
      },
      cloud: {
        title: "JobRadar on Azure · Infrastructure as Code",
        summary: "JobRadar on Microsoft Azure, with all of its infrastructure in Terraform.",
        points: [
          "Container Apps behind a Microsoft login, for my account only",
          "The twice-daily search runs as a scheduled job",
          "API keys in Key Vault, read with a managed identity",
        ],
        desc: [
          "Putting JobRadar on Microsoft Azure with all of its infrastructure written in Terraform: the app in Azure Container Apps behind its own sign-in, the twice-daily search as a scheduled job, secrets in Key Vault and logs in Log Analytics.",
          "The app reads its API keys from Key Vault with a managed identity, and an alert emails me when the scheduled search fails. Next: GitHub Actions to check and deploy every change.",
        ],
      },
      so: {
        title: "Client/Server Task System",
        summary: "Client/server system built with pipes and forks that receives requests from multiple clients.",
        points: [
          "Runs one or more programs concurrently and reports whether each is scheduled or completed.",
          'Uses my own implementation of "mysystem", written from scratch with fork and exec.',
        ],
      },
    },
  },
  pt: {
    nav: {
      about: "Sobre",
      skills: "Competências",
      projects: "Projetos",
      education: "Educação",
      contacts: "Contacto",
    },
    switchLang: "EN",
    switchTheme: "Mudar entre claro e escuro",
    switchLangLabel: "Switch to English",
    menu: "Abrir menu",
    closeMenu: "Fechar menu",
    name: "Flávio Silva",
    titles: ["Engenheiro de Software", "Python · Full-Stack", "Dados e LLMs"],
    tagline:
      "Estudante de Mestrado em Engenharia Informática na Universidade do Minho.",
    openToWork: "Disponível para vagas júnior · Braga",
    downloadResume: "Descarregar CV",
    contactMe: "Entrar em contacto",
    aboutTitle: "Sobre Mim",
    aboutMe: [
      "Sou estudante de Mestrado em Engenharia Informática na Universidade do Minho, em Braga, e estou a terminar a minha tese sobre uma framework em que LLMs propõem verificações de qualidade de dados que são validadas antes de serem usadas — hoje uma ferramenta open source, o dqvouch.",
      "Recentemente criei o JobRadar, uma aplicação de código aberto para procurar emprego em Portugal, que corre em Windows, macOS, Linux e Android, e o Courtside, uma app de estatísticas de basquetebol que funciona offline no computador e no telemóvel. Gosto de trabalhar em todas as camadas — de C a Python, Vue.js, React Native e Node.js — e de pôr o que faço nas mãos de quem o usa, com CI, instaladores, Docker e Kubernetes.",
      "Procuro uma vaga júnior ou um estágio profissional na zona de Braga.",
    ],
    skillsTitle: "Competências",
    skillGroups: {
      languages: "Linguagens",
      frameworks: "Frameworks e Bibliotecas",
      tools: "Bases de Dados e Ferramentas",
    },
    projectsTitle: "Projetos",
    seeCode: "Ver código",
    tryDemo: "Experimentar",
    install: "Instalar",
    readMore: "Ler mais",
    readLess: "Ler menos",
    inProgress: "Em curso",
    moreProjects: "Mais projetos da universidade",
    enlarge: "Ampliar vídeo",
    closeVideo: "Voltar à página",
    allProjects: "Todos",
    filterLabel: "Mostrar projetos por tecnologia",
    stats: {
      sites: "sites de emprego", tests: "testes automáticos", platforms: "plataformas", seconds: "segundos por pesquisa",
      found: "dos testes dos engenheiros encontrados", databases: "bases de dados", stages: "etapas, do contexto ao veredicto",
    },
    educationTitle: "Educação",
    bachelors: "Licenciatura em Engenharia Informática",
    masters: "Mestrado em Engenharia Informática",
    present: "Presente",
    contactsTitle: "Contacto",
    contactHeadline: "Vamos trabalhar juntos",
    contactIntro:
      "A melhor forma de me contactar é por email — normalmente respondo em menos de um dia.",
    copy: "Copiar",
    copied: "Copiado!",
    copyLink: "Copiar o link deste projeto",
    rights: "Todos os direitos reservados.",
    backToTop: "Voltar ao topo",
    projects: {
      jobradar: {
        title: "JobRadar · Procura de Emprego em Portugal",
        summary: "Procura vagas em Portugal em mais de 30 sites e dá uma pontuação a cada uma face ao teu perfil.",
        points: [
          "A IA opcional explica cada pontuação e escreve cartas de apresentação",
          "O mesmo código Python em Windows, macOS, Linux e Android",
          "Cada versão é instalada e testada pelo GitHub Actions",
        ],
        desc: [
          "Procura vagas de qualquer nível, do estágio a cargos sénior e de liderança, em mais de 30 sites de emprego e páginas de carreiras ao mesmo tempo, guarda as que encaixam na tua zona, nas funções que procuras e no teu nível e dá a cada uma uma pontuação face ao teu perfil. Também vigia as páginas de carreiras de empresas sem plataforma de vagas e avisa quando aparece o título de uma vaga nova.",
          "Com IA opcional (Gemini ou Claude), explica cada pontuação e dá vida ao Bliss, um assistente com quem falas, com voz, que responde sobre a tua procura e escreve cartas de apresentação, mensagens de candidatura e emails de seguimento; acompanha as candidaturas até à entrevista, oferta ou rejeição.",
          "Python, FastAPI e SQLite com interface em Vue 3. Tem instalador para Windows, instaladores de uma linha para macOS e Linux e uma app Android que corre o mesmo código Python no telemóvel — cada versão é instalada e testada num emulador e em Windows pelo GitHub Actions.",
        ],
      },
      dqvouch: {
        title: "dqvouch · Testes de Qualidade de Dados com LLMs · Tese de Mestrado",
        summary: "Uma ferramenta open source em que um LLM propõe testes de qualidade de dados e uma pessoa os confirma.",
        points: [
          "O modelo nunca escreve SQL: o código valida cada proposta",
          "Os testes confirmados continuam a correr, com alertas quando um falha",
          "Publicada no PyPI e avaliada num pipeline de dados real",
        ],
        flow: {
          who: [["O modelo", "propõe"], ["O código", "verifica"], ["Uma pessoa", "decide"]],
          stages: [
            ["Contexto", "Lê as tabelas, os comentários e o SQL"],
            ["Dimensões", "Propõe o que verificar e em que colunas"],
            ["Perfil dos dados", "Mede os dados com consultas só de leitura"],
            ["Garantias do SQL", "Lista o que o SQL de cada tabela garante"],
            ["Testes propostos", "Propõe testes, e o código valida cada um"],
            ["Revisão", "Confirma, edita ou exclui cada teste"],
            ["Resultados", "Corre só os testes confirmados"],
          ],
        },
        desc: [
          "O modelo (Gemini, ou um modelo local através do Ollama) parte do que o pipeline já diz sobre cada tabela: o esquema, os comentários das colunas, o SQL que a constrói e a sua linhagem. Nunca escreve SQL: o código verifica cada proposta com o esquema e os dados, e transforma os testes confirmados em consultas só de leitura em PostgreSQL ou ClickHouse, a pedido, com agendamento ou a partir do cron e da CI.",
          "Python e FastAPI com interface em Vue 3. Num pipeline de dados real, com as regras que lê do SQL, encontrou dois terços dos testes escritos pelos seus engenheiros de dados.",
        ],
      },
      courtside: {
        title: "Courtside · App de Estatísticas de Basquetebol",
        summary: "Resultados ao vivo, mapas de lançamentos e classificações, no browser ou como app.",
        points: [
          "Probabilidades dos playoffs com 10 000 épocas simuladas",
          "As páginas já abertas continuam a funcionar offline",
          "Feita com um agente de IA a partir da minha especificação e revisões",
        ],
        desc: [
          "Resultados ao vivo, boxscores, mapas de lançamentos, classificações e estatísticas dos jogadores. O mesmo código corre no browser, instala-se como app no computador e no telemóvel (Android com Capacitor) e continua a funcionar offline nas páginas já abertas.",
          "Simulações que correm no próprio aparelho: probabilidades dos playoffs a partir de 10 000 épocas simuladas, verificadas a repetir a época passada com o mesmo modelo (acerto e Brier score), um simulador de jogos posse a posse e o sorteio do draft. A IA opcional e gratuita (Gemini ou Groq) escreve resumos dos jogos só com os dados da própria app.",
          "Python e FastAPI com interface em Vue 3 e TypeScript, com deploy em Docker. Feita com um agente de programação com IA a partir da minha especificação, das minhas decisões de produto e das minhas revisões; testada com pytest, Vitest e Playwright no computador e no telemóvel.",
        ],
      },
      f3m: {
        title: "F3M · App de Gestão de Medicação",
        summary: "Ajuda pacientes com demência leve a moderada a gerir a sua medicação.",
        points: [
          "A minha parte: a API REST e a base de dados",
          "Os familiares acompanham e ajudam com os horários",
          "Projeto universitário, em React Native e Node.js",
        ],
        desc: [
          "Aplicação móvel desenvolvida num projeto universitário para ajudar pacientes com demência leve a moderada a gerir a sua medicação.",
          "Inclui um sistema de apoio a cuidadores, permitindo que familiares acompanhem e ajudem na gestão dos horários de medicação.",
          "App em React Native (Expo) sobre um backend em Node.js/Express/TypeScript com PostgreSQL e Prisma. A minha parte: a API REST e a base de dados — horários, receitas, lembretes dos comprimidos, alarmes e notificações.",
        ],
      },
      picturas: {
        title: "PictuRAS · Editor de Imagens",
        summary: "Aplicação web para editar e exibir imagens, com filtros aplicados no browser.",
        points: [
          "A minha parte: os ecrãs de projetos em Vue.js — página inicial, lixo, envio de várias imagens com ordenação por arrastar, e menus no telemóvel",
          "Frontend, API de backend e email com Mailhog",
          "Deploy em Kubernetes com Minikube e Helm",
        ],
      },
      li3: {
        title: "Leitor e Organizador de Dados",
        summary: "Programa que armazena e organiza grandes volumes de dados e executa uma lista de consultas fornecidas num ficheiro.",
        points: [
          "Os dados são guardados e indexados com tabelas de hash e structs para pesquisas rápidas.",
          "Inclui uma interface que apresenta os resultados de cada consulta.",
        ],
      },
      cloud: {
        title: "JobRadar na Azure · Infraestrutura como Código",
        summary: "O JobRadar na Microsoft Azure, com toda a infraestrutura em Terraform.",
        points: [
          "Container Apps atrás de um login Microsoft, só para a minha conta",
          "A procura duas vezes por dia corre como tarefa agendada",
          "Chaves de API no Key Vault, lidas com uma identidade gerida",
        ],
        desc: [
          "A pôr o JobRadar na Microsoft Azure com toda a infraestrutura escrita em Terraform: a app no Azure Container Apps atrás de um login próprio, a procura duas vezes por dia como tarefa agendada, os segredos no Key Vault e os registos no Log Analytics.",
          "A app lê as chaves de API no Key Vault com uma identidade gerida, e um alerta avisa-me por email quando a procura agendada falha. A seguir: GitHub Actions para verificar e publicar cada alteração.",
        ],
      },
      so: {
        title: "Sistema Cliente/Servidor de Tarefas",
        summary: "Sistema cliente/servidor construído com pipes e forks que recebe pedidos de vários clientes.",
        points: [
          "Executa um ou mais programas em concorrência e indica se cada um está agendado ou concluído.",
          'Usa a minha própria implementação do "mysystem", escrita de raiz com fork e exec.',
        ],
      },
    },
  },
} as const;

// mono: white logo that gets inverted when the pill turns white on hover. Several icons show side by side
export type Skill = { name: string; icon?: string | string[]; mono?: boolean; link: string };

export const skills: Record<"languages" | "frameworks" | "tools", Skill[]> = {
  languages: [
    { name: "C", icon: "/C.png", link: "https://en.wikipedia.org/wiki/C_(programming_language)" },
    { name: "Python", icon: "/python.png", link: "https://www.python.org/" },
    { name: "Java", icon: "/icons/java.svg", link: "https://dev.java/" },
    { name: "JavaScript", icon: "/javascript.png", link: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
    { name: "TypeScript", icon: "/icons/typescript.svg", link: "https://www.typescriptlang.org/" },
    { name: "Haskell", icon: "/haskell.png", link: "https://www.haskell.org/" },
    { name: "SQL", icon: "/sql.svg", link: "https://en.wikipedia.org/wiki/SQL" },
  ],
  frameworks: [
    { name: "Vue.js", icon: "/vue.png", link: "https://vuejs.org/" },
    { name: "React", icon: "/icons/react.svg", link: "https://react.dev/" },
    { name: "React Native", icon: "/icons/react.svg", link: "https://reactnative.dev/" },
    { name: "Node.js", icon: "/icons/nodejs.svg", link: "https://nodejs.org/" },
    { name: "Express", icon: "/icons/express.svg", mono: true, link: "https://expressjs.com/" },
    { name: "FastAPI", icon: "/icons/fastapi.svg", link: "https://fastapi.tiangolo.com/" },
  ],
  tools: [
    { name: "PostgreSQL", icon: "/icons/postgresql.svg", link: "https://www.postgresql.org/" },
    { name: "Prisma", icon: "/icons/prisma.svg", mono: true, link: "https://www.prisma.io/" },
    { name: "Kubernetes", icon: "/icons/kubernetes.svg", link: "https://kubernetes.io/" },
    { name: "Helm", icon: "/icons/helm.svg", mono: true, link: "https://helm.sh/" },
    { name: "Git", icon: "/icons/git.svg", link: "https://git-scm.com/" },
    { name: "Linux", icon: "/icons/linux.svg", mono: true, link: "https://en.wikipedia.org/wiki/Linux" },
    { name: "SQLite", icon: "/icons/sqlite.svg", link: "https://www.sqlite.org/" },
    { name: "Docker", icon: "/icons/docker.svg", link: "https://www.docker.com/" },
    { name: "GitHub Actions", icon: "/icons/githubactions.svg", link: "https://github.com/features/actions" },
    { name: "Gemini & Claude APIs", icon: ["/icons/gemini.svg", "/icons/claude.svg"], link: "https://ai.google.dev/" },
  ],
};

// A card shows the sentence and the points; `desc`, the long text, waits under "Read more"
export type ProjectText = { title: string; summary: string; points: readonly string[]; flow?: Flow; desc?: readonly string[] };

// dqvouch's stages, drawn as a diagram (DqvouchFlow in page.tsx): who acts and what they do, then each stage
export type Flow = { who: readonly (readonly [string, string])[]; stages: readonly (readonly [string, string])[] };

export type Project = {
  // also the project's own address: …/#jobradar. Renaming one breaks the links already sent
  key: keyof (typeof text)["en"]["projects"];
  tags: readonly string[];
  github?: string;
  demo?: string; // the app itself, live in the browser
  install?: string; // where to download it
  // a demo, played while it's on screen; a project with one spans the whole row, the video beside the text
  video?: { src: string; poster: string; shape: "square" | "wide" | "phone" };
  stats?: readonly { value: number; suffix?: string; label: keyof (typeof text)["en"]["stats"] }[];
  inProgress?: boolean;
  academic?: boolean; // a smaller course project: listed compactly under the others
};

// Newest first — recruiters read top to bottom; the ones with a demo first.
export const projects: readonly Project[] = [
  {
    key: "jobradar",
    tags: ["Python", "FastAPI", "Vue.js", "SQLite", "Android", "GitHub Actions"],
    github: links.jobradar,
    demo: links.jobradarDemo,
    install: links.jobradarInstall,
    video: { src: "/projects/jobradar.mp4", poster: "/projects/jobradar-poster.jpg", shape: "wide" },
    stats: [
      { value: 30, suffix: "+", label: "sites" },
      { value: 400, suffix: "+", label: "tests" },
      { value: 4, label: "platforms" },
      { value: 19, label: "seconds" },
    ],
  },
  {
    key: "dqvouch",
    tags: ["Python", "FastAPI", "Vue.js", "LLMs", "PostgreSQL", "ClickHouse"],
    github: links.dqvouch,
    demo: links.dqvouchDemo,
    install: links.dqvouchInstall,
    video: { src: "/projects/dqvouch.mp4", poster: "/projects/dqvouch-poster.jpg", shape: "wide" },
    stats: [
      { value: 67, suffix: "%", label: "found" },
      { value: 300, suffix: "+", label: "tests" },
      { value: 2, label: "databases" },
      { value: 7, label: "stages" },
    ],
  },
  {
    key: "courtside",
    tags: ["Python", "FastAPI", "Vue.js", "TypeScript", "Android", "Docker"],
    github: links.courtside,
    demo: links.courtsideLive,
    video: { src: "/projects/courtside.mp4", poster: "/projects/courtside-poster.jpg", shape: "wide" },
  },
  {
    key: "f3m",
    tags: ["React Native", "Node.js", "TypeScript", "PostgreSQL"],
    github: "https://github.com/MartimRedondo/F3M_APP",
    video: { src: "/projects/f3m.mp4", poster: "/projects/f3m-poster.jpg", shape: "phone" },
  },
  {
    key: "picturas",
    tags: ["Vue.js", "Kubernetes", "Helm"],
    github: "https://github.com/JoaoCoelho2003/PictuRas",
    video: { src: "/projects/picturas.mp4", poster: "/projects/picturas-poster.jpg", shape: "wide" },
  },
  {
    key: "cloud",
    tags: ["Azure", "Terraform", "Docker"],
    inProgress: true,
  },
  {
    key: "li3",
    tags: ["C", "Data Structures"],
    github: "https://github.com/josevasconcelos2002/LI3-project",
    academic: true,
  },
  {
    key: "so",
    tags: ["C", "Operating Systems"],
    github: "https://github.com/FuzzyLaDuzzy/SOTP-2024",
    academic: true,
  },
];

export const education = [
  { key: "masters", from: "2024", to: null },
  { key: "bachelors", from: "2020", to: "2024" },
] as const;
