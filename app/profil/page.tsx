import type { Metadata } from "next";
import Profile from "@/components/Profile";

export const metadata: Metadata = {
  title: "Profilim | Fikirtepe Evleri",
  robots: { index: false },
};

export default function ProfilPage() {
  return <Profile />;
}
