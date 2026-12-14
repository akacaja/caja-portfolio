import type { MetadataRoute } from "next";
import { getLab } from "@/lib/notion";
import { ARTICLE_SLUGS, CASE_SLUGS } from "@/content";
import { SITE } from "@/lib/site";

export const revalidate = 60;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = SITE.url;
  const lab = await getLab();

  const staticPaths = ["", "/about", "/lab", "/writing", "/contact"];
  const out: MetadataRoute.Sitemap = [];

  for (const p of staticPaths) {
    out.push({ url: `${base}${p}`, changeFrequency: "weekly", priority: p === "" ? 1 : 0.7 });
    out.push({ url: `${base}/en${p}`, changeFrequency: "weekly", priority: 0.6 });
  }

  for (const slug of CASE_SLUGS) {
    out.push({ url: `${base}/work/${slug}`, changeFrequency: "monthly", priority: 0.8 });
    out.push({ url: `${base}/en/work/${slug}`, changeFrequency: "monthly", priority: 0.6 });
  }
  for (const slug of ARTICLE_SLUGS) {
    out.push({ url: `${base}/writing/${slug}`, changeFrequency: "monthly", priority: 0.7 });
    out.push({ url: `${base}/en/writing/${slug}`, changeFrequency: "monthly", priority: 0.5 });
  }
  for (const l of lab) {
    out.push({ url: `${base}/lab#${l.slug}`, changeFrequency: "monthly", priority: 0.5 });
  }
  return out;
}
