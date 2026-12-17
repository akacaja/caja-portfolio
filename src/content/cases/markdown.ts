/* Só roda no servidor (usa o disco). */
import fs from "node:fs";
import path from "node:path";
import type { Lang } from "../copy";
import type { CaseBlock, CaseContent, CaseMedia, CaseSection } from "./types";

/* Lê os cases escritos em Markdown em next-app/content/cases/<slug>.<idioma>.md
   e converte para o template (types.ts). O formato está em content/cases/README.md.

   Imagens: o caminho do .md (/assets/...) aponta para next-app/public/assets/...
   - se o arquivo existe, aparece como foi exportado do Figma (com a moldura que
     vier no arquivo) e na proporção real, sem cortes;
   - vídeos ganham a moldura do template (borda branca, sombra, 16:9);
   - se ainda não existe, vira o espaço cinza do Figma, sem imagem quebrada. */

export const CASES_DIR = path.join(process.cwd(), "content", "cases");
const PUBLIC_DIR = path.join(process.cwd(), "public");

const META_LABELS: Record<Lang, Record<string, string>> = {
  en: { role: "Role", team: "Team", timeline: "Timeline", platform: "Platform" },
  pt: { role: "Papel", team: "Time", timeline: "Duração", platform: "Plataforma" },
};

/** Slugs com pelo menos um .md na pasta (ignora _modelo.md e README.md) */
export function markdownSlugs(): string[] {
  if (!fs.existsSync(CASES_DIR)) return [];
  const slugs = fs
    .readdirSync(CASES_DIR)
    .map((f) => f.match(/^([a-z0-9-]+)\.(en|pt)\.md$/)?.[1])
    .filter((s): s is string => Boolean(s));
  return [...new Set(slugs)];
}

// case sendo lido agora (a leitura é síncrona): usado para achar os assets
let current = { slug: "", lang: "en" as Lang };

export function loadCaseMarkdown(slug: string, lang: Lang): CaseContent | null {
  const file = path.join(CASES_DIR, `${slug}.${lang}.md`);
  if (!fs.existsSync(file)) return null;
  current = { slug, lang };
  return parseCase(localizeCaseLinks(fs.readFileSync(file, "utf8"), lang), lang);
}

/** Link para outro case no .md, ex. [leia o case](/mapbiomas): vira o endereço
    da página do case no idioma deste .md (/work/mapbiomas/ ou /pt/work/mapbiomas/) */
function localizeCaseLinks(src: string, lang: Lang): string {
  const slugs = new Set(markdownSlugs());
  return src.replace(/\]\(\/(?:pt\/|en\/)?(?:work\/)?([a-z0-9-]+)\/?\)/g, (m, slug: string) =>
    slugs.has(slug) ? `](${lang === "pt" ? "/pt" : ""}/work/${slug}/)` : m,
  );
}

/* ------------------------------------------------------------------ */

function parseFrontmatter(src: string): { data: Record<string, string>; meta: [string, string][]; body: string } {
  const m = src.match(/^---\s*\n([\s\S]*?)\n---\s*\n?/);
  const data: Record<string, string> = {};
  const meta: [string, string][] = [];
  if (!m) return { data, meta, body: src };
  let inMeta = false;
  for (const line of m[1].split("\n")) {
    if (!line.trim()) continue;
    const nested = line.match(/^\s+([^:]+):\s*(.*)$/);
    if (inMeta && nested) {
      meta.push([nested[1].trim(), unquote(nested[2])]);
      continue;
    }
    const kv = line.match(/^([\w-]+):\s*(.*)$/);
    if (!kv) continue;
    inMeta = kv[1] === "meta" && kv[2].trim() === "";
    if (!inMeta) data[kv[1]] = unquote(kv[2]);
  }
  return { data, meta, body: src.slice(m[0].length) };
}

const unquote = (s: string) => s.trim().replace(/^(["'])(.*)\1$/, "$2");

const IMAGE_RE = /^!\[([^\]]*)\]\(([^)\s]*)\)\s*$/;
const CAPTION_RE = /^\*(?!\*)(.+?)\*\s*$|^_(.+?)_\s*$/;

function parseCase(src: string, lang: Lang): CaseContent {
  const { data, meta: nestedMeta, body } = parseFrontmatter(src);

  const metaKeys = ["role", "team", "timeline", "platform"] as const;
  const meta =
    nestedMeta.length > 0
      ? nestedMeta.map(([label, value]) => ({ label, value }))
      : metaKeys.filter((k) => data[k]).map((k) => ({ label: META_LABELS[lang][k], value: data[k] }));

  // texto antes do primeiro "## ": imagem de destaque
  const firstSection = body.search(/^## /m);
  const preamble = firstSection === -1 ? body : body.slice(0, firstSection);
  const rest = firstSection === -1 ? "" : body.slice(firstSection);

  const heroMedia = parseBlocks(preamble).find((b) => b.type === "media");
  const heroFromFront = data.hero?.match(/^!\[([^\]]*)\]\(([^)]*)\)$/);
  const hero: CaseMedia =
    heroMedia?.type === "media"
      ? heroMedia.items[0]
      : heroFromFront
        ? media(heroFromFront[2], heroFromFront[1])
        : media(data.cover ?? "", "");

  const sections: CaseSection[] = rest
    .split(/^## /m)
    .filter((s) => s.trim())
    .map((chunk) => {
      const nl = chunk.indexOf("\n");
      const rawTitle = (nl === -1 ? chunk : chunk.slice(0, nl)).trim();
      return {
        // "01 · Context" ou "01. Context" → "Context" (a numeração é automática)
        title: rawTitle.replace(/^\d+\s*[·.\-–—:]\s*/, ""),
        blocks: parseBlocks(nl === -1 ? "" : chunk.slice(nl + 1)),
      };
    });

  return {
    category: data.category ?? data.domain ?? "",
    company: data.company ?? "",
    projectType: data.type ?? "",
    year: data.year ?? "",
    client: data.client ?? "",
    title: data.title ?? "",
    subtitle: data.subtitle ?? "",
    meta,
    hero,
    sections,
    related: data.related ? data.related.split(",").map((s) => s.trim()) : undefined,
  };
}

/** Converte o corpo de uma seção em blocos do template */
function parseBlocks(src: string): CaseBlock[] {
  const lines = src.replace(/\r/g, "").split("\n");
  const blocks: CaseBlock[] = [];
  let text: string[] = []; // parágrafos acumulados
  let sub: { title: string; body: string[] } | null = null;

  const flushText = () => {
    if (!text.length) return;
    const body = text.join("\n\n");
    text = [];
    if (sub) sub.body.push(body);
    else blocks.push({ type: "text", body });
  };
  const flushSub = () => {
    flushText();
    if (sub) blocks.push({ type: "subsection", title: sub.title, body: sub.body.join("\n\n") });
    sub = null;
  };
  // parágrafo curto terminado em ":" logo antes de uma citação vira o rótulo dela
  const takeLabel = () => {
    const last = text[text.length - 1];
    if (last && last.length <= 60 && last.trim().endsWith(":") && !last.includes("\n")) {
      text.pop();
      return last.trim();
    }
    return "";
  };

  let i = 0;
  // última mídia adicionada e se não houve linha em branco desde ela (para "lado a lado")
  let lastMediaAdjacent = false;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i++;
      lastMediaAdjacent = false; // linha em branco: a próxima imagem vai embaixo, não ao lado
      continue;
    }

    // ### Subtítulo
    if (trimmed.startsWith("### ")) {
      flushSub();
      sub = { title: trimmed.slice(4).trim(), body: [] };
      lastMediaAdjacent = false;
      i++;
      continue;
    }

    // ![alt](src) + legenda opcional *...* na linha seguinte
    const img = trimmed.match(IMAGE_RE);
    if (img) {
      flushText();
      let caption: string | undefined;
      const next = lines[i + 1]?.trim() ?? "";
      const cap = next.match(CAPTION_RE);
      if (cap) {
        caption = (cap[1] ?? cap[2]).trim();
        i++;
      }
      const m = media(img[2], img[1], caption);
      const prev = blocks[blocks.length - 1];
      // imagens em linhas seguidas (sem linha em branco) ficam lado a lado
      if (lastMediaAdjacent && prev?.type === "media" && !sub) prev.items.push(m);
      else {
        if (sub) flushSub();
        blocks.push({ type: "media", items: [m] });
      }
      i++;
      lastMediaAdjacent = (lines[i]?.trim() ?? "") !== "";
      continue;
    }
    // <video ...><source src="..."></video>: vídeo. A legenda *...* pode vir na linha
    // seguinte ou depois de uma linha em branco.
    if (/^<video[\s>]/i.test(trimmed)) {
      flushText();
      let tag = trimmed;
      while (!/<\/video>/i.test(tag) && i + 1 < lines.length) tag += " " + lines[++i].trim();
      const attr = (name: string, s: string) => s.match(new RegExp(`${name}="([^"]*)"`, "i"))?.[1] ?? "";
      const open = tag.match(/^<video[^>]*>/i)?.[0] ?? "";
      const src = attr("src", open) || attr("src", tag.match(/<source[^>]*>/i)?.[0] ?? "");
      let caption: string | undefined;
      const capAt = lines[i + 1]?.trim() ? i + 1 : i + 2;
      const cap = (lines[capAt]?.trim() ?? "").match(CAPTION_RE);
      if (cap) {
        caption = (cap[1] ?? cap[2]).trim();
        i = capAt;
      }
      if (sub) flushSub();
      const m = media(src, attr("aria-label", open), caption);
      const prev = blocks[blocks.length - 1];
      // vídeos em retrato (gravados no celular) seguidos: lado a lado, um por coluna
      if (m.portrait && prev?.type === "media" && prev.layout === "portrait") prev.items.push(m);
      else blocks.push({ type: "media", items: [m], ...(m.portrait ? { layout: "portrait" as const } : {}) });
      i++;
      lastMediaAdjacent = false;
      continue;
    }
    lastMediaAdjacent = false;

    // <div class="compare" data-left-label="…" data-right-label="…"><img …><img …></div>:
    // duas imagens sobrepostas com um divisor para arrastar (antes e depois)
    if (/^<div[^>]*class="compare"/i.test(trimmed)) {
      flushText();
      let tag = trimmed;
      while (!/<\/div>/i.test(tag) && i + 1 < lines.length) tag += " " + lines[++i].trim();
      const attr = (name: string, s: string) => s.match(new RegExp(`${name}="([^"]*)"`, "i"))?.[1] ?? "";
      const open = tag.match(/^<div[^>]*>/i)?.[0] ?? "";
      const imgs = [...tag.matchAll(/<img[^>]*>/gi)].map((t) => media(attr("src", t[0]), attr("alt", t[0])));
      let caption: string | undefined;
      const capAt = lines[i + 1]?.trim() ? i + 1 : i + 2;
      const cap = (lines[capAt]?.trim() ?? "").match(CAPTION_RE);
      if (cap) {
        caption = (cap[1] ?? cap[2]).trim();
        i = capAt;
      }
      if (sub) flushSub();
      if (imgs.length >= 2) {
        blocks.push({
          type: "compare",
          left: imgs[0],
          right: imgs[1],
          leftLabel: attr("data-left-label", open),
          rightLabel: attr("data-right-label", open),
          caption,
        });
      }
      i++;
      continue;
    }

    // > citação: destaque. Também aceita "> takeaway: Rótulo | Frase" e "> metrics:"
    if (trimmed.startsWith(">")) {
      // parágrafos da citação (uma linha só com ">" separa parágrafos)
      const paras: string[][] = [[]];
      let attribution = ""; // "> — Autor" no fim da citação
      while (i < lines.length && lines[i].trim().startsWith(">")) {
        const content = lines[i].trim().replace(/^>\s?/, "");
        const by = content.trim().match(/^(?:—|–|--)\s*(.+)$/);
        if (by) attribution = by[1].trim();
        else if (content.trim()) paras[paras.length - 1].push(content.trim());
        else if (paras[paras.length - 1].length) paras.push([]);
        i++;
      }
      const qParas = paras.map((p) => p.join(" ")).filter(Boolean);
      const q = qParas.join(" ").trim();
      if (/^metrics:\s*$/i.test(q)) {
        flushText();
        const items: { label: string; value: string }[] = [];
        while (i < lines.length && /^\s*- /.test(lines[i])) {
          const mm = lines[i].trim().slice(2).match(/^(.+?):\s*(.+)$/);
          if (mm) items.push({ label: `${mm[1].trim()}:`, value: mm[2].trim() });
          i++;
        }
        blocks.push({ type: "metrics", items });
        continue;
      }
      const tk = q.match(/^takeaway:\s*(.*?)\s*\|\s*(.+)$/i);
      const label = tk ? tk[1] : attribution || takeLabel();
      flushSub();
      blocks.push(
        tk
          ? { type: "takeaway", label, text: tk[2] }
          : { type: "takeaway", label, text: qParas[0] ?? "", note: qParas.slice(1).join("\n\n") || undefined },
      );
      continue;
    }

    // | tabela |: cabeçalho = rótulos, 1ª linha = valores → cartões de métricas
    if (trimmed.startsWith("|")) {
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        const cells = lines[i].trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim());
        if (!cells.every((c) => /^:?-{2,}:?$/.test(c))) rows.push(cells);
        i++;
      }
      flushSub();
      const [head, values] = rows;
      if (head && values) {
        blocks.push({
          type: "metrics",
          items: head.map((h, k) => ({ label: h.endsWith(":") ? h : `${h}:`, value: values[k] ?? "" })),
        });
      }
      continue;
    }

    // parágrafo ou lista: junta linhas até a próxima linha em branco
    const para: string[] = [];
    while (i < lines.length && lines[i].trim() && !isSpecial(lines[i].trim())) {
      para.push(lines[i].trim());
      i++;
    }
    text.push(para.join("\n"));
  }
  flushSub();
  return blocks;
}

const isSpecial = (l: string) =>
  /^<div[^>]*class="compare"/i.test(l) ||
  l.startsWith("### ") || l.startsWith(">") || l.startsWith("|") || /^<video[\s>]/i.test(l) || IMAGE_RE.test(l);

/* ------------------------------------------------------------------ */

const VIDEO_EXT = ["mp4", "webm", "mov"];
const IMAGE_EXT = ["png", "jpg", "jpeg", "webp", "gif", "svg"];
const publicFile = (src: string) => path.join(PUBLIC_DIR, src.replace(/^\//, ""));

/** Pastas onde os assets do case podem estar, em ordem de preferência */
const assetDirs = () => [
  `/assets/v2/${current.slug}.${current.lang}`,
  ...(ASSET_FOLDER[current.slug] ? [`/assets/v2/${ASSET_FOLDER[current.slug]}`] : []),
  `/assets/${current.slug}.${current.lang}`,
  // arquivo que só existe na pasta do outro idioma serve para os dois
  `/assets/v2/${current.slug}.${current.lang === "en" ? "pt" : "en"}`,
  `/assets/v2/${current.slug}`,
  `/assets/${current.slug}`,
];

/**
 * Acha o arquivo de um asset. Usa o caminho do .md se ele existir; senão procura
 * pelo nome (sem extensão) nas pastas do case, em qualquer formato. Assim
 * "/assets/drip/drip-enrollment-flow.png" encontra
 * "/assets/v2/drip.en/drip-enrollment-flow.mp4". Vídeo .mp4 tem preferência sobre .mov.
 */
/**
 * Nomes usados nos textos (.md) → nome do arquivo salvo (camada do Figma).
 * Assim um .md novo pode continuar usando o nome antigo sem quebrar a imagem.
 */
const ASSET_ALIASES: Record<string, Record<string, string>> = {
  "website-ds": {
    "final-page": "final page",
  },
  "mapbiomas-ds": {
    featured: "Modules",
    exploration: "Concept",
    "light-dark": "Light and dark",
    platform: "navigating",
  },
  drip: {
    "usability-test-EN": "research-results-EN",
    "usability-test-PT": "research-results-PT",
    "drip-mobile-concept": "DRIP-mobile",
  },
  mapbiomas: {
    dashboard: "featured-image",
    "old-flow-EN": "prev-journey-EN",
    "old-flow-PT": "prev-journey-PT",
    "invite-journey-EN": "journey-EN",
    "invite-journey-PT": "journey-PT",
  },
};

/** Case cuja pasta de mídia tem outro nome (public/assets/v2/<pasta>) */
export const ASSET_FOLDER: Record<string, string> = {
  "website-ds": "qtdesignsystem",
  "mapbiomas-ds": "mapbiomas.ds",
};

function resolveAsset(src: string): string | null {
  const exact = publicFile(src);
  if (exact.startsWith(PUBLIC_DIR) && fs.existsSync(exact) && !/\.mov$/i.test(src)) return src;
  const named = path.basename(src).replace(/\.[^.]+$/, "");
  const base = ASSET_ALIASES[current.slug]?.[named] ?? named;
  if (!/^[\w .-]+$/.test(base)) return null;
  for (const dir of assetDirs()) {
    for (const ext of [...VIDEO_EXT, ...IMAGE_EXT]) {
      const candidate = `${dir}/${base}.${ext}`;
      if (fs.existsSync(publicFile(candidate))) return candidate;
    }
  }
  return fs.existsSync(exact) ? src : null;
}

function media(rawSrc: string, alt: string, caption?: string): CaseMedia {
  const m: CaseMedia = { alt: alt || caption, caption };
  if (!rawSrc) return m;
  const src = resolveAsset(rawSrc);
  if (!src) return m; // ainda não salvo: placeholder
  const file = publicFile(src);
  if (/\.(mp4|webm|mov)$/i.test(src)) {
    m.video = src;
    const webm = src.replace(/\.(mp4|mov)$/i, ".webm");
    if (webm !== src && fs.existsSync(path.join(PUBLIC_DIR, webm.replace(/^\//, "")))) m.videoWebm = webm;
    // pôster: <nome-do-vídeo>-poster.jpg em qualquer pasta do case
    const poster = resolveAsset(src.replace(/\.(mp4|webm|mov)$/i, "-poster.jpg"));
    if (poster) m.poster = poster;
    const size = videoSize(publicFile(src));
    if (size) m.aspectRatio = `${size.w} / ${size.h}`;
    // retrato: mostrado inteiro, sem fundo nem moldura
    if (size && size.h > size.w) {
      m.portrait = true;
      m.bare = true;
    }
    return m;
  }
  m.src = encodeURI(src); // nomes com espaço ("final page.png")
  // imagem: aparece como foi exportada do Figma (moldura, se houver, vem no arquivo)
  m.bare = true;
  const size = imageSize(file);
  if (size) m.aspectRatio = `${size.w} / ${size.h}`;
  return m;
}

/** Largura e altura de um vídeo MP4/MOV, lidas da caixa "tkhd" da faixa de vídeo */
function videoSize(file: string): { w: number; h: number } | null {
  if (!/\.(mp4|mov)$/i.test(file)) return null;
  try {
    const buf = fs.readFileSync(file);
    let at = buf.indexOf("tkhd");
    while (at > 0) {
      const v1 = buf[at + 4] === 1;
      const dims = at + 4 + (v1 ? 88 : 76);
      if (dims + 8 > buf.length) break;
      const w = buf.readUInt32BE(dims) / 65536;
      const h = buf.readUInt32BE(dims + 4) / 65536;
      if (w > 0 && h > 0) return { w: Math.round(w), h: Math.round(h) };
      at = buf.indexOf("tkhd", at + 4); // faixa de áudio (0×0): tenta a próxima
    }
  } catch {}
  return null;
}

/** Largura e altura de PNG, JPEG, GIF, WebP e SVG, lendo só o cabeçalho */
function imageSize(file: string): { w: number; h: number } | null {
  try {
    const buf = fs.readFileSync(file);
    if (/\.svg$/i.test(file)) {
      const head = buf.toString("utf8", 0, Math.min(buf.length, 4000));
      const vb = head.match(/viewBox=["']\s*[-\d.]+[\s,]+[-\d.]+[\s,]+([\d.]+)[\s,]+([\d.]+)/);
      if (vb) return { w: +vb[1], h: +vb[2] };
      const w = head.match(/<svg[^>]*\swidth=["']([\d.]+)/)?.[1];
      const h = head.match(/<svg[^>]*\sheight=["']([\d.]+)/)?.[1];
      return w && h ? { w: +w, h: +h } : null;
    }
    if (buf.toString("ascii", 1, 4) === "PNG") return { w: buf.readUInt32BE(16), h: buf.readUInt32BE(20) };
    if (buf.toString("ascii", 0, 3) === "GIF") return { w: buf.readUInt16LE(6), h: buf.readUInt16LE(8) };
    if (buf.toString("ascii", 0, 4) === "RIFF" && buf.toString("ascii", 8, 12) === "WEBP") {
      const kind = buf.toString("ascii", 12, 16);
      if (kind === "VP8X") return { w: 1 + buf.readUIntLE(24, 3), h: 1 + buf.readUIntLE(27, 3) };
      if (kind === "VP8 ") return { w: buf.readUInt16LE(26) & 0x3fff, h: buf.readUInt16LE(28) & 0x3fff };
      if (kind === "VP8L") {
        const b = buf.readUInt32LE(21);
        return { w: (b & 0x3fff) + 1, h: ((b >> 14) & 0x3fff) + 1 };
      }
    }
    if (buf[0] === 0xff && buf[1] === 0xd8) {
      let o = 2;
      while (o < buf.length) {
        if (buf[o] !== 0xff) return null;
        const marker = buf[o + 1];
        const len = buf.readUInt16BE(o + 2);
        if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
          return { h: buf.readUInt16BE(o + 5), w: buf.readUInt16BE(o + 7) };
        }
        o += 2 + len;
      }
    }
  } catch {
    /* sem tamanho: usa a proporção padrão */
  }
  return null;
}
