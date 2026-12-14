"use client";
import * as React from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  type SpringOptions,
} from "motion/react";
import { cn } from "@/lib/utils";

function generateStars(count: number, seed: number) {
  const stars: { x: number; y: number }[] = [];
  let s = seed;
  for (let i = 0; i < count; i++) {
    s = (s * 1664525 + 1013904223) & 0xffffffff;
    const x = ((s >>> 0) % 10000) / 100;
    s = (s * 1664525 + 1013904223) & 0xffffffff;
    const y = ((s >>> 0) % 10000) / 100;
    stars.push({ x, y });
  }
  return stars;
}

const SPRING_CONFIG: SpringOptions = { stiffness: 300, damping: 30 };
const STAR_COLOR = "rgba(245, 243, 237, 0.55)";

interface StarLayerProps {
  count: number;
  size: number;
  seed: number;
  parallaxX: ReturnType<typeof useSpring>;
  parallaxY: ReturnType<typeof useSpring>;
  multiplier: number;
}

function StarLayer({ count, size, seed, parallaxX, parallaxY, multiplier }: StarLayerProps) {
  const stars = React.useMemo(() => generateStars(count, seed), [count, seed]);

  return (
    <motion.div
      aria-hidden
      className="absolute inset-0"
      style={{
        x: multiplier === 1 ? parallaxX : undefined,
        y: multiplier === 1 ? parallaxY : undefined,
      }}
    >
      {stars.map((star, i) => (
        <span
          key={i}
          className="absolute rounded-full"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: size,
            height: size,
            background: STAR_COLOR,
            transform: multiplier !== 1
              ? `translate(calc(var(--px, 0px) * ${multiplier}), calc(var(--py, 0px) * ${multiplier}))`
              : undefined,
          }}
        />
      ))}
    </motion.div>
  );
}

interface StarsBackgroundProps {
  children: React.ReactNode;
  className?: string;
}

export function StarsBackground({ children, className }: StarsBackgroundProps) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, SPRING_CONFIG);
  const springY = useSpring(mouseY, SPRING_CONFIG);

  const handleMouseMove = React.useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!window.matchMedia("(pointer: coarse)").matches) {
        const { left, top, width, height } =
          e.currentTarget.getBoundingClientRect();
        mouseX.set(((e.clientX - left) / width - 0.5) * 20);
        mouseY.set(((e.clientY - top) / height - 0.5) * 20);
      }
    },
    [mouseX, mouseY]
  );

  const handleMouseLeave = React.useCallback(() => {
    mouseX.set(0);
    mouseY.set(0);
  }, [mouseX, mouseY]);

  return (
    <div
      className={cn("relative overflow-hidden", className)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div
        aria-hidden
        className="absolute pointer-events-none"
        style={{ inset: "-100% 0 0 0", height: "300%" }}
        animate={{ y: [0, -2000] }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
      >
        <StarLayer count={600} size={1} seed={1} parallaxX={springX} parallaxY={springY} multiplier={1} />
        <StarLayer count={280} size={2} seed={2} parallaxX={springX} parallaxY={springY} multiplier={1.5} />
        <StarLayer count={120} size={3} seed={3} parallaxX={springX} parallaxY={springY} multiplier={2} />
      </motion.div>

      <div className="relative" style={{ zIndex: 1 }}>
        {children}
      </div>
    </div>
  );
}
