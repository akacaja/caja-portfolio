import type { Metadata } from "next";
import Script from "next/script";
import localFont from "next/font/local";
import "./globals.css";
import { SITE } from "@/lib/site";
import { LightboxProvider } from "@/components/Lightbox";
import { PageTransition } from "@/components/PageTransition";
import { ScrollReveal } from "@/components/ScrollReveal";

/* Fontes guardadas no projeto (src/app/fonts), subconjunto latino do Google Fonts.
   Antes vinham do Google a cada montagem, e a publicação falhava quando ele não respondia. */
const dmSans = localFont({
  src: "./fonts/DMSans-latin-var.woff2", // fonte variável: cobre os pesos 400 a 600
  weight: "400 600",
  variable: "--font-dm-sans",
  display: "swap",
});

const inter = localFont({
  src: "./fonts/Inter-latin-400.woff2",
  weight: "400",
  variable: "--font-inter",
  display: "swap",
});

const dmMono = localFont({
  src: "./fonts/DMMono-latin-500.woff2",
  weight: "500",
  variable: "--font-dm-mono",
  display: "swap",
});

const dmSerif = localFont({
  src: "./fonts/DMSerifText-latin-400.woff2",
  weight: "400",
  variable: "--font-dm-serif",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.name} — ${SITE.role}`, template: `%s — ${SITE.name}` },
  description: "Carolina Cajazeira (Cajá) — Product Designer with 9 years in SaaS B2B and fintech.",
  openGraph: {
    type: "website",
    siteName: SITE.name,
    images: [{ url: SITE.defaultOgImage, width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: SITE.url, languages: { en: SITE.url, pt: `${SITE.url}/pt` } },
  robots: { index: true, follow: true },
  icons: { icon: "/favicon.svg", apple: "/apple-touch-icon.png" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${dmSans.variable} ${inter.variable} ${dmMono.variable} ${dmSerif.variable}`}>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: SITE.fullName,
              alternateName: SITE.name,
              jobTitle: SITE.role,
              email: SITE.email,
              url: SITE.url,
              sameAs: [SITE.linkedin, SITE.x, SITE.readcv],
            }),
          }}
        />
        <ScrollReveal />
        {/* Analytics (Umami): sem cookies; só no site publicado, nunca no localhost */}
        {process.env.NODE_ENV === "production" && (
          <Script
            src="https://cloud.umami.is/script.js"
            data-website-id="1022e4d8-ff22-4d42-8850-d311a03629ad"
            data-domains="caja.work"
            strategy="afterInteractive"
          />
        )}
        <LightboxProvider><PageTransition>{children}</PageTransition></LightboxProvider>
      </body>
    </html>
  );
}
