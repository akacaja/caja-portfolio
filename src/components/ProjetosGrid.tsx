"use client";

import Link from "next/link";
import { localizedPath, type Locale } from "@/lib/i18n";
import type { Project } from "@/lib/notion";

type CardSize = "large" | "medium" | "small";

function getSize(indexInBlock: number): CardSize {
  if (indexInBlock === 0) return "large";
  if (indexInBlock <= 2) return "medium";
  return "small";
}

function ProjetosCard({
  project,
  size,
  locale,
}: {
  project: Project;
  size: CardSize;
  locale: Locale;
}) {
  const imageUrl = project.thumbnail ?? project.cover;

  return (
    <Link
      href={localizedPath(locale, `/work/${project.slug}`)}
      className={`projetos-card projetos-card--${size}`}
    >
      <div className="projetos-card-img">
        {imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={imageUrl} alt={project.title} />
        ) : (
          <div
            className="projetos-card-placeholder"
            style={
              project.brandColor
                ? { background: project.brandColor }
                : undefined
            }
          />
        )}
      </div>
      <div className="projetos-card-info">
        <h3 className="projetos-card-title">{project.title}</h3>
        {project.tags.length > 0 && (
          <div className="projetos-card-tags">
            {project.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
        )}
      </div>
    </Link>
  );
}

interface ProjetosGridProps {
  projects: Project[];
  locale: Locale;
  loadMoreLabel?: string;
}

export function ProjetosGrid({ projects, locale }: ProjetosGridProps) {
  return (
    <div className="projetos-grid">
      {projects.map((p, i) => (
        <ProjetosCard
          key={p.id}
          project={p}
          size={getSize(i % 6)}
          locale={locale}
        />
      ))}
    </div>
  );
}
