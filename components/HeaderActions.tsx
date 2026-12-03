"use client";

import { useEffect, useRef, useState } from "react";
import { avatarSrc } from "@/data/avatars";
import { logout, useAuth } from "@/lib/auth";
import { ALL_MARKET } from "@/data/market";
import Icon, { type IconName } from "./Icon";

const SAVED_KEY = "fe-kayitli-aramalar";

/** Üyenin sistemdeki hazır avatarlardan seçtiği profil resmi */
function Avatar({ size }: { size: "sm" | "lg" }) {
  const { profile } = useAuth();
  const id = profile?.avatar ?? null;
  return (
    <span className={`avatar avatar-${size}${id ? " has-img" : ""}`} aria-hidden="true">
      {id ? <img src={avatarSrc(id)} alt="" /> : <Icon name="userSolid" className="avatar-icon" />}
    </span>
  );
}

const menu: { label: string; icon: IconName; href: string; badge?: "ilan" | "fav" | "saved" | "msg" }[] = [
  { label: "Profil Bilgilerim", icon: "user2", href: "/profil" },
  { label: "İlanlarım", icon: "home", href: "/profil?tab=ilanlar", badge: "ilan" },
  { label: "Favori İlanlarım", icon: "heart2", href: "/profil?tab=favoriler", badge: "fav" },
  { label: "Kaydedilen Aramalar", icon: "bell", href: "/profil?tab=aramalar", badge: "saved" },
  { label: "Mesajlarım", icon: "envelope", href: "/profil?tab=mesajlar", badge: "msg" },
  { label: "Bildirimler", icon: "bell", href: "/profil?tab=bildirimler" },
  { label: "Hesap Ayarları", icon: "gear", href: "/profil?tab=ayarlar" },
];

function ProfileMenu({ user, onLogout }: { user: { name: string; plan: string; uid: string }; onLogout: () => void }) {
  const [open, setOpen] = useState(false);
  const [saved, setSaved] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const timer = useRef<number | undefined>(undefined);

  const show = () => {
    window.clearTimeout(timer.current);
    setOpen(true);
  };
  const hideSoon = () => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setOpen(false), 160);
  };

  useEffect(() => {
    if (!open) return;
    try {
      setSaved((JSON.parse(localStorage.getItem(SAVED_KEY) || "[]") as string[]).length);
    } catch {
      setSaved(0);
    }
    const onDown = (e: MouseEvent | TouchEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("touchstart", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("touchstart", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const { priv } = useAuth();
  const badges: Record<string, number> = { ilan: ALL_MARKET.filter((l) => l.ownerUid === user.uid).length, fav: priv?.favorites?.length ?? 0, saved: priv?.savedSearches?.length ?? saved, msg: 0 };

  return (
    <div
      ref={ref}
      className={`profile-dd${open ? " open" : ""}`}
      onMouseEnter={show}
      onMouseLeave={hideSoon}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpen(false);
      }}
    >
      <button
        type="button"
        className="nbtn nbtn-profile"
        aria-haspopup="true"
        aria-expanded={open}
        aria-controls="profil-menu"
        onClick={() => setOpen((o) => !o)}
      >
        <Avatar size="sm" />
        <span className="nbtn-sep" aria-hidden="true" />
        <span className="nbtn-label">Profilim</span>
        <Icon name="chevronThin" className="gold-icon nbtn-caret" />
      </button>

      <div id="profil-menu" className="pmenu" role="menu" aria-label="Profil menüsü" hidden={!open}>
        <div className="pmenu-panel">
          <div className="pmenu-head">
            <Avatar size="lg" />
            <div>
              <strong>Merhaba, {user.name}</strong>
              <span className="pmenu-plan">
                Üyelik: <em>{user.plan}</em>
              </span>
            </div>
          </div>

          <ul className="pmenu-list">
            {menu.map((m) => {
              const n = m.badge ? badges[m.badge] : 0;
              return (
                <li key={m.label}>
                  <a href={m.href} role="menuitem" className="pmenu-item" onClick={() => setOpen(false)}>
                    <Icon name={m.icon} className="gold-icon pmenu-icon" />
                    <span className="pmenu-label">{m.label}</span>
                    {n > 0 && <span className={`pmenu-badge${m.badge === "msg" ? " red" : ""}`}>{n}</span>}
                    <Icon name="chevronThin" rotate={-90} className="pmenu-arrow" />
                  </a>
                </li>
              );
            })}
          </ul>

          <button
            type="button"
            role="menuitem"
            className="pmenu-logout"
            onClick={() => {
              setOpen(false);
              onLogout();
            }}
          >
            <Icon name="logout" className="pmenu-logout-icon" />
            Çıkış Yap
          </button>
        </div>
      </div>
    </div>
  );
}

export default function HeaderActions() {
  const { user: fbUser, profile, ready } = useAuth();
  const user = fbUser ? { uid: fbUser.uid, name: (profile?.person || profile?.name || fbUser.displayName || "Üye").split(" ")[0], plan: profile?.approved ? "Onaylı Üye" : "Standart" } : null;
  const doLogout = async () => {
    await logout();
    window.location.href = "/";
  };

  return (
    <div className={`hdr-actions${ready ? "" : " is-loading"}`}>
      {user ? (
        <ProfileMenu user={user} onLogout={doLogout} />
      ) : (
        <>
          <a href="/giris" className="nbtn">
            <Icon name="user2" className="nbtn-icon" />
            <span className="nbtn-sep" aria-hidden="true" />
            <span className="nbtn-label">Giriş Yap</span>
          </a>
          <a href="/kayit" className="nbtn">
            <Icon name="userPlus" className="nbtn-icon" />
            <span className="nbtn-sep" aria-hidden="true" />
            <span className="nbtn-label">Kayıt Ol</span>
          </a>
        </>
      )}
      <a href="/ilan-ver" className="nbtn nbtn-primary">
        <Icon name="homeFilled" className="gold-icon nbtn-icon" />
        <span className="nbtn-sep" aria-hidden="true" />
        <span className="nbtn-label">İlan Ver</span>
        <Icon name="plusCircle2" className="gold-icon nbtn-plus" />
      </a>
    </div>
  );
}
