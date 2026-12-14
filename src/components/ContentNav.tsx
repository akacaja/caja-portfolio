import Link from "next/link";
import { dict, type Locale } from "@/lib/i18n";

interface ContentNavProps {
  locale: Locale;
  prev?: { title: string; href: string };
  next?: { title: string; href: string };
}

export function ContentNav({ locale, prev, next }: ContentNavProps) {
  if (!prev && !next) return null;
  const t = dict[locale].nav;

  return (
    <nav className="content-nav" aria-label="Navegação entre conteúdos">
      {prev && (
        <div className="content-nav-prev">
          <span className="content-nav-label">{t.prev}</span>
          <Link href={prev.href} className="content-nav-title">{prev.title}</Link>
        </div>
      )}
      {next && (
        <div className="content-nav-next">
          <span className="content-nav-label">{t.next}</span>
          <Link href={next.href} className="content-nav-title">{next.title}</Link>
        </div>
      )}
    </nav>
  );
}
