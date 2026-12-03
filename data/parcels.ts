/**
 * Fikirtepe kentsel dönüşüm alanı – Emlak Konut vaziyet planındaki parseller ve blokları.
 * (pafta: 2–19 numaralı parseller, müteahhit / proje adı, eski–yeni ada/parsel)
 * İlanlardaki `etap` alanı parsel numarasını tutar.
 */
export type Parcel = {
  no: number;
  /** müteahhit / proje */
  name: string;
  /** yeni ada / parsel */
  ada: string;
  blocks: string[];
};

export const PARCELS: Parcel[] = [
  { no: 2, name: "Egemen & Okyanus", ada: "3470/3", blocks: ["A", "B", "C"] },
  { no: 3, name: "Ilgın & Maksem", ada: "3468/10", blocks: ["A1", "A2", "A3", "B1", "C1", "D1", "D2", "E1", "E2", "F1", "G1", "G2", "G3", "H1", "H2", "H3"] },
  { no: 4, name: "Kibritçi", ada: "3468/9", blocks: ["A", "B", "C"] },
  { no: 5, name: "Özbek", ada: "3461/8", blocks: ["A", "B", "C", "D"] },
  { no: 6, name: "Kuzu", ada: "3461/7", blocks: ["A", "A1", "B", "C", "D", "E"] },
  { no: 7, name: "Torkam", ada: "3455/5", blocks: ["A"] },
  { no: 8, name: "Ilgın", ada: "3456/5", blocks: ["A", "B", "C", "D"] },
  { no: 9, name: "Ahes", ada: "3458/3", blocks: ["A1", "A2", "B1", "B2"] },
  { no: 10, name: "Aydur", ada: "3464/6", blocks: ["A", "B"] },
  { no: 11, name: "Mustafa Ekşi", ada: "3467/6", blocks: ["A1", "A2", "B1", "B2", "C1", "C2", "D1", "E1", "E2", "F1", "F2", "F3", "F4", "F5"] },
  { no: 12, name: "Ahes", ada: "3467/9", blocks: ["A", "B", "C", "D", "E", "F", "G", "H"] },
  { no: 13, name: "Kuzu", ada: "3466/3", blocks: ["A1", "A2", "B1", "B2", "C", "D1", "D2", "E", "F"] },
  { no: 14, name: "Kuzu", ada: "3464/7", blocks: ["A", "B"] },
  { no: 15, name: "Kuzu", ada: "3464/8", blocks: ["A", "B"] },
  { no: 16, name: "Torkam", ada: "3463/3", blocks: ["A1", "A2", "B", "C", "D", "E"] },
  { no: 17, name: "Kardelen – Durmaz – Piramit", ada: "3456/6", blocks: ["A", "B", "C", "D", "E", "F", "G", "H", "J"] },
  { no: 18, name: "Maksem", ada: "3472/2", blocks: ["A", "B", "C", "D", "E"] },
  { no: 19, name: "Siyahkalem", ada: "3419/1", blocks: ["A", "B", "C"] },
];

export const PARCEL_NOS = PARCELS.map((p) => p.no);

export const findParcel = (no: number | null | undefined) => PARCELS.find((p) => p.no === no);

/** "6. Parsel" */
export const parcelShort = (no: number) => `${no}. Parsel`;
/** "6. Parsel – Kuzu" */
export const parcelLabel = (no: number) => {
  const p = findParcel(no);
  return p ? `${no}. Parsel – ${p.name}` : `${no}. Parsel`;
};

const blockKey = (b: string) => [b.charCodeAt(0), Number(b.slice(1) || 0)] as const;
export const sortBlocks = (arr: string[]) =>
  [...arr].sort((a, b) => {
    const [x1, y1] = blockKey(a);
    const [x2, y2] = blockKey(b);
    return x1 - x2 || y1 - y2;
  });

/** seçili parsellerin blokları (hiç seçim yoksa tümü) */
export const blocksFor = (nos: number[] = []) =>
  sortBlocks([...new Set((nos.length ? PARCELS.filter((p) => nos.includes(p.no)) : PARCELS).flatMap((p) => p.blocks))]);

/** parsel merkezleri (harita / konum yaklaşık) */
export const parcelCoord = (no: number) => {
  const i = PARCEL_NOS.indexOf(no);
  return { lat: 40.9905 + (i % 6) * 0.0016, lon: 29.0545 + Math.floor(i / 6) * 0.0022 };
};
