/* /writing/[slug]: artigo, no mesmo template das páginas de case
   (cabeçalho com tags, título e subtítulo; seções com linha; "Mais artigos" no fim). */
import { Fragment, type ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { SiteFooter } from "@/components/SiteFooter";
import { Contact, MediumIcon } from "@/components/ContentBlocks";
import { ARTICLE_SLUGS, getArticle, home } from "@/content";
import type { ArticleBlock } from "@/content/articles";
import { dict, type Locale, localizedPath } from "@/lib/i18n";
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

/** Separa o corpo em seções: cada "heading" abre uma nova (como o "## " dos cases) */
function toSections(body: ArticleBlock[]): { title?: string; blocks: ArticleBlock[] }[] {
  const out: { title?: string; blocks: ArticleBlock[] }[] = [];
  for (const b of body) {
    if (b.type === "heading") out.push({ title: b.text, blocks: [] });
    else {
      if (out.length === 0) out.push({ blocks: [] });
      out[out.length - 1].blocks.push(b);
    }
  }
  return out;
}

/** Junta blocos de texto seguidos num só .cst-text; imagens ficam como as dos cases */
function renderBlocks(blocks: ArticleBlock[]): ReactNode[] {
  const out: ReactNode[] = [];
  let text: ReactNode[] = [];
  const flush = () => {
    if (text.length) out.push(<div key={out.length} className="cst-text cst-prose">{text}</div>);
    text = [];
  };
  blocks.forEach((block, i) => {
    switch (block.type) {
      case "paragraph":
        text.push(<p key={i} dangerouslySetInnerHTML={inline(block.text)} />);
        break;
      case "list":
        text.push(
          <ul key={i}>
            {block.items.map((item, j) => (
              <li key={j} dangerouslySetInnerHTML={inline(item)} />
            ))}
          </ul>,
        );
        break;
      case "steps":
        text.push(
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
          </ol>,
        );
        break;
      case "table":
        text.push(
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
          </div>,
        );
        break;
      case "image":
        flush();
        out.push(
          <div key={out.length} className="cst-media">
            <figure className="cst-figure">
              <div className="cst-frame cst-frame--bare" style={{ aspectRatio: block.aspectRatio }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={block.src} alt={block.alt} loading="lazy" />
              </div>
              {block.caption && <figcaption className="cst-caption">{block.caption}</figcaption>}
            </figure>
          </div>,
        );
        break;
    }
  });
  flush();
  return out;
}

export function PostView({ slug, locale }: { slug: string; locale: Locale }) {
  const a = getArticle(slug, locale);
  if (!a) notFound();
  const t = dict[locale].case;

  const sections = toSections(a.body);
  const more = home[locale].articles.filter((p) => p.slug !== slug).slice(0, 2);

  return (
    <div className="hm">
      <Header locale={locale} variant="case" backHref={localizedPath(locale, "/")} backLabel={t.backShort} />
      <main id="main" className="cst cst-post">
        <article className="cst-content">
          <header className="cst-head">
            <p className="cst-tags">
              {[a.date, a.readTime].filter(Boolean).map((tag, i) => (
                <Fragment key={i}>
                  {i > 0 && <span aria-hidden>•</span>}
                  <span>{tag}</span>
                </Fragment>
              ))}
            </p>
            <div className="cst-head-text">
              <h1 className="cst-title">{a.title}</h1>
              <p className="cst-subtitle">{a.subtitle}</p>
            </div>
          </header>

          {sections.map((s, i) => (
            <section key={i} className="cst-section" aria-labelledby={s.title ? `section-${i + 1}` : undefined}>
              {s.title && (
                <h2 id={`section-${i + 1}`} className="cst-section-title">
                  {s.title}
                </h2>
              )}
              {renderBlocks(s.blocks)}
              {i === sections.length - 1 && a.sourceHref && a.sourceLabel && (
                <a className="post-source" href={a.sourceHref} target="_blank" rel="noopener noreferrer">
                  <MediumIcon />
                  <span>{a.sourceLabel}</span>
                </a>
              )}
            </section>
          ))}
        </article>

        {more.length > 0 && (
          <section className="cst-more" aria-labelledby="more-articles">
            <h2 id="more-articles" className="cst-more-title">
              {locale === "pt" ? "Mais artigos" : "More articles"}
            </h2>
            <div className="cst-more-list">
              {more.map((p) => (
                <Link key={p.slug} href={localizedPath(locale, `/writing/${p.slug}`)} className="hm-card cst-card">
                  <div className="cst-card-thumb cst-card-thumb--article">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.thumb ?? "/assets/thumb-article.png"} alt="" loading="lazy" />
                  </div>
                  <div className="hm-card-info">
                    <p className="hm-card-meta">{[p.date, p.readTime].filter(Boolean).join(" • ")}</p>
                    <h3 className="hm-card-title cst-card-title">{p.title}</h3>
                    <p className="hm-card-desc cst-card-desc">{p.excerpt}</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        <Contact title={a.contactTitle} items={a.contact} />
      </main>
      <SiteFooter locale={locale} />
    </div>
  );
}
