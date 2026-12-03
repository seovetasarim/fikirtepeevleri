"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Icon, { type IconName } from "./Icon";

const nav: { label: string; icon: IconName; href: string }[] = [
  { label: "Ana Sayfa", icon: "homeFilled", href: "/" },
  { label: "Satılık", icon: "tag", href: "/satilik" },
  { label: "Kiralık", icon: "key2", href: "/kiralik" },
  { label: "Projeler", icon: "projects", href: "#" },
  { label: "Emlak Ofisleri", icon: "office", href: "/emlak-ofisleri" },
];

const services: { title: string; desc: string; icon: IconName; photo: string; href: string }[] = [
  { title: "Ücretsiz Kira Değerleme", desc: "Dairenizin güncel kira bedelini uzmanlarımızla öğrenin.", icon: "svcCoins", photo: "/services/degerleme.jpg", href: "/hizmetler/gayrimenkul-degerleme" },
  { title: "Kira Sözleşmesi", desc: "Hazır ve güvenli sözleşme şablonlarına ulaşın.", icon: "svcContract", photo: "/services/sozlesme.jpg", href: "/hizmetler/kira-sozlesmesi-hazirlama" },
  { title: "Ekspertiz Raporu", desc: "Lisanslı uzmanlarla detaylı değer tespiti yaptırın.", icon: "svcSearch", photo: "/services/ekspertiz.jpg", href: "/hizmetler/gayrimenkul-degerleme" },
  { title: "DASK & Konut Sigortası", desc: "Evinizi ve sevdiklerinizi olası risklere karşı güvence altına alın.", icon: "svcShield", photo: "/services/sigorta.jpg", href: "/hizmetler/dask-konut-sigortasi" },
  { title: "Evden Eve Nakliyat", desc: "Sigortalı ve güvenli taşınma hizmeti alın.", icon: "svcTruck", photo: "/services/nakliyat.jpg", href: "/hizmetler/evden-eve-nakliyat" },
  { title: "Ev Temizliği", desc: "Taşınma öncesi ve sonrası profesyonel temizlik hizmeti.", icon: "svcBroom", photo: "/services/temizlik.jpg", href: "/hizmetler/ev-temizligi" },
  { title: "Tadilat & Dekorasyon", desc: "Boya, mutfak, banyo ve iç mekan yenileme çözümleri.", icon: "svcRoller", photo: "/services/tadilat.jpg", href: "/hizmetler/tadilat-dekorasyon" },
  { title: "Hukuki Danışmanlık", desc: "Kira, tahliye ve mülkiyet süreçlerinde uzman hukuki destek.", icon: "svcScales", photo: "/services/hukuk.jpg", href: "/hizmetler/hukuki-danismanlik" },
];

function ServicesMenu() {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);

  const show = () => {
    window.clearTimeout(closeTimer.current);
    setOpen(true);
  };
  // Fare menüden çıkınca hemen kapanmasın, panele geçişe izin ver
  const hideSoon = () => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpen(false), 160);
  };

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent | TouchEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false);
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

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  return (
    <div
      ref={wrapRef}
      className={`nav-dd${open ? " open" : ""}`}
      onMouseEnter={show}
      onMouseLeave={hideSoon}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpen(false);
      }}
    >
      <button
        type="button"
        className="nav-item"
        aria-haspopup="true"
        aria-expanded={open}
        aria-controls="hizmetler-menu"
        onClick={() => setOpen((o) => !o)}
      >
        <Icon name="grid2" size={34} className="gold-icon" />
        <span className="nav-label">
          <span className="nav-text">Hizmetler</span>
          <Icon name="chevronThin" size={14} className="nav-caret" />
        </span>
      </button>

      <div id="hizmetler-menu" className="mega" role="menu" aria-label="Hizmetler" hidden={!open}>
        <div className="mega-panel">
          <div className="mega-head">
            <Icon name="svcLayers" className="gold-icon mega-head-icon" />
            <strong>Hizmetler</strong>
            <span className="mega-head-sep" aria-hidden="true" />
            <span className="mega-head-text">Emlak sürecinizin her adımında yanınızdayız.</span>
          </div>

          <div className="mega-grid">
            {services.map((s) => (
              <a key={s.title} href={s.href} className="svc" role="menuitem" onClick={() => setOpen(false)}>
                <span className="svc-photo" style={{ backgroundImage: `url(${s.photo})` }} aria-hidden="true" />
                <span className="svc-icon">
                  <Icon name={s.icon} className="gold-icon" />
                </span>
                <span className="svc-sep" aria-hidden="true" />
                <span className="svc-text">
                  <strong>{s.title}</strong>
                  <small>{s.desc}</small>
                </span>
              </a>
            ))}
          </div>

          <a href="/hizmetler" className="mega-all" onClick={() => setOpen(false)}>
            Tüm Hizmetleri Gör
            <Icon name="svcArrow" className="mega-all-arrow" />
          </a>
        </div>
      </div>
    </div>
  );
}

export default function MainNav() {
  const path = usePathname();
  const isActive = (href: string) => (href === "/" ? path === "/" : href !== "#" && path.startsWith(href));
  return (
    <nav className="main-nav" aria-label="Ana menü">
      {nav.map((item) => (
        <a
          key={item.label}
          href={item.href}
          className={`nav-item${isActive(item.href) ? " active" : ""}`}
          aria-current={isActive(item.href) ? "page" : undefined}
        >
          <Icon name={item.icon} size={34} className="gold-icon" />
          <span className="nav-label">
            <span className="nav-text">{item.label}</span>
          </span>
        </a>
      ))}
      <ServicesMenu />
    </nav>
  );
}
