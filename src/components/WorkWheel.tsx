"use client";

import { ThumbMedia } from "@/components/ThumbMedia";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

/**
 * "Selected work" em roda.
 *
 * Os projetos contornam o lado de fora de uma roda gigante, com o centro fora
 * da tela, à esquerda. Só se vê um arco dela: o projeto ativo no meio e os
 * vizinhos acima e abaixo, inclinados, com a borda esquerda encostada na mesma
 * linha do projeto ativo, como se dessem a volta na roda.
 *
 * A seção fica presa (sticky) enquanto a rolagem passa do primeiro ao último
 * projeto; chegando no último, a página segue para a próxima seção. A roda em si
 * é infinita: depois do último vem o primeiro, na sequência. Ela sempre para num projeto (a mola
 * leva até o mais próximo) e também gira arrastando com o mouse, sem fim.
 *
 * Ideia vinda do Viscose carousel (arco de uma roda maior que a tela).
 */

export type WheelProject = {
  id: string;
  href: string;
  name: string; // nome curto, na lista (ex.: "Questrade")
  category: string | null; // tipo do projeto, na lista (ex.: "Self-service flow")
  tags: string[]; // linha acima do título: empresa • tipo • ano
  title: string;
  summary: string | null;
  year: number | string | null;
  thumbnail: string | null;
  thumbVideo?: { mp4: string; webm?: string } | null;
  color: string | null;
};

const STEP_DEG = 15; // ângulo entre dois projetos vizinhos na roda
const GAP = 56; // espaço entre um projeto e o vizinho (px), medido na borda esquerda
const SIDE_SCALE = 0.8; // tamanho dos vizinhos em relação ao ativo
const SCROLL_PER_ITEM = 0.7; // quanto de rolagem (em alturas de tela) por projeto
const DRAG_PER_ITEM = 0.9; // arrastar ~0.9 altura de thumb = girar um projeto
const SNAP_DELAY = 140; // ms sem rolar até a página se alinhar ao projeto

const STEP = (STEP_DEG * Math.PI) / 180;

const mod = (a: number, m: number) => ((a % m) + m) % m;

export function WorkWheel({
  projects,
  title,
  readLabel,
}: {
  projects: WheelProject[];
  title: string;
  readLabel: string;
}) {
  const outerRef = useRef<HTMLDivElement>(null);
  const wheelRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const infoRefs = useRef<(HTMLDivElement | null)[]>([]);
  const rotateRef = useRef<(steps: number) => void>(() => {});
  const n = projects.length;
  // A roda tem "vagas": cada projeto aparece repetido o bastante para que a
  // volta nunca mostre um buraco (pelo menos 6 vagas na roda inteira).
  const m = n > 0 ? n * Math.ceil(6 / n) : 0;
  const [activeSlot, setActiveSlot] = useState(0);
  const active = n > 0 ? activeSlot % n : 0;

  useEffect(() => {
    const outer = outerRef.current;
    const wheel = wheelRef.current;
    if (!outer || !wheel || n === 0) return;

    const desktop = window.matchMedia("(min-width: 1000px)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let pos = 0; // posição contínua da roda, em projetos (sem limite: a roda é infinita)
    let vel = 0;
    let offset = 0; // giro acumulado por arrasto e cliques, somado ao da rolagem
    let raf = 0;
    let last = 0;
    let shown = -1;
    let thumbH = 480;
    let snapTimer = 0;
    let programmatic = false; // rolagem disparada por nós (alinhamento)
    let anchoring = false; // animando a página até uma âncora (rolagem guiada)

    // arrasto
    let dragging = false;
    let pressed = false;
    let suppressClick = false;
    let startY = 0;
    let startOffset = 0;
    let lastY = 0;
    let lastT = 0;
    let dragVel = 0; // projetos por segundo

    const measure = () => {
      const t = wheel.querySelector<HTMLElement>(".ww-thumb");
      if (t) thumbH = t.offsetHeight;
    };

    const geometry = () => {
      const range = outer.offsetHeight - window.innerHeight;
      const top = outer.getBoundingClientRect().top + window.scrollY;
      return { range, top, perItem: n > 1 ? range / (n - 1) : 1 };
    };

    // quanto a rolagem girou a roda, em projetos (do primeiro ao último)
    const scrollPos = () => {
      const { range, top } = geometry();
      return range > 0 ? Math.min(1, Math.max(0, (window.scrollY - top) / range)) * (n - 1) : 0;
    };

    // a roda sempre mira um projeto inteiro (durante o arrasto, offset é
    // fracionário e a roda segue a mão)
    const target = () => Math.round(scrollPos()) + offset;

    const paint = () => {
      const h = thumbH;
      // raio que deixa GAP px entre a borda de baixo do ativo e o canto do vizinho
      const R = (h / 2 + GAP + Math.cos(STEP) * SIDE_SCALE * (h / 2)) / Math.sin(STEP);
      for (let j = 0; j < m; j++) {
        const el = itemRefs.current[j];
        if (!el) continue;
        // distância da vaga j até o centro, dando a volta pelo caminho mais curto
        const d = mod(j - pos + m / 2, m) - m / 2;
        const ad = Math.abs(d);
        if (ad > 2.4) {
          el.style.visibility = "hidden";
          continue;
        }
        el.style.visibility = "";
        const a = d * STEP;
        const s = 1 - (1 - SIDE_SCALE) * Math.min(1, ad);
        // o ponto mais à esquerda de cada vizinho (o canto de fora) fica na
        // mesma linha da borda esquerda do projeto ativo
        const dx = Math.sin(Math.abs(a)) * s * (h / 2);
        const dy = R * Math.sin(a);
        el.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0) rotate(${(d * STEP_DEG).toFixed(3)}deg) scale(${s.toFixed(4)})`;
        el.style.opacity = String(Math.max(0, Math.min(1, 1 - (ad - 1) * 1.2)));
        el.style.zIndex = String(100 - Math.round(ad * 10));
        const info = infoRefs.current[j];
        if (info) {
          const o = Math.max(0, 1 - ad * 2.2);
          info.style.opacity = String(o);
          info.style.visibility = o < 0.02 ? "hidden" : "";
        }
      }
      const now = mod(Math.round(pos), m);
      if (now !== shown) {
        shown = now;
        setActiveSlot(now);
      }
    };

    const frame = (ms: number) => {
      const t = ms / 1000;
      const dt = Math.min(0.033, last ? t - last : 0.016);
      last = t;
      const goal = target();
      if (reduced) {
        pos = goal;
        vel = 0;
      } else {
        // mola: mais firme durante o arrasto (segue a mão), mais macia ao assentar
        const k = dragging ? 320 : 110;
        const c = 2 * Math.sqrt(k);
        vel += (k * (goal - pos) - c * vel) * dt;
        pos += vel * dt;
      }
      paint();
      if (!dragging && Math.abs(goal - pos) < 0.0005 && Math.abs(vel) < 0.0005) {
        pos = goal;
        paint();
        raf = 0;
        last = 0;
        return;
      }
      raf = requestAnimationFrame(frame);
    };

    const kick = () => {
      if (!desktop.matches) return;
      if (!raf) raf = requestAnimationFrame(frame);
    };

    // quando a rolagem para no meio de dois projetos, completa até o mais próximo
    const scheduleSnap = () => {
      clearTimeout(snapTimer);
      snapTimer = window.setTimeout(() => {
        if (dragging || pressed || anchoring || !desktop.matches) return;
        const r = outer.getBoundingClientRect();
        const pinned = r.top <= 1 && r.bottom >= window.innerHeight - 1;
        if (!pinned) return;
        const p = scrollPos();
        if (Math.abs(p - Math.round(p)) > 0.01) {
          const { top, perItem } = geometry();
          programmatic = true;
          window.scrollTo({ top: top + Math.round(p) * perItem, behavior: reduced ? "auto" : "smooth" });
        }
      }, SNAP_DELAY);
    };

    const onScroll = () => {
      kick();
      if (programmatic) {
        programmatic = false;
        return;
      }
      scheduleSnap();
    };

    // girar a roda N projetos (lista, clique num vizinho)
    rotateRef.current = (steps: number) => {
      offset += steps;
      kick();
    };

    // --- arrastar para girar (sem fim) ---
    const onDown = (e: PointerEvent) => {
      if (e.pointerType === "touch" || e.button !== 0) return;
      pressed = true;
      suppressClick = false;
      startY = lastY = e.clientY;
      lastT = performance.now();
      startOffset = offset;
      dragVel = 0;
    };
    const onMove = (e: PointerEvent) => {
      if (!pressed) return;
      const dy = e.clientY - startY;
      if (!dragging) {
        if (Math.abs(dy) < 5) return;
        dragging = true;
        suppressClick = true;
        wheel.setPointerCapture(e.pointerId);
        wheel.classList.add("is-dragging");
      }
      const pxPerItem = thumbH * DRAG_PER_ITEM;
      // arrastar para cima traz o próximo projeto
      offset = startOffset - dy / pxPerItem;
      const now = performance.now();
      const dt = Math.max(1, now - lastT) / 1000;
      dragVel = 0.8 * dragVel + 0.2 * (-(e.clientY - lastY) / pxPerItem / dt);
      lastY = e.clientY;
      lastT = now;
      kick();
    };
    const onUp = (e: PointerEvent) => {
      if (!pressed) return;
      pressed = false;
      if (!dragging) return;
      dragging = false;
      wheel.classList.remove("is-dragging");
      if (wheel.hasPointerCapture(e.pointerId)) wheel.releasePointerCapture(e.pointerId);
      // assenta no projeto mais próximo; um "peteleco" rápido já leva ao vizinho
      // (o impulso vale no máximo ~meio projeto, para nunca pular mais de um)
      const fling = Math.max(-0.6, Math.min(0.6, dragVel * 0.18));
      offset = Math.round(offset + fling);
      kick();
    };
    const onClickCapture = (e: MouseEvent) => {
      if (suppressClick) {
        e.preventDefault();
        e.stopPropagation();
        suppressClick = false;
      }
    };
    const onResize = () => {
      measure();
      kick();
    };

    /* --- Rolagem guiada ---
       Cada gesto de rolagem (um giro de roda do mouse ou um deslize no trackpad,
       mesmo "forte") vale um passo, e cada passo é uma âncora:
         apresentação → Selected Work (1º projeto) → próximo projeto → … →
         último projeto → início da seção seguinte.
       Daí para baixo a página rola normalmente. Para cima, o caminho inverso. */
    const ANCHOR_MS = 600; // duração da animação até a âncora
    const GAP_MS = 80; // uma pausa desse tamanho entre eventos = gesto novo
    // Depois de um passo, os eventos que continuam chegando são a "inércia" do
    // mesmo gesto (o trackpad segue mandando eventos cada vez mais fracos por
    // até 1-2s). Eles são ignorados; um gesto novo é reconhecido na hora por
    // uma pausa ou por um evento mais forte que o anterior.
    let inMomentum = false;
    let lastWheel = 0;
    let lastAbs = 0;
    let anchorRaf = 0;
    let anchorStart = 0;
    // passos pedidos durante a animação (positivo = descer), até 3
    let queued = 0;
    const enqueue = (dir: 1 | -1) => {
      queued = Math.sign(queued) === -dir ? dir : Math.max(-3, Math.min(3, queued + dir));
    };

    const anchors = () => {
      const { top, perItem } = geometry();
      const last = top + (n - 1) * perItem;
      const nextEl = outer.closest(".ww")?.nextElementSibling as HTMLElement | null;
      const next = nextEl
        ? nextEl.getBoundingClientRect().top + window.scrollY
        : top + outer.offsetHeight;
      return { top, perItem, last, next };
    };

    // para onde vai um passo, a partir da posição atual; null = rolagem normal
    const stepTarget = (dir: 1 | -1): number | null => {
      const y = window.scrollY;
      const { top, perItem, last, next } = anchors();
      const tol = 2;
      if (y < top - tol) return dir > 0 ? top : y > 0 ? 0 : null; // apresentação
      if (y <= last + tol) {
        // dentro da roda
        const i = Math.round((y - top) / perItem);
        if (dir > 0) return i < n - 1 ? top + (i + 1) * perItem : next;
        return i > 0 ? top + (i - 1) * perItem : 0;
      }
      if (y < next - tol) return dir > 0 ? next : last; // entre o último projeto e a próxima seção
      if (y <= next + tol) return dir > 0 ? null : last; // no topo da próxima seção
      return null;
    };

    const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

    const animateTo = (y: number) => {
      cancelAnimationFrame(anchorRaf);
      clearTimeout(snapTimer);
      const from = window.scrollY;
      if (reduced || Math.abs(y - from) < 1) {
        window.scrollTo({ top: y, behavior: "auto" });
        return;
      }
      anchoring = true;
      const start = performance.now();
      anchorStart = start;
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / ANCHOR_MS);
        window.scrollTo({ top: from + (y - from) * ease(t), behavior: "auto" });
        if (t < 1) {
          anchorRaf = requestAnimationFrame(tick);
          return;
        }
        anchoring = false;
        if (queued) {
          const dir = queued > 0 ? 1 : -1;
          queued -= dir;
          if (!step(dir)) queued = 0;
        }
      };
      anchorRaf = requestAnimationFrame(tick);
    };

    const step = (dir: 1 | -1): boolean => {
      const target = stepTarget(dir);
      if (target === null) return false;
      animateTo(target);
      return true;
    };

    const onWheel = (e: WheelEvent) => {
      if (!desktop.matches || dragging || e.ctrlKey) return; // ctrl+roda = zoom
      if (Math.abs(e.deltaY) < Math.abs(e.deltaX)) return; // rolagem horizontal
      const now = performance.now();
      // em pixels (Firefox às vezes informa em linhas ou páginas)
      const unit = e.deltaMode === 1 ? 40 : e.deltaMode === 2 ? window.innerHeight : 1;
      const abs = Math.abs(e.deltaY * unit);
      const gap = now - lastWheel;
      const prevAbs = lastAbs;
      lastWheel = now;
      lastAbs = abs;

      // gesto novo: veio depois de uma pausa longa; ou de uma pausa curta sem
      // perder força (o próximo "clique" da roda do mouse); ou acelerou em vez
      // de desacelerar (novo deslize no trackpad no meio da inércia). Uma
      // engasgada na inércia (pausa + evento mais fraco) não conta.
      const paused = gap > 300 || (gap > GAP_MS && abs >= 20 && abs >= prevAbs);
      const fresh = paused || (abs > 4 && abs > prevAbs * 1.6);

      if (anchoring) {
        // durante a animação, eventos colados são do mesmo gesto; um gesto
        // novo (depois de uma pausa, como o próximo "clique" da roda do mouse)
        // fica guardado e vira o próximo passo assim que a animação termina
        e.preventDefault();
        inMomentum = true;
        // (nos primeiros 150ms, é o mesmo gesto que disparou o passo)
        if (paused && abs >= 1 && now - anchorStart > 150) enqueue(e.deltaY > 0 ? 1 : -1);
        return;
      }
      if (inMomentum && !fresh) {
        // cauda de inércia do gesto que já deu o passo: segura a página
        e.preventDefault();
        return;
      }
      inMomentum = false;
      if (abs < 1) return;

      const dir = e.deltaY > 0 ? 1 : -1;
      if (step(dir)) {
        e.preventDefault();
        inMomentum = true;
        return;
      }
      // subindo pela seção seguinte: se este gesto cruzaria o topo dela,
      // volta direto para o último projeto (âncora, não continuidade)
      if (dir < 0) {
        const { next, last } = anchors();
        const px = e.deltaY * unit;
        if (window.scrollY > next && window.scrollY + px < next) {
          e.preventDefault();
          inMomentum = true;
          animateTo(last);
        }
      }
    };

    const onKey = (e: KeyboardEvent) => {
      if (!desktop.matches || e.altKey || e.ctrlKey || e.metaKey) return;
      const el = e.target as HTMLElement | null;
      if (el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName))) return;
      const down = ["ArrowDown", "PageDown"].includes(e.key) || (e.key === " " && !e.shiftKey);
      const up = ["ArrowUp", "PageUp"].includes(e.key) || (e.key === " " && e.shiftKey);
      if (!down && !up) return;
      if (anchoring) {
        e.preventDefault();
        enqueue(down ? 1 : -1);
        return;
      }
      if (step(down ? 1 : -1)) e.preventDefault();
    };

    measure();
    pos = target();
    paint();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    desktop.addEventListener("change", onResize);
    wheel.addEventListener("pointerdown", onDown);
    wheel.addEventListener("pointermove", onMove);
    wheel.addEventListener("pointerup", onUp);
    wheel.addEventListener("pointercancel", onUp);
    wheel.addEventListener("click", onClickCapture, true);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(snapTimer);
      cancelAnimationFrame(anchorRaf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
      desktop.removeEventListener("change", onResize);
      wheel.removeEventListener("pointerdown", onDown);
      wheel.removeEventListener("pointermove", onMove);
      wheel.removeEventListener("pointerup", onUp);
      wheel.removeEventListener("pointercancel", onUp);
      wheel.removeEventListener("click", onClickCapture, true);
    };
  }, [n, m]);

  // gira pelo caminho mais curto até o projeto i
  const goTo = (i: number) => {
    let delta = mod(i - active, n);
    if (delta > n / 2) delta -= n;
    rotateRef.current(delta);
  };

  // distância (em vagas) da vaga j até a vaga ativa, pelo caminho mais curto
  const slotOffset = (j: number) => mod(j - activeSlot + m / 2, m) - m / 2;

  if (n === 0) return null;

  return (
    <section className="ww" aria-labelledby="ww-title">
      {/* Desktop: roda presa enquanto a rolagem vai do primeiro ao último projeto */}
      <div
        ref={outerRef}
        className="ww-outer"
        style={{ height: `calc(100vh + ${(n - 1) * SCROLL_PER_ITEM * 100}vh)` }}
      >
        <div className="ww-sticky">
          <div className="ww-list">
            <h2 id="ww-title" className="ww-title">
              {title}
            </h2>
            <ol className="ww-index">
              {projects.map((p, i) => (
                <li key={p.id}>
                  <button
                    type="button"
                    className={`ww-index-item${i === active ? " is-active" : ""}`}
                    aria-current={i === active ? "true" : undefined}
                    onClick={() => goTo(i)}
                  >
                    <span className="ww-index-bar" aria-hidden />
                    <span className="ww-index-info">
                      {/* título: categoria do trabalho; subtítulo: empresa */}
                      <span className="ww-index-name">{p.category || p.name}</span>
                      {p.category && <span className="ww-index-cat">{p.name}</span>}
                    </span>
                  </button>
                </li>
              ))}
            </ol>
          </div>

          <div ref={wheelRef} className="ww-wheel">
            {Array.from({ length: m }, (_, j) => {
              const p = projects[j % n];
              const isActive = j === activeSlot;
              const step = slotOffset(j);
              return (
                <div
                  key={j}
                  ref={(el) => {
                    itemRefs.current[j] = el;
                  }}
                  className="ww-item"
                  aria-hidden={!isActive}
                >
                  <Thumb
                    project={p}
                    href={isActive ? p.href : undefined}
                    onSelect={isActive ? undefined : () => rotateRef.current(Math.round(step))}
                    tabIndex={isActive ? 0 : -1}
                  />
                  <div
                    ref={(el) => {
                      infoRefs.current[j] = el;
                    }}
                    className="ww-info"
                  >
                    <Info project={p} readLabel={readLabel} tabIndex={isActive ? 0 : -1} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Telas menores: a mesma roda, deitada (centro abaixo da tela), girando com o dedo */}
      <MobileWheel projects={projects} title={title} readLabel={readLabel} />
    </section>
  );
}

/* --- Roda no celular ---
   O centro da roda fica abaixo da tela: o projeto ativo no meio, em pé, e os
   vizinhos inclinados nas laterais, cortados pela borda. Arrastar para o lado
   gira a roda (sem fim) e ela sempre para num projeto; a página continua
   rolando normalmente para cima e para baixo. */
const M_STEP_DEG = 10; // ângulo entre vizinhos
const M_SIDE_SCALE = 0.86; // tamanho dos vizinhos
const M_GAP = 12; // espaço entre o ativo e o vizinho (px)

function MobileWheel({ projects, title, readLabel }: { projects: WheelProject[]; title: string; readLabel: string }) {
  const n = projects.length;
  const m = n > 0 ? n * Math.ceil(6 / n) : 0;
  const stageRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const rotateRef = useRef<(steps: number) => void>(() => {});
  const [activeSlot, setActiveSlot] = useState(0);
  const active = n > 0 ? activeSlot % n : 0;

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || n === 0) return;
    const mobile = window.matchMedia("(max-width: 999px)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const step = (M_STEP_DEG * Math.PI) / 180;

    let pos = 0;
    let vel = 0;
    let goal = 0;
    let raf = 0;
    let last = 0;
    let shown = -1;
    let w = 300; // largura do thumb

    let pressed = false;
    let dragging = false;
    let suppressClick = false;
    let startX = 0;
    let startY = 0;
    let startGoal = 0;
    let lastX = 0;
    let lastT = 0;
    let dragVel = 0;

    const measure = () => {
      const t = stage.querySelector<HTMLElement>(".ww-thumb");
      if (t) w = t.offsetWidth;
    };

    const paint = () => {
      // raio que deixa M_GAP px entre o ativo e o vizinho
      const R = (w / 2 + M_GAP + (M_SIDE_SCALE * w) / 2) / Math.sin(step);
      for (let j = 0; j < m; j++) {
        const el = itemRefs.current[j];
        if (!el) continue;
        const d = mod(j - pos + m / 2, m) - m / 2;
        const ad = Math.abs(d);
        if (ad > 2.2) {
          el.style.visibility = "hidden";
          continue;
        }
        el.style.visibility = "";
        const a = d * step;
        const s = 1 - (1 - M_SIDE_SCALE) * Math.min(1, ad);
        const dx = R * Math.sin(a);
        const dy = R * (1 - Math.cos(a));
        el.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0) rotate(${(d * M_STEP_DEG).toFixed(3)}deg) scale(${s.toFixed(4)})`;
        el.style.zIndex = String(100 - Math.round(ad * 10));
      }
      const now = mod(Math.round(pos), m);
      if (now !== shown) {
        shown = now;
        setActiveSlot(now);
      }
    };

    const frame = (ms: number) => {
      const t = ms / 1000;
      const dt = Math.min(0.033, last ? t - last : 0.016);
      last = t;
      if (reduced) {
        pos = goal;
        vel = 0;
      } else {
        const k = dragging ? 320 : 120;
        const c = 2 * Math.sqrt(k);
        vel += (k * (goal - pos) - c * vel) * dt;
        pos += vel * dt;
      }
      paint();
      if (!dragging && Math.abs(goal - pos) < 0.0005 && Math.abs(vel) < 0.0005) {
        pos = goal;
        paint();
        raf = 0;
        last = 0;
        return;
      }
      raf = requestAnimationFrame(frame);
    };
    const kick = () => {
      if (!mobile.matches) return;
      if (!raf) raf = requestAnimationFrame(frame);
    };

    rotateRef.current = (steps: number) => {
      goal = Math.round(goal) + steps;
      kick();
    };

    // arrastar na horizontal gira; na vertical, a página rola (touch-action: pan-y)
    const onDown = (e: PointerEvent) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      pressed = true;
      dragging = false;
      suppressClick = false;
      startX = lastX = e.clientX;
      startY = e.clientY;
      lastT = performance.now();
      startGoal = goal;
      dragVel = 0;
    };
    const onMove = (e: PointerEvent) => {
      if (!pressed) return;
      const dx = e.clientX - startX;
      if (!dragging) {
        if (Math.abs(dx) < 6) return;
        if (Math.abs(e.clientY - startY) > Math.abs(dx)) {
          pressed = false; // gesto vertical: é a página rolando
          return;
        }
        dragging = true;
        suppressClick = true;
        stage.setPointerCapture(e.pointerId);
      }
      const pxPerItem = w * 0.9;
      // arrastar para a esquerda traz o próximo projeto
      goal = startGoal - dx / pxPerItem;
      const now = performance.now();
      const dt = Math.max(1, now - lastT) / 1000;
      dragVel = 0.8 * dragVel + 0.2 * (-(e.clientX - lastX) / pxPerItem / dt);
      lastX = e.clientX;
      lastT = now;
      kick();
    };
    const onUp = (e: PointerEvent) => {
      if (!pressed) return;
      pressed = false;
      if (!dragging) return;
      dragging = false;
      if (stage.hasPointerCapture(e.pointerId)) stage.releasePointerCapture(e.pointerId);
      // um "peteleco" rápido já leva ao vizinho, nunca pula mais de um
      const fling = Math.max(-0.6, Math.min(0.6, dragVel * 0.18));
      goal = Math.round(goal + fling);
      kick();
    };
    const onClickCapture = (e: MouseEvent) => {
      if (suppressClick) {
        e.preventDefault();
        e.stopPropagation();
        suppressClick = false;
      }
    };
    const onResize = () => {
      measure();
      paint();
    };

    measure();
    paint();
    stage.addEventListener("pointerdown", onDown);
    stage.addEventListener("pointermove", onMove);
    stage.addEventListener("pointerup", onUp);
    stage.addEventListener("pointercancel", onUp);
    stage.addEventListener("click", onClickCapture, true);
    window.addEventListener("resize", onResize);
    mobile.addEventListener("change", onResize);
    return () => {
      cancelAnimationFrame(raf);
      stage.removeEventListener("pointerdown", onDown);
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerup", onUp);
      stage.removeEventListener("pointercancel", onUp);
      stage.removeEventListener("click", onClickCapture, true);
      window.removeEventListener("resize", onResize);
      mobile.removeEventListener("change", onResize);
    };
  }, [n, m]);

  const goTo = (i: number) => {
    let delta = mod(i - active, n);
    if (delta > n / 2) delta -= n;
    rotateRef.current(delta);
  };
  const slotOffset = (j: number) => mod(j - activeSlot + m / 2, m) - m / 2;

  if (n === 0) return null;
  const p = projects[active];

  return (
    <div className="ww-m">
      <h2 className="ww-title ww-m-title">{title}</h2>
      <div ref={stageRef} className="ww-m-stage" aria-roledescription="carousel">
        {Array.from({ length: m }, (_, j) => {
          const proj = projects[j % n];
          const isActive = j === activeSlot;
          const off = slotOffset(j);
          return (
            <div
              key={j}
              ref={(el) => {
                itemRefs.current[j] = el;
              }}
              className="ww-m-item"
              aria-hidden={!isActive}
            >
              <Thumb
                project={proj}
                href={isActive ? proj.href : undefined}
                onSelect={isActive ? undefined : () => rotateRef.current(Math.round(off))}
                tabIndex={isActive ? 0 : -1}
              />
            </div>
          );
        })}
      </div>
      <div className="ww-m-dots">
        {projects.map((proj, i) => (
          <button
            key={proj.id}
            type="button"
            className={`ww-m-dot${i === active ? " is-active" : ""}`}
            aria-label={proj.name}
            aria-current={i === active ? "true" : undefined}
            onClick={() => goTo(i)}
          />
        ))}
      </div>
      <div key={p.id} className="ww-info ww-m-info" aria-live="polite">
        <Info project={p} readLabel={readLabel} />
      </div>
    </div>
  );
}

function Thumb({
  project,
  href,
  onSelect,
  tabIndex,
}: {
  project: WheelProject;
  href?: string;
  onSelect?: () => void;
  tabIndex?: number;
}) {
  const inner = project.thumbnail ? (
    <ThumbMedia src={project.thumbnail} video={project.thumbVideo} draggable={false} />
  ) : (
    <span className="ww-thumb-empty" aria-hidden />
  );
  const style = { background: project.color ?? "#DCF1FF" };
  if (href) {
    return (
      <Link href={href} className="ww-thumb" style={style} tabIndex={tabIndex} aria-label={project.title}>
        {inner}
      </Link>
    );
  }
  return (
    <button type="button" className="ww-thumb" style={style} tabIndex={tabIndex} onClick={onSelect} aria-label={project.title}>
      {inner}
    </button>
  );
}

function Info({
  project,
  readLabel,
  tabIndex,
}: {
  project: WheelProject;
  readLabel: string;
  tabIndex?: number;
}) {
  const meta = project.tags;
  return (
    <>
      <div className="ww-info-text">
        {meta.length > 0 && (
          <p className="ww-meta">
            {meta.map((m, i) => (
              <span key={String(m)}>
                {i > 0 && <span aria-hidden> • </span>}
                {m}
              </span>
            ))}
          </p>
        )}
        <h3 className="ww-project-title">{project.title}</h3>
        {project.summary && <p className="ww-summary">{project.summary}</p>}
      </div>
      <Link href={project.href} className="pill-btn" tabIndex={tabIndex}>
        {readLabel}
      </Link>
    </>
  );
}
