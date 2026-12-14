/* /writing — listing */
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SplitTitle } from "@/components/SplitTitle";
import { dict, type Locale, localizedPath } from "@/lib/i18n";
import { getWriting } from "@/lib/notion";

export const revalidate = 60;

function formatDate(iso: string, locale: Locale): string {
  try {
    return new Date(iso).toLocaleDateString(locale === "pt" ? "pt-BR" : "en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  } catch {
    return iso;
  }
}

export async function WritingListView({ locale }: { locale: Locale }) {
  const t = dict[locale].writing;
  const items = await getWriting();

  return (
    <>
      <Header locale={locale} />
      <main id="main">
        <section className="writing-hero">
          <header className="sec-head reveal">
            <span className="sec-num mono">—</span>
            <span className="sec-rule" />
            <span className="sec-label mono">{t.eyebrow}</span>
          </header>
          <h1 className="reveal"><SplitTitle parts={t.title} /></h1>
          <p className="writing-sub reveal">{t.sub}</p>
        </section>

        <section className="section" style={{ paddingTop: 40 }}>
          {items.length === 0 ? (
            <p style={{ color: "var(--mid)" }}>—</p>
          ) : (
            <div className="writing-list">
              {items.map((w) => (
                <Link
                  key={w.id}
                  href={localizedPath(locale, `/writing/${w.slug}`)}
                  className="writing-card"
                >
                  {w.thumbnail?.url && (
                    <div className="writing-card-thumb">
                      <img src={w.thumbnail.url} alt={w.title} />
                    </div>
                  )}

                  <div className="writing-card-body">
                    {w.featured && <span className="wl2-flag">{t.featured}</span>}
                    <h2 className="writing-card-title">{w.title}</h2>
                    {w.summary && (
                      <p className="writing-card-desc">{w.summary}</p>
                    )}
                    <div className="writing-card-meta">
                      {w.tag && <span>{w.tag}</span>}
                      {w.publishedAt && <span>{formatDate(w.publishedAt, locale)}</span>}
                      {w.readingTime && <span>{t.readingTime(w.readingTime)}</span>}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>
      </main>
      <Footer locale={locale} />
    </>
  );
}
