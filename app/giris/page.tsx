import type { Metadata } from "next";
import Login from "@/components/Login";

export const metadata: Metadata = {
  robots: { index: false, follow: true },
  title: "Giriş Yap | Fikirtepe Evleri",
  description: "Fikirtepe Evleri hesabınıza giriş yapın; ilanlarınızı ve favorilerinizi yönetin.",
};

export default function GirisPage() {
  return <Login />;
}
