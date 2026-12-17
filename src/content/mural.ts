/* Só roda no servidor (usa o disco). */
import fs from "node:fs";
import path from "node:path";
import type { MuralPhoto } from "./about";

/* Fotos do mural da página "Sobre mim".
   - As fotos são todas as imagens de next-app/public/assets/v2/mural/, em ordem de nome.
   - As descrições ficam em next-app/content/mural.md, uma linha por foto:
       arquivo.jpg | descrição em inglês | descrição em português
     Foto sem linha no mural.md aparece sem descrição (o destaque mostra só a foto). */

const DIR = path.join(process.cwd(), "public", "assets", "v2", "mural");
const DESCRIPTIONS = path.join(process.cwd(), "content", "mural.md");
const IMAGE = /\.(jpe?g|png|webp|avif|gif)$/i;

function readDescriptions(): Map<string, { en: string; pt: string }> {
  const map = new Map<string, { en: string; pt: string }>();
  if (!fs.existsSync(DESCRIPTIONS)) return map;
  for (const line of fs.readFileSync(DESCRIPTIONS, "utf8").split("\n")) {
    const t = line.trim();
    if (!t || t.startsWith("#") || !t.includes("|")) continue; // comentários e linhas soltas
    const [file, en = "", pt = ""] = t.split("|").map((s) => s.trim());
    if (file) map.set(file.toLowerCase(), { en, pt: pt || en });
  }
  return map;
}

export function loadMural(): MuralPhoto[] {
  if (!fs.existsSync(DIR)) return [];
  const desc = readDescriptions();
  return fs
    .readdirSync(DIR)
    .filter((f) => IMAGE.test(f) && !f.startsWith("."))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .map((f) => {
      const d = desc.get(f.toLowerCase());
      return {
        src: `/assets/v2/mural/${encodeURIComponent(f)}`,
        alt: d?.en ?? "",
        caption: d ? { en: d.en, pt: d.pt } : undefined,
      };
    });
}
