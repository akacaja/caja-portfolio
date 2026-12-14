/* Case study view — /work/[slug] */
import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ContentNav } from "@/components/ContentNav";
import { NotionBlocks } from "@/components/NotionBlocks";
import { Thumb, inferThumbKind, PICSUM } from "@/components/Thumb";
import { dict, type Locale, localizedPath } from "@/lib/i18n";
import { getProjectBySlug, getProjects, getPageBlocks } from "@/lib/notion";
import { SITE } from "@/lib/site";

export const revalidate = 60;

interface Outcome { big: string; lbl: string; }
interface Quote { text: string; by: string; }

export async function CaseView({ slug, locale }: { slug: string; locale: Locale }) {
  const project = await getProjectBySlug(slug);
  if (!project) notFound();

  const blocks = await getPageBlocks(project.id);
  const all = await getProjects();
  const idx = all.findIndex((p) => p.id === project.id);
  const prevProject = idx > 0 ? all[idx - 1] : null;
  const nextProject = idx < all.length - 1 ? all[idx + 1] : null;
  const t = dict[locale].case;

  const kind = inferThumbKind(project.tags);
  const seed = project.slug || project.id;
  const heroSrc = project.cover ?? PICSUM[kind](seed);
  const color = project.brandColor ?? "#2B4EFF";

  // Outcomes / quote / team are optional — left empty until Notion schema
  // gains the supporting fields. The structured markup below stays ready.
  const outcomes = [] as Outcome[];
  const quote = null as Quote | null;
  const team = "" as string;

  return (
    <>
      <Header locale={locale} />
      <main id="main">
        <section className="case-hero">
          <Link href={localizedPath(locale, locale === "pt" ? "/projetos" : "/projects")} className="back">
            <span className="arr" aria-hidden>←</span>
            <span>{t.back.replace(/^← ?/, "")}</span>
          </Link>

          <h1 id="caseTitle">{project.title}</h1>
          {project.summary && <p className="lede">{project.summary}</p>}

          <div className="case-meta-grid">
            {project.brandName && (
              <div className="cell"><h5>{t.client}</h5><p>{project.brandName}</p></div>
            )}
            {project.role && (
              <div className="cell"><h5>{t.role}</h5><p>{project.role}</p></div>
            )}
            {project.year && (
              <div className="cell"><h5>{t.period}</h5><p>{project.year}</p></div>
            )}
            {team && (
              <div className="cell"><h5>{t.team}</h5><p>{team}</p></div>
            )}
            {project.tags.length > 0 && (
              <div className="cell"><h5>{t.tags}</h5><p>{project.tags.join(" · ")}</p></div>
            )}
          </div>
        </section>

        <div className="case-hero-img">
          <div className="frame">
            <Thumb kind={kind} color={color} src={heroSrc} />
          </div>
        </div>

        <article className="case-body">
          <NotionBlocks blocks={blocks} />
        </article>

        {outcomes.length > 0 && (
          <section className="outcomes">
            <div className="outcomes-inner">
              <div className="section-head" style={{ marginBottom: 48 }}>
                <div className="section-label">
                  <span className="mono" style={{ color: "rgba(255,255,255,0.7)" }}>{t.outcomesLabel}</span>
                </div>
              </div>
              <h2 className="section-title" style={{ marginBottom: 64, maxWidth: "18ch" }}>
                {t.outcomesTitle}
              </h2>
              <div className="outcomes-grid">
                {outcomes.map((o, i) => (
                  <div key={i} className="out">
                    <div className="big">{o.big}</div>
                    <p>{o.lbl}</p>
                  </div>
                ))}
              </div>
              {quote && (
                <>
                  <blockquote className="quote">&ldquo;{quote.text}&rdquo;</blockquote>
                  <div className="attribution">— {quote.by}</div>
                </>
              )}
            </div>
          </section>
        )}

        <ContentNav
          locale={locale}
          prev={prevProject ? { title: prevProject.title, href: localizedPath(locale, `/work/${prevProject.slug}`) } : undefined}
          next={nextProject ? { title: nextProject.title, href: localizedPath(locale, `/work/${nextProject.slug}`) } : undefined}
        />
      </main>
      <Footer locale={locale} />
    </>
  );
}

export async function caseMetadata(slug: string, locale: Locale) {
  const project = await getProjectBySlug(slug);
  if (!project) return { title: "Not found" };
  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: project.title,
      description: project.summary,
      images: project.cover ? [{ url: project.cover }] : undefined,
    },
    alternates: {
      canonical: `${SITE.url}${locale === "en" ? "/en" : ""}/work/${slug}`,
      languages: { pt: `${SITE.url}/work/${slug}`, en: `${SITE.url}/en/work/${slug}` },
    },
  };
}

export async function generateCaseStaticParams() {
  const projects = await getProjects();
  return projects.map((p) => ({ slug: p.slug }));
}
