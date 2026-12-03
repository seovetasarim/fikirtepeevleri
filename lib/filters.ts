import { PARCEL_NOS } from "@/data/parcels";
import type { Feature, Listing } from "@/data/listings";
import { PRICE_MAX, PRICE_MIN } from "@/data/listings";

export type SortValue = "onerilen" | "fiyat-artan" | "fiyat-azalan" | "yeni";

export type Filters = {
  etaps: number[];
  blocks: string[];
  priceMin: number | null;
  priceMax: number | null;
  rooms: string[]; // "1+0" … "4+1+"
  areaMin: number | null;
  areaMax: number | null;
  floorMin: number | null;
  floorMax: number | null;
  furnished: ("esyali" | "esyasiz")[];
  features: Feature[];
  aidatMin: number | null;
  aidatMax: number | null;
};

export const emptyFilters: Filters = {
  etaps: [],
  blocks: [],
  priceMin: null,
  priceMax: null,
  rooms: [],
  areaMin: null,
  areaMax: null,
  floorMin: null,
  floorMax: null,
  furnished: [],
  features: [],
  aidatMin: null,
  aidatMax: null,
};

const inRange = (v: number, min: number | null, max: number | null) =>
  (min === null || v >= min) && (max === null || v <= max);

/** Min > Max girilmişse ikisini yer değiştirir */
const norm = (a: number | null, b: number | null): [number | null, number | null] =>
  a !== null && b !== null && a > b ? [b, a] : [a, b];

export function matches(l: Listing, f: Filters, skip?: keyof Filters): boolean {
  if (skip !== "etaps" && f.etaps.length && !f.etaps.includes(l.etap)) return false;
  if (skip !== "blocks" && f.blocks.length && !f.blocks.includes(l.block)) return false;
  if (!inRange(l.price, ...norm(f.priceMin, f.priceMax))) return false;
  if (f.rooms.length) {
    const ok = f.rooms.some((r) => (r === "4+1+" ? l.rooms === "4+1" : r === l.rooms));
    if (!ok) return false;
  }
  if (!inRange(l.area, ...norm(f.areaMin, f.areaMax))) return false;
  if (!inRange(l.floor, ...norm(f.floorMin, f.floorMax))) return false;
  if (f.furnished.length === 1) {
    if (f.furnished[0] === "esyali" && !l.furnished) return false;
    if (f.furnished[0] === "esyasiz" && l.furnished) return false;
  }
  if (f.features.length && !f.features.every((x) => l.features.includes(x))) return false;
  if (!inRange(l.aidat, ...norm(f.aidatMin, f.aidatMax))) return false;
  return true;
}

export function applyFilters(items: Listing[], f: Filters) {
  return items.filter((l) => matches(l, f));
}

export function sortListings(items: Listing[], sort: SortValue) {
  const arr = [...items];
  switch (sort) {
    case "fiyat-artan":
      return arr.sort((a, b) => a.price - b.price);
    case "fiyat-azalan":
      return arr.sort((a, b) => b.price - a.price);
    case "yeni":
      return arr.sort((a, b) => a.daysAgo - b.daysAgo || b.id - a.id);
    default:
      // Önerilen: öne çıkanlar önce, sonra en yeni
      return arr.sort((a, b) => Number(!!b.featured) - Number(!!a.featured) || a.daysAgo - b.daysAgo || a.id - b.id);
  }
}

export function activeCount(f: Filters) {
  let n = 0;
  n += f.etaps.length + f.blocks.length + f.rooms.length + f.furnished.length + f.features.length;
  if (f.priceMin !== null || f.priceMax !== null) n++;
  if (f.areaMin !== null || f.areaMax !== null) n++;
  if (f.floorMin !== null || f.floorMax !== null) n++;
  if (f.aidatMin !== null || f.aidatMax !== null) n++;
  return n;
}

// ---------- URL <-> filtre (paylaşılabilir arama linki) ----------
const listKeys = ["etaps", "blocks", "rooms", "furnished", "features"] as const;
const numKeys = ["priceMin", "priceMax", "areaMin", "areaMax", "floorMin", "floorMax", "aidatMin", "aidatMax"] as const;

export function filtersToQuery(f: Filters, sort: SortValue, page: number) {
  const p = new URLSearchParams();
  for (const k of listKeys) if (f[k].length) p.set(k, (f[k] as (string | number)[]).join(","));
  for (const k of numKeys) if (f[k] !== null) p.set(k, String(f[k]));
  if (sort !== "onerilen") p.set("sirala", sort);
  if (page > 1) p.set("sayfa", String(page));
  return p.toString();
}

export function queryToState(search: string): { filters: Filters; sort: SortValue; page: number } {
  const p = new URLSearchParams(search);
  const f: Filters = structuredClone(emptyFilters);
  const list = (k: string) => (p.get(k) ? p.get(k)!.split(",").filter(Boolean) : []);
  f.etaps = list("etaps").map(Number).filter((n) => PARCEL_NOS.includes(n));
  f.blocks = list("blocks").filter((b) => /^[A-E]$/.test(b));
  f.rooms = list("rooms");
  f.furnished = list("furnished").filter((x): x is "esyali" | "esyasiz" => x === "esyali" || x === "esyasiz");
  f.features = list("features").filter((x): x is Feature => ["otopark", "havuz", "guvenlik", "spor"].includes(x));
  for (const k of numKeys) {
    const v = p.get(k);
    if (v !== null && v !== "" && !Number.isNaN(Number(v))) f[k] = Number(v);
  }
  const s = p.get("sirala");
  const sort: SortValue = s === "fiyat-artan" || s === "fiyat-azalan" || s === "yeni" ? s : "onerilen";
  const page = Math.max(1, Number(p.get("sayfa")) || 1);
  return { filters: f, sort, page };
}

export const clampPrice = (n: number) => Math.min(PRICE_MAX, Math.max(PRICE_MIN, n));
