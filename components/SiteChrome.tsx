"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { trackPage } from "@/lib/analytics";
import CookieBanner from "./CookieBanner";
import BottomNav from "./BottomNav";
import EmlakAsistani from "./assistant/EmlakAsistani";
import AnnouncementBar from "./AnnouncementBar";

/** Giriş ve kayıt sayfaları tam ekran tasarımlı: sitenin header/footer'ı gösterilmez. */
const BARE = ["/giris", "/kayit", "/yonetim"];

export default function SiteChrome({
  header,
  footer,
  children,
}: {
  header: React.ReactNode;
  footer: React.ReactNode;
  children: React.ReactNode;
}) {
  const path = usePathname() || "/";
  const bare = BARE.some((p) => path === p || path.startsWith(p + "/"));
  useEffect(() => {
    trackPage(path);
  }, [path]);
  return (
    <>
      {!bare && <AnnouncementBar />}
      {!bare && header}
      {children}
      {!bare && footer}
      {!bare && <BottomNav />}
      {!bare && <EmlakAsistani />}
      {!path.startsWith("/yonetim") && <CookieBanner />}
    </>
  );
}
