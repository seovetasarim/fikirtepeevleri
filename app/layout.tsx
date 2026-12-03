import type { Metadata } from "next";
import "@fontsource/inter-tight/400.css";
import "@fontsource/inter-tight/500.css";
import "@fontsource/inter-tight/600.css";
import "@fontsource/inter-tight/700.css";
import "@fontsource/inter-tight/800.css";
import "@fontsource/cinzel/600.css";
import "@fontsource/cinzel/700.css";
import "./globals.css";
import Header from "@/components/Header";
import { CONTACT } from "@/data/company";
import Footer from "@/components/Footer";
import SiteChrome from "@/components/SiteChrome";
import { SITE_URL } from "@/lib/slug";
import { KEYWORD_PAGES } from "@/data/keywordPages";
import { SERVICE_SEO } from "@/data/serviceSeo";

import StoreHydrator from "@/components/StoreHydrator";
import { AuthProvider } from "@/lib/auth";
import { loadStore } from "@/lib/serverData";

const popular = () => [
  ...KEYWORD_PAGES.map((p) => ({ slug: p.slug, keyword: p.keyword })),
  ...Object.entries(SERVICE_SEO).slice(0, 4).map(([slug, s]) => ({ slug: `hizmetler/${slug}`, keyword: s.keywords[0].replace(/^fikirtepe/, "Fikirtepe") })),
];

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Fikirtepe Kiralık ve Satılık Daire İlanları | Fikirtepe Evleri",
  description:
    "Fikirtepe kiralık daire, kiralık rezidans ve satılık daire ilanları. Emlak Konut parsel ve blok, oda sayısı ve fiyata göre filtreleyin; sahibinden ve emlak ofislerinden güncel ilanlar.",
  applicationName: "Fikirtepe Evleri",
  openGraph: { type: "website", locale: "tr_TR", siteName: "Fikirtepe Evleri", url: "/" },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: false },
  verification: { google: "tRzEAon1hzVBPW91-kJu6VtI538EIrxMKPx4AWsFgLE" },
};

export const viewport = { width: "device-width", initialScale: 1, themeColor: "#0A1628" };

const ORG_LD = [
  {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    name: "Fikirtepe Evleri",
    url: SITE_URL,
    logo: SITE_URL + "/footer/emblem.png",
    telephone: CONTACT.phone.replace(/\s/g, ""),
    email: CONTACT.email,
    contactPoint: [
      { "@type": "ContactPoint", telephone: CONTACT.phone.replace(/\s/g, ""), contactType: "customer service", areaServed: "TR", availableLanguage: "Turkish" },
      { "@type": "ContactPoint", telephone: CONTACT.whatsapp.replace(/\s/g, ""), contactType: "sales", areaServed: "TR", availableLanguage: "Turkish" },
    ],
    areaServed: [{ "@type": "Place", name: "Fikirtepe, Kadıköy, İstanbul" }],
    address: { "@type": "PostalAddress", addressLocality: "Kadıköy", addressRegion: "İstanbul", addressCountry: "TR" },
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Fikirtepe Evleri",
    url: SITE_URL,
    inLanguage: "tr-TR",
  },
];

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const data = await loadStore();
  return (
    <html lang="tr">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ORG_LD) }} />
        <StoreHydrator data={data} />
        <AuthProvider>
        <SiteChrome header={<Header />} footer={<Footer popular={popular()} />}>
          {children}
        </SiteChrome>
        </AuthProvider>
      </body>
    </html>
  );
}
