// Gera em public/ as páginas que levam dos endereços antigos para os novos.
// O GitHub Pages não faz redirecionamento: cada endereço antigo vira um
// index.html pequeno que manda para o novo na hora. Rode: node scripts/redirects.mjs
import fs from "node:fs";
import path from "node:path";

const CASES = ["mapbiomas", "drip", "documents"];
const ARTICLES = ["agent-crew", "design-systems-claude"];

const map = {
  // portfólio antigo (Astro): mesmo formato de idioma (inglês na raiz, português em /pt),
  // mas os cases agora ficam em /work/ e os artigos em /writing/
  ...Object.fromEntries(CASES.flatMap((s) => [[`/${s}`, `/work/${s}`], [`/pt/${s}`, `/pt/work/${s}`]])),
  ...Object.fromEntries(ARTICLES.flatMap((s) => [[`/${s}`, `/writing/${s}`], [`/pt/${s}`, `/pt/writing/${s}`]])),
  "/contato": "/pt",
  "/en": "/",
  // páginas escondidas por enquanto: levam para a Home
  ...Object.fromEntries(
    ["/about", "/contact", "/lab", "/writing", "/projetos", "/projects", "/greg-preview"].flatMap((p) => [
      [p, "/"],
      [`/pt${p}`, "/pt"],
    ]),
  ),
};

const slash = (to) => (to.endsWith("/") ? to : `${to}/`);
const html = (target) => {
  const to = slash(target);
  return `<!DOCTYPE html>
<html><head><meta charset="utf-8"><title>Cajá</title>
<meta name="robots" content="noindex">
<link rel="canonical" href="https://caja.work${to}">
<meta http-equiv="refresh" content="0; url=${to}">
<script>location.replace(${JSON.stringify(to)} + location.hash)</script>
</head><body><a href="${to}">caja.work${to}</a></body></html>
`;
};

const root = path.join(path.dirname(new URL(import.meta.url).pathname), "..", "public");
for (const [from, to] of Object.entries(map)) {
  const dir = path.join(root, from);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), html(to));
}
console.log(`${Object.keys(map).length} redirecionamentos em public/`);
