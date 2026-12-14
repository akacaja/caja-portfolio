/* /lab — full listing */
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { LabRow } from "@/components/LabRow";
import { SplitTitle } from "@/components/SplitTitle";
import { dict, type Locale } from "@/lib/i18n";
import { getLab } from "@/lib/notion";

export const revalidate = 60;

export async function LabView({ locale }: { locale: Locale }) {
  const t = dict[locale].lab;
  const items = await getLab();

  return (
    <>
      <Header locale={locale} />
      <main id="main">
        <section className="writing-hero">
          <header className="sec-head reveal">
            <span className="sec-num mono">—</span>
            <span className="sec-rule" />
            <span className="sec-label mono">{t.label}</span>
          </header>
          <h1 className="reveal"><SplitTitle parts={t.title} /></h1>
          <p className="writing-sub reveal">{t.sub}</p>
        </section>

        <section className="section" style={{ paddingTop: 40 }}>
          {items.length === 0 ? (
            <p style={{ color: "var(--mid)" }}>—</p>
          ) : (
            <div className="lab-list">
              {items.map((l) => <LabRow key={l.id} item={l} />)}
            </div>
          )}
        </section>
      </main>
      <Footer locale={locale} />
    </>
  );
}
