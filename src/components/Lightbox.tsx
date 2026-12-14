"use client";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

export interface LightboxImage { url: string; alt?: string; }

export interface LightboxProps {
  images: LightboxImage[];
  open: boolean;
  startIndex?: number;
  onClose: () => void;
  caseHref?: string;
  caseLabel?: string;
}

/* ---------- Low-level controlled Lightbox ---------- */

export function Lightbox({
  images,
  open,
  startIndex = 0,
  onClose,
  caseHref,
  caseLabel,
}: LightboxProps) {
  const [i, setI] = useState(startIndex);

  useEffect(() => { if (open) setI(startIndex); }, [open, startIndex]);

  const next = useCallback(
    () => setI((p) => (p + 1) % images.length),
    [images.length]
  );
  const prev = useCallback(
    () => setI((p) => (p - 1 + images.length) % images.length),
    [images.length]
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, next, prev, onClose]);

  const swipeStart = useRef<number | null>(null);
  const onPointerDown = (e: React.PointerEvent) => { swipeStart.current = e.clientX; };
  const onPointerUp = (e: React.PointerEvent) => {
    if (swipeStart.current == null) return;
    const dx = e.clientX - swipeStart.current;
    if (Math.abs(dx) > 60) (dx < 0 ? next : prev)();
    swipeStart.current = null;
  };

  if (images.length === 0) return null;

  return (
    <div
      className={`lb-overlay ${open ? "open" : ""}`}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Image viewer"
    >
      <div
        className="lb-stage"
        onClick={(e) => e.stopPropagation()}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
      >
        <button className="lb-close" type="button" onClick={onClose} aria-label="Close">✕</button>
        <div className="lb-frame">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={images[i].url} alt={images[i].alt ?? ""} />
          {images.length > 1 && (
            <>
              <button type="button" className="lb-arrow prev" onClick={prev} aria-label="Previous">←</button>
              <button type="button" className="lb-arrow next" onClick={next} aria-label="Next">→</button>
            </>
          )}
        </div>
        <div className="lb-foot">
          <div className="lb-dots" aria-hidden>
            {images.map((_, n) => (
              <span key={n} className={`lb-dot ${n === i ? "is-active" : ""}`} />
            ))}
          </div>
          {caseHref && (
            <a className="lb-cta" href={caseHref}>{caseLabel ?? "View full case →"}</a>
          )}
        </div>
      </div>
    </div>
  );
}

/* ---------- High-level Provider + hook ---------- */

interface OpenArgs {
  slides: LightboxImage[];
  startIndex?: number;
  caseHref?: string;
  caseLabel?: string;
}

interface LightboxCtx { open: (a: OpenArgs) => void; }
const Ctx = createContext<LightboxCtx | null>(null);

export function LightboxProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<OpenArgs | null>(null);

  const open = useCallback((a: OpenArgs) => setState(a), []);
  const close = useCallback(() => setState(null), []);

  return (
    <Ctx.Provider value={{ open }}>
      {children}
      <Lightbox
        open={state !== null}
        onClose={close}
        images={state?.slides ?? []}
        startIndex={state?.startIndex}
        caseHref={state?.caseHref}
        caseLabel={state?.caseLabel}
      />
    </Ctx.Provider>
  );
}

export function useLightbox(): LightboxCtx {
  const v = useContext(Ctx);
  if (!v) throw new Error("Wrap your tree in <LightboxProvider />");
  return v;
}
