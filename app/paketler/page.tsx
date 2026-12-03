import type { Metadata } from "next";
import Packages from "@/components/Packages";

export const metadata: Metadata = {
  title: "İlan Paketleri ve Öne Çıkarma | Fikirtepe Evleri",
  alternates: { canonical: "/paketler" },
  description: "İlan paketleri, öne çıkarma seçenekleri ve kurumsal paketlerle ilanlarınızı daha fazla kişiye ulaştırın.",
};

export default function PaketlerPage() {
  return <Packages />;
}
