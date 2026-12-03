import { listings, formatTL, listingExtra } from "@/data/listings";
import { findParcel } from "@/data/parcels";
import { findMarket, type MarketListing } from "@/data/market";
import { getDetail, type ListingDetail } from "@/lib/detail";
import { getMarketDetail } from "@/lib/marketDetail";
import { ILAN_DOCS } from "@/data/store";
import { ilanPath, SITE_URL, type SlugParts } from "@/lib/slug";

export type IlanSeo = {
  d: ListingDetail;
  m?: MarketListing;
  parts: SlugParts;
  path: string;
  url: string;
  /** "Kiralık", "Satılık", "Günlük Kiralık" */
  kindLabel: string;
  listPath: "/kiralik" | "/satilik";
  priceText: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  datePosted: string;
  /** Fikirtepe Evleri projesindeki ilanlar */
  parcel?: { no: number; name: string; block: string };
};

const TODAY = new Date(2026, 11, 2);
const isoDaysAgo = (n: number) => {
  const d = new Date(TODAY);
  d.setDate(d.getDate() - n);
  return d.toISOString().slice(0, 10);
};

const cut = (s: string, n: number) => (s.length <= n ? s : s.slice(0, s.lastIndexOf(" ", n - 1)).replace(/[.,;:\s]+$/, "") + "…");

export function ilanSeo(id: number): IlanSeo | null {
  let d: ListingDetail | null = null;
  let m: MarketListing | undefined;
  let parts: SlugParts;
  let parcel: IlanSeo["parcel"];

  const own = listings.find((x) => x.id === id);
  if (own) {
    const l = own;
    d = getDetail(id);
    if (!d) return null;
    parts = { id, kind: "kiralik", rooms: l.rooms, type: "Daire", district: "Kadıköy", hood: "Fikirtepe", area: l.area, extra: listingExtra(l) };
    parcel = { no: l.etap, name: findParcel(l.etap)?.name ?? "", block: l.block };
  } else {
    m = findMarket(id);
    d = getMarketDetail(id);
    if (!m || !d) return null;
    parts = m;
  }

  const kindLabel = parts.kind === "satilik" ? "Satılık" : parts.rentType === "gunluk" ? "Günlük Kiralık" : "Kiralık";
  const suffix = parts.kind === "satilik" ? "" : parts.rentType === "gunluk" ? "/gün" : "/ay";
  const priceText = `${formatTL(d.listing.price)} TL${suffix}`;
  const type = parts.type === "Depo / Antrepo" ? "Depo" : parts.type;
  const what = `${kindLabel} ${parts.rooms ? parts.rooms + " " : ""}${type}`;
  const where = parcel ? `Fikirtepe ${parcel.no}. Parsel ${parcel.name}` : `${parts.hood}, ${parts.district}`;
  const path = ilanPath(parts);

  // başlık: arama sonucunda ~60 karakter görünür → konum + tür + fiyat önde
  const metaTitle = `${where} ${what} ${parts.area} m² – ${priceText}`;
  const feats = d.highlights.slice(0, 4).map((h) => h.label.toLocaleLowerCase("tr"));
  const metaDescription = cut(
    `${d.gallery.length} fotoğraflı ${what.toLocaleLowerCase("tr")}: ${parcel ? `${parts.district} ${where}, ${parcel.block} Blok` : `${where} / İstanbul`}, ${parts.area} m², ${priceText}` +
      (feats.length ? `. ${feats.join(", ").replace(/^./, (c) => c.toLocaleUpperCase("tr"))}` : "") +
      `. İlan No ${d.ilanNo}`,
    158,
  );

  const keywords = [
    `${parts.hood} ${kindLabel.toLocaleLowerCase("tr")} ${type.toLocaleLowerCase("tr")}`,
    `${parts.district} ${kindLabel.toLocaleLowerCase("tr")} ${type.toLocaleLowerCase("tr")}`,
    ...(parts.rooms ? [`${parts.hood} ${parts.rooms} ${kindLabel.toLocaleLowerCase("tr")}`] : []),
    `${parts.district} ${parts.hood} emlak`,
    `istanbul ${kindLabel.toLocaleLowerCase("tr")} ${type.toLocaleLowerCase("tr")}`,
    "fikirtepe evleri",
  ];

  return {
    d,
    m,
    parts,
    path,
    url: SITE_URL + path,
    kindLabel,
    listPath: parts.kind === "satilik" ? "/satilik" : "/kiralik",
    priceText,
    metaTitle,
    metaDescription,
    keywords,
    datePosted: new Date(ILAN_DOCS.get(id)?.createdAt ?? Date.now()).toISOString().slice(0, 10),
    parcel,
  };
}

/** Google için yapılandırılmış veri: ilan + konut + teklif + sayfa yolu */
export function ilanJsonLd(s: IlanSeo) {
  const { d, parts } = s;
  const abs = (u: string) => (u.startsWith("http") ? u : SITE_URL + u);
  const isHome = parts.rooms !== null && parts.type !== "Arsa";
  const residenceType =
    parts.type === "Arsa"
      ? "Place"
      : parts.type === "Villa" || parts.type === "Müstakil Ev" || parts.type === "Yazlık"
        ? "SingleFamilyResidence"
        : parts.type === "Ofis" || parts.type === "İş Yeri" || parts.type === "Depo / Antrepo" || parts.type === "Bina"
          ? "Place"
          : "Apartment";
  const rooms = parts.rooms ? parts.rooms.split("+").reduce((a, b) => a + Number(b || 0), 0) : undefined;

  const address = {
    "@type": "PostalAddress",
    addressLocality: parts.district,
    addressRegion: "İstanbul",
    streetAddress: `${parts.hood} Mahallesi`,
    addressCountry: "TR",
  };

  const listing = {
    "@context": "https://schema.org",
    "@type": "RealEstateListing",
    "@id": s.url + "#ilan",
    url: s.url,
    name: d.title,
    headline: s.metaTitle,
    description: d.description,
    datePosted: s.datePosted,
    identifier: d.ilanNo,
    image: d.gallery.map(abs),
    inLanguage: "tr-TR",
    offers: {
      "@type": "Offer",
      price: d.listing.price,
      priceCurrency: "TRY",
      availability: "https://schema.org/InStock",
      businessFunction: parts.kind === "satilik" ? "http://purl.org/goodrelations/v1#Sell" : "http://purl.org/goodrelations/v1#LeaseOut",
      ...(parts.kind === "kiralik"
        ? {
            priceSpecification: {
              "@type": "UnitPriceSpecification",
              price: d.listing.price,
              priceCurrency: "TRY",
              unitCode: parts.rentType === "gunluk" ? "DAY" : "MON",
            },
          }
        : {}),
      seller: {
        "@type": d.agent.kind === "office" ? "RealEstateAgent" : "Person",
        name: d.agent.name,
      },
    },
    mainEntity: {
      "@type": residenceType,
      name: d.title,
      address,
      geo: { "@type": "GeoCoordinates", latitude: d.map.lat, longitude: d.map.lon },
      ...(residenceType !== "Place"
        ? {
            floorSize: { "@type": "QuantitativeValue", value: parts.area, unitCode: "MTK", unitText: "m²" },
            ...(isHome && rooms ? { numberOfRooms: rooms } : {}),
            ...(s.m?.baths ? { numberOfBathroomsTotal: s.m.baths } : {}),
            ...(d.listing.age && residenceType === "Apartment" ? { yearBuilt: TODAY.getFullYear() - d.listing.age } : {}),
            amenityFeature: d.highlights.map((h) => ({ "@type": "LocationFeatureSpecification", name: h.label, value: true })),
          }
        : {}),
    },
  };

  const crumbs = [
    { name: "Ana Sayfa", item: SITE_URL + "/" },
    { name: `${s.kindLabel === "Satılık" ? "Satılık" : "Kiralık"} İlanlar`, item: SITE_URL + s.listPath },
    { name: parts.district, item: `${SITE_URL}${s.listPath}?ilce=${encodeURIComponent(parts.district)}` },
    { name: d.title, item: s.url },
  ];
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: c.item })),
  };

  return [listing, breadcrumb];
}
