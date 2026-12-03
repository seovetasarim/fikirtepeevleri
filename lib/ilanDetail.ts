/** İlan detayı: yalnızca ilan sahibinin girdiği bilgilerden üretilir (uydurma veri yok) */
import type { IconName } from "@/components/Icon";
import type { ListingDetail } from "@/lib/detail";
import type { Listing, Rooms } from "@/data/listings";
import { ILAN_DOCS, PROFILES } from "@/data/store";
import { gallery, NO_PHOTO, type IlanDoc } from "@/lib/ilanModel";
import { findParcel, parcelCoord } from "@/data/parcels";
import { featureById } from "@/data/features";
import { avatarSrc } from "@/data/avatars";
import { OFFICES } from "@/data/offices";

const MONTHS = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];
const dateText = (ms: number) => {
  const d = new Date(ms);
  return `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
};
const fmt = (n: number) => n.toLocaleString("tr-TR");
const FIKIRTEPE = { lat: 40.9932, lon: 29.0519 };

export const ilanNoText = (no: number) => `#FE-${no}`;

export function detailFor(id: number): ListingDetail | null {
  const d = ILAN_DOCS.get(id);
  return d ? detailFromDoc(d) : null;
}

export function detailFromDoc(d: IlanDoc): ListingDetail {
  const sale = d.kind === "satilik";
  const isLand = d.type === "Arsa";
  const parcel = d.parcel ? findParcel(d.parcel) : undefined;
  const prof = PROFILES.get(d.ownerId);
  const office = OFFICES.find((o) => o.uid === d.ownerId);
  const label = sale ? "Satılık" : "Kiralık";
  const year = d.age === null ? null : new Date(d.createdAt).getFullYear() - d.age;
  const floorText = d.floorNo === null ? null : d.floorNo === 0 ? "Zemin / Bahçe Katı" : `${d.floorNo}. Kat`;
  const feats = d.features.map(featureById).filter((x): x is NonNullable<typeof x> => !!x);
  const furnish = d.furnish === "esyali" ? "Eşyalı" : d.furnish === "kismen" ? "Kısmen Eşyalı" : "Eşyasız";
  const pics = d.photoCount ? gallery(d) : [NO_PHOTO];

  const listing: Listing = {
    id: d.no,
    etap: d.parcel ?? 0,
    block: d.block ?? "",
    price: d.price,
    aidat: d.aidat,
    rooms: (d.rooms ?? "1+1") as Rooms,
    area: d.area,
    floor: d.floorNo ?? 0,
    age: d.age ?? 0,
    furnished: d.furnish === "esyali",
    features: [],
    title: d.title,
    district: `${d.district}, ${d.hood}`,
    owner: d.ownerName,
    ownerType: d.ownerType,
    daysAgo: 0,
    photos: d.photoCount,
    featured: d.plan === "one-cikan",
    image: pics[0],
    status: d.status,
  };

  const loc = [`İstanbul, ${d.district}, ${d.hood}`, parcel ? `${parcel.no}. Parsel ${parcel.name}` : null, d.block ? `${d.block} Blok` : null].filter(Boolean).join(" · ");
  const pc = d.parcel ? parcelCoord(d.parcel) : FIKIRTEPE;
  const phone = (d.agent?.phone || prof?.phone || "").replace(/\D/g, "").replace(/^0/, "");
  const intl = phone ? `+90${phone.slice(-10)}` : "";

  const stats: ListingDetail["stats"] = [
    ...(d.rooms ? [{ icon: "bed" as IconName, value: d.rooms, label: "Oda Sayısı" }] : [{ icon: "home" as IconName, value: d.type, label: "Gayrimenkul Tipi" }]),
    { icon: "expand", value: `${fmt(d.area)} m²`, label: isLand ? "Alan" : "Brüt Alan" },
    ...(floorText ? [{ icon: "office" as IconName, value: floorText, label: "Bulunduğu Kat" }] : []),
    ...(year ? [{ icon: "calendar" as IconName, value: String(year), label: "Yapım Yılı" }] : []),
  ];

  const facts: ListingDetail["facts"] = [
    { icon: "home", label: "Gayrimenkul Tipi", value: d.type },
    ...(d.rooms ? [{ icon: "bed" as IconName, label: "Oda Sayısı", value: d.rooms }] : []),
    { icon: "expand", label: isLand ? "Alan" : "Brüt Alan", value: `${fmt(d.area)} m²` },
    ...(d.netArea ? [{ icon: "fullscreen" as IconName, label: "Net Alan", value: `${fmt(d.netArea)} m²` }] : []),
    ...(floorText ? [{ icon: "layers" as IconName, label: "Bulunduğu Kat", value: floorText }] : []),
    ...(d.totalFloors ? [{ icon: "office" as IconName, label: "Toplam Kat", value: String(d.totalFloors) }] : []),
    ...(year ? [{ icon: "calendar" as IconName, label: "Yapım Yılı", value: String(year) }] : []),
    ...(d.baths ? [{ icon: "bath" as IconName, label: "Banyo Sayısı", value: String(d.baths) }] : []),
    ...(d.heating ? [{ icon: "radiator" as IconName, label: "Isınma", value: d.heating }] : []),
    ...(d.deed ? [{ icon: "document" as IconName, label: "Tapu Durumu", value: d.deed }] : []),
  ];

  const no = ilanNoText(d.no);
  return {
    listing,
    title: d.title,
    ilanNo: no,
    gallery: pics,
    stats,
    deposit: 0,
    chips: [d.type, ...(d.rooms ? [d.rooms] : []), ...(isLand ? [] : [furnish]), ...feats.slice(0, 8).map((f) => f.label)],
    description: d.description,
    highlights: feats.slice(0, 12).map((f) => ({ icon: f.icon, label: f.label })),
    facts,
    moreFacts: [
      ["İlan No", no],
      ["İlan Tipi", label],
      ["Fiyat", `${fmt(d.price)} ${d.currency || "TL"}${sale ? "" : " / ay"}`],
      ...(d.aidat ? ([["Aidat", `${fmt(d.aidat)} TL`]] as [string, string][]) : []),
      ...(parcel ? ([["Parsel / Blok", `${parcel.no}. Parsel – ${parcel.name}${d.block ? ` / ${d.block} Blok` : ""}`]] as [string, string][]) : []),
      ...(parcel?.ada ? ([["Ada / Parsel", parcel.ada]] as [string, string][]) : []),
      ...(!isLand ? ([["Eşya Durumu", furnish]] as [string, string][]) : []),
      ["Site İçerisinde", d.inSite ? "Evet" : "Hayır"],
      ["Asansör", d.elevator ? "Var" : "Yok"],
      ["Otopark", d.parking ? "Var" : "Yok"],
      ["Kimden", d.ownerType === "agency" ? "Emlak Ofisinden" : "Sahibinden"],
    ],
    nearby: [],
    agent: {
      name: d.ownerName,
      ...(d.agent?.name ? { person: d.agent.name } : {}),
      kind: d.ownerType === "agency" ? "office" : "individual",
      verified: !!prof?.approved,
      since: prof?.since || new Date(prof?.createdAt || d.createdAt).getFullYear(),
      mobile: intl,
      landline: null,
      email: prof?.email ?? "",
      whatsapp: intl.replace("+", ""),
      avatar: office ? office.logo : avatarSrc(prof?.avatar ?? d.ownerAvatar ?? 1),
      href: office ? `/emlak-ofisleri/${office.slug}` : undefined,
    },
    info: [
      ["İlan No", no],
      ["İlan Tarihi", dateText(d.createdAt)],
      ["Güncelleme", dateText(d.updatedAt || d.createdAt)],
      ["İlan Tipi", label],
      ["Gayrimenkul Tipi", d.type],
      ["Konum", `${d.district} / ${d.hood}`],
    ],
    map: { lat: pc.lat, lon: pc.lon, label: loc.replace(/ · /g, ", ") },
    documents: [],
    location: loc,
    priceSuffix: sale ? "" : "/ ay",
    kind: d.kind,
  };
}
