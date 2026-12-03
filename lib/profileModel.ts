/** Firestore "profiller" koleksiyonu: üyelerin herkese açık profili (ofis sayfası, ilan sahibi kartı) */
export type AccountType = "bireysel" | "ofis" | "kurumsal";

export type ProfileDoc = {
  uid: string;
  type: AccountType;
  /** ekranda görünen ad: kişi adı ya da firma adı */
  name: string;
  person: string;
  slug: string;
  company: string | null;
  district: string;
  hood: string;
  phone: string;
  email: string;
  about: string;
  avatar: number | null;
  logo: string | null;
  photo: string | null;
  /** ofisin kendi yüklediği fotoğraflar (Storage: ofis/{uid}/…); ilki kapak */
  photos?: string[];
  /** ofiste çalışan danışmanlar (ofis sayfasında listelenir) */
  team?: TeamMember[];
  licenseNo: string | null;
  taxOffice: string | null;
  address: string;
  services: string[];
  approved: boolean;
  rating: number;
  reviews: number;
  since: number;
  createdAt: number;
};

export type TeamMember = { id: string; name: string; phone: string; title?: string };

/** "+90 5xx xxx xx xx" / "0 (5xx) …" → tel: ve WhatsApp için 90XXXXXXXXXX */
export const phoneDigits = (ph: string) => {
  const d = (ph || "").replace(/\D/g, "");
  if (!d) return "";
  if (d.startsWith("90") && d.length === 12) return d;
  if (d.startsWith("0") && d.length === 11) return "9" + d;
  if (d.length === 10) return "90" + d;
  return d;
};

/** 0541 326 34 54 → "+90 541 326 34 54" */
export const formatPhone = (ph: string) => {
  const d = phoneDigits(ph);
  return d.length === 12 ? `+90 ${d.slice(2, 5)} ${d.slice(5, 8)} ${d.slice(8, 10)} ${d.slice(10)}` : ph.trim();
};

export type ReviewDoc = { uid: string; officeUid: string; name: string; avatar: number | null; rating: number; text: string; createdAt: number };
