"use client";

import { usePathname } from "next/navigation";
import Icon, { type IconName } from "./Icon";
import { useAuth } from "@/lib/auth";
import { useFavorites } from "@/lib/favorites";

/** Mobilde ekranın altında sabit duran menü (ortada altın "İlan Ver" butonu) */
export default function BottomNav() {
  const path = usePathname() || "/";
  const { user } = useAuth();
  const { favs } = useFavorites();
  const home = path === "/";

  const item = (href: string, icon: IconName, label: string, on: boolean, extra?: React.ReactNode, onClick?: (e: React.MouseEvent) => void) => (
    <a href={href} className={`bn-item${on ? " on" : ""}`} aria-current={on ? "page" : undefined} onClick={onClick}>
      <span className="bn-ic">
        <Icon name={icon} size={30} />
        {extra}
      </span>
      <span className="bn-lbl">{label}</span>
    </a>
  );

  return (
    <nav className="bn" aria-label="Alt menü">
      <svg className="bn-shape" viewBox="0 0 400 96" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="bnGold" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#B8841F" stopOpacity="0.55" />
            <stop offset="0.3" stopColor="#F6CF6E" />
            <stop offset="0.5" stopColor="#FFE7A3" />
            <stop offset="0.7" stopColor="#F6CF6E" />
            <stop offset="1" stopColor="#B8841F" stopOpacity="0.55" />
          </linearGradient>
          <linearGradient id="bnFill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#13284A" />
            <stop offset="1" stopColor="#081427" />
          </linearGradient>
        </defs>
        {/* ortada yukarı kabaran kenar */}
        <path d="M0 30 Q0 18 14 18 L140 18 C162 18 168 2 200 2 C232 2 238 18 260 18 L386 18 Q400 18 400 30 L400 96 L0 96 Z" fill="url(#bnFill)" />
        <path d="M0 30 Q0 18 14 18 L140 18 C162 18 168 2 200 2 C232 2 238 18 260 18 L386 18 Q400 18 400 30" fill="none" stroke="url(#bnGold)" strokeWidth="2.2" />
      </svg>

      <div className="bn-row">
        {item("/", "home", "Ana Sayfa", home)}
        <span className="bn-sep" aria-hidden="true" />
        {item("/?ara=1", "search", "İlan Ara", false, null, (e) => {
          if (home) {
            e.preventDefault();
            window.dispatchEvent(new Event("fe-ilan-ara"));
          }
        })}

        <a href="/ilan-ver" className={`bn-cta${path.startsWith("/ilan-ver") ? " on" : ""}`}>
          <span className="bn-plus" aria-hidden="true" />
          <span className="bn-cta-lbl">İlan Ver</span>
        </a>

        {item(
          "/profil?tab=favoriler",
          "heart",
          "Favoriler",
          false,
          favs.length > 0 ? <em className="bn-badge">{favs.length > 9 ? "9+" : favs.length}</em> : null,
        )}
        <span className="bn-sep" aria-hidden="true" />
        {item(user ? "/profil" : "/giris", "user", "Hesabım", path.startsWith("/profil"))}
      </div>
      <span className="bn-glow" aria-hidden="true" />
    </nav>
  );
}
