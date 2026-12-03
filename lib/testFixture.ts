import type { IlanDoc } from "./ilanModel";
import type { ProfileDoc } from "./profileModel";

/** Yalnızca FE_FIXTURE=1 ile çalıştırılan yerel testlerde kullanılır (canlıda devre dışı) */
const now = Date.now();
const base = (no: number, o: Partial<IlanDoc>): IlanDoc => ({
  no, kind: "kiralik", type: "Daire", district: "Kadıköy", hood: "Fikirtepe", title: "Test ilanı başlığı uzun", description: "Test açıklaması en az otuz karakter uzunluğunda.",
  price: 45000, currency: "TL", aidat: 2000, rooms: "2+1", area: 95, netArea: 85, floorNo: 8, totalFloors: 20, age: 2, baths: 1, heating: "Yerden Isıtma", deed: "Kat Mülkiyeti",
  furnish: "esyasiz", inSite: true, elevator: true, parking: true, features: ["site", "otopark", "guvenlik"], parcel: 6, block: "B", address: "", video: "",
  photoCount: 0, photoUrls: ["/listings/1.jpg"], ownerId: "u1", ownerName: "Test Emlak", ownerType: "agency", ownerAvatar: 1, ownerSlug: "test-emlak-u1",
  plan: "normal", status: "aktif", createdAt: now - 86400000 * 2, updatedAt: now, ...o,
});
export const FIXTURE_ILANLAR: IlanDoc[] = [
  base(101, { title: "Fikirtepe 6. Parsel Kiralık 2+1 Daire", photoCount: 1, photoUrls: ["/listings/1.jpg"] }),
  base(102, { title: "Fikirtepe 13. Parsel Kiralık 3+1 Daire", rooms: "3+1", parcel: 13, block: "D1", status: "kiralandi", photoCount: 1, photoUrls: ["/listings/3.jpg"] }),
  base(103, { kind: "satilik", title: "Fikirtepe Satılık 2+1 Daire Metroya Yakın", price: 9350000, status: "satildi", photoCount: 1, photoUrls: ["/listings/4.jpg"] }),
  base(104, { type: "Residans", title: "Fikirtepe Eşyalı Kiralık 1+1 Rezidans", rooms: "1+1", furnish: "esyali", photoCount: 0, photoUrls: [] }),
];
export const FIXTURE_PROFILLER: ProfileDoc[] = [
  { uid: "u1", type: "ofis", name: "Test Emlak", person: "Test Kişi", slug: "test-emlak-u1", company: "Test Emlak", district: "Kadıköy", hood: "Fikirtepe", phone: "+90 532 000 00 00", email: "test@example.com", about: "", avatar: 1, logo: null, photo: null, licenseNo: null, taxOffice: null, address: "", services: [], approved: false, rating: 0, reviews: 0, since: 2026, createdAt: now },
];
