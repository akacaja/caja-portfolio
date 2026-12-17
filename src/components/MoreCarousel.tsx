"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/* "Mais projetos" nas páginas de case: os cards numa faixa horizontal,
   dois por vez (um no celular). As setas ao lado do título avançam e voltam
   uma página; no celular também dá para arrastar com o dedo. */
export function MoreCarousel({
  title,
  prevLabel,
  nextLabel,
  children,
}: {
  title: string;
  prevLabel: string;
  nextLabel: string;
  children: React.ReactNode;
}) {
  const track = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  // começa supondo que há mais cards à direita: as setas já vêm no HTML, sem surgir depois
  const [atEnd, setAtEnd] = useState(false);

  // destino do clique: enquanto a rolagem suave anda, as setas já mostram onde ela vai parar
  const target = useRef<number | null>(null);

  const setEdges = useCallback((left: number) => {
    const el = track.current;
    if (!el) return;
    setAtStart(left <= 2);
    setAtEnd(left + el.clientWidth >= el.scrollWidth - 2);
  }, []);

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    if (target.current !== null) {
      if (Math.abs(el.scrollLeft - target.current) > 2) return; // ainda a caminho
      target.current = null;
    }
    setEdges(el.scrollLeft);
  }, [setEdges]);

  useEffect(() => {
    update();
    const el = track.current;
    if (!el) return;
    const ro = new ResizeObserver(update);
    ro.observe(el);
    // fim da rolagem (inclusive se o encaixe parar num ponto diferente do previsto)
    const end = () => {
      target.current = null;
      update();
    };
    el.addEventListener("scrollend", end);
    return () => {
      ro.disconnect();
      el.removeEventListener("scrollend", end);
    };
  }, [update]);

  const go = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    // uma "página": a largura visível mais o espaço entre os cards
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const max = el.scrollWidth - el.clientWidth;
    const from = target.current ?? el.scrollLeft;
    const to = Math.min(max, Math.max(0, from + dir * (el.clientWidth + gap)));
    target.current = to;
    setEdges(to); // já no clique, sem esperar a animação
    el.scrollTo({ left: to, behavior: reduce ? "auto" : "smooth" });
  };

  const single = atStart && atEnd; // cabe tudo: sem setas

  return (
    <section className="cst-more" aria-labelledby="more-projects">
      <div className="cst-more-head">
        <h2 id="more-projects" className="cst-more-title">
          {title}
        </h2>
        {!single && (
          <div className="cst-more-nav">
            <button type="button" className="cst-more-btn" onClick={() => go(-1)} disabled={atStart} aria-label={prevLabel}>
              <Chevron dir="left" />
            </button>
            <button type="button" className="cst-more-btn" onClick={() => go(1)} disabled={atEnd} aria-label={nextLabel}>
              <Chevron dir="right" />
            </button>
          </div>
        )}
      </div>
      <div ref={track} className="cst-more-list cst-more-track" onScroll={update}>
        {children}
      </div>
    </section>
  );
}

function Chevron({ dir }: { dir: "left" | "right" }) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
      <path
        d={dir === "left" ? "M12.5 4.5 7 10l5.5 5.5" : "M7.5 4.5 13 10l-5.5 5.5"}
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
