/** SEO uyumlu ilan adresleri: /ilan/kiralik-2-1-daire-kadikoy-fikirtepe-92-m2-1 */

export const SITE_URL = "https://www.fikirtepeevleri.com";

export function trSlug(s: string) {
  return s
    .toLocaleLowerCase("tr")
    .replace(/ı/g, "i")
    .replace(/ğ/g, "g")
    .replace(/ü/g, "u")
    .replace(/ş/g, "s")
    .replace(/ö/g, "o")
    .replace(/ç/g, "c")
    .replace(/â/g, "a")
    .replace(/î/g, "i")
    .replace(/û/g, "u")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export type SlugParts = {
  id: number;
  kind: "satilik" | "kiralik";
  rentType?: "kiralik" | "gunluk";
  rooms: string | null;
  type: string;
  district: string;
  hood: string;
  area: number;
  /** konumdan sonra eklenecek ek (ör. "6-parsel-kuzu-b-blok") */
  extra?: string;
};

export function ilanSlug(p: SlugParts) {
  const kind = p.kind === "satilik" ? "satilik" : p.rentType === "gunluk" ? "gunluk kiralik" : "kiralik";
  const type = p.type === "Depo / Antrepo" ? "depo" : p.type;
  return trSlug([kind, p.rooms ?? "", type, p.district, p.hood, p.extra ?? "", `${p.area} m2`, String(p.id)].join(" "));
}

export const ilanPath = (p: SlugParts) => `/ilan/${ilanSlug(p)}`;

/** Adresin sonundaki ilan numarası (eski /ilan/12 adresleri de çalışır) */
export function idFromSlug(slug: string) {
  const m = /(?:^|-)(\d+)$/.exec(decodeURIComponent(slug));
  return m ? Number(m[1]) : NaN;
}
