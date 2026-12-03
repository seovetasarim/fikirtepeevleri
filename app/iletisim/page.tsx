import type { Metadata } from "next";
import Contact from "@/components/Contact";

export const metadata: Metadata = {
  title: "İletişim | Fikirtepe Evleri",
  alternates: { canonical: "/iletisim" },
  description: "Sorularınız, önerileriniz ve iş birlikleri için Fikirtepe Evleri ile iletişime geçin.",
};

export default function IletisimPage() {
  return <Contact />;
}
