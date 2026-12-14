/* RSS feed at /feed.xml */
import { Feed } from "feed";
import { getWriting } from "@/lib/notion";
import { SITE } from "@/lib/site";

export const revalidate = 60;

export async function GET() {
  const items = await getWriting();
  const feed = new Feed({
    title: `${SITE.name} — Writing`,
    description: "Notes on design, product and process by Carolina Cajazeira (Cajá).",
    id: SITE.url,
    link: SITE.url,
    language: "pt",
    favicon: `${SITE.url}/favicon.ico`,
    copyright: `© ${new Date().getFullYear()} ${SITE.fullName}`,
    feedLinks: { rss2: `${SITE.url}/feed.xml` },
    author: { name: SITE.fullName, email: SITE.email, link: SITE.url },
  });

  for (const w of items) {
    feed.addItem({
      title: w.title,
      id: `${SITE.url}/writing/${w.slug}`,
      link: `${SITE.url}/writing/${w.slug}`,
      description: w.summary,
      date: w.publishedAt ? new Date(w.publishedAt) : new Date(),
      image: w.thumbnail?.url,
    });
  }

  return new Response(feed.rss2(), {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
