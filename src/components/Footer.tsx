"use client";
import { useEffect, useState } from "react";
import { dict, type Locale } from "@/lib/i18n";
import { SITE } from "@/lib/site";
import { BackgroundBoxes } from "@/components/BackgroundBoxes";

interface FootLinkProps {
  href: string;
  label: string;
  external?: boolean;
}

function FootLink({ href, label, external }: FootLinkProps) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      <span>{label}</span>
      <span className="arr" aria-hidden>↗</span>
    </a>
  );
}

function CycleCopy({ locale }: { locale: Locale }) {
  const t = dict[locale].foot;
  const words = t.tagWords;
  const [i, setI] = useState(0);
  const [phase, setPhase] = useState<"" | "out" | "in">("");

  useEffect(() => {
    const id = setInterval(() => {
      setPhase("out");
      setTimeout(() => {
        setI((prev) => (prev + 1) % words.length);
        setPhase("in");
        setTimeout(() => setPhase(""), 500);
      }, 260);
    }, 2200);
    return () => clearInterval(id);
  }, [words.length]);

  return (
    <span>
      {t.tagPrefix}{" "}
      <span className={`cycle ${phase}`}>{words[i]}</span>{" "}
      {t.tagSuffix} · {t.year}
    </span>
  );
}

export function Footer({ locale }: { locale: Locale }) {
  const t = dict[locale].foot;

  return (
    <footer className="site-foot" id="contact">
      <BackgroundBoxes />
      <div className="foot-inner">
        <div className="foot-top">
          <h2 className="foot-huge">{t.huge}</h2>
          <div className="foot-links">
            <FootLink href={`mailto:${SITE.email}`} label={t.links.email} />
            <FootLink href={SITE.whatsapp} label={t.links.whatsapp} external />
            <FootLink href={SITE.linkedin} label="LinkedIn" external />
            <FootLink href={SITE.x} label="Twitter / X" external />
          </div>
        </div>
        <div className="foot-bottom">
          <CycleCopy locale={locale} />
          <span>Bahia, Brasil · GMT-3</span>
        </div>
      </div>
    </footer>
  );
}
