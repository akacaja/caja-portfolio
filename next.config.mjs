/** @type {import('next').NextConfig} */
// Site estático para o GitHub Pages: `npm run build` gera a pasta out/.
// O GitHub Pages não faz redirecionamentos: os endereços antigos são páginas
// pequenas em public/ (veja scripts/redirects.mjs).
const nextConfig = {
  reactStrictMode: true,
  // só na montagem final: no `next dev` o modo estático quebra as páginas com [slug]
  output: process.env.NODE_ENV === "production" ? "export" : undefined,
  images: { unoptimized: true },
  // endereços terminando em "/" (pasta/index.html): o GitHub Pages serve sem confusão
  trailingSlash: true,
};

export default nextConfig;
