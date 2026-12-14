import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { SiteFooter } from "@/components/SiteFooter";
import { BackLink, Contact, Labels, MediumIcon } from "@/components/ContentBlocks";
import { ARTICLE_SLUGS, getArticle } from "@/content";
import { type Locale, localizedPath } from "@/lib/i18n";
import { SITE } from "@/lib/site";

export const generatePostParams = () => ARTICLE_SLUGS.map((slug) => ({ slug }));

export function postMetadata(slug: string, locale: Locale): Metadata {
  const a = getArticle(slug, locale);
  if (!a) return {};
  return {
    title: a.title,
    description: a.subtitle,
    alternates: {
      canonical: `${SITE.url}${localizedPath(locale, `/writing/${slug}`)}`,
      languages: { pt: `/writing/${slug}`, en: `/en/writing/${slug}` },
    },
    openGraph: { title: a.title, description: a.subtitle, type: "article" },
  };
}

/** Marcação mínima do texto (igual ao site publicado): **negrito**, `código`, [texto](url).
 *  O conteúdo é nosso (arquivos do projeto); ainda assim o HTML é escapado antes. */
function inline(text: string): { __html: string } {
  const escaped = text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  return {
    __html: escaped
      .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>')
      .replace(/`([^`]+)`/g, "<code>$1</code>")
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>"),
  };
}

export function PostView({ slug, locale }: { slug: string; locale: Locale }) {
  const a = getArticle(slug, locale);
  if (!a) notFound();

  return (
    <div className="hm">
      <Header locale={locale} variant="minimal" />
      <main id="main">
        <section className="post-head">
          <BackLink href={localizedPath(locale, "/")} label={a.backLabel} />
          <div className="cs-title-block">
            <h1 className="cs-title">{a.title}</h1>
            <Labels items={[a.date, a.readTime, a.tags]} />
          </div>
          <p className="cs-summary">{a.subtitle}</p>
        </section>

        <article className="post-body">
          {a.body.map((block, i) => {
            switch (block.type) {
              case "heading":
                return <h2 key={i}>{block.text}</h2>;
              case "paragraph":
                return <p key={i} dangerouslySetInnerHTML={inline(block.text)} />;
              case "list":
                return (
                  <ul key={i}>
                    {block.items.map((item, j) => (
                      <li key={j} dangerouslySetInnerHTML={inline(item)} />
                    ))}
                  </ul>
                );
              case "image":
                return (
                  <figure key={i} className="post-media">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={block.src} alt={block.alt} style={{ aspectRatio: block.aspectRatio }} loading="lazy" />
                    {block.caption && <figcaption>{block.caption}</figcaption>}
                  </figure>
                );
              case "steps":
                return (
                  <ol key={i} className="post-steps">
                    {block.items.map((item, j) => (
                      <li key={j}>
                        <p>
                          <strong>{item.label}</strong> <span dangerouslySetInnerHTML={inline(item.text)} />
                        </p>
                        {item.code && (
                          <pre className="post-code">
                            <code>{item.code}</code>
                          </pre>
                        )}
                        {item.afterCode && <p dangerouslySetInnerHTML={inline(item.afterCode)} />}
                      </li>
                    ))}
                  </ol>
                );
              case "table":
                return (
                  <div key={i} className="post-table">
                    <table>
                      <thead>
                        <tr>
                          {block.headers.map((h, j) => (
                            <th key={j} dangerouslySetInnerHTML={inline(h)} />
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {block.rows.map((row, j) => (
                          <tr key={j}>
                            {row.map((cell, k) => (
                              <td key={k} dangerouslySetInnerHTML={inline(cell)} />
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                );
              default:
                return null;
            }
          })}
          {a.sourceHref && a.sourceLabel && (
            <a className="post-source" href={a.sourceHref} target="_blank" rel="noopener noreferrer">
              <MediumIcon />
              <span>{a.sourceLabel}</span>
            </a>
          )}
        </article>

        <Contact title={a.contactTitle} items={a.contact} />
      </main>
      <SiteFooter locale={locale} />
    </div>
  );
}
