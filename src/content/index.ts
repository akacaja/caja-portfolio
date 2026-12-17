/* Conteúdo do portfólio (vindo do site publicado em Astro).
   Enquanto não houver um gestor de conteúdo, os textos vivem nestes arquivos:
   copy.ts (Home), articles.ts (artigos) e os cases:
   - next-app/content/cases/<slug>.<idioma>.md: cases escritos em Markdown
     (fonte principal; basta salvar o arquivo para a página atualizar);
   - cases/legacy.ts: cases ainda no formato antigo (caseStudies.ts),
     usados enquanto não houver o .md. */
import fs from "node:fs";
import path from "node:path";
import type { Locale } from "@/lib/i18n";
import { home } from "./copy";
import { mapbiomas, documents } from "./cases/legacy";
import { ASSET_FOLDER, loadCaseMarkdown, markdownSlugs } from "./cases/markdown";
import type { CaseContent } from "./cases/types";
import { designSystemsClaude, agentCrew, type ArticleCopy } from "./articles";

export { home };
export { personalProjects, type PersonalProject } from "./personalProjects";
export type { ArticleCopy };
export type { CaseContent, CaseBlock, CaseMedia, CaseSection } from "./cases/types";

const LEGACY_CASES = { mapbiomas, documents };
const ARTICLES = { "design-systems-claude": designSystemsClaude, "agent-crew": agentCrew };

export const CASE_SLUGS = [...new Set([...markdownSlugs(), ...Object.keys(LEGACY_CASES)])];
/** Ordem dos projetos (Home e "Mais projetos" nas páginas de case) */
export const PROJECT_ORDER = ["drip", "mapbiomas", "documents", "website-ds", "mapbiomas-ds"];
export const ARTICLE_SLUGS = Object.keys(ARTICLES);

export function getCaseStudy(slug: string, locale: Locale): CaseContent | null {
  const md = loadCaseMarkdown(slug, locale);
  if (md) {
    // o .md não traz o cliente: vem do card da Home
    if (!md.client) md.client = home[locale].projects.find((p) => p.slug === slug)?.client ?? "";
    return md;
  }
  return LEGACY_CASES[slug as keyof typeof LEGACY_CASES]?.[locale] ?? null;
}

/** Tags do case: empresa • tipo • ano. Sem empresa e tipo, usa a categoria (domain) */
export function caseTags(c: CaseContent): string[] {
  const tags = c.company || c.projectType ? [c.company, c.projectType, c.year] : [c.category, c.year];
  return tags.filter((t): t is string => !!t).map(String);
}

export function getArticle(slug: string, locale: Locale): ArticleCopy | null {
  return ARTICLES[slug as keyof typeof ARTICLES]?.[locale] ?? null;
}

/** Cores de fundo das thumbs, como no site publicado */
export const ACCENT_COLORS = {
  blue: "#DCF1FF",
  green: "#D9F0D9",
  sage: "#DCE2DC",
} as const;

export const thumbSrc = (thumb: string) => `/assets/thumb-${thumb}.png`;

/** Thumb em vídeo: thumb-<slug>.mp4 (e .webm) na pasta de mídia do case, se existir.
    A imagem PNG continua como pôster, enquanto o vídeo carrega. */
export function thumbVideo(thumb: string): { mp4: string; webm?: string } | null {
  const pub = path.join(process.cwd(), "public");
  const dirs = [`/assets/v2/${thumb}.pt`, `/assets/v2/${thumb}.en`, `/assets/v2/${thumb}`];
  if (ASSET_FOLDER[thumb]) dirs.push(`/assets/v2/${ASSET_FOLDER[thumb]}`); // pasta com outro nome
  for (const dir of dirs) {
    const mp4 = `${dir}/thumb-${thumb}.mp4`;
    if (!fs.existsSync(path.join(pub, mp4))) continue;
    const webm = mp4.replace(/\.mp4$/, ".webm");
    return { mp4, webm: fs.existsSync(path.join(pub, webm)) ? webm : undefined };
  }
  return null;
}
