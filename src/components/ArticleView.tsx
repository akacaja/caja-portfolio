/* /writing/[slug] — article */
import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ContentNav } from "@/components/ContentNav";
import { NotionBlocks } from "@/components/NotionBlocks";
import { dict, type Locale, localizedPath } from "@/lib/i18n";
import { getWriting, getWritingBySlug, getPageBlocks } from "@/lib/notion";
import { SITE } from "@/lib/site";

export const revalidate = 60;

function formatDate(iso: string, locale: Locale): string {
  try {
    return new Date(iso).toLocaleDateString(locale === "pt" ? "pt-BR" : "en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  } catch {
    return iso;
  }
}

export async function ArticleView({ slug, locale }: { slug: string; locale: Locale }) {
  const article = await getWritingBySlug(slug);
  if (!article) notFound();

  const blocks = await getPageBlocks(article.id);
  const all = await getWriting();
  const idx = all.findIndex((w) => w.id === article.id);
  const prevArticle = idx > 0 ? all[idx - 1] : null;
  const nextArticle = idx < all.length - 1 ? all[idx + 1] : null;
  const related = all.filter((w) => w.id !== article.id).slice(0, 2);
  const t = dict[locale].writing;

  return (
    <>
      <Header locale={locale} />
      <main id="main">
        <article className="article-wrap" id="articleBody">
          <Link className="art-back" href={`${localizedPath(locale, "/")}#articles`}>
            {t.backToList}
          </Link>

          <header className="art-header">
            <h1 className="art-title">{article.title}</h1>
            {article.summary && <p className="art-dek">{article.summary}</p>}
          </header>

          <div className="art-body">
            <NotionBlocks blocks={blocks} />
          </div>

          <footer className="art-foot">
            <div className="art-sig">
              {article.tag && (
                <>
                  <span>{article.tag}</span>
                  <span className="art-sep">·</span>
                </>
              )}
              {article.publishedAt && (
                <>
                  <span>{formatDate(article.publishedAt, locale)}</span>
                  <span className="art-sep">·</span>
                </>
              )}
              {article.readingTime && <span>{t.readingTime(article.readingTime)}</span>}
            </div>

            <div className="art-cta">
              <h3 className="art-cta-title">{t.ctaTitle}</h3>
              <p className="art-cta-body">{t.ctaBody}</p>
              <a href={`mailto:${SITE.email}`} className="art-cta-link">{t.ctaLink}</a>
            </div>

            {related.length > 0 && (
              <>
                <span className="art-related-label">{t.related}</span>
                <div className="art-related-grid">
                  {related.slice(0, 2).map((r) => (
                    <Link
                      key={r.id}
                      href={localizedPath(locale, `/writing/${r.slug}`)}
                      className="art-related-item"
                    >
                      {r.tag && <span className="art-related-tag">{r.tag}</span>}
                      <h4 className="art-related-title">{r.title}</h4>
                      {r.summary && <p className="art-related-sum">{r.summary}</p>}
                    </Link>
                  ))}
                </div>
              </>
            )}
          </footer>
        </article>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Article",
              headline: article.title,
              description: article.summary,
              datePublished: article.publishedAt,
              author: { "@type": "Person", name: SITE.fullName },
              image: article.thumbnail?.url,
            }),
          }}
        />
        <ContentNav
          locale={locale}
          prev={prevArticle ? { title: prevArticle.title, href: localizedPath(locale, `/writing/${prevArticle.slug}`) } : undefined}
          next={nextArticle ? { title: nextArticle.title, href: localizedPath(locale, `/writing/${nextArticle.slug}`) } : undefined}
        />
      </main>
      <Footer locale={locale} />
    </>
  );
}

export async function articleMetadata(slug: string, locale: Locale) {
  const a = await getWritingBySlug(slug);
  if (!a) return { title: "Not found" };
  return {
    title: a.title,
    description: a.summary,
    openGraph: {
      title: a.title,
      description: a.summary,
      images: a.thumbnail ? [{ url: a.thumbnail.url }] : undefined,
      type: "article",
    },
    alternates: {
      canonical: `${SITE.url}${locale === "en" ? "/en" : ""}/writing/${slug}`,
      languages: { pt: `${SITE.url}/writing/${slug}`, en: `${SITE.url}/en/writing/${slug}` },
    },
  };
}

export async function generateArticleStaticParams() {
  const items = await getWriting();
  return items.map((w) => ({ slug: w.slug }));
}
