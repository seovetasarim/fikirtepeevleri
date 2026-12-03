import { ilanPath, trSlug } from "@/lib/slug";
import { PARCEL_NOS, blocksFor, findParcel } from "./parcels";
export type Rooms = "1+0" | "1+1" | "2+1" | "3+1" | "4+1";
export type Feature = "otopark" | "havuz" | "guvenlik" | "spor";

export type Listing = {
  id: number;
  /** parsel no (Emlak Konut vaziyet planı: 2–19) – data/parcels.ts */
  etap: number;
  block: string; // parselin blokları: "A", "B1", "H3" …
  price: number; // aylık kira, TL
  aidat: number; // aylık aidat, TL
  rooms: Rooms;
  area: number; // m²
  floor: number; // 0 = bahçe katı
  age: number; // bina yaşı
  furnished: boolean;
  features: Feature[];
  title: string;
  district: string;
  owner: string;
  ownerType: "owner" | "agency";
  daysAgo: number;
  photos: number;
  featured?: boolean;
  image: string;
  status?: import("@/lib/ilanModel").IlanStatus;
};

/** "Fikirtepe 6. Parsel Kuzu" */
export const parcelPrefix = (no: number) => `Fikirtepe ${no}. Parsel ${findParcel(no)?.name ?? ""}`.trim();

/**
 * Fikirtepe projesindeki (parselli) kiralık daireler. İçerik Firestore'dan gelir:
 * sunucuda ve tarayıcıda data/store.ts → fillStore() ile doldurulur.
 */
export const listings: Listing[] = [];

export const BLOCKS = blocksFor();
export const ETAPS = PARCEL_NOS;
export const ROOM_OPTIONS = ["1+0", "1+1", "2+1", "3+1", "4+1+"] as const;
export const PRICE_MIN = 0;
export const PRICE_MAX = 100000;
export const PAGE_SIZE = 12;

export const formatTL = (n: number) => n.toLocaleString("tr-TR");
export const daysAgoText = (d: number) => (d === 0 ? "Bugün" : `${d} gün önce`);

/** Fikirtepe Evleri projesindeki ilanın SEO uyumlu adresi */
export const listingHref = (l: Pick<Listing, "id" | "rooms" | "area" | "etap" | "block">) =>
  ilanPath({ id: l.id, kind: "kiralik", rooms: l.rooms, type: "Daire", district: "Kadıköy", hood: "Fikirtepe", area: l.area, extra: listingExtra(l) });

/** adrese parsel + proje + blok: …-fikirtepe-6-parsel-kuzu-b-blok-92-m2-1 */
export const listingExtra = (l: Pick<Listing, "etap" | "block">) => trSlug(`${l.etap} parsel ${findParcel(l.etap)?.name ?? ""} ${l.block} blok`);

/** geriye dönük uyumluluk: kendi ilan kontrolü artık oturumdaki kullanıcıyla yapılır */
export const MY_LISTING_IDS: number[] = [];
