import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { SiteFooter } from "@/components/SiteFooter";
import { AboutTimeline } from "@/components/AboutTimeline";
import { AboutMural } from "@/components/AboutMural";
import { ABOUT_PHOTO, OPEN_TO_WORK, about } from "@/content/about";
import { loadMural } from "@/content/mural";
import { dict, type Locale, localizedPath } from "@/lib/i18n";
import { OG_IMAGES, SITE } from "@/lib/site";

/* Página "Sobre mim" (/about e /pt/about). Conteúdo em src/content/about.ts.
   Mesma coluna de 1040px dos cases, com o Header e o rodapé do site. */

export function aboutMetadata(locale: Locale): Metadata {
  const t = about[locale];
  return {
    title: t.metaTitle,
    description: t.metaDescription,
    alternates: {
      canonical: `${SITE.url}${localizedPath(locale, "/about")}`,
      languages: { en: "/about", pt: "/pt/about" },
    },
    openGraph: { title: t.metaTitle, description: t.metaDescription, images: OG_IMAGES },
  };
}

export function AboutView({ locale }: { locale: Locale }) {
  const t = about[locale];
  const back = dict[locale].case.backShort;

  return (
    <div className="hm">
      <Header locale={locale} variant="case" backHref={localizedPath(locale, "/")} backLabel={back} />
      <main id="main" className="cst ab">
        <div className="cst-content">
          {/* 1. Intro */}
          <section className="ab-intro">
            <div className="ab-photo">
              {ABOUT_PHOTO ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={ABOUT_PHOTO} alt={t.photoAlt} />
              ) : (
                // PENDÊNCIA: foto (ABOUT_PHOTO em src/content/about.ts)
                <span className="ab-photo-ph" aria-hidden />
              )}
            </div>
            <div className="ab-intro-text">
              {OPEN_TO_WORK && (
                <p className="ab-badge">
                  <span className="ab-badge-dot" aria-hidden />
                  {t.badge}
                </p>
              )}
              <h1 className="cst-title ab-title">{t.title}</h1>
              <p className="ab-lead">{t.intro}</p>
            </div>
          </section>

          {/* 2. Ferramentas do dia a dia */}
          <section className="ab-section" aria-labelledby="ab-tools">
            <h2 id="ab-tools" className="cst-section-title">
              {t.toolsLabel}
            </h2>
            <ul className="ab-tools">
              {t.tools
                .filter((tool) => tool.icon)
                .map((tool) => (
                  <li key={tool.name} className="ab-tool">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img className="ab-tool-icon" src={tool.icon} width={28} height={28} alt="" aria-hidden />
                    {tool.name}
                  </li>
                ))}
            </ul>
          </section>

          {/* 3. Experiência */}
          <section className="ab-section" aria-labelledby="ab-experience">
            <h2 id="ab-experience" className="cst-section-title">
              {t.experienceTitle}
            </h2>
            <AboutTimeline experience={t.experience} top={t.rulerTop} bottom={t.rulerBottom} label={t.rulerLabel} lang={locale} />

            <div className="ab-cols">
              <div>
                <h3 className="ab-label">{t.educationTitle}</h3>
                <ul className="ab-facts">
                  {t.education.map((e) => (
                    <li key={e.title}>
                      <strong>{e.title}</strong>
                      <span>{e.detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="ab-label">{t.languagesTitle}</h3>
                <ul className="ab-facts">
                  {t.languages.map((l) => (
                    <li key={l.name}>
                      <strong>{l.name}</strong>
                      <span>{l.level}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* 4. Além do trabalho, com o mural de fotos logo abaixo
                 (fotos de public/assets/v2/mural, descrições em content/mural.md) */}
          <section className="ab-section ab-section--mural" aria-label={t.muralTitle}>
            <p className="ab-beyond">{t.beyond}</p>
            <AboutMural photos={loadMural()} label={t.muralLabel} placeholder={t.photoPlaceholder} closeLabel={t.muralClose} lang={locale} />
          </section>
        </div>
      </main>
      <SiteFooter locale={locale} />
    </div>
  );
}
