import type { Metadata } from "next";
import IlanVer from "@/components/IlanVer";

export const metadata: Metadata = {
  robots: { index: false, follow: true },
  title: "İlan Ver | Fikirtepe Evleri",
  description: "Fikirtepe’deki gayrimenkulünüz için ücretsiz ilan verin, binlerce kiracı ve alıcıya ulaşın.",
};

export default function IlanVerPage() {
  return <IlanVer />;
}
