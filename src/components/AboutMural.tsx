"use client";

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import type { MuralPhoto } from "@/content/about";

/* Mural da página "Sobre mim": um canvas sem fim, como em "Endless Canvas"
   (Anton Proshkuratov). Fotos pequenas e bem espaçadas numa grade levemente irregular
   e inclinada, que se repete em todas as direções (cópias da mesma foto ficam longe
   umas das outras). Quanto mais longe do centro, mais desfocada e
   apagada a foto (profundidade de campo). Arrasta com o ponteiro, com inércia suave.
   Clicar numa foto a abre em destaque, com uma breve descrição.

   Desempenho: só as células visíveis existem no DOM; a posição do plano e o desfoque
   de cada foto são atualizados direto no DOM a cada quadro, sem re-render do React. */

const CELL = 260; // tamanho da célula da grade (foto + espaço em volta)
const PLACEHOLDER_TONES = ["#DDE4EA", "#E6E1DA", "#DCE6DD", "#E4DEE8", "#E9E4D6", "#D9E3EC"];
const RATIOS = [4 / 5, 1, 5 / 4, 3 / 4, 4 / 3];
// quantas células cabem, mais ou menos, na área visível do mural (desktop, largura total)
const VIS_COLS = 6.4;
const VIS_ROWS = 2.6;

/* A foto de cada célula é (col + linha × passo) mod n: cada sequência de n células
   seguidas tem todas as fotos uma vez, e cada linha começa deslocada. O passo é o que
   deixa duas cópias da mesma foto o mais longe possível, em proporção à área visível. */
function bestStep(n: number) {
  if (n < 2) return 0;
  let best = 1;
  let bestScore = -1;
  for (let s = 1; s < n; s++) {
    let score = n / VIS_COLS; // mesma linha: a cópia está n colunas adiante
    for (let dr = 1; dr <= n; dr++) {
      let dc = (-dr * s) % n;
      if (dc < 0) dc += n;
      if (dc > n / 2) dc -= n;
      score = Math.min(score, Math.max(Math.abs(dc) / VIS_COLS, dr / VIS_ROWS));
    }
    if (score > bestScore) {
      bestScore = score;
      best = s;
    }
  }
  return best;
}

const mod = (a: number, n: number) => ((a % n) + n) % n;

/** Número pseudoaleatório fixo para cada célula (o mural é sempre igual) */
function hash(c: number, r: number, k: number) {
  let h = Math.imul(c, 374761393) + Math.imul(r, 668265263) + Math.imul(k, 2147483647);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

interface Tile {
  key: string;
  col: number;
  row: number;
  idx: number; // qual foto (ou placeholder)
  w: number;
  h: number;
  dx: number; // desvio dentro da célula
  dy: number;
  rot: number;
}

function tileAt(col: number, row: number, idx: number): Tile {
  const ratio = RATIOS[Math.floor(hash(col, row, 1) * RATIOS.length)];
  // lado maior entre 140 e 168px: bastante espaço livre em volta de cada foto
  const long = 140 + hash(col, row, 2) * 28;
  const w = ratio >= 1 ? long : long * ratio;
  const h = ratio >= 1 ? long / ratio : long;
  return {
    key: `${col},${row}`,
    col,
    row,
    idx,
    w,
    h,
    dx: (hash(col, row, 4) - 0.5) * (CELL - w) * 0.4,
    dy: (hash(col, row, 5) - 0.5) * (CELL - h) * 0.4,
    rot: (hash(col, row, 6) - 0.5) * 4,
  };
}

const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

export function AboutMural({
  photos,
  label,
  placeholder,
  closeLabel,
  lang,
}: {
  photos: MuralPhoto[];
  label: string;
  placeholder: string;
  closeLabel: string;
  lang: "en" | "pt";
}) {
  const n = photos.length || PLACEHOLDER_TONES.length;
  const step = useMemo(() => bestStep(n), [n]);
  const box = useRef<HTMLDivElement>(null);
  const plane = useRef<HTMLDivElement>(null);
  const off = useRef({ x: 0, y: 0 }); // deslocamento do canvas (px)
  const vel = useRef({ x: 0, y: 0 });
  const size = useRef({ w: 0, h: 0 });
  const raf = useRef(0);
  const reduce = useRef(false);

  // célula do canto superior esquerdo visível: só muda o React quando cruza uma célula
  const [origin, setOrigin] = useState({ c: 0, r: 0, cols: 0, rows: 0 });

  const tiles = useMemo(() => {
    const out: Tile[] = [];
    for (let r = origin.r; r < origin.r + origin.rows; r++)
      for (let c = origin.c; c < origin.c + origin.cols; c++) out.push(tileAt(c, r, mod(c + r * step, n)));
    return out;
  }, [origin, n, step]);

  /** Aplica a posição e o desfoque de profundidade (direto no DOM) */
  const paint = useCallback(() => {
    const { w, h } = size.current;
    const { x, y } = off.current;
    if (plane.current) plane.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    // células que precisam existir (com uma de folga em volta)
    const c0 = Math.floor(-x / CELL) - 1;
    const r0 = Math.floor(-y / CELL) - 1;
    const cols = Math.ceil(w / CELL) + 3;
    const rows = Math.ceil(h / CELL) + 3;
    setOrigin((o) => (o.c === c0 && o.r === r0 && o.cols === cols && o.rows === rows ? o : { c: c0, r: r0, cols, rows }));
    // profundidade de campo: foco no centro, desfoque e transparência nas bordas
    plane.current?.querySelectorAll<HTMLElement>(".ab-tile").forEach((el) => {
      const cx = Number(el.dataset.cx) + x - w / 2;
      const cy = Number(el.dataset.cy) + y - h / 2;
      const d = Math.hypot(cx / (w / 2), cy / (h / 2));
      const f = smooth(0.5, 1.25, d);
      const blur = Math.round(f * 3 * 2) / 2; // em meios pixels: menos trabalho para o navegador
      el.style.filter = blur ? `blur(${blur}px)` : "";
      el.style.opacity = String(1 - smooth(0.7, 1.4, d) * 0.5);
    });
  }, []);

  // inércia ao soltar: desacelera devagar
  const glide = useCallback(() => {
    cancelAnimationFrame(raf.current);
    const step = () => {
      const v = vel.current;
      if (Math.abs(v.x) < 0.05 && Math.abs(v.y) < 0.05) return;
      off.current.x += v.x;
      off.current.y += v.y;
      v.x *= 0.93;
      v.y *= 0.93;
      paint();
      raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
  }, [paint]);

  useLayoutEffect(() => {
    reduce.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const el = box.current;
    if (!el) return;
    const measure = () => {
      const r = el.getBoundingClientRect();
      size.current = { w: r.width, h: r.height };
      paint();
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => {
      ro.disconnect();
      cancelAnimationFrame(raf.current);
    };
  }, [paint]);

  // depois de cada render (células novas), aplica o desfoque nelas também
  useLayoutEffect(() => {
    paint();
  }, [tiles, paint]);

  /* ---------- arraste ---------- */
  const drag = useRef<{ id: number; x: number; y: number; t: number; moved: boolean } | null>(null);
  const onDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (open) return;
    cancelAnimationFrame(raf.current);
    vel.current = { x: 0, y: 0 };
    drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY, t: performance.now(), moved: false };
  };
  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    const dx = e.clientX - d.x;
    const dy = e.clientY - d.y;
    if (!d.moved && Math.hypot(dx, dy) < 5) return; // ainda pode ser um clique
    if (!d.moved) {
      d.moved = true;
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        /* sem captura, o arraste funciona igual dentro da área */
      }
    }
    const now = performance.now();
    const dt = Math.max(1, now - d.t);
    off.current.x += dx;
    off.current.y += dy;
    // velocidade em px por quadro (~16ms), suavizada e limitada: a inércia é sempre suave
    const cap = (v: number) => Math.max(-28, Math.min(28, v));
    vel.current = {
      x: cap(vel.current.x * 0.5 + (dx / Math.max(dt, 8)) * 16 * 0.5),
      y: cap(vel.current.y * 0.5 + (dy / Math.max(dt, 8)) * 16 * 0.5),
    };
    d.x = e.clientX;
    d.y = e.clientY;
    d.t = now;
    paint();
  };
  const onUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    drag.current = null;
    if (!d) return;
    if (d.moved) {
      if (!reduce.current && performance.now() - d.t < 80) glide();
      return;
    }
    // clique (sem arrastar): abre a foto clicada
    const tile = (e.target as HTMLElement).closest<HTMLElement>(".ab-tile");
    if (tile) openTile(tile);
  };

  /* ---------- foto em destaque ---------- */
  const [open, setOpen] = useState<{ idx: number; from: DOMRect } | null>(null);
  const shown = useRef<HTMLImageElement | HTMLSpanElement | null>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);

  const openTile = (tile: HTMLElement) => {
    const media = tile.firstElementChild as HTMLElement | null;
    if (!media) return;
    const i = Number(tile.dataset.idx);
    setOpen({ idx: i, from: media.getBoundingClientRect() });
    // analytics: qual foto do mural foi aberta (Umami, se estiver carregado)
    const umami = (window as unknown as { umami?: { track: (e: string, d?: object) => void } }).umami;
    umami?.track("Mural photo", { photo: photos[i]?.src.split("/").pop() ?? "placeholder" });
  };

  // abre a partir do lugar da foto no mural (FLIP), com uma transição suave
  useLayoutEffect(() => {
    if (!open || !shown.current) return;
    closeBtn.current?.focus({ preventScroll: true });
    if (reduce.current) return;
    const to = shown.current.getBoundingClientRect();
    const f = open.from;
    const sx = f.width / to.width;
    const sy = f.height / to.height;
    const tx = f.left + f.width / 2 - (to.left + to.width / 2);
    const ty = f.top + f.height / 2 - (to.top + to.height / 2);
    shown.current.animate(
      [{ transform: `translate(${tx}px, ${ty}px) scale(${sx}, ${sy})` }, { transform: "none" }],
      { duration: 620, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
    );
  }, [open]);

  // devolve o foco ao mural; o contorno de foco só aparece se fechou pelo teclado
  const close = (byKeyboard = false) => {
    setOpen(null);
    box.current?.focus({ preventScroll: true, focusVisible: byKeyboard } as FocusOptions);
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (open) {
      if (e.key === "Escape") {
        e.preventDefault();
        close(true);
      }
      return;
    }
    const step = e.shiftKey ? 360 : 120;
    const moves: Record<string, [number, number]> = {
      ArrowLeft: [step, 0],
      ArrowRight: [-step, 0],
      ArrowUp: [0, step],
      ArrowDown: [0, -step],
    };
    const m = moves[e.key];
    if (m) {
      e.preventDefault();
      cancelAnimationFrame(raf.current);
      if (reduce.current) {
        off.current.x += m[0];
        off.current.y += m[1];
        paint();
      } else {
        // anda com a mesma inércia do arraste
        vel.current = { x: m[0] * 0.07, y: m[1] * 0.07 };
        glide();
      }
      return;
    }
    if (e.key === "Enter" || e.key === " ") {
      // abre a foto mais perto do centro
      e.preventDefault();
      const { w, h } = size.current;
      const r = box.current!.getBoundingClientRect();
      let best: HTMLElement | null = null;
      let bd = Infinity;
      plane.current?.querySelectorAll<HTMLElement>(".ab-tile").forEach((el) => {
        const t = el.getBoundingClientRect();
        const d = Math.hypot(t.left + t.width / 2 - (r.left + w / 2), t.top + t.height / 2 - (r.top + h / 2));
        if (d < bd) {
          bd = d;
          best = el;
        }
      });
      if (best) openTile(best);
    }
  };

  const photo = open ? photos[open.idx] : undefined;
  const caption = photo
    ? (typeof photo.caption === "object" ? photo.caption[lang] : photo.caption) || photo.alt
    : placeholder;

  return (
    <div
      ref={box}
      className={`ab-mural${open ? " is-open" : ""}`}
      tabIndex={0}
      role="region"
      aria-label={label}
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={() => (drag.current = null)}
      onKeyDown={onKey}
    >
      <div className="ab-mural-tilt">
        <div ref={plane} className="ab-mural-plane">
          {tiles.map((t) => {
            const cx = t.col * CELL + CELL / 2 + t.dx;
            const cy = t.row * CELL + CELL / 2 + t.dy;
            const p = photos[t.idx];
            return (
              <div
                key={t.key}
                className="ab-tile"
                data-cx={cx}
                data-cy={cy}
                data-idx={t.idx}
                style={{ left: cx - t.w / 2, top: cy - t.h / 2, width: t.w, height: t.h, rotate: `${t.rot.toFixed(2)}deg` }}
              >
                {p ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={p.src} alt="" draggable={false} loading="lazy" />
                ) : (
                  <span style={{ background: PLACEHOLDER_TONES[t.idx % PLACEHOLDER_TONES.length] }} />
                )}
              </div>
            );
          })}
        </div>
      </div>
      <span className="ab-mural-fade" aria-hidden />

      {open && (
        <div className="ab-mural-focus" role="dialog" aria-modal="true" aria-label={caption || label} onPointerDown={(e) => e.stopPropagation()} onClick={() => close()}>
          <figure className="ab-mural-figure" onClick={(e) => e.stopPropagation()}>
            {photo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img ref={(el) => { shown.current = el; }} src={photo.src} alt={caption} />
            ) : (
              <span
                ref={(el) => { shown.current = el; }}
                className="ab-mural-figure-ph"
                style={{ background: PLACEHOLDER_TONES[open.idx % PLACEHOLDER_TONES.length] }}
              />
            )}
            {caption && <figcaption>{caption}</figcaption>}
          </figure>
          <button ref={closeBtn} type="button" className="ab-mural-close" onClick={(e) => close(e.detail === 0)} aria-label={closeLabel}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
              <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}
