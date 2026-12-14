import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ProjetosGrid } from "@/components/ProjetosGrid";
import { dict, type Locale, localizedPath } from "@/lib/i18n";
import { getProjects } from "@/lib/notion";
import Link from "next/link";

export const revalidate = 60;

export async function ProjetosView({ locale }: { locale: Locale }) {
  const t = dict[locale];
  const projects = await getProjects();

  return (
    <>
      <Header locale={locale} />
      <main id="main" className="projetos-page">
        <div className="projetos-page-header">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href={localizedPath(locale, "/")} className="breadcrumb-link">
              {t.nav.home}
            </Link>
            <span className="breadcrumb-sep" aria-hidden>/</span>
            <span className="breadcrumb-current">{t.projetos.h1}</span>
          </nav>
          <h1 className="projetos-page-title">{t.projetos.h1}</h1>
          <p className="projetos-page-count">{t.projetos.count(projects.length)}</p>
        </div>

        <ProjetosGrid projects={projects} locale={locale} />
      </main>
      <Footer locale={locale} />
    </>
  );
}
