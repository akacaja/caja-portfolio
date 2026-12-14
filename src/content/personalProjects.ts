import type { Lang } from "./copy";

/* Projetos pessoais da Home (Figma 26:5122).
   thumb: imagem do card (sem thumb, aparece o fundo cinza do Figma).
   href: para onde o card leva (sem href, o card não é clicável). */
export interface PersonalProject {
  id: string;
  title: string;
  description: string;
  thumb?: string;
  href?: string;
}

export const personalProjects: Record<Lang, PersonalProject[]> = {
  en: [
    {
      id: "agent-crew",
      title: "agent-crew",
      description: "The automated pipeline for vibe coding.",
      href: "/en/writing/agent-crew",
    },
    {
      id: "snake-game",
      title: "Customizable snake game",
      description: "Snake game developed to use as easter eggs, 404 pages, etc.",
    },
  ],
  pt: [
    {
      id: "agent-crew",
      title: "agent-crew",
      description: "O pipeline automatizado para vibe coding.",
      href: "/writing/agent-crew",
    },
    {
      id: "snake-game",
      title: "Jogo da cobrinha customizável",
      description: "Jogo da cobrinha feito para usar como easter egg, página 404 etc.",
    },
  ],
};
