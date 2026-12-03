import { NO_PHOTO } from "@/lib/ilanModel";
import { ALL_MARKET, type MarketListing } from "./market";
import { phoneDigits, type ProfileDoc } from "@/lib/profileModel";

export type Service = "Konut" | "İşyeri" | "Arsa / Arazi" | "Proje / Yeni Konut" | "Ticari Gayrimenkul";
export const SERVICES: Service[] = ["Konut", "İşyeri", "Arsa / Arazi", "Proje / Yeni Konut", "Ticari Gayrimenkul"];

/** Sistemdeki hazır ofis amblemleri ve kapak fotoğrafları (üye yükleyemez, seçer) */
export const OFFICE_LOGOS = Array.from({ length: 8 }, (_, i) => `/ofisler/logo-${i + 1}.png`);
export const OFFICE_PHOTOS = Array.from({ length: 12 }, (_, i) => `/ofisler/ofis-${i + 1}.jpg`);

export type Office = {
  id: number;
  uid: string;
  slug: string;
  name: string;
  district: string;
  hood: string;
  rating: number;
  reviews: number;
  approved: boolean;
  licensed: boolean;
  corporate: boolean;
  services: Service[];
  logo: string;
  photo: string;
  /** ofis galerisi: üyenin yüklediği fotoğraflar; yoksa "fotoğraf yok" görseli */
  photos: string[];
  since: number;
  listings: number;
  featured: boolean;
  about: string;
  pin: [number, number];
  profile: ProfileDoc;
};

/** Kayıtlı emlak ofisleri ve kurumsal üyeler (Firestore "profiller"); data/store.ts doldurur */
export const OFFICES: Office[] = [];

/** Üyenin kendi yüklediği ofis fotoğrafları (sitedeki hazır görseller artık kullanılmaz) */
export const officePhotos = (p: Pick<ProfileDoc, "photos" | "photo">): string[] => {
  const own = (p.photos ?? []).filter(Boolean);
  if (own.length) return own;
  return p.photo && !p.photo.startsWith("/ofisler/") ? [p.photo] : [];
};

const hash = (s: string) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);

export function officeFromProfile(p: ProfileDoc, i: number): Office {
  const h = hash(p.uid);
  const count = ALL_MARKET.filter((l) => l.ownerUid === p.uid).length;
  return {
    id: i + 1,
    uid: p.uid,
    slug: p.slug,
    name: p.name,
    district: p.district || "Kadıköy",
    hood: p.hood || "Fikirtepe",
    rating: p.rating || 0,
    reviews: p.reviews || 0,
    approved: !!p.approved,
    licensed: !!p.licenseNo,
    corporate: p.type === "kurumsal",
    services: (p.services?.length ? p.services : ["Konut"]) as Service[],
    logo: p.logo || OFFICE_LOGOS[h % OFFICE_LOGOS.length],
    photo: officePhotos(p)[0] ?? NO_PHOTO,
    photos: officePhotos(p),
    since: p.since || new Date(p.createdAt || Date.now()).getFullYear(),
    listings: count,
    featured: !!p.approved,
    about: p.about || `${p.name}, ${p.district || "Kadıköy"} ${p.hood || "Fikirtepe"} bölgesinde alım, satım ve kiralama danışmanlığı sunar.`,
    pin: [12 + (h % 76), 14 + ((h >> 8) % 70)],
    profile: p,
  };
}

export const officeBadge = (o: Office): { label: string; tone: "green" | "gold" | "navy" } =>
  o.corporate ? { label: "Kurumsal Ofis", tone: "green" } : o.approved ? { label: "Onaylı Ofis", tone: "green" } : { label: "Kayıtlı Ofis", tone: "navy" };

export const findOffice = (slug: string) => OFFICES.find((o) => o.slug === slug);

/** ofis detayındaki künye: yalnızca üyenin girdiği bilgiler */
export function officeInfo(o: Office) {
  const p = o.profile;
  return {
    title: p.company || o.name,
    licenseNo: p.licenseNo || "",
    taxNo: "",
    taxOffice: p.taxOffice || "",
    mersis: "",
    phone: p.phone || "",
    mobile: phoneDigits(p.phone || ""),
    email: p.email || "",
    address: p.address || `${o.hood} / ${o.district} / İstanbul`,
    followers: 0,
    consultants: 1 + (p.team?.length ?? 0),
    team: p.team ?? [],
    hours: [
      ["Hafta İçi", "09:00 – 18:30"],
      ["Cumartesi", "10:00 – 16:00"],
      ["Pazar", "Kapalı"],
    ] as [string, string][],
  };
}

/** ofisin kendi ilanları */
export function officeListings(o: Office): MarketListing[] {
  return ALL_MARKET.filter((l) => l.ownerUid === o.uid);
}
