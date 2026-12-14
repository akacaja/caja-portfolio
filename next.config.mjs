/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      { source: "/contato", destination: "/", permanent: false },
      { source: "/en/contact", destination: "/en", permanent: false },
      // Endereços do portfólio antigo (Astro): inglês na raiz, português em /pt
      ...["mapbiomas", "drip", "documents"].flatMap((slug) => [
        { source: `/${slug}`, destination: `/en/work/${slug}`, permanent: true },
        { source: `/pt/${slug}`, destination: `/work/${slug}`, permanent: true },
      ]),
      ...["agent-crew", "design-systems-claude"].flatMap((slug) => [
        { source: `/${slug}`, destination: `/en/writing/${slug}`, permanent: true },
        { source: `/pt/${slug}`, destination: `/writing/${slug}`, permanent: true },
      ]),
      { source: "/pt", destination: "/", permanent: true },
      // Páginas antigas, escondidas por enquanto: levam para a Home
      ...["/about", "/contact", "/lab", "/writing", "/projetos", "/projects", "/greg-preview"].flatMap((p) => [
        { source: p, destination: "/", permanent: false },
        { source: `/en${p}`, destination: "/en", permanent: false },
      ]),
    ];
  },
  images: {
    remotePatterns: [
      // Notion CDN
      { protocol: "https", hostname: "prod-files-secure.s3.us-west-2.amazonaws.com" },
      { protocol: "https", hostname: "s3.us-west-2.amazonaws.com" },
      { protocol: "https", hostname: "www.notion.so" },
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "picsum.photos" },
      { protocol: "https", hostname: "fastly.picsum.photos" },
      { protocol: "https", hostname: "*.notion.so" },
      { protocol: "https", hostname: "*.amazonaws.com" },
    ],
  },
  experimental: {
    optimizePackageImports: ["@notionhq/client"],
  },
};

export default nextConfig;
