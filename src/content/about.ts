import type { Lang } from "./copy";

/* Página "Sobre mim" (/about e /pt/about). Todo o conteúdo fica aqui, em en e pt.
   A view é src/components/AboutView.tsx. */

/** Selo "Open to work" acima do título. Para esconder, troque para false. */
export const OPEN_TO_WORK = true;

/** Foto da intro (proporção 4:5). Provisória: a mesma da Home. Com null, aparece um placeholder. */
export const ABOUT_PHOTO: string | null = "/assets/photo.png";

export interface AboutTool {
  name: string;
  /** Ícone da ferramenta (sem ícone, ela não aparece na página) */
  icon?: string;
}

export interface AboutExperience {
  company: string;
  role: string;
  /** Mês/ano de início e fim ("MM/AAAA"): posicionam o período na régua */
  start: string;
  end: string;
  /** Rótulo do período no painel, ex.: "2024 — 2026" */
  period: string;
  description: string;
}

export interface MuralPhoto {
  src: string;
  alt: string;
  /** Breve descrição mostrada quando a foto é aberta em destaque (se faltar, usa o alt).
      Pode ter uma versão por idioma: { en: "…", pt: "…" } */
  caption?: string | { en: string; pt: string };
}

/* Fotos do mural: vêm da pasta public/assets/v2/mural (ver src/content/mural.ts).
   As descrições ficam em content/mural.md. Sem fotos, aparecem placeholders. */

export interface AboutCopy {
  metaTitle: string;
  metaDescription: string;
  badge: string;
  title: string;
  intro: string;
  photoAlt: string;
  toolsLabel: string;
  tools: AboutTool[];
  experienceTitle: string;
  rulerTop: string;
  rulerBottom: string;
  rulerLabel: string;
  experience: AboutExperience[];
  educationTitle: string;
  education: { title: string; detail: string }[];
  languagesTitle: string;
  languages: { name: string; level: string }[];
  beyond: string;
  /** Nome da seção para leitores de tela (o título não aparece na página) */
  muralTitle: string;
  muralLabel: string;
  muralClose: string;
  photoPlaceholder: string;
}

/* Ícones em public/assets/v2/tools. Ferramenta sem ícone fica oculta na página. */
const TOOL_ICONS = "/assets/v2/tools/";
const TOOLS: AboutTool[] = [
  { name: "Figma", icon: TOOL_ICONS + "Figma-logo.svg" },
  { name: "Figma Make" },
  { name: "Claude", icon: TOOL_ICONS + "Claude_AI_symbol.svg.webp" },
  { name: "Cursor", icon: TOOL_ICONS + "Cursor_logo.png" },
  { name: "Gemini", icon: TOOL_ICONS + "Google_Gemini_icon_2025.svg.webp" },
  { name: "NotebookLM" },
  { name: "Amplitude", icon: TOOL_ICONS + "e89c29a5eea2b96f145ca3cd9af6e2a6e37aed5b.svg" },
  { name: "Hotjar", icon: TOOL_ICONS + "hotjar.png" },
  { name: "Fullstory" },
  { name: "Google Analytics", icon: TOOL_ICONS + "google_analytics_image_logo_icon_168152.webp" },
  { name: "After Effects", icon: TOOL_ICONS + "Adobe_After_Effects_CC_icon.svg.webp" },
  { name: "Lottie", icon: TOOL_ICONS + "lottie-logo-icon-svg-download-png-4674917.webp" },
];

/** Datas comuns aos dois idiomas (empresa, início, fim e rótulo do período) */
const JOBS = [
  { company: "Bemobi Wave", start: "04/2026", end: "11/2026", period: "2026" },
  { company: "MapBiomas", start: "01/2024", end: "07/2026", period: "2024 — 2026" },
  { company: "Questrade Financial Group", start: "03/2022", end: "04/2026", period: "2022 — 2026" },
  { company: "Vizir Software Studio", start: "07/2021", end: "03/2022", period: "2021 — 2022" },
  { company: "App2Sales", start: "07/2020", end: "06/2021", period: "2020 — 2021" },
  { company: "Gerenciagram", start: "08/2018", end: "10/2019", period: "2018 — 2019" },
  { company: "App2Sales", start: "03/2017", end: "05/2018", period: "2017 — 2018" },
] as const;

const jobs = (roles: string[], descriptions: string[]): AboutExperience[] =>
  JOBS.map((j, i) => ({ ...j, role: roles[i], description: descriptions[i] }));

export const about: Record<Lang, AboutCopy> = {
  en: {
    metaTitle: "About",
    metaDescription:
      "Carolina Cajazeira (Cajá), product designer with over 9 years across fintech, B2B platforms, e-commerce and large-scale data.",
    badge: "Open to work",
    title: "Hi! I’m Carolina Cajazeira, but you can call me Cajá.",
    intro:
      "I’m a product designer, and for over 9 years I’ve worked across fintech, B2B platforms, e-commerce and large-scale data. What I like most is taking a process that depends on a specialist or a manual step and turning it into something people can do on their own. I’ve also built design systems, like the one behind MapBiomas’ data platform, used by a million people. Lately, AI has become part of how I work: I use it to research, prototype and build faster.",
    photoAlt: "Carolina Cajazeira",
    toolsLabel: "My everyday tools",
    tools: TOOLS,
    experienceTitle: "Experience",
    rulerTop: "Today",
    rulerBottom: "2017",
    rulerLabel: "Experience timeline",
    experience: jobs(
      [
        "Senior Product Designer",
        "Product Designer (project-based)",
        "Product Designer",
        "Product Designer",
        "Product Designer",
        "Product Designer",
        "UI/UX Designer",
      ],
      [
        "I led the design of an early-stage B2B Server-Driven UI product that lets telecom and utility companies in Central and Latin America create and publish widgets in their apps. It reached 3 million app users in its first month.",
        "I led the redesign of MapBiomas’ data platform, used by 1 million people in 17 countries, structured its design system and led the design of Meu MapBiomas.",
        "I automated dividend reinvestment enrollment, from two days to 8 seconds, designed the Documents area of the QuestMobile app, and governed the website’s design system.",
        "I led the concept and market research for an e-commerce MVP for Grupo JCPM, with one checkout for purchases from several physical retailers.",
        "I designed flows and prototypes for products in several industries, and led the junior designers.",
        "I designed a suite of web and mobile products, including its main Instagram profile management product.",
        "I designed interfaces and flows for web, iOS and Android apps, including Eduzz and Huggy.",
      ],
    ),
    educationTitle: "Education",
    education: [
      { title: "MBA in UX Design, Research Operations and Design Leadership", detail: "FATEC, 2023 — 2024" },
      { title: "Bachelor’s in Social Communication, Advertising", detail: "UNEF, 2016 — 2020" },
    ],
    languagesTitle: "Languages",
    languages: [
      { name: "Portuguese", level: "native" },
      { name: "English", level: "advanced" },
      { name: "Spanish", level: "basic" },
    ],
    beyond:
      "When I’m not designing, I’m in Bahia, where I live. I love cats and sports, and right now I’m discovering two new hobbies: gardening and cooking. Below is a wall of photos I took on my recent travels.",
    muralTitle: "Mural",
    muralLabel: "Photo mural. Drag, or use the arrow keys, to look around. Press Enter to open the photo in the center.",
    muralClose: "Close",
    photoPlaceholder: "Photo coming soon",
  },
  pt: {
    metaTitle: "Sobre mim",
    metaDescription:
      "Carolina Cajazeira (Cajá), product designer há mais de 9 anos em fintech, plataformas B2B, e-commerce e dados em larga escala.",
    badge: "Aberta a oportunidades",
    title: "Oi! Eu sou a Carolina Cajazeira, mas pode me chamar de Cajá.",
    intro:
      "Sou product designer e, há mais de 9 anos, trabalho com fintech, plataformas B2B, e-commerce e dados em larga escala. O que eu mais gosto é pegar um processo que depende de um especialista ou de uma etapa manual e transformar em algo que as pessoas consigam fazer sozinhas. Também construí design systems, como o da plataforma de dados do MapBiomas, usada por um milhão de pessoas. Nos últimos tempos, a IA virou parte do meu jeito de trabalhar: uso para pesquisar, prototipar e construir mais rápido.",
    photoAlt: "Carolina Cajazeira",
    toolsLabel: "Ferramentas do dia a dia",
    tools: TOOLS,
    experienceTitle: "Experiência",
    rulerTop: "Hoje",
    rulerBottom: "2017",
    rulerLabel: "Linha do tempo da experiência",
    experience: jobs(
      [
        "Senior Product Designer",
        "Product Designer (por projeto)",
        "Product Designer",
        "Product Designer",
        "Product Designer",
        "Product Designer",
        "UI/UX Designer",
      ],
      [
        "Liderei o design de um produto B2B de Server-Driven UI em estágio inicial, que permite a empresas de telecom e utilities da América Central e Latina criar e publicar widgets em seus apps. Ele alcançou 3 milhões de usuários no primeiro mês.",
        "Liderei o redesign da plataforma de dados do MapBiomas, usada por 1 milhão de pessoas em 17 países, estruturei o design system e liderei o design do Meu MapBiomas.",
        "Automatizei a adesão ao reinvestimento de dividendos, de dois dias para 8 segundos, desenhei a área de Documentos do app QuestMobile e governei o design system do site.",
        "Liderei a concepção e a pesquisa de mercado de um MVP de e-commerce para o Grupo JCPM, com um só checkout para compras de vários varejistas físicos.",
        "Desenhei fluxos e protótipos para produtos de vários setores e liderei os designers juniores.",
        "Desenhei uma suíte de produtos web e mobile, incluindo o principal produto de gestão de perfis do Instagram.",
        "Desenhei interfaces e fluxos para apps web, iOS e Android, incluindo Eduzz e Huggy.",
      ],
    ),
    educationTitle: "Formação",
    education: [
      { title: "MBA em UX Design, Research Operations and Design Leadership", detail: "FATEC, 2023 — 2024" },
      { title: "Bacharelado em Comunicação Social, Publicidade", detail: "UNEF, 2016 — 2020" },
    ],
    languagesTitle: "Idiomas",
    languages: [
      { name: "Português", level: "nativo" },
      { name: "Inglês", level: "avançado" },
      { name: "Espanhol", level: "básico" },
    ],
    beyond:
      "Quando não estou desenhando, estou na Bahia, onde moro. Amo gatos e esportes, e agora estou descobrindo dois hobbies novos: jardinagem e culinária. Logo abaixo, um mural com fotos que tirei nas minhas viagens recentes.",
    muralTitle: "Mural",
    muralLabel: "Mural de fotos. Arraste, ou use as setas do teclado, para explorar. Enter abre a foto do centro.",
    muralClose: "Fechar",
    photoPlaceholder: "Foto em breve",
  },
};
