"use client";
import { Fragment, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { LOCALES, type Locale } from "@/lib/i18n";

/* Troca de idioma com transição: o texto atual some (fade rápido), a página
   troca sem voltar ao topo e o texto novo aparece como se fosse escrito,
   da esquerda para a direita. Imagens e layout ficam parados.
   Estado no <html data-lang-switch="out|in">; o visual fica no globals.css. */
const OUT_MS = 160;
const IN_MS = 700;

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function pathFor(pathname: string, target: Locale) {
  const stripped = /^\/pt(\/|$)/.test(pathname) ? pathname.slice(3) || "/" : pathname;
  return target === "pt" ? `/pt${stripped === "/" ? "" : stripped}` : stripped;
}

/** variant "plain": sem borda, idioma ativo em negrito e "EN | PT" (Home e cases) */
export function LangToggle({ locale, variant }: { locale: Locale; variant?: "plain" }) {
  const pathname = usePathname() ?? "/";
  const router = useRouter();

  // <html lang> acompanha o idioma da página (o layout é um só para os dois)
  useEffect(() => {
    document.documentElement.lang = locale === "pt" ? "pt-BR" : "en";
  }, [locale]);

  // deixa a página do outro idioma pronta, para a troca ser imediata
  useEffect(() => {
    for (const l of LOCALES) if (l !== locale) router.prefetch(pathFor(pathname, l));
  }, [pathname, locale, router]);

  // página nova montada: se viemos de uma troca de idioma, revela o texto
  useEffect(() => {
    const root = document.documentElement;
    if (root.dataset.langSwitch !== "out") return;
    root.dataset.langSwitch = "in";
    // sem cleanup de propósito: o timer precisa rodar mesmo se o efeito for
    // desmontado/remontado (StrictMode), senão o estado fica preso em "in"
    window.setTimeout(() => {
      if (root.dataset.langSwitch === "in") delete root.dataset.langSwitch;
    }, IN_MS + 100);
  }, [pathname]);

  const switchTo = (target: Locale) => {
    if (target === locale) return;
    const next = pathFor(pathname, target);
    const root = document.documentElement;
    if (reducedMotion()) {
      router.push(next, { scroll: false });
      return;
    }
    root.dataset.langSwitch = "out";
    window.setTimeout(() => router.push(next, { scroll: false }), OUT_MS);
    // segurança: se a navegação falhar, o texto não fica escondido
    window.setTimeout(() => {
      if (root.dataset.langSwitch === "out") delete root.dataset.langSwitch;
    }, 4000);
  };

  const order: Locale[] = variant === "plain" ? ["en", "pt"] : LOCALES;

  return (
    <div className={`lang-toggle${variant ? ` lang-toggle--${variant}` : ""}`} role="group" aria-label="Language">
      {order.map((l, i) => (
        <Fragment key={l}>
          {variant === "plain" && i > 0 && <span className="lang-sep" aria-hidden />}
          <button
            type="button"
            aria-pressed={l === locale}
            className={l === locale ? "active" : ""}
            onClick={() => switchTo(l)}
          >
            {l.toUpperCase()}
          </button>
        </Fragment>
      ))}
      {variant === "plain" && (
        // celular: mostra só o idioma atual; tocar troca para o outro
        <button
          type="button"
          className="lang-current"
          onClick={() => switchTo(locale === "en" ? "pt" : "en")}
          aria-label={locale === "en" ? "Mudar para português" : "Switch to English"}
        >
          {locale.toUpperCase()}
        </button>
      )}
    </div>
  );
}
