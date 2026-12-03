import type { IconName } from "@/components/Icon";
import { listings, type Listing } from "@/data/listings";
import { ILAN_DOCS } from "@/data/store";
import { gallery } from "@/lib/ilanModel";
import { detailFor } from "@/lib/ilanDetail";

/** İlan detay sayfasının veri yapısı (lib/ilanDetail.ts Firestore belgesinden üretir). */
export type ListingDetail = {
  listing: Listing;
  title: string;
  ilanNo: string;
  gallery: string[];
  stats: { icon: IconName; value: string; label: string }[];
  deposit: number;
  chips: string[];
  description: string;
  highlights: { icon: IconName; label: string }[];
  facts: { icon: IconName; label: string; value: string }[];
  /** "Detaylı Bilgiler" sekmesindeki ek satırlar */
  moreFacts: [string, string][];
  /** "Konum ve Çevre" sekmesi: yakın noktalar (yaklaşık mesafeler) */
  nearby: { icon: IconName; label: string; distance: string }[];
  agent: {
    name: string;
    /** ilanla ilgilenen danışman (ofis ilanlarında) */
    person?: string;
    /** office: emlak ofisi (kurumsal üye), individual: ev sahibi (bireysel üye) */
    kind: "office" | "individual";
    verified: boolean;
    since: number;
    mobile: string;
    landline: string | null;
    email: string;
    whatsapp: string;
    /** profil resmi: ofis amblemi ya da üyenin seçtiği hazır avatar */
    avatar: string;
    /** ofis profil sayfası */
    href?: string;
  };
  info: [string, string][];
  map: { lat: number; lon: number; label: string };
  documents: string[];
  /** İstanbul geneli ilanlar için (Fikirtepe Evleri projesi dışındakiler) */
  location?: string;
  priceSuffix?: string;
  kind?: "satilik" | "kiralik";
};

export function galleryFor(l: Listing) {
  const d = ILAN_DOCS.get(l.id);
  return d && d.photoCount ? gallery(d) : [l.image];
}

export function getDetail(id: number): ListingDetail | null {
  return detailFor(id);
}

export type SimilarMode = "benzer" | "bolge" | "proje";

/** İlan detayındaki "Diğer İlanlarımız" listeleri (kendisi hariç, en fazla 12) */
export function similarListings(id: number, mode: SimilarMode): Listing[] {
  const l = listings.find((x) => x.id === id);
  if (!l) return [];
  const others = listings.filter((x) => x.id !== id);
  let pick: Listing[];
  if (mode === "benzer") {
    pick = others
      .filter((x) => x.rooms === l.rooms || Math.abs(x.price - l.price) <= l.price * 0.2)
      .sort((a, b) => Math.abs(a.price - l.price) - Math.abs(b.price - l.price));
  } else if (mode === "bolge") {
    pick = others.filter((x) => x.etap === l.etap).sort((a, b) => a.daysAgo - b.daysAgo);
  } else {
    pick = others
      .filter((x) => x.etap === l.etap && x.block === l.block)
      .concat(others.filter((x) => x.etap === l.etap && x.block !== l.block))
      .sort((a, b) => Number(b.featured ?? false) - Number(a.featured ?? false));
  }
  // öne çıkanlar önce
  pick = [...pick.filter((x) => x.featured), ...pick.filter((x) => !x.featured)];
  return pick.slice(0, 12);
}
