"use client";

import { useEffect, useState } from "react";
import Icon from "./Icon";

const KEY = "fe-cerez-tercihi";
/** Footer'daki "Çerez Tercihleri" gibi yerlerden bandı yeniden açmak için */
export const OPEN_COOKIE_EVENT = "fe-cerez-ac";

type Choice = { value: "kabul" | "red"; date: string };

export function readCookieChoice(): Choice | null {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Choice) : null;
  } catch {
    return null;
  }
}

export default function CookieBanner() {
  const [open, setOpen] = useState(false);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (!readCookieChoice()) {
      const t = window.setTimeout(() => setOpen(true), 700);
      return () => window.clearTimeout(t);
    }
  }, []);

  useEffect(() => {
    const reopen = () => {
      setLeaving(false);
      setOpen(true);
    };
    window.addEventListener(OPEN_COOKIE_EVENT, reopen);
    return () => window.removeEventListener(OPEN_COOKIE_EVENT, reopen);
  }, []);

  const decide = (value: Choice["value"]) => {
    try {
      localStorage.setItem(KEY, JSON.stringify({ value, date: new Date().toISOString() }));
    } catch {}
    // analiz / pazarlama betikleri bu olaya göre yüklenir (yalnızca "kabul" ise)
    window.dispatchEvent(new CustomEvent("fe-cerez-tercihi", { detail: value }));
    setLeaving(true);
    window.setTimeout(() => setOpen(false), 320);
  };

  if (!open) return null;

  return (
    <div className={`ck-wrap${leaving ? " out" : ""}`} role="region" aria-label="Çerez bildirimi">
      <section className="ck" role="dialog" aria-labelledby="ck-title" aria-describedby="ck-text">
        <img className="ck-art" src="/cerez/art.png" alt="" aria-hidden="true" />
        <span className="ck-sep" aria-hidden="true" />
        <div className="ck-body">
          <h2 id="ck-title">Çerez Kullanımı</h2>
          <p id="ck-text">
            Size daha iyi bir deneyim sunmak, site trafiğini analiz etmek ve hizmetlerimizi geliştirmek için çerezler kullanıyoruz.
            Çerez politikamız hakkında detaylı bilgiye ulaşabilirsiniz.
          </p>
          <a className="ck-link" href="/yasal/cerez-politikasi">
            Çerez Politikası’nı İncele
            <Icon name="external" size={20} />
          </a>
        </div>
        <div className="ck-actions">
          <button type="button" className="ck-btn gold" onClick={() => decide("kabul")}>
            <Icon name="ckCheck" size={26} />
            Çerezleri Kabul Et
          </button>
          <button type="button" className="ck-btn navy" onClick={() => decide("red")}>
            <Icon name="ckClose" size={24} />
            Reddet
          </button>
        </div>
      </section>
    </div>
  );
}
