"use client";

import { useState, type FormEvent } from "react";
import Icon, { type IconName } from "./Icon";
import { OPEN_COOKIE_EVENT } from "./CookieBanner";
import {
  faInstagram,
  faFacebookF,
  faXTwitter,
  faYoutube,
  faLinkedinIn,
  faWhatsapp,
  faApple,
  faGooglePlay,
} from "@fortawesome/free-brands-svg-icons";
import type { IconDefinition } from "@fortawesome/fontawesome-common-types";
import Brand from "./Brand";
import { doc, setDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";

const socials: { label: string; icon: IconDefinition; href: string }[] = [
  { label: "Instagram", icon: faInstagram, href: "#" },
  { label: "Facebook", icon: faFacebookF, href: "#" },
  { label: "X", icon: faXTwitter, href: "#" },
  { label: "YouTube", icon: faYoutube, href: "#" },
  { label: "LinkedIn", icon: faLinkedinIn, href: "#" },
  { label: "WhatsApp", icon: faWhatsapp, href: "#" },
];

const columns: { title: string; icon: IconName; links: string[] }[] = [
  { title: "Hızlı Erişim", icon: "home", links: ["Anasayfa", "İlanlar", "Emlak Ofisleri", "Blog", "İletişim"] },
  { title: "Kategoriler", icon: "svcLayers", links: ["Satılık Konut", "Kiralık Konut", "Ticari Gayrimenkul", "Arsa", "Projeler", "Kat Karşılığı"] },
  {
    title: "Kurumsal",
    icon: "barChart",
    links: ["Hakkımızda", "Gizlilik Politikası", "Kullanım Koşulları", "KVKK Aydınlatma Metni", "İlan Yayınlama Kuralları", "Çerez Politikası", "Çerez Tercihleri"],
  },
];

const LINKS: Record<string, string> = {
  Anasayfa: "/",
  Blog: "/blog",
  "Emlak Ofisleri": "/emlak-ofisleri",
  "Satılık Konut": "/satilik",
  "Kiralık Konut": "/kiralik",
  İlanlar: "/kiralik",
  Hakkımızda: "/hakkimizda",
  İletişim: "/iletisim",
  "Gizlilik Politikası": "/yasal/gizlilik-politikasi",
  "Kullanım Koşulları": "/yasal/kullanim-kosullari",
  "KVKK Aydınlatma Metni": "/yasal/kvkk-aydinlatma-metni",
  "İlan Yayınlama Kuralları": "/yasal/ilan-yayinlama-kurallari",
  "Çerez Politikası": "/yasal/cerez-politikasi",
};

const trust: { icon: IconName; title: string; text: string }[] = [
  { icon: "shieldCheck", title: "Güvenli İlan", text: "Tüm ilanlar kontrol edilir." },
  { icon: "handshake", title: "Doğrulanmış Ofisler", text: "Yetkili emlak ofisleri." },
  { icon: "barChart", title: "Güncel ve Gerçekçi Fiyatlar", text: "Piyasa verileriyle uyumlu." },
  { icon: "headset", title: "7/24 Müşteri Desteği", text: "Her zaman yanınızdayız." },
];

function Newsletter() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "ok" | "err">("idle");
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setState("err");
      return;
    }
    const mail = email.trim().toLowerCase();
    setDoc(doc(db, "bulten", mail), { email: mail, createdAt: Date.now() })
      .then(() => {
        setState("ok");
        setEmail("");
      })
      .catch(() => setState("err"));
  };
  return (
    <div className="fnews">
      <div className="fnews-box">
        <div className="fnews-head">
          <Icon name="envelope" className="gold-icon fnews-icon" />
          <h3>E-Bülten Aboneliği</h3>
        </div>
        <p>Yeni ilanlar, projeler ve fırsatlardan ilk siz haberdar olun.</p>
        <form className="fnews-form" onSubmit={submit} noValidate>
          <input
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (state !== "idle") setState("idle");
            }}
            placeholder="E-posta adresiniz"
            aria-label="E-posta adresiniz"
            aria-invalid={state === "err"}
          />
          <button type="submit" aria-label="Abone ol">
            <Icon name="send" className="fnews-send" />
          </button>
        </form>
        {state !== "idle" && (
          <span className={`fnews-msg ${state}`} role="status">
            {state === "ok" ? "Teşekkürler, aboneliğiniz alındı." : "Lütfen geçerli bir e-posta adresi yazın."}
          </span>
        )}
      </div>
      <div className="fapps">
        <a href="#" className="fapp">
          <Brand icon={faApple} className="fapp-icon" />
          <span>
            <strong>App Store’dan</strong>
            <small>İndirin</small>
          </span>
        </a>
        <a href="#" className="fapp">
          <Brand icon={faGooglePlay} className="fapp-icon" />
          <span>
            <strong>Google Play’den</strong>
            <small>İndirin</small>
          </span>
        </a>
      </div>
    </div>
  );
}

export default function Footer({ popular = [] }: { popular?: { slug: string; keyword: string }[] }) {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="fcols">
          <div className="fbrand">
            <img src="/footer/emblem.png" alt="" className="fbrand-emblem" />
            <strong className="fbrand-name">
              FİKİRTEPE EVLERİ
            </strong>
            <img src="/footer/swoosh.png" alt="" className="fbrand-swoosh" />
            <span className="fbrand-tag">GÜVENİLİR EMLAK PLATFORMU</span>
            <p>
              Fikirtepe ve İstanbul genelinde satılık ve kiralık konut, ofis ve ticari gayrimenkul ilanlarını bir araya getiren güvenilir
              emlak platformu.
            </p>
            <div className="fsocial">
              {socials.map((s) => (
                <a key={s.label} href={s.href} aria-label={s.label} className="fsocial-btn">
                  <Brand icon={s.icon} className="fsocial-icon" />
                </a>
              ))}
            </div>
          </div>

          {columns.map((c) => (
            <nav key={c.title} className="fcol" aria-label={c.title}>
              <h3>
                <Icon name={c.icon} className="gold-icon fcol-icon" />
                {c.title}
              </h3>
              <ul>
                {c.links.map((l) => (
                  <li key={l}>
                    <a
                      href={LINKS[l] ?? "#"}
                      onClick={
                        l === "Çerez Tercihleri"
                          ? (e) => {
                              e.preventDefault();
                              window.dispatchEvent(new Event(OPEN_COOKIE_EVENT));
                            }
                          : undefined
                      }
                    >
                      <Icon name="chevronThin" rotate={-90} className="gold-icon fcol-chev" />
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <Newsletter />
        </div>
      </div>

      {popular.length > 0 && (
        <nav className="container fpop" aria-label="Popüler aramalar">
          <h3>Popüler Aramalar</h3>
          <ul>
            {popular.map((p) => (
              <li key={p.slug}>
                <a href={`/${p.slug}`}>{p.keyword}</a>
              </li>
            ))}
          </ul>
        </nav>
      )}
      <div className="ftrust">
        <span className="ftrust-mosque" aria-hidden="true" />
        <svg className="ftrust-line top" viewBox="0 0 1000 40" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="ftl" x1="0" x2="1">
              <stop offset="0" stopColor="#B8862B" stopOpacity="0" />
              <stop offset="0.08" stopColor="#F3C969" />
              <stop offset="0.6" stopColor="#FFE3A0" />
              <stop offset="1" stopColor="#B8862B" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M0 38 C 40 38, 60 6, 140 6 L 1000 6" fill="none" stroke="url(#ftl)" strokeWidth="2.4" vectorEffect="non-scaling-stroke" />
        </svg>
        <div className="container ftrust-inner">
          {trust.map((t, i) => (
            <div key={t.title} className="ftrust-item">
              {i > 0 && <span className="ftrust-div" aria-hidden="true" />}
              <Icon name={t.icon} className="gold-icon ftrust-icon" />
              <span>
                <strong>{t.title}</strong>
                <small>{t.text}</small>
              </span>
            </div>
          ))}
        </div>
        <span className="ftrust-line bottom" aria-hidden="true" />
      </div>

      <div className="container fcopy">© 2026 Fikirtepe Evleri. Tüm hakları saklıdır.</div>
    </footer>
  );
}
