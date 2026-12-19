import { BrazilTime } from "@/components/BrazilTime";
import { dict, type Locale } from "@/lib/i18n";
import { SITE } from "@/lib/site";

const SOCIAL = [
  { href: `mailto:${SITE.email}`, label: "Email", icon: "/images/home/mail.svg" },
  { href: SITE.linkedin, label: "LinkedIn", icon: "/images/home/linkedin.svg" },
  { href: SITE.medium, label: "Medium", icon: "/images/home/medium.svg" },
  { href: SITE.github, label: "GitHub", icon: "/images/home/github.svg" },
].filter((s) => s.href);

/** Rodapé do Figma: © ・ função ・ hora no Brasil, e ícones sociais */
export function SiteFooter({ locale }: { locale: Locale }) {
  const t = dict[locale];
  return (
    <footer className="hm-footer">
      <p className="hm-footer-labels">
        <span>© {t.foot.year} {SITE.fullName}</span>
        <span aria-hidden>・</span>
        <span>{t.home.role}</span>
        <BrazilTime locale={locale} />
      </p>
      <div className="hm-footer-icons">
        {SOCIAL.map((s) => (
          <a
            key={s.label}
            href={s.href}
            className="hm-icon-btn"
            aria-label={s.label}
            data-umami-event={`Footer: ${s.label}`}
            {...(s.href.startsWith("mailto:") ? {} : { target: "_blank", rel: "noopener noreferrer" })}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={s.icon} alt="" width={24} height={24} />
          </a>
        ))}
      </div>
    </footer>
  );
}
