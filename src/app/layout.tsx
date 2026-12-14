import type { Metadata } from "next";
import { DM_Sans, Inter, DM_Mono, DM_Serif_Text } from "next/font/google";
import "./globals.css";
import { SITE } from "@/lib/site";
import { LightboxProvider } from "@/components/Lightbox";
import { PageTransition } from "@/components/PageTransition";
import { ScrollReveal } from "@/components/ScrollReveal";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-dm-sans",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-inter",
  display: "swap",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["500"],
  variable: "--font-dm-mono",
  display: "swap",
});

const dmSerif = DM_Serif_Text({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-dm-serif",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.name} — ${SITE.role}`, template: `%s — ${SITE.name}` },
  description: "Carolina Cajazeira (Cajá) — Senior Product Designer with 9 years in SaaS B2B and fintech.",
  openGraph: {
    type: "website",
    siteName: SITE.name,
    images: [{ url: SITE.defaultOgImage, width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: SITE.url, languages: { pt: SITE.url, en: `${SITE.url}/en` } },
  robots: { index: true, follow: true },
  icons: { icon: "/favicon.svg", apple: "/apple-touch-icon.png" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt" className={`${dmSans.variable} ${inter.variable} ${dmMono.variable} ${dmSerif.variable}`}>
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
        <LightboxProvider><PageTransition>{children}</PageTransition></LightboxProvider>
      </body>
    </html>
  );
}
