/* About page view — used at /about and /en/about */
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { VennDiagram } from "@/components/VennDiagram";
import { XpTimeline } from "@/components/XpTimeline";
import { dict, type Locale } from "@/lib/i18n";
import { EXPERIENCE, HOBBIES_PT, HOBBIES_EN, PRINCIPLES_PT, PRINCIPLES_EN, SITE } from "@/lib/site";

export function AboutView({ locale }: { locale: Locale }) {
  const t = dict[locale].about;
  const hobbies = locale === "pt" ? HOBBIES_PT : HOBBIES_EN;
  const principles = locale === "pt" ? PRINCIPLES_PT : PRINCIPLES_EN;

  return (
    <>
      <Header locale={locale} />
      <main id="main">
        {/* SECTION 1 — Hero with photo */}
        <section className="about-hero">
          <div className="about-hero-photo" aria-hidden>
            <span className="about-hero-photo-icon" aria-hidden>👤</span>
          </div>
          <div className="about-hero-text">
            <span className="about-hero-label">
              <span className="sec-num-tag">#01</span>
              <span>{t.hero.label}</span>
            </span>
            <h1 className="about-hero-title">{t.hero.title}</h1>
            <p className="about-hero-p">{t.hero.p1}</p>
            <p className="about-hero-p">{t.hero.p2}</p>
            <div className="about-hero-cv">
              <a href="/cv.pdf" download className="about-cv-btn">
                <span>{t.cv}</span>
                <span className="arr" aria-hidden>↓</span>
              </a>
              <span className="about-cv-caption">{t.cvNote}</span>
            </div>
          </div>
        </section>

        {/* SECTION 2 — Experience timeline */}
        <section className="about-xp">
          <header className="sec-head reveal">
            <div className="sec-label-group">
              <span className="sec-num-tag">#02</span>
              <span className="sec-label mono">{t.sec2}</span>
            </div>
            <span className="sec-rule" />
          </header>
          <XpTimeline items={EXPERIENCE} sideLabel={t.sideProject} />
        </section>

        {/* SECTION 3 — Venn diagram + principles */}
        <section className="about-work">
          <header className="sec-head reveal">
            <div className="sec-label-group">
              <span className="sec-num-tag">#03</span>
              <span className="sec-label mono">{t.sec3}</span>
            </div>
            <span className="sec-rule" />
          </header>
          <div className="work-inner">
            <div className="venn-diagram">
              <VennDiagram locale={locale} />
            </div>
            <div className="work-principles">
              <ol className="principles-list">
                {principles.map((p) => (
                  <li key={p.num} className="principle-item">
                    <span className="principle-num">{p.num}</span>
                    <div className="principle-body">
                      <h3 className="principle-title">{p.title}</h3>
                      <p className="principle-desc">{p.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* SECTION 4 — Hobbies */}
        <section className="about-hobbies">
          <header className="sec-head reveal">
            <div className="sec-label-group">
              <span className="sec-num-tag">#04</span>
              <span className="sec-label mono">{t.sec4}</span>
            </div>
            <span className="sec-rule" />
          </header>
          <div className="hobby-grid">
            {hobbies.map((h) => (
              <article key={h.name} className="hobby-card">
                <div className="hobby-card-thumb">
                  {h.img
                    ? /* eslint-disable-next-line @next/next/no-img-element */
                      <img src={h.img} alt={h.name} />
                    : <span aria-hidden>{h.icon}</span>
                  }
                </div>
                <div className="hobby-card-body">
                  <span className="hobby-card-title">{h.name}</span>
                  {h.body && <span className="hobby-card-desc">{h.body}</span>}
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
      <Footer locale={locale} />
    </>
  );
}

export function aboutMetadata(locale: Locale) {
  const title = locale === "pt" ? "Sobre" : "About";
  return {
    title,
    alternates: {
      canonical: `${SITE.url}${locale === "en" ? "/en" : ""}/about`,
      languages: { pt: `${SITE.url}/about`, en: `${SITE.url}/en/about` },
    },
  };
}
