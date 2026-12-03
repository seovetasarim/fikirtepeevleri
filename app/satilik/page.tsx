import type { Metadata } from "next";
import MarketPage from "@/components/MarketPage";

export const metadata: Metadata = {
  title: "Fikirtepe Satılık Daire, Rezidans ve Dükkan İlanları | Fikirtepe Evleri",
  alternates: { canonical: "/satilik" },
  description: "Fikirtepe ve Kadıköy başta olmak üzere İstanbul genelinde satılık daire, rezidans, villa, arsa ve dükkan ilanları; fiyat, metrekare ve oda sayısına göre filtreleyin.",
};

export const revalidate = 60;

export default function SatilikPage() {
  return <MarketPage kind="satilik" />;
}
