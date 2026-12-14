"use client";

import { useEffect, useId, useRef } from "react";

/**
 * Logo "Cajá" com easter egg: ao passar o mouse, o triângulo do Á vira a
 * cabeça de um gato. O destaque é o olhar: os olhos seguem o cursor pela
 * página inteira. Orelhas e cauda se mexem de leve, em segundo plano.
 *
 * Tudo roda num único requestAnimationFrame com molas (springs) escritas à mão,
 * aplicadas pelo atributo `transform` do SVG. Assim os pontos de giro ficam
 * exatos e o loop para sozinho quando o gato volta a dormir.
 *
 * Olhos, buraco do Á e contorno das orelhas são recortes (mask), não tinta
 * branca: mostram o fundo de verdade, em qualquer tema.
 *
 * Coordenadas: as do frame "mouse enter" do Figma (512×512).
 */

type P = { x: number; y: number };

// Pontos de giro (coordenadas do SVG)
const HOLE_C: P = { x: 401, y: 306 }; // centro do buraco do Á
const TAIL_P: P = { x: 411, y: 222 }; // base da cauda
const TAIL_LEN = 120; // da base até a ponta
// Balanço da cauda (radianos e rad/s)
const TAIL_SPEED = 1.8; // ~3,5s por ida e volta
const TAIL_SWAY = 0.5; // quanto a base inclina para cada lado
const TAIL_WHIP = 0.4; // quanto a parte de cima curva para o lado oposto
const TAIL_LAG = 0; // atraso da ponta (acima de ~0.2 a ponta "estaciona" no meio)
const TAIL_BIAS = -0.35; // centro do balanço: endireita a cauda, que no desenho já pende à direita

// Cauda do Figma, quebrada em comandos e números para ser deformada a cada frame
const TAIL_D =
  "M455 115C419.606 138.215 422.913 186.315 400.825 207.724C400.393 208.142 400.405 208.845 400.862 209.235L417.798 223.675C418.702 224.447 419.423 225.41 419.909 226.495L426.53 241.287C426.606 241.458 426.843 241.461 426.882 241.278C429.51 229.079 416.258 180.984 476.052 143.09C507 123.478 480.961 97.9726 455 115Z";
const TAIL_TOKENS = TAIL_D.match(/[MCLZ]|-?\d*\.?\d+/g) ?? [];

// Eixo da cauda em repouso: da base em direção à ponta
const TAIL_AX = (() => {
  const x = 466 - TAIL_P.x;
  const y = 122 - TAIL_P.y;
  const l = Math.hypot(x, y);
  return { x: x / l, y: y / l };
})();
const TAIL_STEPS = 32;
const TAIL_MAX = TAIL_LEN * 1.3; // folga para a bolinha da ponta

/**
 * Dobra a cauda ao longo de uma espinha central, como uma corda.
 * `tangentAt(u)` dá o ângulo (radianos) da espinha em cada ponto:
 * u = 0 na base, 1 na ponta. Cada fatia da cauda gira junto com a espinha,
 * então a espessura do desenho do Figma se mantém.
 */
function bendTail(tangentAt: (u: number) => number) {
  const ds = TAIL_MAX / TAIL_STEPS;
  const cx: number[] = [TAIL_P.x];
  const cy: number[] = [TAIL_P.y];
  const ang: number[] = [tangentAt(0)];
  for (let i = 1; i <= TAIL_STEPS; i++) {
    const a = tangentAt((i * ds) / TAIL_LEN);
    const mid = (a + ang[i - 1]) / 2;
    const c = Math.cos(mid);
    const sn = Math.sin(mid);
    cx.push(cx[i - 1] + (c * TAIL_AX.x - sn * TAIL_AX.y) * ds);
    cy.push(cy[i - 1] + (sn * TAIL_AX.x + c * TAIL_AX.y) * ds);
    ang.push(a);
  }

  let out = "";
  for (let i = 0; i < TAIL_TOKENS.length; i++) {
    const tok = TAIL_TOKENS[i];
    if (/[A-Z]/.test(tok)) {
      out += tok;
      continue;
    }
    const dx = +tok - TAIL_P.x;
    const dy = +TAIL_TOKENS[++i] - TAIL_P.y;
    const along = dx * TAIL_AX.x + dy * TAIL_AX.y; // posição ao longo do eixo
    const side = -dx * TAIL_AX.y + dy * TAIL_AX.x; // distância lateral ao eixo
    let px: number, py: number, a: number, rx: number, ry: number;
    if (along <= 0) {
      // abaixo da base: gira junto com a base
      px = TAIL_P.x;
      py = TAIL_P.y;
      a = ang[0];
      rx = along * TAIL_AX.x - side * TAIL_AX.y;
      ry = along * TAIL_AX.y + side * TAIL_AX.x;
    } else {
      const f = Math.min(TAIL_STEPS, along / ds);
      const k = Math.min(TAIL_STEPS - 1, Math.floor(f));
      const t = f - k;
      px = cx[k] + (cx[k + 1] - cx[k]) * t;
      py = cy[k] + (cy[k + 1] - cy[k]) * t;
      a = ang[k] + (ang[k + 1] - ang[k]) * t;
      const over = Math.max(0, along - TAIL_MAX); // além da espinha: segue reto
      rx = over * TAIL_AX.x - side * TAIL_AX.y;
      ry = over * TAIL_AX.y + side * TAIL_AX.x;
    }
    const c = Math.cos(a);
    const sn = Math.sin(a);
    out += `${(px + c * rx - sn * ry).toFixed(2)} ${(py + sn * rx + c * ry).toFixed(2)} `;
  }
  return out;
}
const EAR_L_P: P = { x: 363.8, y: 285.4 }; // base da orelha esquerda
const EAR_R_P: P = { x: 436.7, y: 281.9 }; // base da orelha direita
const EYE_L: P = { x: 383.5, y: 304 };
const EYE_R: P = { x: 419.5, y: 304 };
const EYES_C: P = { x: 401.5, y: 304 };

// Quanto os olhos podem andar dentro do triângulo (unidades do SVG)
const EYE_RANGE = { x: 11, up: 5, down: 9 };
// Distância (px de tela) a partir da qual o olhar chega no limite.
// Curta de propósito: o logo é pequeno, então o olhar tem que virar rápido.
const EYE_REACH = 50;
// Depois de acordar, o gato fica acordado enquanto o cursor estiver até
// essa distância (px) do logo, e só volta a dormir após SLEEP_DELAY ms fora dela.
const WAKE_MARGIN = 140;
const SLEEP_DELAY = 450;

type Spring = { x: number; v: number; target: number; k: number; c: number };
const spring = (k: number, c: number): Spring => ({ x: 0, v: 0, target: 0, k, c });
const step = (s: Spring, dt: number) => {
  s.v += (s.k * (s.target - s.x) - s.c * s.v) * dt;
  s.x += s.v * dt;
};
const settled = (s: Spring) => Math.abs(s.target - s.x) < 0.001 && Math.abs(s.v) < 0.001;

const rand = (a: number, b: number) => a + Math.random() * (b - a);
const scaleAbout = (p: P, sx: number, sy = sx) =>
  `translate(${p.x} ${p.y}) scale(${sx} ${sy}) translate(${-p.x} ${-p.y})`;

export function CatLogo({ className }: { className?: string }) {
  const rawId = useId();
  const maskId = `cat-cut-${rawId.replace(/[^a-zA-Z0-9]/g, "")}`;

  const svgRef = useRef<SVGSVGElement>(null);
  const hole = useRef<SVGPathElement>(null);
  const tail = useRef<SVGGElement>(null);
  const tailPath = useRef<SVGPathElement>(null);
  const accent = useRef<SVGPathElement>(null);
  const earL = useRef<SVGGElement>(null);
  const earR = useRef<SVGGElement>(null);
  const earLCut = useRef<SVGGElement>(null);
  const earRCut = useRef<SVGGElement>(null);
  const eyeL = useRef<SVGRectElement>(null);
  const eyeR = useRef<SVGRectElement>(null);

  const engine = useRef<{ wake: (on: boolean) => void } | null>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const calm = (k: number, c: number) => (reduced ? spring(500, 45) : spring(k, c));

    // k = rigidez, c = amortecimento. c baixo = mais "elástico".
    const s = {
      hole: spring(260, 32),
      eyes: calm(260, 20), // olhos aparecem
      ears: calm(220, 17), // orelhas crescem
      tail: calm(150, 14), // cauda cresce
      earL: spring(300, 10), // flick da orelha (graus)
      earR: spring(300, 10),
      lookX: calm(240, 21), // olhar: -1..1
      lookY: calm(240, 21),
    };

    let awake = false;
    let raf = 0;
    let last = 0;
    let swayT = 0;
    let pointer: P | null = null;
    let timers: number[] = [];
    let nextTwitch = 0;
    let nextBlink = 0;
    let blinkStart = -1;

    const later = (ms: number, fn: () => void) => {
      if (ms <= 0) return fn();
      timers.push(window.setTimeout(fn, ms));
    };
    const clearTimers = () => {
      timers.forEach(clearTimeout);
      timers = [];
    };
    let sleepTimer = 0;
    const cancelSleep = () => {
      clearTimeout(sleepTimer);
      sleepTimer = 0;
    };
    const onMove = (e: PointerEvent) => {
      pointer = { x: e.clientX, y: e.clientY };
      // zona acordada: o logo + uma margem em volta
      const r = svg.getBoundingClientRect();
      const inside =
        e.clientX > r.left - WAKE_MARGIN &&
        e.clientX < r.right + WAKE_MARGIN &&
        e.clientY > r.top - WAKE_MARGIN &&
        e.clientY < r.bottom + WAKE_MARGIN;
      if (inside) cancelSleep();
      else if (!sleepTimer) sleepTimer = window.setTimeout(() => engine.current?.wake(false), SLEEP_DELAY);
    };
    // cursor saiu da janela
    const onWindowOut = (e: MouseEvent) => {
      if (!e.relatedTarget) engine.current?.wake(false);
    };

    const updateLook = () => {
      if (!awake || !pointer) {
        s.lookX.target = s.lookY.target = 0;
        return;
      }
      const ctm = svg.getScreenCTM();
      if (!ctm) return;
      const c = new DOMPoint(EYES_C.x, EYES_C.y).matrixTransform(ctm);
      const dx = pointer.x - c.x;
      const dy = pointer.y - c.y;
      const dist = Math.hypot(dx, dy) || 1;
      const m = Math.min(1, dist / EYE_REACH);
      s.lookX.target = (dx / dist) * m;
      s.lookY.target = (dy / dist) * m;
    };

    const render = (now: number) => {
      const t = now / 1000;
      const dt = Math.min(0.033, last ? t - last : 0.016);
      last = t;

      updateLook();

      if (awake && !reduced) {
        swayT += dt;
        if (t > nextTwitch) {
          if (Math.random() < 0.5) s.earL.v -= rand(110, 170);
          else s.earR.v += rand(110, 170);
          nextTwitch = t + rand(2.2, 5);
        }
        if (blinkStart < 0 && t > nextBlink) blinkStart = t;
      }

      for (const key in s) step(s[key as keyof typeof s], dt);

      // buraco do Á fecha
      hole.current?.setAttribute("transform", scaleAbout(HOLE_C, Math.max(0, 1 - s.hole.x)));

      // olhos: aparecem, seguem o cursor, "giram" (achatam) e piscam
      let blink = 0;
      if (blinkStart >= 0) {
        const p = (t - blinkStart) / 0.15;
        if (p >= 1) {
          blinkStart = -1;
          nextBlink = t + rand(2.5, 6);
        } else blink = Math.sin(p * Math.PI);
      }
      const e = Math.max(0, s.eyes.x);
      const lx = s.lookX.x;
      const ly = s.lookY.x;
      const ox = lx * EYE_RANGE.x;
      const oy = ly * (ly < 0 ? EYE_RANGE.up : EYE_RANGE.down);
      const sx = e * (1 - 0.14 * Math.min(1, Math.abs(lx)));
      const sy = e * (1 - 0.9 * blink);
      for (const [el, c] of [
        [eyeL.current, EYE_L],
        [eyeR.current, EYE_R],
      ] as const) {
        el?.setAttribute("transform", `translate(${ox} ${oy}) ${scaleAbout(c, sx, sy)}`);
      }

      // orelhas crescem a partir da base e dão um flick de vez em quando
      const ear = Math.max(0, s.ears.x);
      const tL = `rotate(${s.earL.x} ${EAR_L_P.x} ${EAR_L_P.y}) ${scaleAbout(EAR_L_P, ear)}`;
      const tR = `rotate(${s.earR.x} ${EAR_R_P.x} ${EAR_R_P.y}) ${scaleAbout(EAR_R_P, ear)}`;
      earL.current?.setAttribute("transform", tL);
      earLCut.current?.setAttribute("transform", tL);
      earR.current?.setAttribute("transform", tR);
      earRCut.current?.setAttribute("transform", tR);

      // cauda: cresce da base, desenrola ao entrar e ondula como corda.
      // A onda viaja da base para a ponta (fase - PI*u), então a ponta
      // responde depois da base, como a cauda de um gato de verdade.
      const tl = Math.max(0, s.tail.x);
      const grown = Math.min(1, tl);
      const curl = (1 - grown) * -0.9; // enrolada enquanto aparece
      const tw = swayT;
      tail.current?.setAttribute("transform", scaleAbout(TAIL_P, tl));
      // o acento encolhe para a base da cauda no mesmo ritmo em que ela cresce
      const ac = Math.max(0, 1 - tl * 1.6);
      accent.current?.setAttribute("transform", scaleAbout(TAIL_P, ac));
      accent.current?.setAttribute("opacity", String(ac));
      tailPath.current?.setAttribute(
        "d",
        bendTail((u) => {
          const v = Math.min(u, 0.75);
          // curvatura enrolada enquanto aparece, desenrola ao crescer
          const coil = curl * v * 1.6;
          if (reduced) return coil;
          // Balanço em "S", como no gato da referência: a base inclina para
          // um lado e a parte de cima curva para o outro, chegando um pouco
          // depois (follow-through). Assim o gancho da ponta troca de lado a
          // cada balanço. A bolinha da ponta (u > 0.75) gira como um bloco.
          const vary = 1 + 0.08 * Math.sin(tw * 0.37); // nenhum balanço igual ao outro
          const base = Math.sin(tw * TAIL_SPEED);
          const tip = Math.sin(tw * TAIL_SPEED - TAIL_LAG);
          const upper = v < 0.2 ? 0 : Math.min(1, (v - 0.2) / 0.55);
          const smooth = upper * upper * (3 - 2 * upper);
          // a base fica presa ao Á; a inclinação entra nos primeiros ~15%
          const r = Math.min(1, v / 0.15);
          const anchor = r * r * (3 - 2 * r);
          return anchor * grown * (TAIL_BIAS + vary * (TAIL_SWAY * base - TAIL_WHIP * smooth * tip)) + coil;
        }),
      );

      if (!awake && Object.values(s).every(settled)) {
        raf = 0;
        last = 0;
        swayT = 0;
        return;
      }
      raf = requestAnimationFrame(render);
    };

    engine.current = {
      wake(on) {
        if (on === awake) return;
        awake = on;
        clearTimers();
        cancelSleep();
        const now = performance.now() / 1000;
        if (on) {
          window.addEventListener("pointermove", onMove, { passive: true });
          document.addEventListener("mouseout", onWindowOut);
          // ordem: buraco fecha → olhos → orelhas → cauda
          s.hole.target = 1;
          later(reduced ? 0 : 60, () => (s.eyes.target = 1));
          later(reduced ? 0 : 120, () => (s.ears.target = 1));
          later(reduced ? 0 : 170, () => (s.tail.target = 1));
          nextTwitch = now + rand(1.8, 3);
          nextBlink = now + rand(1.5, 3);
        } else {
          window.removeEventListener("pointermove", onMove);
          document.removeEventListener("mouseout", onWindowOut);
          pointer = null;
          blinkStart = -1;
          // saída mais rápida, ordem inversa
          s.tail.target = 0;
          s.ears.target = 0;
          later(reduced ? 0 : 40, () => (s.eyes.target = 0));
          later(reduced ? 0 : 90, () => (s.hole.target = 0));
        }
        if (!raf) raf = requestAnimationFrame(render);
      },
    };

    return () => {
      clearTimers();
      cancelSleep();
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseout", onWindowOut);
      engine.current = null;
    };
  }, []);

  const onEnter = (e: React.PointerEvent) => {
    if (e.pointerType === "touch") return;
    engine.current?.wake(true);
  };

  const hidden = "scale(0)";

  return (
    <svg
      ref={svgRef}
      className={className}
      viewBox="35 207.8 441 159"
      width="441"
      height="159"
      fill="none"
      aria-hidden
      focusable="false"
      onPointerEnter={onEnter}
      style={{ overflow: "visible" }}
    >
      <defs>
        {/* tudo que é preto aqui vira recorte */}
        <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="600" height="600">
          <rect x="0" y="0" width="600" height="600" fill="white" />
          <path
            ref={hole}
            fill="black"
            d="M370.928 323.264C381.355 320.918 392.169 319.446 402.591 319.704L404.499 319.773C413.311 320.181 422.322 321.892 431.07 324.3L401.187 272.118L370.928 323.264Z"
          />
          <rect ref={eyeL} transform={hidden} x="375" y="290" width="17" height="28" rx="8.5" fill="black" />
          <rect ref={eyeR} transform={hidden} x="411" y="290" width="17" height="28" rx="8.5" fill="black" />
          {/* contorno fino que separa as orelhas do triângulo */}
          <g ref={earLCut} transform={hidden} fill="black" stroke="black" strokeWidth={4} strokeLinejoin="round">
            <path d="M350.145 296.693C350.145 296.693 350.145 296.693 350.145 296.693C350.116 294.811 350.084 292.93 350.049 291.049C349.845 280.122 349.528 269.2 349.099 258.285C349.022 257.425 350.145 256.834 350.79 257.351C354.523 259.909 358.266 262.45 362.02 264.976C366.973 268.308 371.945 271.612 376.935 274.888C376.787 274.796 376.74 274.564 376.779 274.49C376.795 274.406 376.931 274.265 377.09 274.26C371.74 274.815 366.207 276.386 362.144 280.205C358.341 283.987 355.628 288.517 353.076 293.074C352.384 294.332 351.713 295.612 351.076 296.89C350.91 297.305 350.162 297.186 350.145 296.693C350.145 296.693 350.145 296.693 350.145 296.693C350.117 297.185 350.909 297.414 351.159 296.935C351.882 295.705 352.635 294.474 353.403 293.267C356.219 288.904 359.197 284.534 362.973 281.107C366.849 277.76 372.135 276.421 377.235 276.021C378.538 275.908 379.064 274.2 377.939 273.396C373.023 270.008 368.089 266.648 363.136 263.316C359.382 260.791 355.617 258.281 351.842 255.788C349.978 254.415 347.055 256.112 347.305 258.376C347.981 269.279 348.769 280.176 349.669 291.068C349.824 292.943 349.983 294.818 350.145 296.693ZM350.145 296.693" />
          </g>
          <g ref={earRCut} transform={hidden} fill="black" stroke="black" strokeWidth={4} strokeLinejoin="round">
            <path d="M448.825 291.921C448.825 291.921 448.825 291.921 448.825 291.921C448.842 290.255 448.863 288.588 448.888 286.922C449.027 277.359 449.276 267.801 449.635 258.249C449.709 257.385 448.583 256.798 447.94 257.316C444.683 259.553 441.414 261.774 438.136 263.98C433.806 266.892 429.459 269.778 425.093 272.636C425.243 272.542 425.286 272.312 425.249 272.24C425.233 272.159 425.1 272.017 424.94 272.011C429.671 272.535 434.554 273.954 438.146 277.35C441.54 280.742 443.946 284.794 446.207 288.868C446.792 289.942 447.358 291.029 447.897 292.117C448.059 292.527 448.804 292.415 448.825 291.921C448.825 291.921 448.825 291.921 448.825 291.921C448.854 292.414 448.061 292.65 447.804 292.168C447.182 291.126 446.539 290.087 445.88 289.062C443.353 285.182 440.679 281.292 437.313 278.255C433.906 275.328 429.27 274.142 424.784 273.773C423.479 273.647 422.961 271.95 424.086 271.139C428.379 268.173 432.69 265.233 437.019 262.321C440.298 260.115 443.587 257.925 446.887 255.75C448.753 254.378 451.673 256.079 451.42 258.339C450.812 267.879 450.095 277.413 449.267 286.941C449.123 288.602 448.976 290.261 448.825 291.921ZM448.825 291.921" />
          </g>
        </mask>
      </defs>

      <g mask={`url(#${maskId})`} fill="currentColor">
        <g ref={tail} transform={hidden}>
          <path ref={tailPath} stroke="currentColor" d={TAIL_D} />
        </g>
        <path d="M96.8131 227.729C108.062 227.729 117.829 229.872 126.118 234.15C134.525 238.429 141.101 244.371 145.837 251.978C149.725 258.222 152.095 265.227 152.951 272.992C153.264 275.828 150.954 278.186 148.111 278.187H126.424C123.905 278.187 121.819 276.309 121.135 273.875C119.802 269.131 117.437 265.099 114.041 261.783C109.779 257.505 104.154 255.368 97.169 255.367C87.8143 255.367 80.41 259.168 74.963 266.775C69.6346 274.381 66.9695 284.604 66.9694 297.439C66.9694 310.037 69.6352 320.2 74.963 327.925C80.4097 335.651 88.1079 339.516 98.0539 339.517C103.738 339.517 108.298 338.326 111.732 335.949C115.284 333.572 117.95 330.483 119.726 326.68C120.885 324.122 121.766 321.462 122.371 318.701C122.926 316.167 125.06 314.201 127.645 314.201H148.897C151.778 314.201 154.1 316.613 153.777 319.485C152.782 328.295 150.255 335.985 146.193 342.548C141.457 350.393 134.941 356.395 126.652 360.555C118.482 364.715 108.828 366.792 97.698 366.792C84.7921 366.792 73.6638 363.997 64.3098 358.412C54.9553 352.707 47.7295 344.686 42.6377 334.346C37.5458 323.887 35 311.524 35 297.261C35.0002 282.999 37.4869 270.699 42.4597 260.359C47.5515 249.9 54.7176 241.875 63.9539 236.289C73.3083 230.584 84.2617 227.729 96.8131 227.729ZM338.445 230.404C341.239 230.405 343.506 232.68 343.507 235.485V316.339C343.507 317.297 343.489 318.242 343.462 319.173L343.457 319.386C343.437 320.05 343.403 320.706 343.368 321.356C343.335 321.994 343.291 322.626 343.245 323.251C343.203 323.816 343.164 324.375 343.111 324.928C343.084 325.215 343.048 325.499 343.017 325.782C342.947 326.443 342.871 327.096 342.785 327.742C342.73 328.157 342.669 328.569 342.607 328.977C342.549 329.36 342.493 329.741 342.429 330.119C342.336 330.67 342.227 331.212 342.123 331.751C342.055 332.099 341.993 332.445 341.92 332.788C341.835 333.187 341.744 333.582 341.653 333.974C341.549 334.418 341.444 334.858 341.332 335.294C341.239 335.653 341.143 336.008 341.045 336.361C340.927 336.782 340.805 337.198 340.679 337.611C340.561 337.999 340.439 338.382 340.313 338.762C340.21 339.076 340.106 339.387 339.997 339.695C339.851 340.11 339.698 340.52 339.542 340.926C339.395 341.311 339.238 341.69 339.082 342.067C338.95 342.388 338.821 342.709 338.682 343.025C338.546 343.333 338.403 343.635 338.262 343.938C338.071 344.346 337.875 344.75 337.674 345.148C337.536 345.419 337.395 345.686 337.253 345.952C337.047 346.338 336.842 346.722 336.625 347.098C336.47 347.369 336.302 347.632 336.141 347.897C335.926 348.251 335.713 348.604 335.489 348.949C335.349 349.164 335.202 349.373 335.058 349.584C334.798 349.967 334.54 350.35 334.267 350.721C334.159 350.868 334.047 351.012 333.936 351.157C333.199 352.131 332.426 353.068 331.603 353.956C323.67 362.513 312.363 366.792 297.681 366.792C294.247 366.792 290.693 366.553 287.023 366.078C284.755 365.774 282.462 365.4 280.146 364.951C277.824 364.501 276.187 362.433 276.187 360.059V344.563C276.187 341.16 279.463 338.707 282.791 339.353C283.074 339.408 283.36 339.464 283.646 339.517C286.37 339.873 289.035 340.052 291.64 340.052C298.626 340.052 303.778 338.149 307.093 334.346C310.409 330.543 312.066 324.48 312.066 316.161V235.485C312.067 232.679 314.333 230.404 317.128 230.404H338.445ZM388.443 234.12C394.303 224.157 408.786 224.293 414.52 234.363L474.074 339.02C481.98 352.921 463.929 370.483 449.302 363.989C433.087 356.789 416.005 351.139 401.835 350.785C386.597 350.406 368.244 355.347 351.288 361.662C346.067 363.604 340.62 362.611 336.141 359.935C336.436 359.634 336.728 359.327 337.016 359.017C346.668 348.606 350.902 333.96 350.902 316.339V297.965L388.443 234.12ZM211.867 227.729C216.959 227.729 221.103 228.8 224.3 230.94C227.497 233.079 230.162 236.172 232.294 240.213C234.543 244.135 236.613 248.949 238.508 254.653L274.664 360.759C275.224 362.406 274.006 364.117 272.271 364.118H246.061C244.951 364.117 243.971 363.392 243.644 362.326L236.59 339.358C235.935 337.227 233.976 335.771 231.755 335.77H191.401C189.202 335.771 187.253 337.201 186.581 339.303L179.216 362.356C178.879 363.407 177.903 364.118 176.803 364.118H150.969C149.223 364.118 148 362.386 148.581 360.734L185.756 255.01C187.769 249.187 189.784 244.254 191.797 240.213C193.928 236.172 196.534 233.079 199.612 230.94C202.809 228.801 206.895 227.729 211.867 227.729ZM212.045 261.426C211.808 261.426 211.63 261.665 211.511 262.14L197.309 306.063C196.781 307.703 197.999 309.386 199.716 309.388H223.712C225.415 309.386 226.633 307.727 226.129 306.093L212.579 262.14C212.461 261.665 212.282 261.426 212.045 261.426Z" />
        {/* acento do Á: some enquanto a cauda cresce, como se virasse a cauda */}
        <path ref={accent} d="M426.962 208.199C427.593 208.033 428.211 208.511 428.203 209.162L427.729 239.712C427.728 239.75 427.727 239.79 427.719 239.826C427.602 240.336 426.918 240.441 426.651 239.99L421.91 231.902C418.216 225.602 412.545 221.578 406.338 219.85C406.079 219.777 405.851 219.609 405.72 219.373L400.114 209.216C399.809 208.658 400.108 207.958 400.722 207.792L426.962 208.199Z" />
        <g ref={earL} transform={hidden}>
          <path d="M348.202 258.33L350.145 296.693C350.17 297.205 350.873 297.364 351.118 296.913C353.043 293.359 357.844 284.993 362.558 280.656C367.147 276.436 374.044 275.396 377.162 275.14C377.654 275.1 377.846 274.417 377.437 274.142L351.316 256.57C349.949 255.65 348.119 256.685 348.202 258.33Z" />
        </g>
        <g ref={earR} transform={hidden}>
          <path d="M450.528 258.294L448.825 291.921C448.799 292.433 448.095 292.593 447.85 292.143C446.071 288.877 441.863 281.605 437.73 277.802C433.715 274.11 427.722 273.144 424.862 272.892C424.37 272.848 424.18 272.163 424.59 271.888L447.414 256.533C448.781 255.614 450.611 256.648 450.528 258.294Z" />
        </g>
      </g>
    </svg>
  );
}
