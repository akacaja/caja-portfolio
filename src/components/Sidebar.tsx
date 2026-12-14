"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { dict, type Locale, localizedPath } from "@/lib/i18n";
import { LangToggle } from "./LangToggle";
import { AvailablePill } from "./AvailablePill";
import { ContactModal } from "./ContactModal";
import { CatLogo } from "./CatLogo";

export function Sidebar({ locale }: { locale: Locale }) {
  const t = dict[locale];
  const pathname = usePathname() ?? "/";
  const [contactOpen, setContactOpen] = useState(false);

  const items = [
    { href: localizedPath(locale, "/"), label: t.nav.home },
    { href: localizedPath(locale, locale === "pt" ? "/projetos" : "/projects"), label: t.nav.work },
    { href: localizedPath(locale, "/writing"), label: t.nav.writing },
    { href: localizedPath(locale, "/lab"), label: t.nav.lab },
    { href: localizedPath(locale, "/about"), label: t.nav.about },
  ];

  const isActive = (href: string) => {
    const home = localizedPath(locale, "/");
    if (href === home) return pathname === home;
    const projetosHref = localizedPath(locale, locale === "pt" ? "/projetos" : "/projects");
    if (href === projetosHref) {
      return pathname === href || pathname.startsWith(localizedPath(locale, "/work/"));
    }
    return pathname === href || pathname.startsWith(href + "/");
  };

  return (
    <>
      <aside className="site-sidebar">
        <div className="sidebar-logo">
          <Link href={localizedPath(locale, "/")} aria-label="Cajá — home">
            <CatLogo className="brand-logo" />
          </Link>
        </div>

        <div className="sidebar-info">
          <p className="sidebar-name">Carolina Cajazeira</p>
          <p className="sidebar-role">Senior Product Designer</p>
        </div>

        <nav className="sidebar-nav" aria-label="Primary">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`sidebar-nav-item${isActive(item.href) ? " active" : ""}`}
            >
              {item.label}
            </Link>
          ))}
          <button
            type="button"
            className="sidebar-nav-item"
            onClick={() => setContactOpen(true)}
          >
            {t.nav.contact}
          </button>
        </nav>

        <div className="sidebar-spacer" />

        <div className="sidebar-lang">
          <LangToggle locale={locale} />
        </div>

        <div className="sidebar-avail">
          <AvailablePill locale={locale} />
        </div>
      </aside>

      <ContactModal
        open={contactOpen}
        onClose={() => setContactOpen(false)}
        locale={locale}
      />
    </>
  );
}
