import type { Metadata } from "next";
import MarketPage from "@/components/MarketPage";

export const metadata: Metadata = {
  title: "Fikirtepe Kiralık Daire, Rezidans ve Dükkan İlanları | Fikirtepe Evleri",
  alternates: { canonical: "/kiralik" },
  description: "Fikirtepe kiralık daire ilanları: 1+1, 2+1, 3+1 eşyalı ve eşyasız daireler, kiralık rezidans, ofis ve dükkanlar. Emlak Konut parsel ve blok bilgisiyle güncel kira fiyatları.",
};

export const revalidate = 60;

export default function KiralikPage() {
  return <MarketPage kind="kiralik" />;
}
