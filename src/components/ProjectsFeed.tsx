import { localizedPath, type Locale } from "@/lib/i18n";
import type { Project } from "@/lib/notion";

function parseOutcomes(raw: string) {
  return raw
    .split("\n")
    .filter(Boolean)
    .map((line) => {
      const [value, ...rest] = line.split("|");
      return { value: value.trim(), label: rest.join("|").trim() };
    });
}

export function ProjectsFeed({
  projects,
  locale,
}: {
  projects: Project[];
  locale: Locale;
}) {
  return (
    <div className="projects-feed">
      {projects.map((p, idx) => {
        const imageUrl = p.thumbnail ?? p.cover;
        const outcomes = p.outcomes ? parseOutcomes(p.outcomes) : [];

        return (
          <div key={p.id}>
            <a
              href={localizedPath(locale, `/work/${p.slug}`)}
              className="project-entry"
            >
              <div className="project-entry-text">
                <h2 className="project-entry-client">
                  {p.brandName || p.title}
                </h2>
                {p.summary && (
                  <p className="project-entry-tagline">{p.summary}</p>
                )}
                {outcomes.length > 0 && (
                  <div className="project-entry-metrics">
                    {outcomes.map((m, i) => (
                      <div key={i} className="project-metric">
                        <span className="project-metric-value">{m.value}</span>
                        <span className="project-metric-label">{m.label}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="project-entry-media">
                {imageUrl && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={imageUrl}
                    alt={p.title}
                    className="project-entry-img"
                  />
                )}
              </div>
            </a>

            {idx < projects.length - 1 && (
              <hr className="project-divider" />
            )}
          </div>
        );
      })}
    </div>
  );
}
