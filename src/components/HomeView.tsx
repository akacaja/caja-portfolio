import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/Header";
import { WorkWheel, type WheelProject } from "@/components/WorkWheel";
import { dict, type Locale, localizedPath } from "@/lib/i18n";
import { ACCENT_COLORS, PROJECT_ORDER, caseTags, getCaseStudy, home, personalProjects, thumbSrc, thumbVideo } from "@/content";
import { SiteFooter } from "@/components/SiteFooter";
import { LearnMore } from "@/components/LearnMore";

export async function HomeView({ locale }: { locale: Locale }) {
  const t = dict[locale].home;
  const content = home[locale];

  // Ordem do Figma: Questrade (DRIP) primeiro. Título e resumo vêm da página do case.
  const ORDER = PROJECT_ORDER;
  const wheel: WheelProject[] = [...content.projects]
    .sort((a, b) => (ORDER.indexOf(a.slug) + 1 || 99) - (ORDER.indexOf(b.slug) + 1 || 99))
    .map((p) => {
      const c = getCaseStudy(p.slug, locale);
      return {
        id: p.slug,
        href: localizedPath(locale, `/work/${p.slug}`),
        name: c?.client ?? p.client,
        category: c?.projectType || c?.category || p.category,
        tags: c ? caseTags(c) : [p.category, p.year].filter(Boolean).map(String),
        title: c?.title ?? p.title,
        summary: c?.subtitle ?? p.description,
        year: c?.year ?? p.year,
        thumbnail: thumbSrc(p.thumb),
        thumbVideo: thumbVideo(p.thumb),
        color: ACCENT_COLORS[p.accent],
      };
    });

  // Projetos pessoais: escondidos por enquanto. Para mostrar de novo, troque para true.
  const SHOW_PERSONAL = false;
  const personal = SHOW_PERSONAL ? personalProjects[locale] : [];

  const articles = content.articles;

  return (
    <div className="hm">
      <Header locale={locale} variant="case" />

      <main id="main" className="hm-main">
        {/* Apresentação */}
        <section className="hm-intro">
          <div className="hm-face" aria-hidden>
            <Image src="/images/home/carol.jpg" alt="" fill sizes="332px" priority />
          </div>
          <div className="hm-intro-text">
            <div className="hm-intro-copy">
              <h1 className="hm-hi">{t.hi}</h1>
              <p className="hm-paragraph">{t.intro}</p>
            </div>
            <LearnMore
              label={t.learn_more}
              aboutLabel={t.cta_about}
              aboutHref={localizedPath(locale, "/about")}
              cvLabel={t.cta_cv}
              cvHref="/cv/cv-carolina-cajazeira-generalista-2026-12-17.pdf"
              closeLabel={t.close}
            />
          </div>
        </section>

        {/* Trabalhos selecionados: roda */}
        <WorkWheel projects={wheel} title={t.selected_work} readLabel={t.read} />

        {/* Projetos pessoais */}
        {personal.length > 0 && (
          <section className="hm-section">
            <h2 className="hm-section-title">{t.personal_projects}</h2>
            <div className="hm-cards">
              {personal.map((p) => {
                const body = (
                  <>
                    <div className="hm-card-thumb">
                      {p.thumb && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={p.thumb} alt="" loading="lazy" />
                      )}
                    </div>
                    <div className="hm-card-info">
                      <h3 className="hm-card-title">{p.title}</h3>
                      <p className="hm-card-desc">{p.description}</p>
                    </div>
                  </>
                );
                return p.href ? (
                  <Link key={p.id} href={p.href} className="hm-card">
                    {body}
                  </Link>
                ) : (
                  <article key={p.id} className="hm-card">
                    {body}
                  </article>
                );
              })}
            </div>
          </section>
        )}

        {/* Artigos */}
        {articles.length > 0 && (
          <section className="hm-section" id="articles">
            <h2 className="hm-section-title">{t.articles}</h2>
            <div className="hm-posts">
              {articles.map((post) => {
                const href = localizedPath(locale, `/writing/${post.slug}`);
                const meta = [post.date, post.readTime];
                return (
                  <article key={post.slug} className="hm-post">
                    <Link href={href} className="hm-post-thumb" tabIndex={-1} aria-hidden>
                      {post.thumb && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={post.thumb} alt="" loading="lazy" />
                      )}
                    </Link>
                    <div className="hm-post-info">
                      <div className="hm-post-text">
                        {meta.length > 0 && (
                          <p className="ww-meta">
                            {meta.map((m, i) => (
                              <span key={String(m)}>
                                {i > 0 && <span aria-hidden> • </span>}
                                {m}
                              </span>
                            ))}
                          </p>
                        )}
                        <h3 className="hm-post-title">{post.title}</h3>
                        <p className="hm-paragraph">{post.excerpt}</p>
                      </div>
                      <Link href={href} className="pill-btn">
                        {t.read}
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        )}
      </main>

      <SiteFooter locale={locale} />
    </div>
  );
}
