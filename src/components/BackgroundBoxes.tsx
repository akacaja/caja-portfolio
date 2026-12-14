"use client";
import React from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

const COLORS = [
  "rgba(245, 243, 237, 0.12)",
  "rgba(245, 243, 237, 0.18)",
  "rgba(245, 243, 237, 0.08)",
  "rgba(74, 222, 128, 0.15)",
  "rgba(74, 222, 128, 0.10)",
  "rgba(138, 138, 133, 0.20)",
  "rgba(232, 229, 220, 0.10)",
];

const getRandomColor = () => COLORS[Math.floor(Math.random() * COLORS.length)];

const rows = new Array(60).fill(null);
const cols = new Array(60).fill(null);

export const BoxesCore = ({ className, ...rest }: { className?: string }) => {
  // useReducedMotion moved here — disables animation only, never hides the grid
  const shouldReduce = useReducedMotion();

  return (
    // Outer wrapper: fills footer exactly, clips overflow
    <div
      aria-hidden
      className={cn("absolute inset-0 overflow-hidden", className)}
      style={{
        WebkitMaskImage: "linear-gradient(to bottom, black 40%, rgba(0,0,0,0.15) 100%)",
        maskImage: "linear-gradient(to bottom, black 40%, rgba(0,0,0,0.15) 100%)",
      }}
      {...rest}
    >
      {/* Inner grid: extends 100% beyond footer in each direction so the skew transform
          never leaves a visible gap. top/left/right/bottom: -100% of the footer size. */}
      <div
        className="flex flex-col"
        style={{
          position: "absolute",
          top: "-100%",
          left: "-100%",
          right: "-100%",
          bottom: "-100%",
          transform: "skewX(-48deg) skewY(14deg) scale(0.675)",
        }}
      >
        {rows.map((_, ri) => (
          <div
            key={`row-${ri}`}
            className="flex shrink-0 h-8 border-b border-[rgba(245,243,237,0.06)]"
          >
            {cols.map((_, ci) => (
              <motion.div
                key={`col-${ci}`}
                className="w-16 shrink-0 h-8 border-l border-[rgba(245,243,237,0.06)] relative"
                {...(!shouldReduce
                  ? {
                      whileHover: {
                        backgroundColor: getRandomColor(),
                        transition: { duration: 0 },
                      },
                      animate: {
                        backgroundColor: "rgba(0,0,0,0)",
                        transition: { duration: 1.5, ease: "easeOut" },
                      },
                    }
                  : {})}
              >
                {ri % 2 === 0 && ci % 2 === 0 && (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="1.5"
                    stroke="currentColor"
                    className="absolute h-6 w-10 top-[-14px] left-[-22px] text-[rgba(245,243,237,0.04)] stroke-[1px]"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 6v12m6-6H6"
                    />
                  </svg>
                )}
              </motion.div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export const Boxes = React.memo(BoxesCore);

// BackgroundBoxes: always renders — useReducedMotion handled inside BoxesCore
export function BackgroundBoxes({ className }: { className?: string }) {
  return <Boxes className={className} />;
}
