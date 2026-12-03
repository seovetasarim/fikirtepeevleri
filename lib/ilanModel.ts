/** Firestore "ilanlar" koleksiyonundaki belge yapısı ve sitedeki ilan tiplerine dönüşümü */
import type { MarketListing, PropType, Heating } from "@/data/market";
import type { Listing, Rooms, Feature } from "@/data/listings";

/** inceleme: yönetici onayı bekliyor · reddedildi: yönetici yayınlamadı */
export type IlanStatus = "aktif" | "satildi" | "kiralandi" | "pasif" | "inceleme" | "reddedildi";

export type IlanDoc = {
  no: number;
  kind: "satilik" | "kiralik";
  type: PropType;
  district: string;
  hood: string;
  title: string;
  description: string;
  price: number;
  currency: string;
  aidat: number;
  rooms: string | null;
  area: number;
  netArea: number | null;
  floorNo: number | null;
  totalFloors: number | null;
  age: number | null;
  baths: number | null;
  heating: string | null;
  deed: string | null;
  furnish: "esyali" | "esyasiz" | "kismen";
  inSite: boolean;
  elevator: boolean;
  parking: boolean;
  features: string[];
  parcel: number | null;
  block: string | null;
  address: string;
  video: string;
  photoCount: number;
  /** Storage açıldığında doğrudan URL'ler buraya yazılır; boşsa /foto/{no}/{i} kullanılır */
  photoUrls: string[];
  ownerId: string;
  ownerName: string;
  ownerType: "owner" | "agency";
  ownerAvatar: number | null;
  ownerSlug: string | null;
  /** ofis ilanında ilgilenen danışman: ara / WhatsApp bu numaraya gider */
  agent?: { name: string; phone: string } | null;
  plan: "normal" | "one-cikan";
  status: IlanStatus;
  createdAt: number;
  updatedAt: number;
};

const DAY = 86400000;

export const photoSrc = (d: Pick<IlanDoc, "no" | "photoUrls">, i: number) => d.photoUrls?.[i] ?? `/foto/${d.no}/${i}`;
export const gallery = (d: IlanDoc) => Array.from({ length: d.photoCount }, (_, i) => photoSrc(d, i));
export const NO_PHOTO = "/ilan/fotograf-yok.jpg";

const HEAT: Record<string, Heating> = {
  "Kombi (Doğalgaz)": "Kombi (Doğalgaz)",
  "Yerden Isıtma": "Yerden Isıtma",
  Klima: "Klima",
};

export function toMarket(d: IlanDoc, now = Date.now()): MarketListing {
  return {
    id: d.no,
    kind: d.kind,
    rentType: d.kind === "kiralik" ? "kiralik" : undefined,
    type: d.type,
    district: d.district,
    hood: d.hood,
    title: d.title,
    price: d.price,
    rooms: d.rooms,
    area: d.area,
    floor: d.floorNo === null ? null : d.floorNo === 0 ? "Zemin Kat" : `${d.floorNo}. Kat`,
    floorNo: d.floorNo,
    age: d.age,
    baths: d.baths,
    heating: d.heating ? (HEAT[d.heating] ?? "Merkezi") : null,
    furnished: d.furnish === "esyali",
    inSite: d.inSite,
    elevator: d.elevator,
    parking: d.parking,
    usage: "Boş",
    badge: d.plan === "one-cikan" ? "Öne Çıkan" : undefined,
    photos: d.photoCount,
    daysAgo: Math.max(0, Math.floor((now - d.createdAt) / DAY)),
    image: d.photoCount ? photoSrc(d, 0) : NO_PHOTO,
    ownerType: d.ownerType,
    owner: d.ownerName,
    features: d.features,
    furnish: d.furnish,
    status: d.status,
    ownerUid: d.ownerId,
  };
}

const ROOMSET = new Set(["1+0", "1+1", "2+1", "3+1", "4+1"]);
const FEATSET = new Set(["otopark", "havuz", "guvenlik", "spor"]);

/** Fikirtepe projesindeki (parselli) kiralık daireler ana sayfa listesine düşer */
export function toProject(d: IlanDoc, now = Date.now()): Listing | null {
  if (d.kind !== "kiralik" || !d.parcel || !d.rooms || !["Daire", "Residans"].includes(d.type)) return null;
  const rooms = (ROOMSET.has(d.rooms) ? d.rooms : "4+1") as Rooms;
  return {
    id: d.no,
    etap: d.parcel,
    block: d.block ?? "",
    price: d.price,
    aidat: d.aidat,
    rooms,
    area: d.area,
    floor: d.floorNo ?? 0,
    age: d.age ?? 0,
    furnished: d.furnish === "esyali",
    features: [...new Set(d.features.map((x) => (x === "fitness" ? "spor" : x === "kapaliOtopark" ? "otopark" : x === "kapaliHavuz" ? "havuz" : x)))].filter((x) => FEATSET.has(x)) as Feature[],
    title: d.title,
    district: d.district,
    owner: d.ownerName,
    ownerType: d.ownerType,
    daysAgo: Math.max(0, Math.floor((now - d.createdAt) / DAY)),
    photos: d.photoCount,
    featured: d.plan === "one-cikan",
    image: d.photoCount ? photoSrc(d, 0) : NO_PHOTO,
    status: d.status,
  };
}
