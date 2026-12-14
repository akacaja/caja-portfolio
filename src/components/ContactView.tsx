/* /contact — same pattern as the homepage footer, full-bleed. */
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { dict, type Locale } from "@/lib/i18n";

export function ContactView({ locale }: { locale: Locale }) {
  const t = dict[locale];
  return (
    <>
      <Header locale={locale} />
      <main id="main" style={{ paddingTop: 80 }}>
        <section className="section" style={{ paddingTop: 80 }}>
          <span className="sec-num mono">{t.contact.h1.toUpperCase()}</span>
        </section>
      </main>
      <Footer locale={locale} />
    </>
  );
}
