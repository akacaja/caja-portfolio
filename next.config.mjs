/** @type {import('next').NextConfig} */
// Site estático para o GitHub Pages: `npm run build` gera a pasta out/.
// O GitHub Pages não faz redirecionamentos: os endereços antigos são páginas
// pequenas em public/ (veja scripts/redirects.mjs).
const nextConfig = {
  reactStrictMode: true,
  output: "export",
  images: { unoptimized: true },
  // endereços terminando em "/" (pasta/index.html): o GitHub Pages serve sem confusão
  trailingSlash: true,
};

export default nextConfig;
