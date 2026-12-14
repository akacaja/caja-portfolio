/* Peças das páginas de artigo
   (portadas dos componentes do site publicado em Astro). */
import Link from "next/link";

type ContactIcon = "mail" | "linkedin" | "medium" | "github";

export function BackLink({ href, label }: { href: string; label: string }) {
  return (
    <Link href={href} className="cs-back">
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M13 8H3" />
        <path d="m7 4-4 4 4 4" />
      </svg>
      <span>{label}</span>
    </Link>
  );
}

export function Labels({ items }: { items: string[] }) {
  return (
    <div className="cs-labels">
      {items.filter(Boolean).map((item, i) => (
        <span key={i} className="cs-label">
          {i > 0 && <span aria-hidden>・</span>}
          {item}
        </span>
      ))}
    </div>
  );
}

function Icon({ name, size = 20 }: { name: ContactIcon | "navigate"; size?: number }) {
  const common = { width: size, height: size, fill: "none", "aria-hidden": true } as const;
  switch (name) {
    case "mail":
      return (
        <svg {...common} viewBox="0 0 20 20">
          <path d="M18.3333 5.83337L10.8408 10.6059C10.5866 10.7536 10.2978 10.8313 10.0037 10.8313C9.70972 10.8313 9.42092 10.7536 9.16667 10.6059L1.66667 5.83337" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M16.6667 3.33337H3.33333C2.41286 3.33337 1.66667 4.07957 1.66667 5.00004V15C1.66667 15.9205 2.41286 16.6667 3.33333 16.6667H16.6667C17.5871 16.6667 18.3333 15.9205 18.3333 15V5.00004C18.3333 4.07957 17.5871 3.33337 16.6667 3.33337Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "linkedin":
      return (
        <svg {...common} viewBox="0 0 20 20">
          <path d="M0 1.4325C0 0.64125 0.6575 0 1.46875 0H18.5312C19.3425 0 20 0.64125 20 1.4325V18.5675C20 19.3587 19.3425 20 18.5312 20H1.46875C0.6575 20 0 19.3587 0 18.5675V1.4325ZM6.17875 16.7425V7.71125H3.1775V16.7425H6.17875ZM4.67875 6.4775C5.725 6.4775 6.37625 5.785 6.37625 4.9175C6.3575 4.03125 5.72625 3.3575 4.69875 3.3575C3.67125 3.3575 3 4.0325 3 4.9175C3 5.785 3.65125 6.4775 4.65875 6.4775H4.67875ZM10.8138 16.7425V11.6988C10.8138 11.4288 10.8337 11.1587 10.9137 10.9662C11.13 10.4275 11.6238 9.86875 12.4538 9.86875C13.54 9.86875 13.9738 10.6962 13.9738 11.9113V16.7425H16.975V11.5625C16.975 8.7875 15.495 7.4975 13.52 7.4975C11.9275 7.4975 11.2137 8.3725 10.8138 8.98875V9.02H10.7938L10.8138 8.98875V7.71125H7.81375C7.85125 8.55875 7.81375 16.7425 7.81375 16.7425H10.8138Z" fill="currentColor" />
        </svg>
      );
    case "medium":
      return (
        <svg {...common} viewBox="0 0 20 20">
          <path d="M16.4912 0H3.50877C1.57093 0 0 1.57093 0 3.50877V16.4912C0 18.4291 1.57093 20 3.50877 20H16.4912C18.4291 20 20 18.4291 20 16.4912V3.50877C20 1.57093 18.4291 0 16.4912 0Z" fill="currentColor" />
          <path d="M16.3304 4.77781L16.3462 4.77435V4.65222H13.1253L10.1346 11.6813L7.14391 4.65222H3.67303V4.77435L3.68861 4.77781C4.2765 4.9105 4.57498 5.10839 4.57498 5.82207V14.1772C4.57498 14.8908 4.27535 15.0887 3.68746 15.2214L3.67188 15.2249V15.3474H6.02676V15.2253L6.01119 15.2218C5.42328 15.0891 5.1248 14.8912 5.1248 14.1776V6.30671L8.96666 15.3474H9.18455L13.1383 6.05458V14.3839C13.088 14.9476 12.7922 15.1216 12.2599 15.2418L12.2441 15.2455V15.3666H16.3462V15.2455L16.3304 15.2418C15.7975 15.1216 15.4946 14.9476 15.4442 14.3839L15.4415 5.82207H15.4442C15.4442 5.10839 15.7427 4.9105 16.3304 4.77781Z" fill="var(--hm-bg)" />
        </svg>
      );
    case "github":
      return (
        <svg {...common} viewBox="0 0 20 20">
          <path d="M10 0C4.475 0 0 4.475 0 10C0 14.425 2.8625 18.1625 6.8375 19.4875C7.3375 19.575 7.525 19.275 7.525 19.0125C7.525 18.775 7.5125 17.9875 7.5125 17.15C5 17.6125 4.35 16.5375 4.15 15.975C4.0375 15.6875 3.55 14.8 3.125 14.5625C2.775 14.375 2.275 13.9125 3.1125 13.9C3.9 13.8875 4.4625 14.625 4.65 14.925C5.55 16.4375 6.9875 16.0125 7.5625 15.75C7.65 15.1 7.9125 14.6625 8.2 14.4125C5.975 14.1625 3.65 13.3 3.65 9.475C3.65 8.3875 4.0375 7.4875 4.675 6.7875C4.575 6.5375 4.225 5.5125 4.775 4.1375C4.775 4.1375 5.6125 3.875 7.525 5.1625C8.325 4.9375 9.175 4.825 10.025 4.825C10.875 4.825 11.725 4.9375 12.525 5.1625C14.4375 3.8625 15.275 4.1375 15.275 4.1375C15.825 5.5125 15.475 6.5375 15.375 6.7875C16.0125 7.4875 16.4 8.375 16.4 9.475C16.4 13.3125 14.0625 14.1625 11.8375 14.4125C12.2 14.725 12.5125 15.325 12.5125 16.2625C12.5125 17.6 12.5 18.675 12.5 19.0125C12.5 19.275 12.6875 19.5875 13.1875 19.4875C15.173 18.8178 16.8983 17.5421 18.1205 15.84C19.3427 14.138 20 12.0954 20 10C20 4.475 15.525 0 10 0Z" fill="currentColor" />
        </svg>
      );
    default:
      return (
        <svg {...common} viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M7 7h10v10" />
          <path d="M7 17 17 7" />
        </svg>
      );
  }
}

export function MediumIcon() {
  return <Icon name="medium" size={16} />;
}

export function Contact({
  title,
  items,
}: {
  title: string;
  items: { label: string; href: string; icon: ContactIcon }[];
}) {
  return (
    <section className="cs-contact">
      <div className="cs-divider" aria-hidden />
      <div className="cs-contact-row">
        <h2 className="cs-contact-title">{title}</h2>
        <div className="cs-contact-items">
          {items.map((c) => {
            const external = c.href.startsWith("http");
            return (
              <a
                key={c.label}
                href={c.href}
                className="cs-contact-btn"
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                <span className="cs-contact-left">
                  <Icon name={c.icon} />
                  <span>{c.label}</span>
                </span>
                <Icon name="navigate" size={16} />
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
