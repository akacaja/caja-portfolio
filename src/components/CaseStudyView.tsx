import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Fragment } from "react";
import { Header } from "@/components/Header";
import { SiteFooter } from "@/components/SiteFooter";
import { ThumbMedia } from "@/components/ThumbMedia";
import { CaseCompare } from "@/components/CaseCompare";
import { MoreCarousel } from "@/components/MoreCarousel";
import {
  ACCENT_COLORS,
  CASE_SLUGS,
  PROJECT_ORDER,
  caseTags,
  getCaseStudy,
  home,
  thumbSrc,
  thumbVideo,
  type CaseBlock,
  type CaseMedia,
} from "@/content";
import { dict, type Locale, localizedPath } from "@/lib/i18n";
import { OG_IMAGES, SITE } from "@/lib/site";

/* Template das páginas de case (Figma "Index / EN", nó 50:6640).
   O conteúdo de cada case vem de src/content/cases/. */

export const generateCaseStudyParams = () => CASE_SLUGS.map((slug) => ({ slug }));

export function caseStudyMetadata(slug: string, locale: Locale): Metadata {
  const c = getCaseStudy(slug, locale);
  if (!c) return {};
  const title = `${c.title} · ${c.client}`;
  return {
    title,
    description: c.subtitle,
    alternates: {
      canonical: `${SITE.url}${localizedPath(locale, `/work/${slug}`)}`,
      languages: { en: `/work/${slug}`, pt: `/pt/work/${slug}` },
    },
    openGraph: { title, description: c.subtitle, images: OG_IMAGES },
  };
}

const pad = (n: number) => String(n).padStart(2, "0");

/** **negrito**, *itálico* e [link](url) dentro do texto */
function Inline({ text }: { text: string }) {
  const parts: React.ReactNode[] = [];
  const re = /\*\*(.+?)\*\*|\*(.+?)\*|\[([^\]]+)\]\(([^)\s]+)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    const k = m.index;
    if (m[1]) parts.push(<strong key={k}>{m[1]}</strong>);
    else if (m[2]) parts.push(<em key={k}>{m[2]}</em>);
    else {
      const external = /^https?:/.test(m[4]);
      parts.push(
        <a key={k} href={m[4]} className="cst-link" {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
          {m[3]}
        </a>,
      );
    }
    last = re.lastIndex;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}

const ORDERED = /^\d+[.)]\s+/;

/** Parágrafos separados por linha em branco; linhas "- " viram lista e
    "1. " lista numerada. <small>…</small> vira uma nota em texto menor. */
function RichText({ body }: { body: string }) {
  return (
    <>
      {body.split(/\n\s*\n/).map((chunk, i) => {
        const lines = chunk.split("\n");
        const isItem = (l: string) => l.startsWith("- ") || ORDERED.test(l);
        const text = lines.filter((l) => !isItem(l)).join(" ");
        const items = lines.filter(isItem).map((l) => l.replace(/^- /, "").replace(ORDERED, ""));
        const ordered = lines.some((l) => ORDERED.test(l));
        const small = text.match(/^<small>([\s\S]*)<\/small>$/i);
        const List = ordered ? "ol" : "ul";
        return (
          <Fragment key={i}>
            {text.length > 0 &&
              (small ? (
                <p className="cst-note">
                  <Inline text={small[1]} />
                </p>
              ) : (
                <p>
                  <Inline text={text} />
                </p>
              ))}
            {items.length > 0 && (
              <List>
                {items.map((it) => (
                  <li key={it}>
                    <Inline text={it} />
                  </li>
                ))}
              </List>
            )}
          </Fragment>
        );
      })}
    </>
  );
}

function Media({ m }: { m: CaseMedia }) {
  const alt = m.alt ?? m.caption ?? "";
  const style = { aspectRatio: m.aspectRatio ?? "1920 / 1080" };
  return (
    <figure className="cst-figure">
      <div className={`cst-frame${m.bare ? " cst-frame--bare" : ""}`} style={style}>
        {m.video ? (
          <video poster={m.poster} autoPlay loop muted playsInline preload="metadata" aria-label={alt}>
            {m.videoWebm && <source src={m.videoWebm} type="video/webm" />}
            <source src={m.video} type="video/mp4" />
          </video>
        ) : m.src ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={m.src} alt={alt} loading="lazy" />
        ) : null}
      </div>
      {m.caption && <figcaption className="cst-caption">{m.caption}</figcaption>}
    </figure>
  );
}

function Block({ b }: { b: CaseBlock }) {
  switch (b.type) {
    case "text":
      return (
        <div className="cst-text">
          <RichText body={b.body} />
        </div>
      );
    case "media":
      return (
        <div className={`cst-media${b.layout ? ` cst-media--${b.layout}` : ""}`}>
          {b.items.map((m, i) => (
            <Media key={i} m={m} />
          ))}
        </div>
      );
    case "takeaway":
      // frase entre aspas: estilo de citação (Figma 65:8618), com a fonte embaixo
      if (/^["“«]/.test(b.text.trim())) {
        return (
          <figure className="cst-quote">
            <div className="cst-quote-body">
              <blockquote className="cst-quote-text">
                <Inline text={b.text} />
              </blockquote>
              {b.note && (
                <p className="cst-quote-note">
                  <Inline text={b.note} />
                </p>
              )}
              {b.label && <figcaption className="cst-quote-cite">{b.label.replace(/:\s*$/, "")}</figcaption>}
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="cst-quote-sep" src="/images/quote-separator.svg" width={42} height={2} alt="" aria-hidden />
          </figure>
        );
      }
      return (
        <div className="cst-takeaway">
          <p className="cst-takeaway-label">{b.label}</p>
          <p className="cst-takeaway-text">
            <Inline text={b.text} />
          </p>
          {b.note && (
            <p className="cst-takeaway-note">
              <Inline text={b.note} />
            </p>
          )}
        </div>
      );
    case "subsection":
      return (
        <div className="cst-sub">
          <h3 className="cst-sub-title">{b.title}</h3>
          <div className="cst-text">
            <RichText body={b.body} />
          </div>
        </div>
      );
    case "compare":
      return (
        <div className="cst-media">
          <CaseCompare b={b} />
        </div>
      );
    case "metrics":
      return (
        <dl className="cst-metrics">
          {b.items.map((it) => (
            <div key={it.label} className="cst-metric">
              <dt>{it.label}</dt>
              <dd>{it.value}</dd>
            </div>
          ))}
        </dl>
      );
  }
}

export function CaseStudyView({ slug, locale }: { slug: string; locale: Locale }) {
  const c = getCaseStudy(slug, locale);
  if (!c) notFound();
  const t = dict[locale].case;

  // todos os outros cases, na ordem da Home, a partir do seguinte a este (dá a volta)
  const ordered = [...CASE_SLUGS].sort(
    (a, b) => (PROJECT_ORDER.indexOf(a) + 1 || 99) - (PROJECT_ORDER.indexOf(b) + 1 || 99),
  );
  const at = ordered.indexOf(slug);
  const relatedSlugs = c.related ?? [...ordered.slice(at + 1), ...ordered.slice(0, Math.max(at, 0))];
  const related = relatedSlugs
    .map((s) => {
      const rc = getCaseStudy(s, locale);
      const card = home[locale].projects.find((p) => p.slug === s);
      return rc && card ? { slug: s, tags: caseTags(rc), title: rc.title, desc: rc.subtitle, accent: card.accent, thumb: card.thumb } : null;
    })
    .filter((r): r is NonNullable<typeof r> => r !== null);

  return (
    <div className="hm">
      <Header locale={locale} variant="case" backHref={localizedPath(locale, "/")} backLabel={t.backShort} />
      <main id="main" className="cst">
        <article className="cst-content">
          <header className="cst-head">
            <p className="cst-tags">
              {caseTags(c).map((tag, i) => (
                <Fragment key={i}>
                  {i > 0 && <span aria-hidden>•</span>}
                  <span>{tag}</span>
                </Fragment>
              ))}
            </p>
            <div className="cst-head-text">
              <h1 className="cst-title">{c.title}</h1>
              <p className="cst-subtitle">{c.subtitle}</p>
            </div>
          </header>

          <dl className="cst-meta">
            {c.meta.map((m) => (
              <div key={m.label} className="cst-meta-item">
                <dt>{m.label}</dt>
                <dd>{m.value}</dd>
              </div>
            ))}
          </dl>

          <div className="cst-hero">
            <Media m={c.hero} />
          </div>

          {c.sections.map((s, i) => (
            <section key={i} className="cst-section" aria-labelledby={`section-${i + 1}`}>
              <h2 id={`section-${i + 1}`} className="cst-section-title">
                {pad(i + 1)} · {s.title}
              </h2>
              {s.blocks.map((b, j) => (
                <Block key={j} b={b} />
              ))}
            </section>
          ))}
        </article>

        {related.length > 0 && (
          <MoreCarousel
            title={t.moreProjects}
            prevLabel={locale === "pt" ? "Projetos anteriores" : "Previous projects"}
            nextLabel={locale === "pt" ? "Mais projetos" : "More projects"}
          >
              {related.map((r) => (
                <Link key={r.slug} href={localizedPath(locale, `/work/${r.slug}`)} className="hm-card cst-card">
                  <div className="cst-card-thumb" style={{ background: ACCENT_COLORS[r.accent] }}>
                    <ThumbMedia src={thumbSrc(r.thumb)} video={thumbVideo(r.thumb)} />
                  </div>
                  <div className="hm-card-info">
                    {r.tags.length > 0 && <p className="hm-card-meta">{r.tags.join(" • ")}</p>}
                    <h3 className="hm-card-title cst-card-title">{r.title}</h3>
                    <p className="hm-card-desc cst-card-desc">{r.desc}</p>
                  </div>
                </Link>
              ))}
          </MoreCarousel>
        )}
      </main>
      <SiteFooter locale={locale} />
    </div>
  );
}
