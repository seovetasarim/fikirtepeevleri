import type { Metadata } from "next";
import OfficesPage from "@/components/OfficesPage";

export const metadata: Metadata = {
  title: "Fikirtepe Emlak Ofisleri ve Emlakçılar | Fikirtepe Evleri",
  alternates: { canonical: "/emlak-ofisleri" },
  description: "Fikirtepe ve Kadıköy'deki yetkili emlak ofisleri: ilan sayıları, kullanıcı değerlendirmeleri ve iletişim butonlarıyla güvenilir emlakçıları karşılaştırın.",
};

export const revalidate = 60;

export default function EmlakOfisleriPage() {
  return <OfficesPage />;
}
