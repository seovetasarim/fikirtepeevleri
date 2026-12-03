"use client";

import { sendTalep } from "@/lib/talep";
import { useAuth } from "@/lib/auth";
import { useEffect, useState } from "react";
import Icon, { type IconName } from "@/components/Icon";
import { USER_KEY } from "@/lib/session";

type Tab = "paketler" | "one-cikarma" | "kurumsal";

type Plan = {
  id: string;
  tone: "silver" | "gold" | "navy";
  emblem: string;
  title: string;
  sub: string;
  price: number | null;
  period: string;
  features: [string, string][]; // [kalın kısım, devamı]
  ribbon?: string;
  cta: string;
};

const PLANS: Plan[] = [
  {
    id: "baslangic",
    tone: "silver",
    emblem: "/paketler/emblem-compass.png",
    title: "Başlangıç Paketi",
    sub: "Temel ihtiyaçlar için ideal",
    price: 499,
    period: "30 Gün",
    features: [["3 Adet", " İlan Yayınlama"], ["", "Standart Görünürlük"], ["", "İlan İstatistikleri"], ["", "Temel Destek"]],
    cta: "Paketi Seç",
  },
  {
    id: "standart",
    tone: "gold",
    emblem: "/paketler/emblem-crown.png",
    title: "Standart Paket",
    sub: "Daha fazla görünürlük, daha hızlı sonuç",
    price: 999,
    period: "30 Gün",
    features: [["10 Adet", " İlan Yayınlama"], ["", "Öne Çıkarma (3 Adet)"], ["", "Üst Sıralarda Gösterim"], ["", "İlan İstatistikleri (Detaylı)"], ["", "Öncelikli Destek"]],
    ribbon: "En Çok Tercih Edilen",
    cta: "Paketi Seç",
  },
  {
    id: "premium",
    tone: "navy",
    emblem: "/paketler/emblem-premium.png",
    title: "Premium Paket",
    sub: "Profesyonel ilan yönetimi",
    price: 1999,
    period: "30 Gün",
    features: [["Sınırsız", " İlan Yayınlama"], ["", "Öne Çıkarma (10 Adet)"], ["", "Vitrin İlanı (Ana Sayfa)"], ["", "Detaylı İstatistik ve Rapor"], ["", "Kurumsal Rozet"], ["", "Öncelikli Destek (7/24)"]],
    cta: "Paketi Seç",
  },
];

const CORP: Plan[] = [
  {
    id: "ofis",
    tone: "silver",
    emblem: "/paketler/emblem-compass.png",
    title: "Ofis Paketi",
    sub: "Tek şubeli emlak ofisleri için",
    price: null,
    period: "Aylık",
    features: [["25 Adet", " Aktif İlan"], ["", "Ofis Profil Sayfası"], ["", "2 Danışman Hesabı"], ["", "Onaylı Ofis Rozeti"]],
    cta: "Teklif Al",
  },
  {
    id: "ofis-pro",
    tone: "gold",
    emblem: "/paketler/emblem-crown.png",
    title: "Ofis Pro",
    sub: "Büyüyen portföyler için",
    price: null,
    period: "Aylık",
    features: [["100 Adet", " Aktif İlan"], ["", "Öne Çıkarma (10 Adet)"], ["", "10 Danışman Hesabı"], ["", "Toplu İlan Yükleme"], ["", "Detaylı Raporlar"]],
    ribbon: "Ofislerin Tercihi",
    cta: "Teklif Al",
  },
  {
    id: "kurumsal",
    tone: "navy",
    emblem: "/paketler/emblem-premium.png",
    title: "Kurumsal",
    sub: "Yapı firmaları ve zincir ofisler",
    price: null,
    period: "Yıllık",
    features: [["Sınırsız", " İlan ve Danışman"], ["", "Proje Sayfası"], ["", "Vitrin ve Banner Alanı"], ["", "API / XML Entegrasyonu"], ["", "Özel Müşteri Temsilcisi"]],
    cta: "Teklif Al",
  },
];

const BOOSTS: { id: string; icon: IconName; title: string; desc: string; price: number }[] = [
  { id: "ust-sira", icon: "star", title: "Üst Sıralara Taşı", desc: "İlanınızı listelerde üstte gösterin.", price: 149 },
  { id: "vitrin", icon: "home", title: "Vitrin İlanı", desc: "Ana sayfada öne çıkarın.", price: 299 },
  { id: "acil", icon: "bolt", title: "Hızlı Sat / Kirala", desc: "İlanınızda “Acil” etiketiyle daha çok ilgi çekin.", price: 199 },
  { id: "populer", icon: "fire", title: "Popüler İlan", desc: "Kategorinizde öne çıkan ilanlar arasında yer alın.", price: 249 },
];

const TL = (n: number) => `₺${n.toLocaleString("tr-TR")}`;

type Pick = { kind: "plan" | "boost" | "corp"; title: string; price: number | null; period?: string };

export default function Packages() {
  const [tab, setTab] = useState<Tab>("paketler");
  const [pick, setPick] = useState<Pick | null>(null);
  const { user, ready } = useAuth();
  const logged = !!user;
  const [done, setDone] = useState(false);
  const [form, setForm] = useState({ company: "", phone: "" });
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    const t = new URLSearchParams(window.location.search).get("tab") as Tab | null;
    if (t === "one-cikarma" || t === "kurumsal") setTab(t);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(t);
  }, [toast]);

  useEffect(() => {
    if (!pick) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setPick(null);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [pick]);

  const go = (t: Tab) => {
    setTab(t);
    window.history.replaceState(null, "", t === "paketler" ? "/paketler" : `/paketler?tab=${t}`);
  };

  const open = (p: Pick) => {
    setDone(false);
    setPick(p);
  };

  const confirm = () => {
    if (!pick) return;
    if (!ready) return;
    if (!logged) {
      window.location.href = `/giris?next=${encodeURIComponent(`/paketler${tab === "paketler" ? "" : "?tab=" + tab}`)}`;
      return;
    }
    if (pick.kind === "corp" && (form.company.trim().length < 2 || form.phone.replace(/\D/g, "").length < 10)) {
      setToast("Firma adı ve telefon numarasını girin.");
      return;
    }
    const { kind, ...rest } = pick as Record<string, unknown>;
    const flat = Object.fromEntries(Object.entries(rest).filter(([, v]) => ["string", "number", "boolean"].includes(typeof v))) as Record<string, string | number | boolean>;
    sendTalep(`paket:${String(kind)}`, { ...flat, ...(pick.kind === "corp" ? form : {}), name: user?.displayName || form.company || "Üye", email: user?.email ?? "" })
      .then(() => setDone(true))
      .catch(() => setToast("Talebiniz gönderilemedi. Lütfen tekrar deneyin."));
  };

  const cards = tab === "kurumsal" ? CORP : PLANS;

  const PlanCard = ({ p }: { p: Plan }) => (
    <article className={`pk-card ${p.tone}`}>
      {p.ribbon && <span className="pk-ribbon">{p.ribbon}</span>}
      <div className="pk-head">
        <img src={p.emblem} alt="" className="pk-emblem" />
        <h3>{p.title}</h3>
        <p>{p.sub}</p>
        <div className="pk-price">
          {p.price === null ? (
            <strong className="small">Size Özel Fiyat</strong>
          ) : (
            <>
              <strong>{TL(p.price)}</strong>
              <span>/ {p.period}</span>
            </>
          )}
        </div>
      </div>
      <ul className="pk-feats">
        {p.features.map(([b, rest]) => (
          <li key={b + rest}>
            <Icon name="check" size={16} className="pk-tick" />
            <span>
              {b && <b>{b}</b>}
              {rest}
            </span>
          </li>
        ))}
      </ul>
      <button
        type="button"
        className={`pk-btn ${p.tone === "gold" ? "gold" : p.tone === "navy" ? "cream" : "white"}`}
        onClick={() => open({ kind: tab === "kurumsal" ? "corp" : "plan", title: p.title, price: p.price, period: p.period })}
      >
        {p.cta} <Icon name="arrowRight" size={22} />
      </button>
    </article>
  );

  return (
    <div className="pk-page">
      <section className="pk-hero">
        <span className="pk-eyebrow">İlanlarınızı daha fazla kişiye ulaştırın</span>
        <h1>Paketler &amp; Öne Çıkarma</h1>
        <p>İlanlarınızı daha görünür hale getirin, daha hızlı sonuç alın.</p>
        <img src="/detail/sim-swoosh.png" alt="" className="pk-swoosh" />
      </section>

      <div className="container pk-wrap">
        <nav className="pk-tabs" role="tablist" aria-label="Paket türleri">
          {(
            [
              ["paketler", "İlan Paketleri", "layers"],
              ["one-cikarma", "Öne Çıkarma", "star"],
              ["kurumsal", "Kurumsal Paketler", "office"],
            ] as [Tab, string, IconName][]
          ).map(([id, label, icon]) => (
            <button key={id} type="button" role="tab" aria-selected={tab === id} className={`pk-tab${tab === id ? " on" : ""}`} onClick={() => go(id)}>
              <Icon name={icon} className={`pk-tab-icon${tab === id ? "" : " gold-icon"}`} />
              {label}
            </button>
          ))}
        </nav>

        <div className="pk-row" key={tab}>
          {/* Paket avantajları (kendi boyutunda) */}
          <aside className="pk-adv">
            <div className="pk-adv-photo" />
            <div className="pk-adv-body">
              <h2>Paket Avantajları</h2>
              <ul>
                {["Daha fazla görüntülenme", "Üst sıralarda yer alma", "Hızlı ve etkili sonuç", "İlan istatistiklerini takip etme", "İstediğin zaman yükseltme"].map((x) => (
                  <li key={x}>
                    <span className="iv-goldcheck" /> {x}
                  </li>
                ))}
              </ul>
            </div>
            <button type="button" className="pk-adv-corp" onClick={() => go("kurumsal")}>
              <img src="/paketler/crown-small.png" alt="" />
              <span>
                Kurumsal kullanıcılar için
                <br />
                özel avantajlar!
              </span>
            </button>
          </aside>

          {tab !== "one-cikarma" ? (
            <>
              {cards.map((p) => (
                <PlanCard key={p.id} p={p} />
              ))}

              {/* Öne çıkarma seçenekleri: paket kartlarıyla aynı boyut */}
              <article className="pk-card boosts">
                <div className="pk-boost-head">
                  <Icon name="bolt" className="gold-icon pk-boost-bolt" />
                  <h3>Öne Çıkarma Seçenekleri</h3>
                </div>
                <p className="pk-boost-sub">Mevcut ilanlarınızı daha fazla kişiye ulaştırın.</p>
                <ul className="pk-boosts">
                  {BOOSTS.map((b) => (
                    <li key={b.id}>
                      <Icon name={b.icon} className="gold-icon pk-boost-icon" />
                      <span>
                        <strong>{b.title}</strong>
                        <small>{b.desc}</small>
                      </span>
                      <button type="button" className="pk-pill" onClick={() => open({ kind: "boost", title: b.title, price: b.price })}>
                        {TL(b.price)}
                      </button>
                    </li>
                  ))}
                </ul>
              </article>
            </>
          ) : (
            BOOSTS.map((b, i) => (
              <article key={b.id} className={`pk-card ${i === 1 ? "gold" : i === 3 ? "navy" : "silver"}`}>
                {i === 1 && <span className="pk-ribbon">En Çok Tercih Edilen</span>}
                <div className="pk-head">
                  <span className="pk-boost-badge">
                    <Icon name={b.icon} className={i === 3 ? "gold-icon" : "gold-icon"} />
                  </span>
                  <h3>{b.title}</h3>
                  <p>{b.desc}</p>
                  <div className="pk-price">
                    <strong>{TL(b.price)}</strong>
                    <span>/ ilan</span>
                  </div>
                </div>
                <ul className="pk-feats">
                  {(
                    {
                      "ust-sira": ["Arama sonuçlarında üstte", "“Öne Çıkan” rozeti", "Görüntülenme takibi"],
                      vitrin: ["Ana sayfa vitrininde", "Büyük kapak görseli", "“Öne Çıkan” rozeti", "Benzer ilanlarda öncelik"],
                      acil: ["“Acil” etiketi", "Listelerde vurgulu çerçeve", "Görüntülenme takibi"],
                      populer: ["Kategoride öne çıkanlar", "“Popüler” etiketi", "Benzer ilanlarda öncelik"],
                    } as Record<string, string[]>
                  )[b.id].map((x) => (
                    <li key={x}>
                      <Icon name="check" size={16} className="pk-tick" />
                      <span>{x}</span>
                    </li>
                  ))}
                </ul>
                <button type="button" className={`pk-btn ${i === 1 ? "gold" : i === 3 ? "cream" : "white"}`} onClick={() => open({ kind: "boost", title: b.title, price: b.price })}>
                  İlanımı Öne Çıkar <Icon name="arrowRight" size={22} />
                </button>
              </article>
            ))
          )}
        </div>

        <ul className="pk-trust">
          <li>
            <Icon name="shieldOk" className="gold-icon" />
            <span>
              <strong>Güvenli Ödeme</strong>256 bit SSL koruması
            </span>
          </li>
          <li>
            <Icon name="bolt" className="gold-icon" />
            <span>
              <strong>Anında Aktif</strong>Satın aldığınız paket hemen aktif olur.
            </span>
          </li>
          <li>
            <Icon name="calendar" className="gold-icon" />
            <span>
              <strong>Esnek Süre</strong>İhtiyacınıza uygun paket süresi.
            </span>
          </li>
          <li>
            <Icon name="headset" className="gold-icon" />
            <span>
              <strong>7/24 Destek</strong>Her zaman yanınızdayız.
            </span>
          </li>
        </ul>
        <p className="pk-note">Tek ilan vermek her zaman ücretsizdir. Fiyatlara KDV dahildir.</p>
      </div>

      {/* ---------- sipariş / teklif penceresi ---------- */}
      {pick && (
        <div className="pk-modal" role="dialog" aria-modal="true" aria-labelledby="pk-modal-title" onMouseDown={(e) => e.target === e.currentTarget && setPick(null)}>
          <div className="pk-dialog">
            <button type="button" className="pk-x" aria-label="Kapat" onClick={() => setPick(null)}>
              ×
            </button>
            {done ? (
              <div className="pk-done">
                <img src="/profil/shield.png" alt="" />
                <h2 id="pk-modal-title">{pick.kind === "corp" ? "Teklif talebiniz alındı" : "Talebiniz alındı"}</h2>
                <p>
                  {pick.kind === "corp"
                    ? "Kurumsal satış ekibimiz en kısa sürede sizinle iletişime geçecek."
                    : "Online ödeme altyapısı devreye alındığında bu adımda kartla ödeme yapılacak. Şimdilik ekibimiz sizinle iletişime geçerek paketi aktif edecek."}
                </p>
                <button type="button" className="pk-btn gold" onClick={() => setPick(null)}>
                  Tamam
                </button>
              </div>
            ) : (
              <>
                <h2 id="pk-modal-title">{pick.kind === "corp" ? "Teklif Al" : "Sipariş Özeti"}</h2>
                <div className="pk-sum">
                  <span>{pick.title}</span>
                  <strong>{pick.price === null ? "Size özel" : TL(pick.price)}</strong>
                </div>
                {pick.period && pick.price !== null && <p className="pk-sum-note">Süre: {pick.period} · KDV dahil</p>}
                {pick.kind === "boost" && <p className="pk-sum-note">Öne çıkarma, profilinizdeki ilanlarınızdan birine uygulanır.</p>}
                {pick.kind === "corp" && (
                  <div className="pk-form">
                    <label className="iv-field">
                      <span className="iv-label">Ofis / Firma Adı</span>
                      <input className="iv-input" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} placeholder="Örn: Fikirtepe Emlak" />
                    </label>
                    <label className="iv-field">
                      <span className="iv-label">Telefon</span>
                      <input className="iv-input" inputMode="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="05XX XXX XX XX" />
                    </label>
                  </div>
                )}
                {ready && !logged && <p className="pk-login-note">Devam etmek için giriş yapmanız gerekiyor.</p>}
                <button type="button" className="pk-btn gold" onClick={confirm}>
                  {!logged ? "Giriş Yap ve Devam Et" : pick.kind === "corp" ? "Teklif İste" : "Ödemeye Geç"} <Icon name="arrowRight" size={22} />
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {toast && (
        <div className="iv-toast" role="status">
          <Icon name="info" size={16} /> {toast}
        </div>
      )}
    </div>
  );
}
