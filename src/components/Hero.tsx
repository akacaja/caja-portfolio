"use client";
import { dict, type Locale, localizedPath } from "@/lib/i18n";
import { inferThumbKind, PICSUM } from "@/components/Thumb";
import { AvailablePill } from "@/components/AvailablePill";
import { ProjectCard } from "@/components/ProjectCard";
import type { Project } from "@/lib/notion";

export function Hero({ locale, projects = [] }: { locale: Locale; projects?: Project[] }) {
  const t = dict[locale];
  const words = t.hero.title_words;

  return (
    <section className="hero">
      <AvailablePill locale={locale} />

      <h1 className="hero-title">
        {words.map((w, i, arr) => {
          const last = i === arr.length - 1;
          const text = last ? w.replace(/\.$/, "") : w;
          return (
            <span className="word" key={i}>
              <span style={{ animationDelay: `${0.05 + i * 0.07}s` }}>
                {text}
                {last && <span className="period">.</span>}
                {!last && "\u00A0"}
              </span>
            </span>
          );
        })}
      </h1>

      <div className="hero-stats">
        <div className="hero-stat">
          <span className="hero-stat-num">[9]</span>
          <span className="hero-stat-lbl">{locale === "pt" ? "anos em product design" : "years in product design"}</span>
        </div>
        <div className="hero-stat">
          <span className="hero-stat-num">[12]</span>
          <span className="hero-stat-lbl">{locale === "pt" ? "produtos enviados em SaaS e fintech" : "products shipped in SaaS & fintech"}</span>
        </div>
        <div className="hero-stat">
          <span className="hero-stat-num">[09]</span>
          <span className="hero-stat-lbl">{locale === "pt" ? "empresas parceiras, de seed a Série C" : "partner companies, from seed to Series C"}</span>
        </div>
        <div className="hero-stat">
          <span className="hero-stat-num">[4.2M]</span>
          <span className="hero-stat-lbl">{locale === "pt" ? "pessoas impactadas pelo trabalho" : "people impacted by the work"}</span>
        </div>
      </div>

      {projects.length > 0 && (
        <div className="hero-projects">
          {projects.slice(0, 3).map((p) => {
            const kind = inferThumbKind(p.tags);
            const imageUrl = p.cover ?? PICSUM[kind](p.slug || p.id);
            return (
              <ProjectCard
                key={p.id}
                title={p.title}
                tag={p.tags[0] ?? ""}
                imageUrl={imageUrl}
                href={localizedPath(locale, `/work/${p.slug}`)}
                cta={locale === "pt" ? "Ver projeto" : "View project"}
                brandColor={p.brandColor ?? undefined}
              />
            );
          })}
        </div>
      )}
    </section>
  );
}
