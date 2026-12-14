export type ThumbKind =
  | "dashboard"
  | "mobile"
  | "system"
  | "canvas"
  | "lab1"
  | "lab2"
  | "lab3";

interface ThumbProps {
  kind: ThumbKind;
  color: string;
  textDark?: boolean;
  src: string;
  src2?: string;
  urlLabel?: string;
}

export const PICSUM = {
  dashboard: (seed: string) => `https://picsum.photos/seed/${seed}-ops/1400/880`,
  mobile: (seed: string) => `https://picsum.photos/seed/${seed}-card/900/1600`,
  system: (seed: string) => `https://picsum.photos/seed/${seed}-ds/1400/900`,
  canvas: (seed: string) => `https://picsum.photos/seed/${seed}-ai/1600/900`,
  lab1: (seed: string) => `https://picsum.photos/seed/${seed}-lab/1200/900`,
  lab2: (seed: string) => `https://picsum.photos/seed/${seed}-lab/1200/900`,
  lab3: (seed: string) => `https://picsum.photos/seed/${seed}-lab/1200/900`,
} as const;

export function inferThumbKind(tags: string[] = []): ThumbKind {
  if (tags.includes("Mobile")) return "mobile";
  if (tags.includes("Design System")) return "system";
  if (tags.includes("AI") || tags.includes("Exploration")) return "canvas";
  return "dashboard";
}

export function Thumb({ kind, color, textDark, src, src2, urlLabel }: ThumbProps) {
  const darkCls = textDark ? "dark" : "";

  if (kind === "mobile") {
    return (
      <div className="thumb-art" style={{ background: color }}>
        <span className={`tag ${darkCls}`}>PLACEHOLDER</span>
        <span className={`yearmark ${darkCls}`}>CAJÁ / ARCHIVE</span>
        <div className="thumb-phones">
          <div className="thumb-phone">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt="" loading="lazy" />
          </div>
          <div className="thumb-phone thumb-phone-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src2 ?? src} alt="" loading="lazy" />
          </div>
        </div>
      </div>
    );
  }

  if (kind === "lab1" || kind === "lab2" || kind === "lab3") {
    return (
      <div className="thumb-art thumb-lab" style={{ background: color }}>
        <span className={`tag ${darkCls}`}>EXPERIMENT</span>
        <div className="thumb-card">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt="" loading="lazy" />
        </div>
      </div>
    );
  }

  return (
    <div className="thumb-art" style={{ background: color }}>
      <span className={`tag ${darkCls}`}>PLACEHOLDER</span>
      <span className={`yearmark ${darkCls}`}>CAJÁ / ARCHIVE</span>
      <div className="thumb-window">
        <div className="thumb-chrome">
          <i></i>
          <i></i>
          <i></i>
          <span className="thumb-chrome-url">{urlLabel ?? `caja.work / ${kind}`}</span>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt="" loading="lazy" />
      </div>
    </div>
  );
}
