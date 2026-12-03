"use client";

import { collection, deleteDoc, doc, getDocs, updateDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import type { IlanDoc, IlanStatus } from "@/lib/ilanModel";
import { toMarket } from "@/lib/ilanModel";
import { ilanPath } from "@/lib/slug";
import type { ProfileDoc } from "@/lib/profileModel";

export type Row<T> = T & { _id: string };
export type Ilan = Row<IlanDoc & { rejectReason?: string }>;
export type Prof = Row<ProfileDoc>;
export type DayStat = Row<{ visitors?: number; pageviews?: number; ilanViews?: number }>;
export type Talep = Row<Record<string, unknown> & { type: string; name: string; createdAt: number; status?: string }>;
export type BlogYorum = Row<{ postId: number; uid: string; name: string; text: string; createdAt: number }>;
export type OfisYorum = Row<{ officeUid: string; uid: string; name: string; text: string; rating: number; createdAt: number }>;
export type Abone = Row<{ email: string; createdAt?: number }>;

export const STATUS_LABEL: Record<IlanStatus, string> = {
  inceleme: "Onay Bekliyor",
  aktif: "Yayında",
  satildi: "Satıldı",
  kiralandi: "Kiralandı",
  pasif: "Pasif",
  reddedildi: "Reddedildi",
};

export const isOffice = (p: Pick<ProfileDoc, "type">) => p.type === "ofis" || p.type === "kurumsal";

export const ilanUrl = (d: IlanDoc) => {
  try {
    return ilanPath(toMarket(d));
  } catch {
    return `/ilan/${d.no}`;
  }
};

export const fmtPrice = (d: Pick<IlanDoc, "price" | "currency" | "kind">) =>
  `${(d.price || 0).toLocaleString("tr-TR")} ${d.currency === "TRY" || !d.currency ? "TL" : d.currency}${d.kind === "kiralik" ? " / ay" : ""}`;

export const kindLabel = (d: Pick<IlanDoc, "kind">) => (d.kind === "kiralik" ? "Kiralık" : "Satılık");

export async function setIlan(no: number | string, data: Record<string, unknown>) {
  await updateDoc(doc(db, "ilanlar", String(no)), { ...data, updatedAt: Date.now() });
}

/** İlanı fotoğraf belgeleri ve sayacıyla birlikte kalıcı olarak siler */
export async function removeIlan(no: number | string) {
  const fotos = await getDocs(collection(db, "ilanlar", String(no), "foto"));
  await Promise.all(fotos.docs.map((f) => deleteDoc(f.ref)));
  await deleteDoc(doc(db, "ilanlar", String(no)));
  await deleteDoc(doc(db, "ilanStat", String(no))).catch(() => {});
}

/** Son n günün anahtarları (eskiden yeniye), İstanbul saatine göre */
export function lastDays(n: number, now = Date.now()) {
  const f = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Istanbul", year: "numeric", month: "2-digit", day: "2-digit" });
  return Array.from({ length: n }, (_, i) => f.format(new Date(now - (n - 1 - i) * 86400000)));
}

export const dayLabel = (key: string) => {
  const [y, m, d] = key.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("tr-TR", { day: "numeric", month: "short" });
};

/** dönem karşılaştırması: [bu dönem, önceki dönem] */
export function windowCount<T>(rows: T[], ts: (r: T) => number | undefined, days: number, now = Date.now()) {
  const span = days * 86400000;
  let cur = 0;
  let prev = 0;
  for (const r of rows) {
    const t = ts(r) ?? 0;
    if (t > now - span) cur++;
    else if (t > now - 2 * span) prev++;
  }
  return [cur, prev] as const;
}

export function trend(cur: number, prev: number) {
  if (prev === 0) return cur > 0 ? { up: true, text: "Yeni" } : { up: true, text: "%0" };
  const p = Math.round(((cur - prev) / prev) * 1000) / 10;
  return { up: p >= 0, text: `%${Math.abs(p).toLocaleString("tr-TR")}` };
}

export function toCsv(rows: (string | number)[][]) {
  return "﻿" + rows.map((r) => r.map((c) => `"${String(c ?? "").replace(/"/g, '""')}"`).join(";")).join("\n");
}

export function download(name: string, text: string) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([text], { type: "text/csv;charset=utf-8" }));
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}

export const TALEP_LABEL = (type: string) => {
  if (type === "iletisim") return "İletişim Formu";
  if (type.startsWith("hizmet:")) return `Hizmet: ${type.slice(7) || "Genel"}`;
  if (type.startsWith("paket:")) return `Paket: ${type.slice(6)}`;
  if (type.startsWith("degerleme")) return "Değerleme Talebi";
  return type;
};

const FIELD_LABEL: Record<string, string> = {
  email: "E-posta",
  phone: "Telefon",
  topic: "Konu",
  message: "Mesaj",
  service: "Hizmet",
  company: "Firma",
  note: "Not",
  district: "İlçe",
  hood: "Mahalle",
  budget: "Bütçe",
  date: "Tarih",
};
export const fieldLabel = (k: string) => FIELD_LABEL[k] ?? k.charAt(0).toUpperCase() + k.slice(1);
export const TALEP_META = new Set(["_id", "type", "name", "uid", "page", "createdAt", "status"]);
