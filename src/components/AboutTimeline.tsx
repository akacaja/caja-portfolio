"use client";

import { useLayoutEffect, useMemo, useRef, useState } from "react";
import type { AboutExperience } from "@/content/about";

/* Experiência na página "Sobre mim".
   Régua: um tracinho por experiência, do mais recente (topo, "hoje") ao mais antigo
   (base, 2017). O comprimento de cada tracinho é proporcional ao tempo na empresa.
   Arrastando na régua, o tracinho mais próximo fica selecionado (preto) e os vizinhos
   crescem um pouco, como uma lupa.
   Painel: como o seletor de data do iPhone, a experiência selecionada fica em foco e a
   seguinte aparece logo abaixo, esmaecida. Arrastar o painel para cima ou para baixo
   gira o seletor; ao soltar, ele para na experiência mais próxima. Até 640px, e sem JavaScript, aparece a lista. */

const GAP = 64; // distância entre tracinhos
const MIN_LEN = 28; // tracinho da experiência mais curta
const MAX_LEN = 190; // tracinho da mais longa
const BOOST = 18; // quanto os tracinhos crescem sob o cursor
const SPREAD = 40; // raio da lupa (px)

const month = (mmYYYY: string) => {
  const [m, y] = mmYYYY.split("/").map(Number);
  return y * 12 + (m - 1);
};

/** "4 yrs 2 mos" / "4 anos e 2 meses": tempo na empresa (texto para leitores de tela) */
function durationText(months: number, lang: "en" | "pt") {
  const y = Math.floor(months / 12);
  const m = months % 12;
  if (lang === "pt") {
    const parts = [y && `${y} ${y > 1 ? "anos" : "ano"}`, m && `${m} ${m > 1 ? "meses" : "mês"}`].filter(Boolean);
    return parts.join(" e ");
  }
  const parts = [y && `${y} ${y > 1 ? "yrs" : "yr"}`, m && `${m} ${m > 1 ? "mos" : "mo"}`].filter(Boolean);
  return parts.join(" ");
}

export function AboutTimeline({
  experience,
  top,
  bottom,
  label,
  lang,
}: {
  experience: AboutExperience[];
  top: string;
  bottom: string;
  label: string;
  lang: "en" | "pt";
}) {
  // da mais recente para a mais antiga (a que começou por último vem primeiro)
  const jobs = useMemo(
    () =>
      experience
        .map((e) => {
          const dur = month(e.end) - month(e.start) + 1;
          return { ...e, s: month(e.start), dur };
        })
        .sort((a, b) => b.s - a.s),
    [experience],
  );
  const maxDur = Math.max(...jobs.map((j) => j.dur));
  const minDur = Math.min(...jobs.map((j) => j.dur));
  const lenOf = (dur: number) => MIN_LEN + ((dur - minDur) / (maxDur - minDur || 1)) * (MAX_LEN - MIN_LEN);
  const H = (jobs.length - 1) * GAP;

  const [js, setJs] = useState(false);
  const [idx, setIdx] = useState(0); // experiência escolhida (0 = mais recente)
  // durante o arraste: deslocamento da coluna em px (segue o ponteiro, sem transição)
  const [dragShift, setDragShift] = useState<number | null>(null);
  const ruler = useRef<HTMLDivElement>(null);
  const picker = useRef<HTMLDivElement>(null);
  const col = useRef<HTMLDivElement>(null);

  // posição (offsetTop) de cada experiência na coluna; medida de novo se o tamanho mudar
  const [offs, setOffs] = useState<number[]>([]);
  useLayoutEffect(() => {
    setJs(true);
    const el = col.current;
    if (!el) return;
    const measure = () => setOffs([...el.children].map((c) => (c as HTMLElement).offsetTop));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const last = jobs.length - 1;
  const clampP = (p: number) => Math.min(last, Math.max(0, p));
  /** deslocamento da coluna numa posição fracionária (ex.: 1.5 = entre a 2ª e a 3ª) */
  const shiftAt = (p: number) => {
    if (!offs.length) return 0;
    const q = clampP(p);
    const i = Math.min(last - 1, Math.floor(q));
    if (i < 0) return offs[0] ?? 0;
    return offs[i] + (offs[i + 1] - offs[i]) * (q - i);
  };
  /** o inverso: em que posição fracionária está um deslocamento */
  const posAt = (sh: number) => {
    if (offs.length < 2) return 0;
    if (sh <= offs[0]) return 0;
    for (let i = 0; i < last; i++) if (sh <= offs[i + 1]) return i + (sh - offs[i]) / (offs[i + 1] - offs[i] || 1);
    return last;
  };

  const p = dragShift !== null ? posAt(dragShift) : idx;
  const selected = Math.round(clampP(p));
  const sel = jobs[selected];
  const shift = dragShift !== null ? dragShift : shiftAt(idx);

  /* ---------- arraste no painel: como girar o seletor de data do iPhone ---------- */
  const drag = useRef<{ id: number; y: number; start: number; last: number; v: number; t: number; moved: boolean } | null>(null);
  const onPanelDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    drag.current = { id: e.pointerId, y: e.clientY, start: shift, last: shift, v: 0, t: performance.now(), moved: false };
  };
  const onPanelMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    const dy = e.clientY - d.y;
    if (!d.moved) {
      if (Math.abs(dy) < 4) return;
      d.moved = true;
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        /* segue sem captura */
      }
    }
    // o conteúdo acompanha o ponteiro; além das pontas, resiste (efeito elástico)
    let sh = d.start - dy;
    const lo = shiftAt(0);
    const hi = shiftAt(last);
    if (sh < lo) sh = lo - (lo - sh) * 0.3;
    if (sh > hi) sh = hi + (sh - hi) * 0.3;
    const now = performance.now();
    d.v = d.v * 0.6 + ((sh - d.last) / Math.max(1, now - d.t)) * 0.4; // px por ms
    d.t = now;
    d.last = sh;
    setDragShift(sh);
  };
  const onPanelUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    drag.current = null;
    if (!d || d.id !== e.pointerId) return;
    if (!d.moved) {
      // clique na próxima experiência (esmaecida, abaixo): vai para ela
      const entry = (e.target as HTMLElement).closest<HTMLElement>(".ab-tl-entry.is-next");
      if (entry) setIdx(Math.min(last, idx + 1));
      return;
    }
    // solta: para na experiência mais próxima, levando em conta o impulso do gesto
    const fresh = performance.now() - d.t < 80; // parou antes de soltar: sem impulso
    const here = posAt(d.last);
    const flick = fresh ? posAt(d.last + d.v * 160) - here : 0;
    // o impulso avança no máximo uma experiência além de onde o gesto parou
    setIdx(Math.round(clampP(here + Math.max(-1, Math.min(1, flick)))));
    setDragShift(null);
  };

  /* ---------- arraste na régua: a altura do ponteiro escolhe a experiência ---------- */
  const rulerDrag = useRef<number | null>(null);
  const rulerPos = (e: React.PointerEvent) => {
    const r = ruler.current?.getBoundingClientRect();
    return r ? clampP((e.clientY - r.top) / GAP) : idx;
  };
  const onRulerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    rulerDrag.current = e.pointerId;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      /* segue sem captura */
    }
    setDragShift(shiftAt(rulerPos(e)));
  };
  const onRulerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (rulerDrag.current !== e.pointerId) return;
    setDragShift(shiftAt(rulerPos(e)));
  };
  const onRulerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (rulerDrag.current !== e.pointerId) return;
    rulerDrag.current = null;
    setIdx(Math.round(rulerPos(e)));
    setDragShift(null);
  };

  const onKey = (e: React.KeyboardEvent) => {
    let next = idx;
    if (e.key === "ArrowUp") next = Math.max(0, idx - 1);
    else if (e.key === "ArrowDown") next = Math.min(last, idx + 1);
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = last;
    else return;
    e.preventDefault();
    setIdx(next);
  };

  // lupa da régua: durante o arraste, os tracinhos perto da posição atual crescem
  const cursor = dragShift !== null ? clampP(p) * GAP : null;

  return (
    <div className="ab-tl" data-js={js ? "true" : undefined}>
      <div className="ab-tl-ui">
        <div className="ab-tl-ruler-wrap">
          <span className="ab-tl-edge">{top}</span>
          <div
            ref={ruler}
            className="ab-tl-ruler"
            style={{ height: H }}
            tabIndex={0}
            role="slider"
            aria-label={label}
            aria-orientation="vertical"
            aria-valuemin={1}
            aria-valuemax={jobs.length}
            aria-valuenow={selected + 1}
            aria-valuetext={`${sel.company}, ${sel.period}`}
            onPointerDown={onRulerDown}
            onPointerMove={onRulerMove}
            onPointerUp={onRulerUp}
            onPointerCancel={onRulerUp}
            onKeyDown={onKey}
          >
            {jobs.map((j, i) => {
              const len = lenOf(j.dur);
              const d = cursor === null ? Infinity : i * GAP - cursor;
              const extra = cursor === null ? 0 : BOOST * Math.exp(-(d * d) / (2 * SPREAD * SPREAD));
              return (
                <span
                  key={i}
                  className={`ab-tick${i === selected ? " is-on" : ""}`}
                  style={{ top: i * GAP, width: len, transform: `scaleX(${(len + extra) / len})` }}
                  title={durationText(j.dur, lang)}
                />
              );
            })}
          </div>
          <span className="ab-tl-edge">{bottom}</span>
        </div>

        <div
          ref={picker}
          className={`ab-tl-picker${dragShift !== null ? " is-dragging" : ""}`}
          onPointerDown={onPanelDown}
          onPointerMove={onPanelMove}
          onPointerUp={onPanelUp}
          onPointerCancel={onPanelUp}
        >
          <div ref={col} className="ab-tl-col" style={{ transform: `translateY(${-shift}px)` }}>
            {jobs.map((j, i) => {
              const state = i === selected ? "is-sel" : i === selected + 1 ? "is-next" : i < selected ? "is-past" : "is-far";
              return (
                <div key={i} className={`ab-tl-entry ${state}`} aria-hidden={i !== selected}>
                  <p className="ab-tl-period">{j.period}</p>
                  <p className="ab-tl-who">
                    <strong>{j.company}</strong> <span>· {j.role}</span>
                  </p>
                  <p className="ab-tl-desc">{j.description}</p>
                </div>
              );
            })}
          </div>
          {/* leitores de tela: anuncia só a experiência selecionada */}
          <p className="sr-only" aria-live="polite">
            {sel.period}. {sel.company}, {sel.role}. {sel.description}
          </p>
        </div>
      </div>

      {/* lista simples: celular e sem JavaScript */}
      <ol className="ab-tl-list">
        {experience.map((e, i) => (
          <li key={i} className="ab-tl-item">
            <p className="ab-tl-who">
              <strong>{e.company}</strong> <span>· {e.role}</span>
            </p>
            <p className="ab-tl-item-period">{e.period}</p>
            <p className="ab-tl-desc">{e.description}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
