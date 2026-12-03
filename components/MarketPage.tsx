"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { MarketListingCard } from "./ListingCard";
import Icon, { type IconName } from "./Icon";
import { SelectDropdown } from "./Dropdown";
import {
  MARKET,
  LOCATIONS,
  SALE_TYPE_OPTIONS,
  RENT_TYPE_OPTIONS,
  ROOM_FILTERS,
  marketHref,
  type MarketKind,
  type MarketListing,
  type PropType,
} from "@/data/market";
import { formatTL } from "@/data/listings";
import { useFavorites } from "@/lib/favorites";
import StatusRibbon from "./StatusRibbon";
import { ADVANCED_GROUPS, BASIC_FEATURES } from "@/data/features";

const PER_PAGE = 12;

type Sort = "yeni" | "fiyat-artan" | "fiyat-azalan" | "m2";
const SORTS: { value: Sort; label: string }[] = [
  { value: "yeni", label: "En Yeniler" },
  { value: "fiyat-artan", label: "Fiyat (Artan)" },
  { value: "fiyat-azalan", label: "Fiyat (Azalan)" },
  { value: "m2", label: "Metrekare (Büyük)" },
];

type F = {
  district: string;
  hood: string;
  types: string[];
  min: number | null;
  max: number | null;
  rooms: string[];
  photosOnly: boolean;
  rentTypes: string[];
  baths: string[];
  age: string;
  heating: string[];
  furnished: string;
  usage: string[];
  inSite: string;
  elevator: string;
  parking: string;
  features: string[];
};

const EMPTY: F = {
  district: "",
  hood: "",
  types: [],
  min: null,
  max: null,
  rooms: [],
  photosOnly: false,
  rentTypes: [],
  baths: [],
  age: "",
  heating: [],
  furnished: "",
  usage: [],
  inSite: "",
  elevator: "",
  parking: "",
  features: [],
};

const PRICE_STEPS: Record<MarketKind, number[]> = {
  satilik: [1000000, 2500000, 5000000, 7500000, 10000000, 15000000, 25000000, 50000000],
  kiralik: [10000, 20000, 30000, 50000, 75000, 100000, 150000],
};
const BANDS: Record<MarketKind, { value: string; label: string; min: number | null; max: number | null }[]> = {
  satilik: [
    { value: "", label: "Tümü", min: null, max: null },
    { value: "0-5", label: "5 Milyon TL’ye kadar", min: null, max: 5000000 },
    { value: "5-10", label: "5 – 10 Milyon TL", min: 5000000, max: 10000000 },
    { value: "10-20", label: "10 – 20 Milyon TL", min: 10000000, max: 20000000 },
    { value: "20+", label: "20 Milyon TL ve üzeri", min: 20000000, max: null },
  ],
  kiralik: [
    { value: "", label: "Tümü", min: null, max: null },
    { value: "0-30", label: "30.000 TL’ye kadar", min: null, max: 30000 },
    { value: "30-50", label: "30.000 – 50.000 TL", min: 30000, max: 50000 },
    { value: "50-100", label: "50.000 – 100.000 TL", min: 50000, max: 100000 },
    { value: "100+", label: "100.000 TL ve üzeri", min: 100000, max: null },
  ],
};

const shortTL = (n: number) => (n >= 1000000 ? `${(n / 1000000).toLocaleString("tr-TR")} Milyon` : formatTL(n));

const AGE_BANDS = [
  { value: "0-5", label: "0 – 5 Yaş", test: (a: number) => a <= 5 },
  { value: "5-10", label: "5 – 10 Yaş", test: (a: number) => a > 5 && a <= 10 },
  { value: "10-20", label: "10 – 20 Yaş", test: (a: number) => a > 10 && a <= 20 },
  { value: "20+", label: "20 Yaş ve üzeri", test: (a: number) => a > 20 },
];
const ageText = (a: number | null) => (a === null ? null : (AGE_BANDS.find((b) => b.test(a))?.label ?? ""));

const roomKey = (r: string | null) => (r === null ? "" : ["5+1", "6+1"].includes(r) ? "5+1 ve üzeri" : r);

function matches(l: MarketListing, f: F, skip?: keyof F) {
  if (skip !== "district" && f.district && l.district !== f.district) return false;
  if (skip !== "district" && f.hood && l.hood !== f.hood) return false;
  if (skip !== "types" && f.types.length && !f.types.includes(l.type)) return false;
  if (f.min !== null && l.price < f.min) return false;
  if (f.max !== null && l.price > f.max) return false;
  if (skip !== "rooms" && f.rooms.length && !f.rooms.includes(roomKey(l.rooms))) return false;
  if (f.photosOnly && l.photos === 0) return false;
  if (skip !== "rentTypes" && f.rentTypes.length && !f.rentTypes.includes(l.rentType ?? "kiralik")) return false;
  if (skip !== "baths" && f.baths.length && !f.baths.includes(l.baths === null ? "" : l.baths >= 3 ? "3+" : String(l.baths))) return false;
  if (f.age && (l.age === null || !AGE_BANDS.find((b) => b.value === f.age)!.test(l.age))) return false;
  if (skip !== "heating" && f.heating.length && !f.heating.includes(l.heating ?? "")) return false;
  if (f.furnished && f.furnished !== l.furnish) return false;
  if (f.features.length && !f.features.every((x) => l.features.includes(x))) return false;
  if (skip !== "usage" && f.usage.length && !f.usage.includes(l.usage)) return false;
  if (f.inSite && (f.inSite === "evet") !== l.inSite) return false;
  if (f.elevator && (f.elevator === "var") !== l.elevator) return false;
  if (f.parking && (f.parking === "var") !== l.parking) return false;
  return true;
}

function sortList(items: MarketListing[], s: Sort) {
  const a = [...items];
  if (s === "fiyat-artan") a.sort((x, y) => x.price - y.price);
  else if (s === "fiyat-azalan") a.sort((x, y) => y.price - x.price);
  else if (s === "m2") a.sort((x, y) => y.area - x.area);
  else a.sort((x, y) => Number(!!y.pin) - Number(!!x.pin) || x.daysAgo - y.daysAgo || x.id - y.id);
  return a;
}

const toggle = (arr: string[], v: string) => (arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);

/* ---------- küçük parçalar ---------- */

function Check({ on, onChange, label, count }: { on: boolean; onChange: () => void; label: string; count?: number }) {
  return (
    <label className={`mk-check${count === 0 && !on ? " dim" : ""}`}>
      <input type="checkbox" checked={on} onChange={onChange} />
      <span className="mk-box" aria-hidden="true" />
      <span className="mk-lbl">{label}</span>
      {count !== undefined && <small>({formatTL(count)})</small>}
    </label>
  );
}

function Acc({ title, children, open: initial = false, flat }: { title: string; children: React.ReactNode; open?: boolean; flat?: boolean }) {
  const [open, setOpen] = useState(initial);
  if (flat)
    return (
      <section className="mk-sec flat">
        <h3>{title}</h3>
        {children}
      </section>
    );
  return (
    <section className={`mk-sec${open ? " open" : ""}`}>
      <button type="button" className="mk-sec-head" aria-expanded={open} onClick={() => setOpen(!open)}>
        {title}
        <Icon name="chevronDown" size={16} />
      </button>
      {open && <div className="mk-sec-body">{children}</div>}
    </section>
  );
}

function LocationPicker({ district, hood, onChange, variant }: { district: string; hood: string; onChange: (d: string, h: string) => void; variant: "side" | "bar" }) {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<string>("");
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);
  const label = district ? `İstanbul / ${district}${hood ? " / " + hood : ""}` : variant === "bar" ? "Konum Seçin" : "İl / İlçe / Mahalle Seçin";
  return (
    <div className={`mk-loc ${variant}${open ? " open" : ""}`} ref={ref}>
      <button
        type="button"
        className={`mk-loc-btn${district ? "" : " ph"}`}
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => {
          setStep(district);
          setOpen(!open);
        }}
      >
        <Icon name="mapPin" size={variant === "bar" ? 24 : 18} className="gold-icon" />
        <span>{label}</span>
        <Icon name={variant === "bar" ? "chevronDown" : "chevronThin"} size={16} rotate={variant === "bar" ? undefined : -90} className="mk-loc-chev" />
      </button>
      {open && (
        <div className="mk-loc-pop" role="dialog" aria-label="Konum seçin">
          <div className="mk-loc-head">
            {step ? (
              <button type="button" onClick={() => setStep("")}>
                <Icon name="arrowLeft" size={16} /> İlçeler
              </button>
            ) : (
              <strong>İstanbul</strong>
            )}
            {(district || hood) && (
              <button
                type="button"
                className="mk-loc-clear"
                onClick={() => {
                  onChange("", "");
                  setOpen(false);
                }}
              >
                Temizle
              </button>
            )}
          </div>
          <ul>
            {step ? (
              <>
                <li>
                  <button
                    type="button"
                    className={district === step && !hood ? "on" : ""}
                    onClick={() => {
                      onChange(step, "");
                      setOpen(false);
                    }}
                  >
                    Tüm {step}
                  </button>
                </li>
                {LOCATIONS[step].map((h) => (
                  <li key={h}>
                    <button
                      type="button"
                      className={hood === h ? "on" : ""}
                      onClick={() => {
                        onChange(step, h);
                        setOpen(false);
                      }}
                    >
                      {h}
                    </button>
                  </li>
                ))}
              </>
            ) : (
              Object.keys(LOCATIONS).map((d) => (
                <li key={d}>
                  <button type="button" className={district === d ? "on" : ""} onClick={() => setStep(d)}>
                    {d}
                    <Icon name="chevronThin" size={13} rotate={-90} />
                  </button>
                </li>
              ))
            )}
          </ul>
        </div>
      )}
    </div>
  );
}

function FeatureFilter({ value, onChange }: { value: string[]; onChange: (v: string[]) => void }) {
  const [all, setAll] = useState(false);
  const t = (id: string) => onChange(value.includes(id) ? value.filter((x) => x !== id) : [...value, id]);
  const list = all ? BASIC_FEATURES : BASIC_FEATURES.slice(0, 8);
  return (
    <div className="mk-feats">
      {list.map((f) => (
        <label key={f.id} className={`mk-feat${value.includes(f.id) ? " on" : ""}`}>
          <input type="checkbox" checked={value.includes(f.id)} onChange={() => t(f.id)} />
          <Icon name={f.icon} size={20} />
          <span>{f.label}</span>
        </label>
      ))}
      {all &&
        ADVANCED_GROUPS.map((g) => (
          <div key={g.id} className="mk-feat-group">
            <strong>{g.title}</strong>
            {g.items.map((f) => (
              <label key={f.id} className={`mk-feat${value.includes(f.id) ? " on" : ""}`}>
                <input type="checkbox" checked={value.includes(f.id)} onChange={() => t(f.id)} />
                <Icon name={f.icon} size={20} />
                <span>{f.label}</span>
              </label>
            ))}
          </div>
        ))}
      <button type="button" className="mk-more" onClick={() => setAll(!all)}>
        {all ? "Daha Az Göster" : `Tüm Özellikler (${BASIC_FEATURES.length + ADVANCED_GROUPS.reduce((n, g) => n + g.items.length, 0)})`}
        <Icon name="chevronDown" size={14} className={all ? "up" : ""} />
      </button>
    </div>
  );
}

export function Card({ l, kind, fav, onFav, list }: { l: MarketListing; kind: MarketKind; fav: boolean; onFav: () => void; list: boolean }) {
  const href = marketHref(l);
  const isLand = l.type === "Arsa";
  const suffix = kind === "kiralik" ? (l.rentType === "gunluk" ? "/ Gün" : "/ Ay") : "";
  const tag =
    kind === "satilik" ? (l.badge === "Günün Fırsatı" || l.badge === "Yeni Proje" ? l.badge : ["Villa", "Arsa", "Residans", "Müstakil Ev", "Yazlık", "Bina", "İş Yeri"].includes(l.type) ? l.type : l.badge) : null;
  const specs: { icon: IconName; text: string }[] = isLand
    ? [
        { icon: "expand", text: `${formatTL(l.area)} m²` },
        { icon: "document", text: l.zoning ?? "İmarlı" },
        { icon: "trendUp", text: "Yatırımlık" },
      ]
    : kind === "satilik"
      ? [
          ...(l.rooms ? [{ icon: "bed" as IconName, text: l.rooms }] : []),
          { icon: "expand", text: `${formatTL(l.area)} m²` },
          ...(l.floor === "Müstakil" ? [{ icon: "house" as IconName, text: "Müstakil" }] : l.floor ? [{ icon: "office" as IconName, text: l.floor }] : []),
        ]
      : ([
          { icon: "bed", text: l.rooms ?? "" },
          { icon: "expand", text: `${formatTL(l.area)} m²` },
          l.floor === "Müstakil" ? { icon: "house", text: "Müstakil" } : { icon: "office", text: l.floor ?? "" },
          { icon: "calendar", text: ageText(l.age) ?? "" },
        ] as { icon: IconName; text: string }[]).filter((x) => x.text);

  return (
    <li className={`mk-card ${kind}${list ? " list" : ""}`}>
      <a href={href} className="mk-photo" tabIndex={-1} aria-hidden="true">
        <img src={l.image} alt="" loading="lazy" />
        <StatusRibbon status={l.status} />
        <span className="mk-tags">
          {kind === "kiralik" && <span className="mk-tag gold">{l.rentType === "gunluk" ? "Günlük" : "Kiralık"}</span>}
          {kind === "kiralik" && l.badge === "Öne Çıkan" && <span className="mk-tag navy">Öne Çıkan</span>}
          {tag && <span className="mk-tag gold">{tag}</span>}
        </span>
        {kind === "kiralik" && l.photos > 0 && (
          <span className="mk-count">
            <Icon name="images" size={14} />
            {l.photos}
          </span>
        )}
      </a>
      <button type="button" className={`mk-fav${fav ? " on" : ""}`} aria-pressed={fav} aria-label={fav ? "Favorilerden çıkar" : "Favorilere ekle"} onClick={onFav}>
        <Icon name={fav ? "heart2" : "heart"} size={20} />
      </button>
      <div className="mk-body">
        <span className="mk-where">
          <Icon name="mapPin" size={15} className="gold-icon" />
          İstanbul / {l.district} / {l.hood}
        </span>
        <h3>
          <a href={href}>{l.title}</a>
        </h3>
        {kind === "kiralik" && (
          <strong className="mk-rent">
            ₺{formatTL(l.price)} <span>{suffix}</span>
          </strong>
        )}
        <ul className="mk-specs">
          {specs.map((s, i) => (
            <li key={i}>
              <Icon name={s.icon} size={15} />
              {s.text}
            </li>
          ))}
        </ul>
        {kind === "satilik" && (
          <div className="mk-foot">
            <strong className="mk-price">₺{formatTL(l.price)}</strong>
            <a href={href} className="mk-go">
              Detayı Gör <Icon name="arrowRight" size={16} />
            </a>
          </div>
        )}
      </div>
    </li>
  );
}

/* ---------- sayfa ---------- */

export default function MarketPage({ kind }: { kind: MarketKind }) {
  const data = MARKET[kind];
  const typeOptions: PropType[] = kind === "satilik" ? SALE_TYPE_OPTIONS : RENT_TYPE_OPTIONS;
  const live = kind === "kiralik"; // kiralıkta filtreler anında uygulanır

  const [applied, setApplied] = useState<F>(EMPTY);
  const [draft, setDraft] = useState<F>(EMPTY);
  const [sort, setSort] = useState<Sort>("yeni");
  const [page, setPage] = useState(1);
  const [view, setView] = useState<"grid" | "list">("grid");
  const { favs, toggle: toggleFav } = useFavorites();
  const [bar, setBar] = useState({ district: "", hood: "", type: "", band: "", room: "" });
  const ready = useRef(false);
  const topRef = useRef<HTMLDivElement>(null);

  const F = live ? applied : draft;
  const setF = (fn: (f: F) => F) => (live ? setApplied(fn) : setDraft(fn));

  useEffect(() => {
    const sp = new URLSearchParams(window.location.search);
    const init: F = { ...EMPTY };
    const d = sp.get("ilce") ?? "";
    if (LOCATIONS[d]) {
      init.district = d;
      const h = sp.get("mahalle") ?? "";
      if (LOCATIONS[d].includes(h)) init.hood = h;
    }
    const t = sp.get("tip");
    if (t) init.types = t.split(",").filter((x) => (typeOptions as string[]).includes(x));
    const r = sp.get("oda");
    if (r) init.rooms = r.split(",").filter((x) => ROOM_FILTERS.includes(x));
    const mn = Number(sp.get("min"));
    const mx = Number(sp.get("max"));
    if (mn > 0) init.min = mn;
    if (mx > 0) init.max = mx;
    setApplied(init);
    setDraft(init);
    setBar({ district: init.district, hood: init.hood, type: init.types.length === 1 ? init.types[0] : "", band: "", room: init.rooms.length === 1 ? init.rooms[0] : "" });
    const s = sp.get("sirala") as Sort | null;
    if (s && SORTS.some((x) => x.value === s)) setSort(s);
    const p = Number(sp.get("sayfa"));
    if (p > 1) setPage(p);
    ready.current = true;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!ready.current) return;
    const sp = new URLSearchParams();
    if (applied.district) sp.set("ilce", applied.district);
    if (applied.hood) sp.set("mahalle", applied.hood);
    if (applied.types.length) sp.set("tip", applied.types.join(","));
    if (applied.rooms.length) sp.set("oda", applied.rooms.join(","));
    if (applied.min) sp.set("min", String(applied.min));
    if (applied.max) sp.set("max", String(applied.max));
    if (sort !== "yeni") sp.set("sirala", sort);
    if (page > 1) sp.set("sayfa", String(page));
    const qs = sp.toString();
    window.history.replaceState(null, "", qs ? `?${qs}` : window.location.pathname);
  }, [applied, sort, page]);


  const results = useMemo(() => sortList(data.filter((l) => matches(l, applied)), sort), [data, applied, sort]);
  const pages = Math.max(1, Math.ceil(results.length / PER_PAGE));
  const cur = Math.min(page, pages);
  const shown = results.slice((cur - 1) * PER_PAGE, cur * PER_PAGE);

  const countBy = (key: keyof F, fn: (l: MarketListing) => string) => {
    const c: Record<string, number> = {};
    for (const l of data) if (matches(l, F, key)) c[fn(l)] = (c[fn(l)] ?? 0) + 1;
    return c;
  };
  const typeCounts = useMemo(() => countBy("types", (l) => l.type), [F, data]); // eslint-disable-line react-hooks/exhaustive-deps
  const roomCounts = useMemo(() => countBy("rooms", (l) => roomKey(l.rooms)), [F, data]); // eslint-disable-line react-hooks/exhaustive-deps
  const rentCounts = useMemo(() => countBy("rentTypes", (l) => l.rentType ?? "kiralik"), [F, data]); // eslint-disable-line react-hooks/exhaustive-deps

  const go = (n: number) => {
    setPage(n);
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const apply = (f: F) => {
    setApplied(f);
    setDraft(f);
    setPage(1);
  };

  const clearAll = () => {
    apply(EMPTY);
    setBar({ district: "", hood: "", type: "", band: "", room: "" });
  };

  const searchBar = () => {
    const band = BANDS[kind].find((b) => b.value === bar.band);
    const f: F = {
      ...applied,
      district: bar.district,
      hood: bar.hood,
      types: bar.type ? [bar.type] : [],
      rooms: bar.room ? [bar.room] : [],
      min: band && bar.band ? band.min : applied.min,
      max: band && bar.band ? band.max : applied.max,
    };
    apply(f);
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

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

  const steps = PRICE_STEPS[kind];
  const priceOpts = (ph: string) => [{ value: null as number | null, label: ph }, ...steps.map((s) => ({ value: s as number | null, label: `${shortTL(s)} TL` }))];
  const dirty = JSON.stringify(draft) !== JSON.stringify(applied);

  const title = kind === "satilik" ? "Satılık İlanlar" : "Kiralık İlanlar";

  const searchBarEl = (
    <form
      className="mk-bar"
      role="search"
      onSubmit={(e) => {
        e.preventDefault();
        searchBar();
      }}
    >
      <LocationPicker district={bar.district} hood={bar.hood} variant="bar" onChange={(d, h) => setBar((b) => ({ ...b, district: d, hood: h }))} />
      <SelectDropdown
        value={bar.type || null}
        options={[{ value: null as string | null, label: "Tümü" }, ...typeOptions.map((t) => ({ value: t as string | null, label: t }))]}
        onChange={(v) => setBar((b) => ({ ...b, type: v ?? "" }))}
        placeholder="Konut Tipi"
        icon="home"
        ariaLabel="Konut tipi"
        className="mk-dd"
      />
      <SelectDropdown
        value={bar.band || null}
        options={BANDS[kind].map((b) => ({ value: (b.value || null) as string | null, label: b.label }))}
        onChange={(v) => setBar((b) => ({ ...b, band: v ?? "" }))}
        placeholder={kind === "satilik" ? "Fiyat Aralığı" : "Aylık Kira (₺)"}
        icon={kind === "satilik" ? "coins" : "lira"}
        ariaLabel="Fiyat aralığı"
        className="mk-dd"
      />
      <SelectDropdown
        value={bar.room || null}
        options={[{ value: null as string | null, label: "Tümü" }, ...ROOM_FILTERS.map((r) => ({ value: r as string | null, label: r }))]}
        onChange={(v) => setBar((b) => ({ ...b, room: v ?? "" }))}
        placeholder="Oda Sayısı"
        icon="bed"
        ariaLabel="Oda sayısı"
        className="mk-dd"
      />
      <button type="submit" className="mk-search">
        <Icon name="search" size={24} />
        {kind === "satilik" ? "İlanları Ara" : "İlan Ara"}
      </button>
    </form>
  );

  return (
    <div className={`mk-page ${kind}`}>
      <section className="bd-hero mk-hero">
        <h1 className="bd-hero-title">{title}</h1>
        {kind === "satilik" ? (
          <p>Hayalinizdeki evi satın almak için en güncel satılık ilanları keşfedin.</p>
        ) : (
          <p>
            İstanbul’un en güncel kiralık daire, ofis, iş yeri ve
            <br />
            rezidans ilanları Fikirtepe Evleri’nde.
          </p>
        )}
        <img src="/detail/sim-swoosh.png" alt="" className="bd-swoosh" />
      </section>

      <div className="container mk-wrap">
        {kind === "satilik" && searchBarEl}

        <nav className="bd-crumbs mk-crumbs" aria-label="Sayfa yolu">
          <a href="/">
            <Icon name="homeFilled" size={17} className="gold-icon" />
            <span className="bl-home">Ana Sayfa</span>
          </a>
          <span aria-hidden="true">›</span>
          <span className="cur">{title}</span>
        </nav>

        {kind === "kiralik" && searchBarEl}

        <div className="mk-grid">
          {/* filtreler */}
          <aside className="mk-side" aria-label="Filtreler">
            <div className="mk-side-head" role="button" tabIndex={0} onClick={(e) => e.currentTarget.parentElement?.classList.toggle("open")} onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), e.currentTarget.parentElement?.classList.toggle("open"))}>
              <Icon name={kind === "satilik" ? "home" : "sliders"} size={30} className="gold-icon" />
              <span>{kind === "satilik" ? "Filtrele" : "Detaylı Filtreleme"}</span>
            </div>

            <div className="mk-side-body">
              {kind === "satilik" ? (
                <>
                  <section className="mk-sec flat">
                    <h3>Konum</h3>
                    <LocationPicker district={F.district} hood={F.hood} variant="side" onChange={(d, h) => setF((f) => ({ ...f, district: d, hood: h }))} />
                  </section>
                  <Acc title="Konut Tipi" flat>
                    {typeOptions.map((t) => (
                      <Check key={t} label={t} count={typeCounts[t] ?? 0} on={F.types.includes(t)} onChange={() => setF((f) => ({ ...f, types: toggle(f.types, t) }))} />
                    ))}
                  </Acc>
                  <Acc title="Fiyat Aralığı" flat>
                    <div className="mk-price-row">
                      <SelectDropdown value={F.min} options={priceOpts("En Az")} onChange={(v) => setF((f) => ({ ...f, min: v }))} placeholder="En Az" ariaLabel="En az fiyat" className="mk-mini" />
                      <SelectDropdown value={F.max} options={priceOpts("En Çok")} onChange={(v) => setF((f) => ({ ...f, max: v }))} placeholder="En Çok" ariaLabel="En çok fiyat" className="mk-mini" />
                    </div>
                  </Acc>
                  <Acc title="Oda Sayısı" flat>
                    {ROOM_FILTERS.map((r) => (
                      <Check key={r} label={r} count={roomCounts[r] ?? 0} on={F.rooms.includes(r)} onChange={() => setF((f) => ({ ...f, rooms: toggle(f.rooms, r) }))} />
                    ))}
                  </Acc>
                  <Acc title="Özellikler" flat>
                    <FeatureFilter value={F.features} onChange={(v) => setF((f) => ({ ...f, features: v }))} />
                  </Acc>
                  <label className="mk-switch">
                    <span>Sadece Fotoğraflı İlanlar</span>
                    <input type="checkbox" role="switch" checked={F.photosOnly} onChange={(e) => setF((f) => ({ ...f, photosOnly: e.target.checked }))} />
                    <span className="mk-track" aria-hidden="true" />
                  </label>
                  <button type="button" className="mk-apply" onClick={() => apply(draft)}>
                    <Icon name="filter" size={20} />
                    Filtreleri Uygula
                    {dirty && <span className="mk-dot" aria-label="Uygulanmamış değişiklik var" />}
                  </button>
                  <button type="button" className="mk-clear" onClick={clearAll}>
                    <Icon name="refresh" size={16} /> Filtreleri Temizle
                  </button>
                </>
              ) : (
                <>
                  <Acc title="İlan Türü" open>
                    <Check label={`Kiralık (${formatTL(rentCounts.kiralik ?? 0)})`} on={F.rentTypes.includes("kiralik")} onChange={() => setF((f) => ({ ...f, rentTypes: toggle(f.rentTypes, "kiralik") }))} />
                    <Check label={`Günlük Kiralık (${formatTL(rentCounts.gunluk ?? 0)})`} on={F.rentTypes.includes("gunluk")} onChange={() => setF((f) => ({ ...f, rentTypes: toggle(f.rentTypes, "gunluk") }))} />
                  </Acc>
                  <Acc title="Konut Tipi" open>
                    {typeOptions.map((t) => (
                      <Check key={t} label={`${t} (${formatTL(typeCounts[t] ?? 0)})`} on={F.types.includes(t)} onChange={() => setF((f) => ({ ...f, types: toggle(f.types, t) }))} />
                    ))}
                  </Acc>
                  <Acc title="Oda Sayısı">
                    {ROOM_FILTERS.map((r) => (
                      <Check key={r} label={r} count={roomCounts[r] ?? 0} on={F.rooms.includes(r)} onChange={() => setF((f) => ({ ...f, rooms: toggle(f.rooms, r) }))} />
                    ))}
                  </Acc>
                  <Acc title="Banyo Sayısı">
                    {["1", "2", "3+"].map((b) => (
                      <Check key={b} label={b} on={F.baths.includes(b)} onChange={() => setF((f) => ({ ...f, baths: toggle(f.baths, b) }))} />
                    ))}
                  </Acc>
                  <Acc title="Bina Yaşı">
                    {AGE_BANDS.map((a) => (
                      <Check key={a.value} label={a.label} on={F.age === a.value} onChange={() => setF((f) => ({ ...f, age: f.age === a.value ? "" : a.value }))} />
                    ))}
                  </Acc>
                  <Acc title="Isıtma Tipi">
                    {["Kombi (Doğalgaz)", "Merkezi", "Yerden Isıtma", "Klima"].map((h) => (
                      <Check key={h} label={h} on={F.heating.includes(h)} onChange={() => setF((f) => ({ ...f, heating: toggle(f.heating, h) }))} />
                    ))}
                  </Acc>
                  <Acc title="Eşyalı Durumu">
                    <Check label="Eşyalı" on={F.furnished === "esyali"} onChange={() => setF((f) => ({ ...f, furnished: f.furnished === "esyali" ? "" : "esyali" }))} />
                    <Check label="Eşyasız" on={F.furnished === "esyasiz"} onChange={() => setF((f) => ({ ...f, furnished: f.furnished === "esyasiz" ? "" : "esyasiz" }))} />
                    <Check label="Kısmen Eşyalı" on={F.furnished === "kismen"} onChange={() => setF((f) => ({ ...f, furnished: f.furnished === "kismen" ? "" : "kismen" }))} />
                  </Acc>
                  <Acc title="Özellikler">
                    <FeatureFilter value={F.features} onChange={(v) => setF((f) => ({ ...f, features: v }))} />
                  </Acc>
                  <Acc title="Kullanım Durumu">
                    {["Boş", "Kiracılı", "Mülk Sahibi"].map((u) => (
                      <Check key={u} label={u} on={F.usage.includes(u)} onChange={() => setF((f) => ({ ...f, usage: toggle(f.usage, u) }))} />
                    ))}
                  </Acc>
                  {(
                    [
                      ["Site İçerisinde", "inSite", "evet", "hayir", "Evet", "Hayır"],
                      ["Asansör", "elevator", "var", "yok", "Var", "Yok"],
                      ["Otopark", "parking", "var", "yok", "Var", "Yok"],
                    ] as const
                  ).map(([t, k, a, b, la, lb]) => (
                    <Acc key={k} title={t}>
                      <Check label={la} on={F[k] === a} onChange={() => setF((f) => ({ ...f, [k]: f[k] === a ? "" : a }))} />
                      <Check label={lb} on={F[k] === b} onChange={() => setF((f) => ({ ...f, [k]: f[k] === b ? "" : b }))} />
                    </Acc>
                  ))}
                  <button type="button" className="mk-apply" onClick={clearAll}>
                    <Icon name="refresh" size={20} />
                    Filtreleri Temizle
                  </button>
                </>
              )}
            </div>
          </aside>

          {/* sonuçlar */}
          <div className="mk-main" ref={topRef}>
            <div className="mk-head">
              {kind === "satilik" ? (
                <p className="mk-total">
                  Toplam <b>{formatTL(results.length)}</b> adet satılık ilan bulundu.
                </p>
              ) : (
                <h2 className="mk-total big">{formatTL(results.length)} Adet Kiralık İlan</h2>
              )}
              <div className="mk-tools">
                <span>Sıralama:</span>
                <SelectDropdown
                  value={sort}
                  options={SORTS.map((s) => ({ value: s.value, label: s.value === "yeni" && kind === "kiralik" ? "En Güncel" : s.label }))}
                  onChange={(v) => {
                    setSort(v);
                    setPage(1);
                  }}
                  ariaLabel="Sıralama"
                  className="mk-sort"
                />
                <div className="mk-view" role="group" aria-label="Görünüm">
                  <button type="button" className={view === "grid" ? "on" : ""} aria-pressed={view === "grid"} aria-label="Izgara görünümü" onClick={() => setView("grid")}>
                    <Icon name="grid" size={20} />
                  </button>
                  <button type="button" className={view === "list" ? "on" : ""} aria-pressed={view === "list"} aria-label="Liste görünümü" onClick={() => setView("list")}>
                    <Icon name="list" size={20} />
                  </button>
                </div>
              </div>
            </div>

            {shown.length === 0 ? (
              <div className="bl-empty">
                <Icon name="search" size={34} className="gold-icon" />
                <strong>{data.length === 0 ? "Henüz yayında ilan yok." : "Seçtiğiniz kriterlere uygun ilan bulunamadı."}</strong>
                {data.length === 0 ? (
                  <a href="/ilan-ver" className="bd-pill gold">
                    Ücretsiz İlan Ver
                  </a>
                ) : (
                  <button type="button" className="bd-pill" onClick={clearAll}>
                    Filtreleri Temizle
                  </button>
                )}
              </div>
            ) : (
              <div className={`grid ${view === "list" ? "list" : "grid"} mk-cards`}>
                {shown.map((l) => (
                  <MarketListingCard key={l.id} l={l} />
                ))}
              </div>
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

        {kind === "kiralik" && (
          <ul className="ct-trust mk-trust">
            {(
              [
                ["shieldCheck", "Güvenilir İlanlar", "Tüm ilanlar kontrol edilerek yayınlanır."],
                ["handshake", "Doğru ve Güncel Bilgi", "Güncel fiyat ve detaylarla şeffaf ilanlar."],
                ["bolt", "Hızlı Erişim", "Aradığınız kiralık evi kolayca bulun."],
                ["headset", "Uzman Destek", "Her zaman yanınızdayız."],
              ] as [IconName, string, string][]
            ).map(([i, t, s]) => (
              <li key={t}>
                <Icon name={i} size={46} className="gold-icon" />
                <span>
                  <strong>{t}</strong>
                  <small>{s}</small>
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
