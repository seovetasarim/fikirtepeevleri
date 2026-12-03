/**
 * Firestore'dan gelen ilan ve profil verilerini sitedeki dizilere doldurur.
 * Sunucuda (lib/serverData) ve tarayıcıda (StoreHydrator) aynı veriyle çağrılır.
 */
import { listings } from "./listings";
import { ALL_MARKET, MARKET } from "./market";
import { OFFICES, officeFromProfile } from "./offices";
import { toMarket, toProject, type IlanDoc } from "@/lib/ilanModel";
import type { ProfileDoc, ReviewDoc } from "@/lib/profileModel";
import { CONTACT } from "./company";

export const ILAN_DOCS = new Map<number, IlanDoc>();
export const PROFILES = new Map<string, ProfileDoc>();

export type SiteSettings = Partial<{
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  addressShort: string;
  mapQuery: string;
  phoneHours: string;
  hours: { day: string; time: string }[];
}>;
export type Announcement = { active: boolean; text: string; link?: string; linkText?: string };

/** Yönetim panelinden değiştirilen site ayarları ve duyuru (Firestore "ayarlar/site", "ayarlar/duyuru") */
export const ANNOUNCEMENT: Announcement = { active: false, text: "" };

export type StoreData = { ilanlar: IlanDoc[]; profiller: ProfileDoc[]; yorumlar: ReviewDoc[]; ayarlar?: ({ _id?: string } & Record<string, unknown>)[]; now: number };

/** ofis uid → değerlendirmeler (yeniden eskiye) */
export const REVIEWS = new Map<string, ReviewDoc[]>();

let sig = "";

const order = (a: IlanDoc, b: IlanDoc) =>
  Number(a.status !== "aktif") - Number(b.status !== "aktif") || Number(b.plan === "one-cikan") - Number(a.plan === "one-cikan") || b.createdAt - a.createdAt;

export function fillStore({ ilanlar, profiller, yorumlar, ayarlar = [], now }: StoreData) {
  const s = `${now}:${ilanlar.length}:${profiller.length}:${yorumlar.length}:${JSON.stringify(ayarlar).length}`;
  if (s === sig) return;
  sig = s;
  const site = ayarlar.find((a) => a._id === "site") as SiteSettings | undefined;
  if (site) {
    const clean = Object.fromEntries(Object.entries(site).filter(([k, v]) => k !== "_id" && v !== "" && v != null));
    Object.assign(CONTACT, clean);
  }
  const ann = ayarlar.find((a) => a._id === "duyuru") as Partial<Announcement> | undefined;
  Object.assign(ANNOUNCEMENT, { active: !!ann?.active && !!ann?.text, text: ann?.text ?? "", link: ann?.link ?? "", linkText: ann?.linkText ?? "" });
  // sitede yalnızca yönetici onayından geçmiş ilanlar görünür
  const visible = ilanlar.filter((d) => (d.status === "aktif" || d.status === "satildi" || d.status === "kiralandi") && d.no).sort(order);
  ILAN_DOCS.clear();
  visible.forEach((d) => ILAN_DOCS.set(d.no, d));
  REVIEWS.clear();
  for (const r of [...yorumlar].sort((a, b) => b.createdAt - a.createdAt)) {
    if (!REVIEWS.has(r.officeUid)) REVIEWS.set(r.officeUid, []);
    REVIEWS.get(r.officeUid)!.push(r);
  }
  PROFILES.clear();
  profiller.forEach((p) => {
    const rs = REVIEWS.get(p.uid) ?? [];
    const rating = rs.length ? Math.round((rs.reduce((a, r) => a + r.rating, 0) / rs.length) * 10) / 10 : 0;
    PROFILES.set(p.uid, { ...p, rating, reviews: rs.length });
  });

  const market = visible.map((d) => toMarket(d, now));
  ALL_MARKET.length = 0;
  ALL_MARKET.push(...market);
  MARKET.satilik.length = 0;
  MARKET.satilik.push(...market.filter((m) => m.kind === "satilik"));
  MARKET.kiralik.length = 0;
  MARKET.kiralik.push(...market.filter((m) => m.kind === "kiralik"));

  listings.length = 0;
  for (const d of visible) {
    const l = toProject(d, now);
    if (l) listings.push(l);
  }

  OFFICES.length = 0;
  [...PROFILES.values()]
    .filter((p) => p.type === "ofis" || p.type === "kurumsal")
    .sort((a, b) => Number(b.approved) - Number(a.approved) || a.createdAt - b.createdAt)
    .forEach((p, i) => OFFICES.push(officeFromProfile(p, i)));
}
