import type { Lang } from "../copy";
import { mapbiomas as mapbiomasCopy, documents as documentsCopy, type CaseStudyCopy, type DualMediaCopy } from "../caseStudies";
import type { CaseBlock, CaseContent, CaseMedia } from "./types";

/* Converte o conteúdo no formato antigo (site em Astro) para o template novo.
   Ponte provisória: quando cada case for reescrito nas 7 seções,
   ele ganha um arquivo próprio, como drip.ts. */

const dual = (d: DualMediaCopy): CaseBlock => ({
  type: "media",
  layout: "phones",
  items: [d.left, d.right].map((m) => ({ ...m, aspectRatio: "234 / 520" })),
});

const single = (m: CaseMedia | undefined): CaseBlock[] =>
  m && (m.src || m.video) ? [{ type: "media", items: [m] }] : [];

function fromLegacy(c: CaseStudyCopy): CaseContent {
  const insight1Media: CaseBlock[] = c.insight1Dual
    ? [dual(c.insight1Dual)]
    : c.gallery
      ? [{ type: "media", items: c.gallery.map((src) => ({ src, aspectRatio: "370 / 556" })) }]
      : single(c.insight1Image ? { src: c.insight1Image, aspectRatio: c.insight1ImageAspectRatio } : undefined);

  return {
    category: c.category,
    year: c.year,
    client: c.client,
    title: c.title,
    subtitle: c.summary,
    meta: c.details,
    hero: c.heroImage1Dual
      ? { ...c.heroImage1Dual.left }
      : { src: c.heroImage1, aspectRatio: c.heroImage1AspectRatio ?? "1192 / 670" },
    sections: [
      { title: c.problem.label, blocks: [{ type: "text", body: c.problem.body }] },
      {
        title: c.solution.label,
        blocks: [
          { type: "text", body: c.solution.body },
          ...single(c.heroImage2 ? { src: c.heroImage2, aspectRatio: "1192 / 670" } : undefined),
        ],
      },
      { title: c.insight1.title, blocks: [{ type: "text", body: c.insight1.body }, ...insight1Media] },
      {
        title: c.insight2.title,
        blocks: [
          { type: "text", body: c.insight2.body },
          ...(c.heroImage3Dual
            ? [dual(c.heroImage3Dual)]
            : single(c.heroImage3 ? { src: c.heroImage3, aspectRatio: "1192 / 670" } : undefined)),
        ],
      },
      {
        title: c.insight3.title,
        blocks: [
          { type: "text", body: c.insight3.body },
          ...single(
            c.heroVideo4
              ? { video: c.heroVideo4, videoWebm: c.heroVideo4Webm, poster: c.heroVideo4Poster, aspectRatio: "1192 / 670" }
              : c.heroImage4
                ? { src: c.heroImage4, aspectRatio: c.heroImage4AspectRatio ?? "1192 / 670" }
                : undefined,
          ),
        ],
      },
      {
        title: c.results.label,
        blocks: [
          { type: "text", body: [c.impact.body, c.results.items.map((i) => `- ${i}`).join("\n")].join("\n\n") },
        ],
      },
    ],
  };
}

const convert = (r: Record<Lang, CaseStudyCopy>): Record<Lang, CaseContent> => ({
  en: fromLegacy(r.en),
  pt: fromLegacy(r.pt),
});

export const mapbiomas = convert(mapbiomasCopy);
export const documents = convert(documentsCopy);
