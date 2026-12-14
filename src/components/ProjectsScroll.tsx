"use client";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight } from "lucide-react";
import type { Project } from "@/lib/notion";
import { dict, type Locale, localizedPath } from "@/lib/i18n";
import { isLightColor } from "@/lib/utils";

const HEADER_HEIGHT = 66;

export function ProjectsScroll({
  projects,
  locale,
}: {
  projects: Project[];
  locale: Locale;
}) {
  const t = dict[locale];
  const [activeIdx, setActiveIdx] = useState(0);
  const outerRef = useRef<HTMLDivElement>(null);
  const projPath = localizedPath(
    locale,
    locale === "pt" ? "/projetos" : "/projects"
  );

  useEffect(() => {
    const handleScroll = () => {
      const outer = outerRef.current;
      if (!outer) return;
      const stickyStart = outer.offsetTop - HEADER_HEIGHT;
      const progress = Math.max(0, window.scrollY - stickyStart);
      const stepHeight = window.innerHeight - HEADER_HEIGHT;
      const newIdx = Math.min(
        Math.round(progress / stepHeight),
        projects.length - 1
      );
      setActiveIdx(newIdx);

      const inProjects = window.scrollY > stickyStart;
      document.body.dataset.inProjects = inProjects ? "true" : "false";
      if (inProjects) {
        document.body.dataset.headerTheme = isLightColor(projects[newIdx].brandColor) ? "light" : "dark";
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      delete document.body.dataset.inProjects;
      delete document.body.dataset.headerTheme;
    };
  }, [projects.length, projects]);

  const active = projects[activeIdx];
  if (!active) return null;

  const nextProject = projects[activeIdx + 1] ?? null;
  const companyKey = `${active.brandName ?? ""}-${active.year ?? ""}`;

  return (
    <div
      ref={outerRef}
      className="projects-scroll-outer"
      style={{
        height: `calc(${projects.length} * (100vh - ${HEADER_HEIGHT}px))`,
      }}
    >
      <div
        className="projects-scroll-fixed"
        style={{ backgroundColor: active.brandColor ?? "#181818" }}
      >
        {/* Section header */}
        <div className="projects-section-header">
          <h2 className="text-h2" style={{ color: "white" }}>
            {t.home.projects_title}
          </h2>
          <a href={projPath} className="projects-view-all text-cta-1">
            {t.home.view_all} <ArrowRight size={16} aria-hidden />
          </a>
        </div>

        {/* Info column — com fade */}
        <div className="projects-info-col">
          <AnimatePresence mode="wait">
            <motion.div
              key={`info-${activeIdx}`}
              className="project-info"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
            >
              <h3 className="text-h3" style={{ color: "white" }}>
                {active.title}
              </h3>
              {active.summary && (
                <p className="text-body-1" style={{ color: "#CBCED4" }}>
                  {active.summary}
                </p>
              )}
              {active.tags.length > 0 && (
                <div className="project-tags">
                  {active.tags.map((tag, i) => (
                    <span key={tag} className="text-tag" style={{ color: "#CBCED4" }}>
                      {i > 0 && (
                        <span style={{ color: "#6E758D" }}> ・ </span>
                      )}
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Thumbnails — posicionamento absoluto, sem fade */}
        <div className="project-thumbnails-container">
          <div className="project-thumbnail-item">
            {active.thumbnail ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={active.thumbnail} alt={active.title} />
            ) : (
              <div className="thumb-placeholder" />
            )}
          </div>
          {nextProject && (
            <div className="project-thumbnail-item">
              {nextProject.thumbnail ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={nextProject.thumbnail} alt={nextProject.title} />
              ) : (
                <div className="thumb-placeholder" />
              )}
            </div>
          )}
        </div>

        {/* Company frame */}
        <AnimatePresence mode="wait">
          <motion.div
            key={companyKey}
            className="company-frame"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
          >
            {active.brandName && (
              <p className="text-body-1" style={{ color: "white", fontWeight: 600 }}>
                {active.brandName}
              </p>
            )}
            {active.year && (
              <p className="text-body-2" style={{ color: "#CBCED4" }}>
                {active.year}
              </p>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
