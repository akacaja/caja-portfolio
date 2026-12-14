"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  title: string;
  tag: string;
  imageUrl: string;
  href: string;
  cta?: string;
  brandColor?: string;
  featured?: boolean;
  className?: string;
}

export function ProjectCard({
  title,
  tag,
  imageUrl,
  href,
  cta = "Ver projeto",
  brandColor,
  featured,
  className,
}: ProjectCardProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <a
      href={href}
      className={cn("project-card", className)}
      data-featured={featured ? "true" : undefined}
      style={{ backgroundColor: brandColor ?? "var(--bg)" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="project-card-thumb-wrap" style={{ perspective: "800px" }}>
        <motion.img
          src={imageUrl}
          alt={title}
          animate={{
            rotateY: hovered ? 0 : -8,
          }}
          transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] as const }}
          style={{ transformStyle: "preserve-3d" }}
          className="project-card-thumb"
        />
      </div>

      <div className="project-card-footer">
        <div>
          <p className="project-card-tag">{tag}</p>
          <h3 className="project-card-title">{title}</h3>
        </div>
        <div className="project-card-btn">
          <span>{cta}</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </div>
      </div>
    </a>
  );
}
