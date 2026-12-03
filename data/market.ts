import { listings, listingHref } from "./listings";
import { ilanPath } from "@/lib/slug";

export type MarketKind = "satilik" | "kiralik";
export type PropType = "Daire" | "Müstakil Ev" | "Villa" | "Residans" | "Yazlık" | "Arsa" | "İş Yeri" | "Bina" | "Ofis" | "Depo / Antrepo";
export type Heating = "Kombi (Doğalgaz)" | "Merkezi" | "Yerden Isıtma" | "Klima";

export type MarketListing = {
  id: number;
  kind: MarketKind;
  /** kiralık ilanlarda: normal kiralık ya da günlük kiralık */
  rentType?: "kiralik" | "gunluk";
  type: PropType;
  district: string;
  hood: string;
  title: string;
  price: number;
  rooms: string | null; // arsa / iş yeri için null
  area: number;
  floor: string | null; // "12. Kat", "Zemin Kat", "Müstakil"
  floorNo: number | null;
  age: number | null; // bina yaşı (yıl)
  baths: number | null;
  heating: Heating | null;
  furnished: boolean;
  inSite: boolean;
  elevator: boolean;
  parking: boolean;
  usage: "Boş" | "Kiracılı" | "Mülk Sahibi";
  badge?: "Günün Fırsatı" | "Yeni Proje" | "Öne Çıkan";
  /** arsa ilanları için */
  zoning?: string;
  photos: number;
  daysAgo: number;
  image: string;
  /** Fikirtepe Evleri projesindeki ilanlar: detay sayfası /ilan/{id} */
  ownerType: "owner" | "agency";
  owner: string;
  /** tasarımdaki vitrin ilanları: "En Yeni" sıralamasında en başta */
  pin?: boolean;
  /** özellik kimlikleri (data/features.ts) */
  features: string[];
  furnish: "esyali" | "esyasiz" | "kismen";
  status?: import("@/lib/ilanModel").IlanStatus;
  ownerUid?: string;
};

// ilçe → mahalleler
export const LOCATIONS: Record<string, string[]> = {
  Kadıköy: ["Fikirtepe", "Moda", "Göztepe", "Kozyatağı"],
  Ataşehir: ["Küçükbakkalköy", "Barbaros", "İçerenköy"],
  Üsküdar: ["Altunizade", "Acıbadem", "Kuzguncuk"],
  Maltepe: ["Altıntepe", "Bağlarbaşı", "Cevizli"],
  Kartal: ["Soğanlık", "Yakacık"],
  Pendik: ["Kurtköy", "Yenişehir"],
  Çekmeköy: ["Ömerli", "Taşdelen"],
  Beykoz: ["Çubuklu", "Riva", "Kavacık"],
  Beşiktaş: ["Levent", "Etiler", "Bebek"],
  Şişli: ["Mecidiyeköy", "Esentepe", "Nişantaşı"],
  Sarıyer: ["Tarabya", "Zekeriyaköy"],
};

/** İlanlar Firestore'dan gelir; data/store.ts → fillStore() bu dizileri doldurur */
export const MARKET: Record<MarketKind, MarketListing[]> = { satilik: [], kiralik: [] };
export const ALL_MARKET: MarketListing[] = [];

export const SALE_TYPE_OPTIONS: PropType[] = ["Daire", "Müstakil Ev", "Villa", "Residans", "Yazlık", "Arsa", "İş Yeri", "Bina"];
export const RENT_TYPE_OPTIONS: PropType[] = ["Daire", "Residans", "Müstakil Ev", "Villa", "Ofis", "İş Yeri", "Depo / Antrepo"];
export const ROOM_FILTERS = ["1+0", "1+1", "2+1", "3+1", "4+1", "5+1 ve üzeri"];

/** Fikirtepe Evleri projesindeki ilanların detay sayfası mevcut; diğerleri de /ilan/{id} üzerinden açılır */
export const marketHref = (l: MarketListing) => {
  // Fikirtepe Evleri projesindeki ilanlar parsel/blok bilgisiyle aynı adresi kullanır
  const own = listings.find((x) => x.id === l.id);
  return own ? listingHref(own) : ilanPath(l);
};
export const findMarket = (id: number) => ALL_MARKET.find((l) => l.id === id);
