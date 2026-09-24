import type { Metadata } from "next";
import { Manrope, Sora } from "next/font/google";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import SiteDock from "@/components/SiteDock";
import "./globals.css";

const sora = Sora({
  subsets: ["latin", "latin-ext"],
  variable: "--font-sora",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin", "latin-ext"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://fikirtepeevleri.com"),
  title: {
    default: "Fikirtepe Evleri | Kadıköy Yeni Rezidanslar",
    template: "%s | Fikirtepe Evleri",
  },
  description:
    "Kadıköy Fikirtepe Evleri: teslimi başlamış depreme dayanıklı yeni rezidanslar, yeşil koridor ve metroya yakın konum.",
  verification: {
    google: "GhQBpEjzQbeOBxbj9cs6l0tSk6Ny5eWrCHFLNZhOFu0",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="tr" className={`${sora.variable} ${manrope.variable}`}>
      <body>
        <SiteHeader />
        {children}
        <SiteFooter />
        <SiteDock />
      </body>
    </html>
  );
}
