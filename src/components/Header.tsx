"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { dict, type Locale, localizedPath } from "@/lib/i18n";
import { LangToggle } from "./LangToggle";
import { ContactModal } from "./ContactModal";
import { CatLogo } from "./CatLogo";

export function Header({
  locale,
  variant = "default",
  backHref,
  backLabel,
}: {
  locale: Locale;
  /** "minimal": só o logo, centralizado (Home nova).
      "case": voltar à esquerda (se houver backHref), logo no centro, idioma à direita.
      É o header da Home (Figma 28:5394) e das páginas de case. */
  variant?: "default" | "minimal" | "case";
  backHref?: string;
  backLabel?: string;
}) {
  const t = dict[locale];
  const [contactOpen, setContactOpen] = useState(false);
  const [inProjects, setInProjects] = useState(false);
  const [isLight, setIsLight] = useState(false);

  useEffect(() => {
    const update = () => {
      setInProjects(document.body.dataset.inProjects === "true");
      setIsLight(document.body.dataset.headerTheme === "light");
    };
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    document.body.style.overflow = contactOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [contactOpen]);

  if (variant === "minimal") {
    return (
      <header className="site-header site-header--minimal">
        <Link href={localizedPath(locale, "/")} className="brand" aria-label="Cajá — home">
          <CatLogo className="brand-logo" />
        </Link>
      </header>
    );
  }

  if (variant === "case") {
    return (
      <header className="site-header site-header--case">
        <div className="hc-side">
          {backHref && (
            <Link href={backHref} className="hc-back">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/back.svg" width={16} height={16} alt="" aria-hidden />
              <span>{backLabel}</span>
            </Link>
          )}
        </div>
        <Link href={localizedPath(locale, "/")} className="brand" aria-label="Cajá — home">
          <CatLogo className="brand-logo" />
        </Link>
        <div className="hc-side hc-side--end">
          <LangToggle locale={locale} variant="plain" />
        </div>
      </header>
    );
  }

  const headerClass = [
    "site-header",
    inProjects ? "in-projects" : "",
    inProjects ? (isLight ? "theme-light" : "theme-dark-on-color") : "",
  ].filter(Boolean).join(" ");

  return (
    <>
      <header className={headerClass}>
        <div className="header-left">
          <Link href={localizedPath(locale, "/")} className="brand" aria-label="Cajá — home">
            <CatLogo className="brand-logo" />
          </Link>
          <span className="header-divider" aria-hidden />
          <span className="header-role text-body-2 text-grey">
            Senior Product Designer 🇧🇷
          </span>
        </div>

        <div className="header-right">
          <LangToggle locale={locale} />
          <button
            type="button"
            className="header-cta text-cta-2"
            onClick={() => setContactOpen(true)}
          >
            {t.nav.contact}
          </button>
        </div>
      </header>

      <ContactModal
        open={contactOpen}
        onClose={() => setContactOpen(false)}
        locale={locale}
      />
    </>
  );
}
