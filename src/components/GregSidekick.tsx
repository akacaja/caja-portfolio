"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, MessageCircle, ArrowUp, Mail, RotateCcw } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { SITE } from "@/lib/site";
import {
  gregCopy, gregToHtml, streamGreg,
  GREG_MAX_CHARS, GREG_MAX_TURNS,
  type GregMessage, type GregHalt, type GregNote,
} from "@/lib/greg";
import s from "./GregSidekick.module.css";

/* Uma entrada do log. `note` e `halt` são avisos, não mensagens — por isso
   ficam fora do histórico que vai para o modelo. */
type Entrada =
  | { kind: "msg"; role: "user" | "assistant"; text: string }
  | { kind: "note"; code: GregNote }
  | { kind: "halt"; code: GregHalt };

interface Props {
  locale?: Locale;
  /** Fecha automaticamente quando a rota muda. Opcional. */
  onClose?: () => void;
}

export function GregSidekick({ locale = "pt" }: Props) {
  const c = gregCopy[locale];

  const [open, setOpen] = useState(false);
  const [entradas, setEntradas] = useState<Entrada[]>([]);
  const [rascunho, setRascunho] = useState("");
  const [ocupado, setOcupado] = useState(false);
  const [travado, setTravado] = useState(false);
  const [parcial, setParcial] = useState<string | null>(null);

  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  /** Só as mensagens reais vão para o modelo; avisos ficam de fora. */
  const historico = (): GregMessage[] =>
    entradas.flatMap((e) => (e.kind === "msg" ? [{ role: e.role, content: e.text }] : []));

  useEffect(() => {
    const el = logRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [entradas, parcial, open]);

  useEffect(() => {
    if (!open) return;
    const h = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [open]);

  const reiniciar = useCallback(() => {
    setEntradas([]);
    setTravado(false);
    setParcial(null);
    setRascunho("");
    requestAnimationFrame(() => inputRef.current?.focus());
  }, []);

  const perguntar = useCallback(
    async (texto: string) => {
      const pergunta = texto.trim().slice(0, GREG_MAX_CHARS);
      if (!pergunta || ocupado || travado) return;

      if (historico().length >= GREG_MAX_TURNS - 1) {
        setEntradas((p) => [...p, { kind: "halt", code: "long" }]);
        setTravado(true);
        return;
      }

      const comPergunta: Entrada[] = [...entradas, { kind: "msg", role: "user", text: pergunta }];
      setEntradas(comPergunta);
      setRascunho("");
      setOcupado(true);
      setParcial("");

      const msgs = comPergunta.flatMap((e) =>
        e.kind === "msg" ? [{ role: e.role, content: e.text } as GregMessage] : []
      );

      let halt: GregHalt | null = null;
      let note: GregNote | null = null;

      const texto_final = await streamGreg(msgs, locale, {
        onDelta: (acc) => setParcial(acc),
        onHalt: (code) => { halt = code; },
        onNote: (code) => { note = code; },
      });

      setParcial(null);
      setOcupado(false);

      setEntradas((prev) => {
        const next = [...prev];
        if (texto_final.trim()) next.push({ kind: "msg", role: "assistant", text: texto_final });
        if (halt) next.push({ kind: "halt", code: halt });
        else if (note) next.push({ kind: "note", code: note });
        return next;
      });

      if (halt) setTravado(true);
      else requestAnimationFrame(() => inputRef.current?.focus());
    },
    [entradas, locale, ocupado, travado]
  );

  const semConversa = entradas.length === 0;

  return (
    <>
      <AnimatePresence>
        {!open && (
          <motion.div
            key="launcher"
            className={s.launcherWrap}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.2 }}
          >
            <button className={s.launcher} onClick={() => setOpen(true)}>
              <MessageCircle size={18} strokeWidth={1.5} />
              <span className={s.label}>{c.launcher}</span>
              {semConversa && <span className={s.dot} aria-hidden />}
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <>
            {/* overlay no tom do .drawer-overlay: 30%, sem blur — a pessoa
                continua enxergando a pagina por tras enquanto conversa */}
            <motion.div
              key="overlay"
              className={s.overlay}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              onClick={() => setOpen(false)}
            />

            <motion.div
              key="panel"
              className={s.panel}
              role="dialog"
              aria-modal="true"
              aria-label={c.title}
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] as const }}
            >
            <div className={s.head}>
              <div>
                <h2 className={s.title}>{c.title}</h2>
                <span className={s.subtitle}>{c.subtitle}</span>
              </div>
              <button className={s.close} onClick={() => setOpen(false)} aria-label={c.close}>
                <X size={20} strokeWidth={1.5} />
              </button>
            </div>

            <div className={s.log} ref={logRef} role="log" aria-live="polite">
              <div className={s.fromGreg} dangerouslySetInnerHTML={{ __html: gregToHtml(c.opening) }} />

              {semConversa && (
                <div className={s.chips}>
                  {c.chips.map((q) => (
                    <button key={q} className={s.chip} onClick={() => perguntar(q)}>
                      {q}
                    </button>
                  ))}
                </div>
              )}

              {entradas.map((e, i) => {
                if (e.kind === "msg") {
                  return e.role === "user" ? (
                    <div key={i} className={s.fromUser}>{e.text}</div>
                  ) : (
                    <div key={i} className={s.fromGreg}
                      dangerouslySetInnerHTML={{ __html: gregToHtml(e.text) }} />
                  );
                }
                if (e.kind === "note") {
                  return <div key={i} className={s.note}>{c.note[e.code]}</div>;
                }
                const m = c.halt[e.code];
                return (
                  <div key={i} className={s.halt}>
                    <strong className={s.haltTitle}>{m.title}</strong>
                    <span className={s.haltBody}>{m.body}</span>
                    {e.code === "long" ? (
                      <button className={s.exit} onClick={reiniciar}>
                        <RotateCcw size={14} /> {c.restart}
                      </button>
                    ) : (
                      <a className={s.exit} href={`mailto:${SITE.email}`}>
                        <Mail size={14} /> {c.emailCta}
                      </a>
                    )}
                  </div>
                );
              })}

              {parcial !== null &&
                (parcial === "" ? (
                  <div className={s.thinking}><span /><span /><span /></div>
                ) : (
                  <div className={s.fromGreg} dangerouslySetInnerHTML={{ __html: gregToHtml(parcial) }} />
                ))}
            </div>

            <form
              className={s.form}
              onSubmit={(e) => { e.preventDefault(); perguntar(rascunho); }}
            >
              <textarea
                ref={inputRef}
                className={s.input}
                rows={1}
                maxLength={GREG_MAX_CHARS}
                placeholder={travado ? "" : c.placeholder}
                aria-label={c.placeholder}
                value={rascunho}
                disabled={travado}
                onChange={(e) => {
                  setRascunho(e.target.value);
                  e.target.style.height = "auto";
                  e.target.style.height = Math.min(e.target.scrollHeight, 120) + "px";
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); perguntar(rascunho); }
                }}
              />
              <button
                className={s.send}
                type="submit"
                aria-label={c.send}
                disabled={!rascunho.trim() || ocupado || travado}
              >
                <ArrowUp size={18} strokeWidth={1.8} />
              </button>
            </form>

            <div className={s.foot}>{c.disclaimer}</div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

export default GregSidekick;
