/**
 * Emlak Asistanı — site içi akıllı danışman.
 * Kullanıcının yazdığını (Türkçe) çözümler; ilan arar, fiyat analizi ve kredi hesabı yapar.
 * Dış servise bağlanmaz: sitedeki gerçek ilanlarla (ALL_MARKET) çalışır.
 */
import { ALL_MARKET, LOCATIONS, marketHref, type MarketListing, type PropType } from "@/data/market";

export type Criteria = {
  kind?: "satilik" | "kiralik";
  rooms?: string[];
  district?: string;
  hood?: string;
  maxPrice?: number;
  minPrice?: number;
  type?: PropType;
  furnished?: boolean;
  inSite?: boolean;
  parking?: boolean;
  elevator?: boolean;
};

export type Intent =
  | { type: "selam" }
  | { type: "tesekkur" }
  | { type: "kredi"; price?: number }
  | { type: "analiz"; c: Criteria }
  | { type: "iletisim" }
  | { type: "yatirim"; c: Criteria }
  | { type: "ara"; c: Criteria }
  | { type: "bilinmiyor" };

/** Türkçe karakterleri sadeleştirip küçük harfe çevirir */
export const norm = (s: string) =>
  s
    .replace(/İ/g, "i")
    .replace(/I/g, "ı")
    .toLowerCase()
    .replace(/[âà]/g, "a")
    .replace(/ı/g, "i")
    .replace(/ğ/g, "g")
    .replace(/ü/g, "u")
    .replace(/ş/g, "s")
    .replace(/ö/g, "o")
    .replace(/ç/g, "c");

const has = (t: string, ...words: string[]) => words.some((w) => t.includes(w));

const TYPES: [string[], PropType][] = [
  [["villa"], "Villa"],
  [["rezidans", "residans"], "Residans"],
  [["mustakil"], "Müstakil Ev"],
  [["arsa", "tarla"], "Arsa"],
  [["ofis", "buro"], "Ofis"],
  [["isyeri", "is yeri", "dukkan", "magaza"], "İş Yeri"],
  [["yazlik"], "Yazlık"],
  [["depo"], "Depo / Antrepo"],
  [["daire"], "Daire"],
];

/** "5 milyon", "4.500.000", "30 bin", "25k" → sayı */
function parseMoney(t: string): number[] {
  const out: number[] = [];
  const re = /(\d+(?:[.,]\d+)*)\s*(milyon|mn|m\b|bin|k\b|tl|₺)?/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(t))) {
    const raw = m[1];
    const unit = m[2] ?? "";
    // oda sayısının parçası olan rakamları atla (2+1)
    const before = t[m.index - 1];
    const after = t[m.index + raw.length];
    if (before === "+" || after === "+") continue;
    let n: number;
    if (unit.startsWith("milyon") || unit === "mn" || unit === "m") n = parseFloat(raw.replace(/\./g, "").replace(",", ".")) * 1_000_000;
    else if (unit === "bin" || unit === "k") n = parseFloat(raw.replace(/\./g, "").replace(",", ".")) * 1_000;
    else n = Number(raw.replace(/[.,]/g, ""));
    if (n >= 1000) out.push(n);
  }
  return out;
}

export function parseCriteria(text: string): Criteria {
  const t = norm(text);
  const c: Criteria = {};
  if (has(t, "kiralik", "kirala", "kira ")) c.kind = "kiralik";
  else if (has(t, "satilik", "satin al", "almak", "alabilecegim", "satis")) c.kind = "satilik";

  const rooms = [...t.matchAll(/(\d)\s*\+\s*(\d)/g)].map((r) => `${r[1]}+${r[2]}`);
  if (rooms.length) c.rooms = rooms;
  else if (has(t, "stüdyo", "studyo")) c.rooms = ["1+0"];

  for (const [district, hoods] of Object.entries(LOCATIONS)) {
    for (const h of hoods) if (t.includes(norm(h))) {
      c.district = district;
      c.hood = h;
    }
    if (!c.district && t.includes(norm(district))) c.district = district;
  }
  if (!c.hood && /etap/.test(t)) {
    c.district = "Kadıköy";
    c.hood = "Fikirtepe";
  }

  for (const [words, type] of TYPES) if (has(t, ...words)) {
    c.type = type;
    break;
  }

  const money = parseMoney(t);
  if (money.length >= 2) {
    c.minPrice = Math.min(...money);
    c.maxPrice = Math.max(...money);
  } else if (money.length === 1) {
    if (has(t, "ustu", "uzeri", "en az", "fazla")) c.minPrice = money[0];
    else c.maxPrice = money[0];
  }

  if (has(t, "esyali")) c.furnished = true;
  if (has(t, "site ici", "sitede", "site icinde")) c.inSite = true;
  if (has(t, "otopark", "garaj")) c.parking = true;
  if (has(t, "asansor")) c.elevator = true;
  return c;
}

export function detectIntent(text: string): Intent {
  const t = norm(text).trim();
  const c = parseCriteria(text);
  const hasCriteria = Object.keys(c).length > 0;
  if (has(t, "kredi", "faiz", "taksit", "konut kredisi", "pesinat")) return { type: "kredi", price: c.maxPrice ?? c.minPrice };
  if (has(t, "randevu", "iletisim", "telefon", "whatsapp", "ulas", "arayin", "gorusme", "danisman", "adres")) return { type: "iletisim" };
  if (has(t, "analiz", "piyasa", "metrekare", "m2", "m²", "ortalama", "fiyatlar", "ne kadar", "deger")) return { type: "analiz", c };
  if (has(t, "yatirim", "getiri", "amortisman", "kira geliri")) return { type: "yatirim", c };
  if (hasCriteria || has(t, "ev ", "ev ar", "daire", "ilan", "ariyorum", "bul", "goster")) return { type: "ara", c };
  if (/^(merhaba|selam|slm|iyi gunler|gunaydin|hey|mrb)/.test(t)) return { type: "selam" };
  if (has(t, "tesekkur", "sagol", "sag ol", "eyvallah")) return { type: "tesekkur" };
  return { type: "bilinmiyor" };
}

export function search(c: Criteria, limit = 4) {
  const rows = ALL_MARKET.filter((l) => {
    if (l.status && l.status !== "aktif") return false;
    if (c.kind && l.kind !== c.kind) return false;
    if (c.rooms?.length && !c.rooms.includes(l.rooms ?? "")) return false;
    if (c.hood && l.hood !== c.hood) return false;
    if (!c.hood && c.district && l.district !== c.district) return false;
    if (c.type && l.type !== c.type) return false;
    if (c.maxPrice && l.price > c.maxPrice) return false;
    if (c.minPrice && l.price < c.minPrice) return false;
    if (c.furnished && !l.furnished) return false;
    if (c.inSite && !l.inSite) return false;
    if (c.parking && !l.parking) return false;
    if (c.elevator && !l.elevator) return false;
    return true;
  }).sort((a, b) => Number(!!b.pin) - Number(!!a.pin) || a.daysAgo - b.daysAgo);
  return { total: rows.length, items: rows.slice(0, limit) };
}

export const fmtTL = (n: number) => `${Math.round(n).toLocaleString("tr-TR")} TL`;

export function describe(c: Criteria) {
  const parts: string[] = [];
  if (c.hood) parts.push(c.hood);
  else if (c.district) parts.push(c.district);
  if (c.rooms?.length) parts.push(c.rooms.join(" / "));
  if (c.kind) parts.push(c.kind === "kiralik" ? "kiralık" : "satılık");
  parts.push((c.type ?? "ilan").toLocaleLowerCase("tr"));
  if (c.minPrice && c.maxPrice) parts.push(`${fmtTL(c.minPrice)} – ${fmtTL(c.maxPrice)}`);
  else if (c.maxPrice) parts.push(`${fmtTL(c.maxPrice)} altı`);
  else if (c.minPrice) parts.push(`${fmtTL(c.minPrice)} üstü`);
  return parts.join(" ");
}

/** Liste sayfasına gidecek bağlantı */
export function listHref(c: Criteria) {
  const base = c.kind === "kiralik" ? "/kiralik" : "/satilik";
  const q = new URLSearchParams();
  if (c.rooms?.length) q.set("oda", c.rooms.join(","));
  if (c.district) q.set("ilce", c.district);
  if (c.hood) q.set("mahalle", c.hood);
  if (c.type) q.set("tip", c.type);
  if (c.minPrice) q.set("min", String(c.minPrice));
  if (c.maxPrice) q.set("max", String(c.maxPrice));
  const s = q.toString();
  return s ? `${base}?${s}` : base;
}

export type Analysis = {
  label: string;
  count: number;
  avg: number;
  min: number;
  max: number;
  avgM2: number;
  byRooms: { rooms: string; count: number; avg: number }[];
};

export function analyse(c: Criteria): Analysis[] {
  const kinds: ("satilik" | "kiralik")[] = c.kind ? [c.kind] : ["satilik", "kiralik"];
  return kinds
    .map((kind) => {
      const rows = ALL_MARKET.filter(
        (l) =>
          (!l.status || l.status === "aktif") &&
          l.kind === kind &&
          (!c.hood || l.hood === c.hood) &&
          (c.hood || !c.district || l.district === c.district) &&
          (!c.rooms?.length || c.rooms.includes(l.rooms ?? "")) &&
          l.price > 0,
      );
      if (!rows.length) return null;
      const prices = rows.map((r) => r.price);
      const m2 = rows.filter((r) => r.area > 0).map((r) => r.price / r.area);
      const groups = new Map<string, number[]>();
      rows.forEach((r) => r.rooms && groups.set(r.rooms, [...(groups.get(r.rooms) ?? []), r.price]));
      return {
        label: kind === "kiralik" ? "Kiralık" : "Satılık",
        count: rows.length,
        avg: prices.reduce((a, b) => a + b, 0) / prices.length,
        min: Math.min(...prices),
        max: Math.max(...prices),
        avgM2: m2.length ? m2.reduce((a, b) => a + b, 0) / m2.length : 0,
        byRooms: [...groups.entries()]
          .map(([rooms, p]) => ({ rooms, count: p.length, avg: p.reduce((a, b) => a + b, 0) / p.length }))
          .sort((a, b) => a.rooms.localeCompare(b.rooms)),
      };
    })
    .filter(Boolean) as Analysis[];
}

/** Aylık taksit (anüite) */
export function loan(principal: number, monthlyRatePct: number, months: number) {
  const r = monthlyRatePct / 100;
  const pay = r === 0 ? principal / months : (principal * r) / (1 - Math.pow(1 + r, -months));
  return { pay, total: pay * months, interest: pay * months - principal };
}

export { marketHref };
export type { MarketListing };
