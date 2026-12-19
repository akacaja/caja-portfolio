"use client";

import Link from "next/link";
import { useLayoutEffect, useRef, useState } from "react";

/* Botão "Learn more" da home: ao clicar, a pílula se divide em um "X" (à esquerda,
   volta ao estado inicial), "About me" e "View my CV". As peças saem do centro da
   pílula original e se espalham com uma curva de mola curta (só transform e opacity),
   das mais próximas para as mais distantes. */

export function LearnMore({
  label,
  aboutLabel,
  aboutHref,
  cvLabel,
  cvHref,
  closeLabel,
}: {
  label: string;
  aboutLabel: string;
  aboutHref: string;
  cvLabel: string;
  cvHref: string;
  closeLabel: string;
}) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const first = useRef<HTMLAnchorElement>(null);
  const moved = useRef(false); // só move o foco depois de uma interação

  // cada peça começa no centro da pílula "Learn more": mede a distância até lá
  useLayoutEffect(() => {
    const r = root.current;
    const t = trigger.current;
    if (!r || !t) return;
    const measure = () => {
      const tc = t.offsetLeft + t.offsetWidth / 2;
      const parts = [...r.querySelectorAll<HTMLElement>(".lm-part")].map((el) => ({
        el,
        from: tc - (el.offsetLeft + el.offsetWidth / 2),
      }));
      // ordem de saída: das peças mais perto do centro para as mais longe (e o inverso ao fechar)
      const order = [...parts].sort((a, b) => Math.abs(a.from) - Math.abs(b.from));
      parts.forEach(({ el, from }) => {
        const i = order.findIndex((p) => p.el === el);
        el.style.setProperty("--lm-from", `${from}px`);
        el.style.setProperty("--lm-i", String(i));
        el.style.setProperty("--lm-j", String(parts.length - 1 - i));
      });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(r);
    return () => ro.disconnect();
  }, []);

  useLayoutEffect(() => {
    if (!moved.current) return;
    if (open) first.current?.focus({ preventScroll: true });
    else trigger.current?.focus({ preventScroll: true });
  }, [open]);

  const toggle = (v: boolean) => {
    moved.current = true;
    setOpen(v);
  };

  return (
    <div
      ref={root}
      className={`lm${open ? " is-open" : ""}`}
      onKeyDown={(e) => {
        if (open && e.key === "Escape") toggle(false);
      }}
    >
      <button
        ref={trigger}
        type="button"
        className="pill-btn lm-trigger"
        aria-expanded={open}
        aria-controls="lm-options"
        data-umami-event="Learn more"
        onClick={() => toggle(true)}
      >
        {label}
      </button>
      <div id="lm-options" className="lm-options" role="group" aria-label={label}>
        <button
          type="button"
          className="pill-btn lm-part lm-close"
          aria-label={closeLabel}
          data-umami-event="Learn more: close"
          onClick={() => toggle(false)}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
            <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>
        <Link ref={first} href={aboutHref} className="pill-btn pill-btn--dark lm-part" data-umami-event="About me">
          {aboutLabel}
        </Link>
        <a href={cvHref} target="_blank" rel="noopener" className="pill-btn lm-part" data-umami-event="View CV">
          {cvLabel}
        </a>
      </div>
    </div>
  );
}
