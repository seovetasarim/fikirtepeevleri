import type { Metadata } from "next";
import AdminPanel from "@/components/admin/AdminPanel";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  title: "Yönetim Paneli | Fikirtepe Evleri",
};

export default function AdminPage() {
  return <AdminPanel />;
}
