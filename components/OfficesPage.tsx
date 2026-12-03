"use client";

import { phoneDigits } from "@/lib/profileModel";

import { useEffect, useMemo, useRef, useState } from "react";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import Icon, { type IconName } from "./Icon";
import Brand from "./Brand";
import { SelectDropdown } from "./Dropdown";
import { LOCATIONS } from "@/data/market";
import { OFFICES, SERVICES, officeBadge, type Office } from "@/data/offices";
import { formatTL } from "@/data/listings";

const PER_PAGE = 12;
const FAV_KEY = "fe-favori-ofisler";

type Sort = "one-cikan" | "puan" | "yorum" | "ilan" | "az";
const SORTS: { value: Sort; label: string }[] = [
  { value: "one-cikan", label: "Öne Çıkanlar" },
  { value: "puan", label: "En Yüksek Puan" },
  { value: "yorum", label: "En Çok Değerlendirilen" },
  { value: "ilan", label: "En Çok İlanı Olan" },
  { value: "az", label: "İsme Göre (A-Z)" },
];

type F = { district: string; approved: boolean; licensed: boolean; corporate: boolean; services: string[] };
const EMPTY: F = { district: "", approved: false, licensed: false, corporate: false, services: [] };

const matches = (o: Office, f: F) =>
  (!f.district || o.district === f.district) &&
  (!f.approved || o.approved) &&
  (!f.licensed || o.licensed) &&
  (!f.corporate || o.corporate) &&
  (!f.services.length || f.services.every((s) => (o.services as string[]).includes(s)));

const phone = (o: Office) => {
  const d = (o.profile.phone || "").replace(/\D/g, "").replace(/^0/, "");
  return d ? `+90${d.slice(-10)}` : "";
};
const mobile = (o: Office) => phoneDigits(o.profile.phone || "");
const mail = (o: Office) => o.profile.email || "";

function Stars({ value }: { value: number }) {
  return (
    <span className="of-rate">
      <Icon name="starFilled" size={17} className="of-star" />
      <b>{value.toLocaleString("tr-TR", { minimumFractionDigits: 1 })}</b>
    </span>
  );
}

function Check({ on, onChange, label }: { on: boolean; onChange: () => void; label: string }) {
  return (
    <label className="mk-check of-check">
      <input type="checkbox" checked={on} onChange={onChange} />
      <span className="mk-box" aria-hidden="true" />
      <span className="mk-lbl">{label}</span>
    </label>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(true);
  return (
    <section className={`mk-sec of-sec${open ? " open" : ""}`}>
      <button type="button" className="mk-sec-head" aria-expanded={open} onClick={() => setOpen(!open)}>
        {title}
        <Icon name="chevronDown" size={16} />
      </button>
      {open && <div className="mk-sec-body">{children}</div>}
    </section>
  );
}

export default function OfficesPage() {
  const [applied, setApplied] = useState<F>(EMPTY);
  const [draft, setDraft] = useState<F>(EMPTY);
  const [sort, setSort] = useState<Sort>("one-cikan");
  const [page, setPage] = useState(1);
  const [view, setView] = useState<"grid" | "list">("grid");
  const [favs, setFavs] = useState<number[]>([]);
  const [profile, setProfile] = useState<Office | null>(null);
  const [showMap, setShowMap] = useState(false);
  const [mapSel, setMapSel] = useState<Office | null>(null);
  const topRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      setFavs(JSON.parse(localStorage.getItem(FAV_KEY) ?? "[]"));
    } catch {}
    const d = new URLSearchParams(window.location.search).get("ilce") ?? "";
    if (LOCATIONS[d]) {
      setApplied({ ...EMPTY, district: d });
      setDraft({ ...EMPTY, district: d });
    }
  }, []);

  useEffect(() => {
    const open = profile || showMap;
    if (!open) return;
    const esc = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setProfile(null);
      setShowMap(false);
    };
    document.addEventListener("keydown", esc);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", esc);
      document.body.style.overflow = "";
    };
  }, [profile, showMap]);

  const results = useMemo(() => {
    const a = OFFICES.filter((o) => matches(o, applied));
    if (sort === "puan") a.sort((x, y) => y.rating - x.rating || y.reviews - x.reviews);
    else if (sort === "yorum") a.sort((x, y) => y.reviews - x.reviews);
    else if (sort === "ilan") a.sort((x, y) => y.listings - x.listings);
    else if (sort === "az") a.sort((x, y) => x.name.localeCompare(y.name, "tr"));
    else a.sort((x, y) => Number(y.featured) - Number(x.featured) || (x.featured ? x.id - y.id : y.rating * y.reviews - x.rating * x.reviews));
    return a;
  }, [applied, sort]);

  const pages = Math.max(1, Math.ceil(results.length / PER_PAGE));
  const cur = Math.min(page, pages);
  const shown = results.slice((cur - 1) * PER_PAGE, cur * PER_PAGE);

  const nums = useMemo(() => {
    if (pages <= 7) return Array.from({ length: pages }, (_, i) => i + 1);
    const set = new Set([1, pages, cur - 1, cur, cur + 1]);
    if (cur <= 3) [2, 3, 4, 5].forEach((n) => set.add(n));
    if (cur >= pages - 2) [pages - 4, pages - 3, pages - 2, pages - 1].forEach((n) => set.add(n));
    const arr = [...set].filter((n) => n >= 1 && n <= pages).sort((a, b) => a - b);
    const out: (number | "…")[] = [];
    arr.forEach((n, i) => {
      if (i && n - arr[i - 1] > 1) out.push("…");
      out.push(n);
    });
    return out;
  }, [pages, cur]);

  const go = (n: number) => {
    setPage(n);
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const apply = () => {
    setApplied(draft);
    setPage(1);
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const toggleFav = (id: number) => {
    const next = favs.includes(id) ? favs.filter((x) => x !== id) : [...favs, id];
    setFavs(next);
    try {
      localStorage.setItem(FAV_KEY, JSON.stringify(next));
    } catch {}
  };

  const dirty = JSON.stringify(draft) !== JSON.stringify(applied);
  const heroFeats: [IconName, string][] = [
    ["shieldOk", "Onaylı Ofisler"],
    ["award", "Yetki Belgeli"],
    ["shieldCheck", "Güvenilir"],
    ["buildingCheck", "Kurumsal"],
  ];

  return (
    <div className="of-page mk-page">
      <section className="of-hero">
        <div className="container of-hero-in">
          <h1>Emlak Ofisleri</h1>
          <p>Bölgenizdeki güvenilir, yetkili ve kurumsal emlak ofislerini keşfedin.</p>
          <img src="/detail/sim-swoosh.png" alt="" className="of-swoosh" />
          <ul className="of-feats">
            {heroFeats.map(([i, t]) => (
              <li key={t}>
                <Icon name={i} size={36} className="of-hero-ic" />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="container of-wrap">
        <nav className="bd-crumbs mk-crumbs of-crumbs" aria-label="Sayfa yolu">
          <a href="/">
            <Icon name="homeFilled" size={17} className="gold-icon" />
            <span className="bl-home">Ana Sayfa</span>
          </a>
          <span aria-hidden="true">›</span>
          <span className="cur">Emlak Ofisleri</span>
        </nav>

        <div className="mk-grid">
          <aside className="mk-side" aria-label="Arama filtreleri">
            <div className="mk-side-head" role="button" tabIndex={0} onClick={(e) => e.currentTarget.parentElement?.classList.toggle("open")} onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), e.currentTarget.parentElement?.classList.toggle("open"))}>
              <Icon name="sliders" size={28} className="gold-icon" />
              <span>Arama Filtreleri</span>
            </div>
            <div className="mk-side-body">
              <div className="of-field">
                <Icon name="mapPin" size={26} className="gold-icon" />
                <div>
                  <span>Şehir</span>
                  <SelectDropdown value="İstanbul" options={[{ value: "İstanbul", label: "İstanbul" }]} onChange={() => {}} ariaLabel="Şehir" className="mk-mini" />
                </div>
              </div>
              <div className="of-field">
                <Icon name="office" size={26} className="gold-icon" />
                <div>
                  <span>İlçe</span>
                  <SelectDropdown
                    value={draft.district || null}
                    options={[{ value: null as string | null, label: "Tümü" }, ...Object.keys(LOCATIONS).map((d) => ({ value: d as string | null, label: d }))]}
                    onChange={(v) => setDraft((f) => ({ ...f, district: v ?? "" }))}
                    placeholder="Tümü"
                    ariaLabel="İlçe"
                    className="mk-mini"
                  />
                </div>
              </div>

              <Section title="Yetki Durumu">
                <Check label="Sadece Onaylı Ofisler" on={draft.approved} onChange={() => setDraft((f) => ({ ...f, approved: !f.approved }))} />
                <Check label="Taşınmaz Ticareti Yetki Belgeli" on={draft.licensed} onChange={() => setDraft((f) => ({ ...f, licensed: !f.licensed }))} />
                <Check label="Kurumsal Ofisler" on={draft.corporate} onChange={() => setDraft((f) => ({ ...f, corporate: !f.corporate }))} />
              </Section>
              <Section title="Hizmet Türü">
                {SERVICES.map((s) => (
                  <Check
                    key={s}
                    label={s}
                    on={draft.services.includes(s)}
                    onChange={() => setDraft((f) => ({ ...f, services: f.services.includes(s) ? f.services.filter((x) => x !== s) : [...f.services, s] }))}
                  />
                ))}
              </Section>

              <button type="button" className="mk-apply of-apply" onClick={apply}>
                <Icon name="search" size={22} />
                Ofisleri Listele
                {dirty && <span className="mk-dot" aria-label="Uygulanmamış değişiklik var" />}
              </button>
              {JSON.stringify(applied) !== JSON.stringify(EMPTY) && (
                <button
                  type="button"
                  className="mk-clear"
                  onClick={() => {
                    setDraft(EMPTY);
                    setApplied(EMPTY);
                    setPage(1);
                  }}
                >
                  <Icon name="refresh" size={16} /> Filtreleri Temizle
                </button>
              )}
            </div>
          </aside>

          <div className="mk-main" ref={topRef}>
            <div className="mk-head">
              <h2 className="mk-total big of-total">
                Toplam <span>{formatTL(results.length)}</span> Emlak Ofisi Bulundu
              </h2>
              <div className="mk-tools">
                <span>Sıralama:</span>
                <SelectDropdown
                  value={sort}
                  options={SORTS}
                  onChange={(v) => {
                    setSort(v);
                    setPage(1);
                  }}
                  ariaLabel="Sıralama"
                  className="mk-sort of-sort"
                />
                <div className="mk-view of-view" role="group" aria-label="Görünüm">
                  <button type="button" className={view === "grid" ? "on" : ""} aria-pressed={view === "grid"} aria-label="Izgara görünümü" onClick={() => setView("grid")}>
                    <Icon name="grid" size={20} />
                  </button>
                  <button type="button" className={view === "list" ? "on" : ""} aria-pressed={view === "list"} aria-label="Liste görünümü" onClick={() => setView("list")}>
                    <Icon name="list" size={20} />
                  </button>
                </div>
                <button type="button" className="of-mapbtn" onClick={() => setShowMap(true)}>
                  <Icon name="mapPin" size={20} />
                  Haritada Göster
                </button>
              </div>
            </div>

            {shown.length === 0 ? (
              <div className="bl-empty">
                <Icon name="search" size={34} className="gold-icon" />
                <strong>Seçtiğiniz kriterlere uygun emlak ofisi bulunamadı.</strong>
                <button
                  type="button"
                  className="bd-pill"
                  onClick={() => {
                    setDraft(EMPTY);
                    setApplied(EMPTY);
                  }}
                >
                  Filtreleri Temizle
                </button>
              </div>
            ) : (
              <ul className={`of-list v-${view}`}>
                {shown.map((o) => {
                  const b = officeBadge(o);
                  const fav = favs.includes(o.id);
                  return (
                    <li key={o.id} className="of-card">
                      <a href={`/emlak-ofisleri/${o.slug}`} className="of-photo" aria-label={`${o.name} profilini aç`}>
                        <img src={o.photo} alt="" loading="lazy" />
                        <span className={`of-badge ${b.tone}`}>
                          <span className="of-ck" aria-hidden="true">
                            <Icon name="check" size={11} />
                          </span>
                          {b.label}
                        </span>
                      </a>
                      <button type="button" className={`mk-fav${fav ? " on" : ""}`} aria-pressed={fav} aria-label={fav ? "Favorilerden çıkar" : "Favorilere ekle"} onClick={() => toggleFav(o.id)}>
                        <Icon name={fav ? "heart2" : "heart"} size={20} />
                      </button>
                      <div className="of-body">
                        <img src={o.logo} alt="" className="of-logo" />
                        <div className="of-info">
                          <h3>
                            <a href={`/emlak-ofisleri/${o.slug}`}>{o.name}</a>
                          </h3>
                          <span className="of-where">
                            <Icon name="mapPin" size={14} />
                            <span>
                              İstanbul / {o.district} / {o.hood}
                            </span>
                          </span>
                          <span className="of-score">
                            <Stars value={o.rating} />
                            <small>({formatTL(o.reviews)} Değerlendirme)</small>
                          </span>
                        </div>
                      </div>
                      <a href={`/emlak-ofisleri/${o.slug}`} className="of-go">
                        Ofis Profili <Icon name="arrowRight" size={16} />
                      </a>
                    </li>
                  );
                })}
              </ul>
            )}

            {pages > 1 && (
              <nav className="bl-pager" aria-label="Sayfalar">
                <button type="button" className="bl-pg" aria-label="Önceki sayfa" disabled={cur === 1} onClick={() => go(cur - 1)}>
                  <Icon name="chevronThin" size={18} rotate={90} />
                </button>
                {nums.map((n, i) =>
                  n === "…" ? (
                    <span key={`d${i}`} className="bl-dots">
                      …
                    </span>
                  ) : (
                    <button key={n} type="button" className={`bl-pg${n === cur ? " on" : ""}`} aria-current={n === cur ? "page" : undefined} onClick={() => go(n)}>
                      {n}
                    </button>
                  ),
                )}
                <button type="button" className="bl-pg" aria-label="Sonraki sayfa" disabled={cur === pages} onClick={() => go(cur + 1)}>
                  <Icon name="chevronThin" size={18} rotate={-90} />
                </button>
              </nav>
            )}
          </div>
        </div>
      </div>

      {/* ofis profili */}
      {profile && (
        <div className="ab-modal" role="dialog" aria-modal="true" aria-label={`${profile.name} profili`} onMouseDown={(e) => e.target === e.currentTarget && setProfile(null)}>
          <div className="of-profile">
            <button type="button" className="ab-x" aria-label="Kapat" onClick={() => setProfile(null)}>
              ×
            </button>
            <div className="of-pr-cover">
              <img src={profile.photo} alt="" />
            </div>
            <div className="of-pr-head">
              <img src={profile.logo} alt="" className="of-logo big" />
              <div>
                <h2>{profile.name}</h2>
                <span className="of-where">
                  <Icon name="mapPin" size={15} className="gold-icon" />
                  İstanbul / {profile.district} / {profile.hood}
                </span>
                <span className="of-score">
                  <Stars value={profile.rating} />
                  <small>({formatTL(profile.reviews)} Değerlendirme)</small>
                </span>
              </div>
            </div>
            <ul className="of-pr-badges">
              {profile.approved && (
                <li>
                  <img src="/detail/badge-verified.png" alt="" /> Onaylı Ofis
                </li>
              )}
              {profile.licensed && (
                <li>
                  <Icon name="award" size={18} className="gold-icon" /> Yetki Belgeli
                </li>
              )}
              {profile.corporate && (
                <li>
                  <Icon name="office" size={18} className="gold-icon" /> Kurumsal Üye
                </li>
              )}
              <li>
                <Icon name="calendar" size={18} className="gold-icon" /> {profile.since}’den beri
              </li>
            </ul>
            <p className="of-pr-about">{profile.about}</p>
            <div className="of-pr-stats">
              <span>
                <strong>{formatTL(profile.listings)}</strong> Aktif İlan
              </span>
              <span>
                <strong>{profile.services.length}</strong> Hizmet Alanı
              </span>
              <span>
                <strong>{new Date().getFullYear() - profile.since}</strong> Yıllık Tecrübe
              </span>
            </div>
            <div className="of-pr-tags">
              {profile.services.map((s) => (
                <span key={s}>{s}</span>
              ))}
            </div>
            <div className="of-pr-actions">
              <a href={`tel:${phone(profile)}`} className="dbtn gold">
                <Icon name="phone" size={20} />
                <span className="dbtn-sep" />
                Hemen Ara
              </a>
              <a href={`https://wa.me/${mobile(profile)}`} target="_blank" rel="noopener noreferrer" className="dbtn navy">
                <Brand icon={faWhatsapp} className="of-wa" />
                <span className="dbtn-sep" />
                WhatsApp
              </a>
              <a href={`mailto:${mail(profile)}`} className="dbtn navy">
                <Icon name="envelope" size={20} className="gold-icon" />
                <span className="dbtn-sep" />
                E-posta
              </a>
            </div>
            <div className="of-pr-links">
              <a href={`/satilik?ilce=${encodeURIComponent(profile.district)}`} className="bd-pill">
                <Icon name="tag" size={18} /> {profile.district} Satılık İlanları
              </a>
              <a href={`/kiralik?ilce=${encodeURIComponent(profile.district)}`} className="bd-pill">
                <Icon name="key2" size={18} /> {profile.district} Kiralık İlanları
              </a>
            </div>
          </div>
        </div>
      )}

      {/* harita */}
      {showMap && (
        <div className="ab-modal" role="dialog" aria-modal="true" aria-label="Emlak ofisleri haritası" onMouseDown={(e) => e.target === e.currentTarget && setShowMap(false)}>
          <div className="of-mapbox">
            <button type="button" className="ab-x dark" aria-label="Kapat" onClick={() => setShowMap(false)}>
              ×
            </button>
            <div className="of-map">
              <img src="/iletisim/harita.jpg" alt="" />
              {results.slice(0, 40).map((o) => (
                <button
                  key={o.id}
                  type="button"
                  className={`of-pin${mapSel?.id === o.id ? " on" : ""}`}
                  style={{ left: `${o.pin[0]}%`, top: `${o.pin[1]}%` }}
                  aria-label={o.name}
                  onClick={() => setMapSel(o)}
                >
                  <img src="/iletisim/pin.png" alt="" />
                </button>
              ))}
              {mapSel && (
                <div className="of-map-card" style={{ left: `${Math.min(70, Math.max(2, mapSel.pin[0] - 14))}%`, top: `${Math.min(70, mapSel.pin[1] + 6)}%` }}>
                  <img src={mapSel.logo} alt="" className="of-logo" />
                  <div>
                    <strong>{mapSel.name}</strong>
                    <small>
                      {mapSel.district} · ★ {mapSel.rating.toLocaleString("tr-TR", { minimumFractionDigits: 1 })}
                    </small>
                    <a href={`/emlak-ofisleri/${mapSel.slug}`}>Ofis Profili →</a>
                  </div>
                </div>
              )}
            </div>
            <p className="of-map-note">
              <Icon name="info" size={16} /> Haritadaki konumlar temsilidir; ofis adresi için profili açın. {results.length > 40 && "İlk 40 ofis gösteriliyor."}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
