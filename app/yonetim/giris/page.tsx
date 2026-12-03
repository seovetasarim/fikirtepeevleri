import type { Metadata } from "next";
import AdminLogin from "@/components/admin/AdminLogin";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  title: "Yönetim Paneli Girişi | Fikirtepe Evleri",
};

export default function AdminLoginPage() {
  return <AdminLogin />;
}
