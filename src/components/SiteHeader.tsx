"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { addressLines, phoneDisplay, phoneHref, whatsappHref } from "@/content/contact";

const links = [
  { href: "/", label: "Ana Sayfa" },
  { href: "/#bolge", label: "Bölge" },
  { href: "/#daireler", label: "Daireler" },
  { href: "/#konum", label: "Konum" },
  { href: "/iletisim", label: "İletişim" },
];

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  if (href.startsWith("/#")) return false;
  return pathname === href;
}

export default function SiteHeader() {
  const pathname = usePathname() ?? "/";
  const [sticky, setSticky] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSticky(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className={`site-header${sticky ? " is-sticky" : ""}${open ? " is-menu" : ""}`}>
      <div className="topbar">
        <ul>
          <li>
            <span>Konum</span>
            <strong>Kadıköy, İstanbul</strong>
          </li>
          <li>
            <span>Durum</span>
            <strong>Teslimatlar başladı</strong>
          </li>
        </ul>
        <ul className="topbar-social">
          <li>
            <span>Takip</span>
          </li>
          <li>
            <Link href="/iletisim" aria-label="Instagram">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1.1" />
              </svg>
            </Link>
          </li>
          <li>
            <Link href="/iletisim" aria-label="YouTube">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M23 12.2s0-3.2-.4-4.6a3 3 0 0 0-2.1-2.1C18.9 5 12 5 12 5s-6.9 0-8.5.5a3 3 0 0 0-2.1 2.1C1 9 1 12.2 1 12.2s0 3.2.4 4.6a3 3 0 0 0 2.1 2.1C5.1 19.4 12 19.4 12 19.4s6.9 0 8.5-.5a3 3 0 0 0 2.1-2.1c.4-1.4.4-4.6.4-4.6zM9.8 15.5v-6.6l6.2 3.3z" />
              </svg>
            </Link>
          </li>
          <li>
            <Link href="/iletisim" aria-label="Facebook">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M14.5 8.5V6.8c0-.7.5-1 1.2-1h1.8V3h-2.5C11.8 3 10.5 4.6 10.5 7v1.5H8.5V11h2v10h4v-10h2.6l.4-2.5z" />
              </svg>
            </Link>
          </li>
        </ul>
      </div>

      <div className="header-bar">
        <Link href="/" className="brand" onClick={() => setOpen(false)}>
          <Image
            src="/logo/fikirtepe-lockup.png"
            alt="Fikirtepe Evleri"
            width={236}
            height={68}
            priority
          />
        </Link>

        <nav className="desk-nav" aria-label="Ana menü">
          <ul>
            {links.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={isActive(pathname, item.href) ? "active" : undefined}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-actions">
          <Link href="/iletisim" className="header-cta">
            <span>Bilgi al</span>
            <i aria-hidden />
          </Link>
          <button
            type="button"
            className="menu-btn"
            aria-label="Menüyü aç"
            aria-expanded={open}
            onClick={() => setOpen(true)}
          >
            <i />
            <i />
            <i />
          </button>
        </div>
      </div>

      <div
        className={open ? "nav-overlay is-open" : "nav-overlay"}
        onClick={() => setOpen(false)}
      />
      <aside className={open ? "offcanvas is-open" : "offcanvas"} aria-hidden={!open}>
        <div className="offcanvas-top">
          <Link href="/" className="brand" onClick={() => setOpen(false)}>
            <Image src="/logo/fikirtepe-lockup.png" alt="Fikirtepe Evleri" width={168} height={48} />
          </Link>
          <button type="button" className="offcanvas-close" aria-label="Menüyü kapat" onClick={() => setOpen(false)}>
            <i />
            <i />
          </button>
        </div>
        <nav aria-label="Mobil menü">
          <ul>
            {links.map((item) => (
              <li key={item.href}>
                <Link href={item.href} onClick={() => setOpen(false)}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="offcanvas-contact">
          <p>İletişim</p>
          <a href={phoneHref}>{phoneDisplay}</a>
          <a href={whatsappHref} target="_blank" rel="noreferrer">
            WhatsApp
          </a>
          <address>
            {addressLines.map((line) => (
              <span key={line}>
                {line}
                <br />
              </span>
            ))}
          </address>
        </div>
      </aside>
    </header>
  );
}
