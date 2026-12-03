"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { usePathname } from "next/navigation";
import Icon, { type IconName } from "./Icon";
import { useAuth } from "@/lib/auth";
import { useFavorites } from "@/lib/favorites";

type LinkItem = { href: string; label: string };

const MAIN: { label: string; icon: IconName; href: string }[] = [
  { label: "Ana Sayfa", icon: "home", href: "/" },
  { label: "Kiralık İlanlar", icon: "key", href: "/kiralik" },
  { label: "Satılık İlanlar", icon: "tag", href: "/satilik" },
  { label: "Emlak Ofisleri", icon: "store", href: "/emlak-ofisleri" },
];

const ACCOUNT: { label: string; icon: IconName; href: string; fav?: boolean }[] = [
  { label: "Favori İlanlarım", icon: "star", href: "/profil?tab=favoriler", fav: true },
  { label: "İlan Ver", icon: "plusCircle", href: "/ilan-ver" },
  { label: "İlan Yönetimi", icon: "document", href: "/profil?tab=ilanlar" },
  { label: "Hesap Ayarları", icon: "gear", href: "/profil?tab=ayarlar" },
];

/** Mobil başlıktaki hızlı ikonlar: ara, favoriler (sayaçlı), hesap */
export function MobileQuick() {
  const { favs } = useFavorites();
  const { user } = useAuth();
  return (
    <div className="mq">
      <a href="/kiralik" className="mq-btn" aria-label="İlan ara">
        <Icon name="search" size={24} />
      </a>
      <a href="/profil?tab=favoriler" className="mq-btn" aria-label={`Favori ilanlarım (${favs.length})`}>
        <Icon name="heart" size={25} />
        {favs.length > 0 && <span className="mq-badge">{favs.length > 9 ? "9+" : favs.length}</span>}
      </a>
      <a href={user ? "/profil" : "/giris"} className="mq-btn" aria-label={user ? "Hesabım" : "Giriş yap"}>
        <Icon name="user" size={25} />
      </a>
    </div>
  );
}

/** Mobilde açılan tam ekran menü */
export default function MobileMenu({ services }: { services: LinkItem[]; popular?: LinkItem[] }) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { user: fbUser, profile, ready } = useAuth();
  const { favs } = useFavorites();
  const name = fbUser ? profile?.name || profile?.person || fbUser.displayName || "Hesabım" : null;
  const [svcOpen, setSvcOpen] = useState(true);
  const path = usePathname();
  const btnRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => setMounted(true), []);
  useEffect(() => setOpen(false), [path]);

  useEffect(() => {
    if (!open) return;
    const y = window.scrollY;
    const b = document.body.style;
    const prev = { position: b.position, top: b.top, width: b.width, overflow: b.overflow };
    b.position = "fixed";
    b.top = `-${y}px`;
    b.width = "100%";
    b.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    panelRef.current?.querySelector<HTMLElement>(".mm-x")?.focus();
    return () => {
      Object.assign(b, prev);
      window.scrollTo(0, y);
      document.removeEventListener("keydown", onKey);
      btnRef.current?.focus();
    };
  }, [open]);

  const isOn = (href: string) => (href === "/" ? path === "/" : !!path?.startsWith(href.split("?")[0]) && !href.includes("?"));

  return (
    <>
      <button ref={btnRef} type="button" className="mm-burger" aria-label="Menüyü aç" aria-expanded={open} aria-controls="mobil-menu" onClick={() => setOpen(true)}>
        <span />
        <span />
        <span />
      </button>
      {mounted &&
        createPortal(
          <div className={`mm${open ? " open" : ""}`} aria-hidden={!open}>
            <div className="mm-backdrop" onClick={() => setOpen(false)} />
            <div id="mobil-menu" ref={panelRef} className="mm-panel" role="dialog" aria-modal="true" aria-label="Menü" inert={!open}>
              <div className="mm-top">
                <a href="/" className="mm-brand">
                  <img src="/header/logo-mark.png" alt="" />
                  <span>
                    Fikirtepe <b>Evleri</b>
                  </span>
                </a>
                <button type="button" className="mm-x" aria-label="Menüyü kapat" onClick={() => setOpen(false)}>
                  <span />
                  <span />
                </button>
              </div>

              {!ready ? (
                <div className="mm-account is-loading" aria-busy="true" />
              ) : (
                <a href={fbUser ? "/profil" : "/giris"} className="mm-account">
                  <span className="mm-acc-avatar">
                    <Icon name="user" size={30} />
                  </span>
                  <span className="mm-acc-text">
                    <strong>{fbUser ? name : "Hesabım"}</strong>
                    <small>{fbUser ? "Profilime git" : "Giriş Yap / Üye Ol"}</small>
                  </span>
                  <Icon name="chevronThin" size={18} rotate={-90} className="mm-acc-chev" />
                </a>
              )}

              <nav className="mm-nav" aria-label="Ana menü">
                <ul>
                  {MAIN.map((m) => (
                    <li key={m.href}>
                      <a href={m.href} aria-current={isOn(m.href) ? "page" : undefined}>
                        <Icon name={m.icon} size={26} />
                        <span className="mm-label">{m.label}</span>
                        {!isOn(m.href) && <Icon name="chevronThin" size={15} rotate={-90} className="mm-chev" />}
                      </a>
                    </li>
                  ))}
                  <li>
                    <button type="button" aria-expanded={svcOpen} aria-controls="mm-svc" onClick={() => setSvcOpen((v) => !v)}>
                      <Icon name="layers" size={26} />
                      <span className="mm-label">Hizmetlerimiz</span>
                      <Icon name="chevronThin" size={15} className="mm-chev mm-chev-down" />
                    </button>
                    {svcOpen && (
                      <ul className="mm-sub" id="mm-svc">
                        {services.slice(0, 4).map((s) => (
                          <li key={s.href}>
                            <a href={s.href}>{s.label}</a>
                          </li>
                        ))}
                        <li>
                          <a href="/hizmetler" className="mm-sub-all">Tüm Hizmetler ({services.length})</a>
                        </li>
                      </ul>
                    )}
                  </li>
                </ul>

                <ul className="mm-acc-list">
                  {ACCOUNT.map((m) => (
                    <li key={m.href}>
                      <a href={m.href}>
                        <Icon name={m.icon} size={26} />
                        <span className="mm-label">{m.label}</span>
                        {m.fav && favs.length > 0 && <em className="mm-badge">{favs.length > 99 ? "99+" : favs.length}</em>}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="mm-skyline" aria-hidden="true" />
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
