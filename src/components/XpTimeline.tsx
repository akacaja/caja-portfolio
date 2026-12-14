"use client";
import { motion, useReducedMotion } from "motion/react";

interface XpItem {
  role: string;
  co: string;
  period: string;
  tag: string;
  current?: boolean;
  side?: boolean;
}

interface XpTimelineProps {
  items: XpItem[];
  sideLabel: string;
}

export function XpTimeline({ items, sideLabel }: XpTimelineProps) {
  const shouldReduce = useReducedMotion();

  return (
    <ol className="xp-timeline">
      {items.map((x, i) => {
        const isMainCurrent = x.current && !x.side;
        const animProps = shouldReduce
          ? {}
          : {
              initial: { opacity: 0, y: 20 },
              whileInView: { opacity: 1, y: 0 } as const,
              viewport: { once: true, margin: "-50px" },
              transition: {
                duration: 0.4,
                delay: i * 0.05,
                ease: [0.25, 0.1, 0.25, 1] as const,
              },
            };

        return (
          <motion.li
            key={i}
            className={`xp-item${isMainCurrent ? " xp-current" : ""}`}
            {...animProps}
          >
            <span className="xp-dot" />
            <div className="xp-text">
              <div className="xp-row">
                <h3 className="xp-role">{x.role}</h3>
                <span className="xp-period">{x.period}</span>
              </div>
              <div className="xp-row">
                <div className="xp-company-block">
                  <span className="xp-company">{x.co}</span>
                  {x.side && <span className="xp-note">{sideLabel}</span>}
                </div>
                <span className="xp-tag">{x.tag}</span>
              </div>
            </div>
          </motion.li>
        );
      })}
    </ol>
  );
}
