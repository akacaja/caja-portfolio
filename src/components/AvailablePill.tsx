"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkle } from "lucide-react";
import { cn } from "@/lib/utils";
import { SITE } from "@/lib/site";

export function AvailablePill({ locale, className }: { locale: "pt" | "en"; className?: string }) {
  const [hovered, setHovered] = useState(false);

  const short = locale === "pt" ? "Disponível" : "Available";

  return (
    <div
      className={cn("relative inline-flex", className)}
      style={{ isolation: "isolate" }}
    >
      {/* Spark superior esquerdo — atrás do pill */}
      <motion.div
        className="pointer-events-none absolute"
        style={{ zIndex: 0, left: "6px", top: "-6px" }}
        animate={hovered ? {
          x: -8,
          y: -8,
          opacity: 1,
          rotate: [0, 360],
          transition: {
            x: { duration: 0.3, ease: "easeOut" as const },
            y: { duration: 0.3, ease: "easeOut" as const },
            opacity: { duration: 0.2 },
            rotate: { duration: 2, ease: "linear" as const, repeat: Infinity },
          },
        } : {
          x: 0,
          y: 0,
          opacity: 0,
          rotate: 0,
          transition: { duration: 0.2 },
        }}
      >
        <Sparkle size={14} className="text-[var(--accent-available)]" />
      </motion.div>

      {/* Spark inferior direito — atrás do pill */}
      <motion.div
        className="pointer-events-none absolute"
        style={{ zIndex: 0, right: "6px", bottom: "-6px" }}
        animate={hovered ? {
          x: 8,
          y: 8,
          opacity: 1,
          rotate: [0, 360],
          transition: {
            x: { duration: 0.3, ease: "easeOut" as const },
            y: { duration: 0.3, ease: "easeOut" as const },
            opacity: { duration: 0.2 },
            rotate: { duration: 2, ease: "linear" as const, repeat: Infinity },
          },
        } : {
          x: 0,
          y: 0,
          opacity: 0,
          rotate: 0,
          transition: { duration: 0.2 },
        }}
      >
        <Sparkle size={14} className="text-[var(--accent-available)]" />
      </motion.div>

      {/* Pill — z:1, na frente dos sparks; bg sólido atua como máscara */}
      <motion.div
        style={{ zIndex: 1, position: "relative" }}
        className="inline-flex items-center gap-1 rounded-full border border-[var(--rule)] bg-[var(--bg-elevated)] px-3 py-1.5 text-sm cursor-default overflow-hidden"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-available)] shrink-0" />
        <span className="text-[var(--ink-soft)] whitespace-nowrap">{short}</span>
        <AnimatePresence>
          {hovered && (
            <motion.span
              key="long"
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: "auto", opacity: 1, transition: { duration: 0.4, ease: [0.25, 0.1, 0.25, 1] as const } }}
              exit={{ width: 0, opacity: 0, transition: { duration: 0.2, ease: [0.4, 0, 1, 0.6] as const } }}
              className="whitespace-nowrap overflow-hidden inline-flex items-center gap-0"
            >
              <span className="text-[var(--mid)]">
                {locale === "pt" ? "\u00A0para projetos freelance.\u00A0" : "\u00A0for freelance projects.\u00A0"}
              </span>
              <a
                href={SITE.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="pill-cta-link"
                onClick={(e) => e.stopPropagation()}
              >
                {locale === "pt" ? "Fale comigo." : "Let's talk."}
              </a>
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
