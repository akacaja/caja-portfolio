"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import type { AboutExperience } from "@/content/about";

/* Experiência na página "Sobre mim".
   Régua: um tracinho por experiência, do mais recente (topo, "hoje") ao mais antigo
   (base, 2017). O comprimento de cada tracinho é proporcional ao tempo na empresa.
   Sob o cursor, o tracinho mais próximo fica selecionado (preto) e os vizinhos crescem
   um pouco, como uma lupa.
   Painel: como o seletor de data do iPhone, a experiência selecionada fica em foco e a
   seguinte aparece logo abaixo, esmaecida. Até 640px, e sem JavaScript, aparece a lista. */

const GAP = 64; // distância entre tracinhos
const MIN_LEN = 28; // tracinho da experiência mais curta
const MAX_LEN = 190; // tracinho da mais longa
const DWELL = 140; // ms que o ponteiro precisa ficar sobre uma experiência para trocar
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
  const [cursor, setCursor] = useState<number | null>(null); // y do cursor na régua
  const [kb, setKb] = useState(0); // escolha pelo teclado (0 = mais recente)
  const ruler = useRef<HTMLDivElement>(null);

  const target = cursor !== null ? Math.min(jobs.length - 1, Math.max(0, Math.round(cursor / GAP))) : kb;
  // com o mouse, a troca espera o ponteiro parar um instante (DWELL): passar por cima
  // rápido não faz o painel pular de experiência em experiência
  const [selected, setSelected] = useState(target);
  const pointing = cursor !== null;
  useEffect(() => {
    if (target === selected) return;
    if (!pointing) {
      setSelected(target);
      return;
    }
    const id = window.setTimeout(() => setSelected(target), DWELL);
    return () => window.clearTimeout(id);
  }, [target, selected, pointing]);
  const sel = jobs[selected];

  const onMove = (e: React.PointerEvent) => {
    const r = ruler.current?.getBoundingClientRect();
    if (!r) return;
    setCursor(Math.min(H, Math.max(0, e.clientY - r.top)));
  };
  // o mouse sobre o painel também troca de experiência, como na régua: a altura do
  // ponteiro no painel corresponde à mesma altura na régua (e a régua acompanha)
  const picker = useRef<HTMLDivElement>(null);
  const onPanelMove = (e: React.PointerEvent) => {
    if (e.pointerType === "touch") return; // no toque, o painel só rola a página
    const r = picker.current?.getBoundingClientRect();
    if (!r) return;
    const f = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
    setCursor(f * H);
  };
  const onLeave = () => {
    // ao sair, fica na última experiência apontada (como um seletor que parou ali)
    if (cursor !== null) setKb(target);
    setCursor(null);
  };
  const onKey = (e: React.KeyboardEvent) => {
    let next = selected;
    if (e.key === "ArrowUp") next = Math.max(0, selected - 1);
    else if (e.key === "ArrowDown") next = Math.min(jobs.length - 1, selected + 1);
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = jobs.length - 1;
    else return;
    e.preventDefault();
    setCursor(null);
    setKb(next);
  };

  // seletor: desloca a coluna para a experiência selecionada ficar no topo do painel
  const col = useRef<HTMLDivElement>(null);
  const [shift, setShift] = useState(0);
  useLayoutEffect(() => {
    setJs(true);
    const item = col.current?.children[selected] as HTMLElement | undefined;
    if (item) setShift(item.offsetTop);
  }, [selected]);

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
            onPointerMove={onMove}
            onPointerDown={onMove}
            onPointerLeave={onLeave}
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

        <div ref={picker} className="ab-tl-picker" onPointerMove={onPanelMove} onPointerLeave={onLeave}>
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
