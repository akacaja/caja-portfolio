"use client";

import { useCallback, useRef, useState } from "react";
import type { CompareBlock } from "@/content/cases/types";

/* Duas imagens sobrepostas (ex.: templates × página final) com um divisor
   para arrastar. Imagens altas rolam dentro da moldura, as duas juntas. */
export function CaseCompare({ b }: { b: CompareBlock }) {
  const [pos, setPos] = useState(50);
  const box = useRef<HTMLDivElement>(null);

  const moveTo = useCallback((clientX: number) => {
    const r = box.current?.getBoundingClientRect();
    if (!r) return;
    setPos(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)));
  }, []);

  const onDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    moveTo(e.clientX);
  };
  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) moveTo(e.clientX);
  };
  const onKey = (e: React.KeyboardEvent) => {
    const step = e.shiftKey ? 10 : 2;
    if (e.key === "ArrowLeft") setPos((p) => Math.max(0, p - step));
    else if (e.key === "ArrowRight") setPos((p) => Math.min(100, p + step));
    else if (e.key === "Home") setPos(0);
    else if (e.key === "End") setPos(100);
    else return;
    e.preventDefault();
  };

  const ratio = b.right.aspectRatio ?? b.left.aspectRatio ?? "16 / 9";
  const label = [b.leftLabel, b.rightLabel].filter(Boolean).join(" × ");

  return (
    <figure className="cst-figure cst-compare">
      <div ref={box} className="cst-cmp" style={{ ["--pos" as string]: `${pos}%` }}>
        <div className="cst-cmp-scroll">
          <div className="cst-cmp-stage" style={{ aspectRatio: ratio }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={b.right.src} alt={b.right.alt ?? ""} loading="lazy" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="cst-cmp-top" src={b.left.src} alt={b.left.alt ?? ""} loading="lazy" />
          </div>
        </div>
        {b.leftLabel && <span className="cst-cmp-label cst-cmp-label--l">{b.leftLabel}</span>}
        {b.rightLabel && <span className="cst-cmp-label cst-cmp-label--r">{b.rightLabel}</span>}
        <div
          className="cst-cmp-handle"
          role="slider"
          tabIndex={0}
          aria-label={label || "Compare"}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(pos)}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onKeyDown={onKey}
        >
          <span className="cst-cmp-knob" aria-hidden>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M7 5 2 10l5 5M13 5l5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </div>
      </div>
      {b.caption && <figcaption className="cst-caption">{b.caption}</figcaption>}
    </figure>
  );
}
