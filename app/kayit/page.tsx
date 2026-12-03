import type { Metadata } from "next";
import Register from "@/components/Register";

export const metadata: Metadata = {
  robots: { index: false, follow: true },
  title: "Üye Ol | Fikirtepe Evleri",
  description: "Bireysel, emlak ofisi veya kurumsal hesap oluşturun; Fikirtepe’de ilan verin.",
};

export default function KayitPage() {
  return <Register />;
}
