"use client";

import { doc, increment, setDoc } from "firebase/firestore";
import { db } from "./firebase";

/**
 * Gerçek site istatistikleri (Firestore):
 *  istatistik/{YYYY-MM-DD} = { visitors, pageviews, ilanViews } → günlük tekil ziyaretçi, sayfa ve ilan görüntülenme
 *  ilanStat/{ilanNo}       = { views }                 → ilan başına görüntülenme
 * Tekil ziyaretçi: aynı tarayıcı günde bir kez sayılır. Yönetim paneli ve botlar sayılmaz.
 */

const VISIT_KEY = "fe-ziyaret-gunu";
const ILAN_KEY = "fe-ilan-goruntulenme";

/** İstanbul saatine göre gün anahtarı: 2026-12-03 */
export function dayKey(d = new Date()) {
  const p = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Istanbul", year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(d);
  const g = (t: string) => p.find((x) => x.type === t)?.value ?? "";
  return `${g("year")}-${g("month")}-${g("day")}`;
}

const isBot = () => typeof navigator !== "undefined" && /bot|crawl|spider|slurp|headless|lighthouse|preview/i.test(navigator.userAgent);

let lastPath = "";

export async function trackPage(path: string) {
  if (typeof window === "undefined" || isBot() || path.startsWith("/yonetim")) return;
  if (path === lastPath) return;
  lastPath = path;
  const day = dayKey();
  let first = false;
  try {
    first = localStorage.getItem(VISIT_KEY) !== day;
  } catch {}
  try {
    await setDoc(doc(db, "istatistik", day), first ? { visitors: increment(1), pageviews: increment(1) } : { pageviews: increment(1) }, { merge: true });
    if (first) localStorage.setItem(VISIT_KEY, day);
  } catch {
    /* istatistik yazılamazsa site etkilenmez */
  }
  // ilan sayfası: ilan başına görüntülenme (aynı tarayıcıda günde bir kez)
  const m = path.match(/^\/ilan\/(?:.*-)?(\d{6,})$/);
  if (m) {
    const no = m[1];
    try {
      const seen = JSON.parse(localStorage.getItem(ILAN_KEY) || "{}") as Record<string, string>;
      if (seen[no] === day) return;
      await setDoc(doc(db, "ilanStat", no), { views: increment(1) }, { merge: true });
      await setDoc(doc(db, "istatistik", day), { ilanViews: increment(1) }, { merge: true });
      seen[no] = day;
      localStorage.setItem(ILAN_KEY, JSON.stringify(seen));
    } catch {}
  }
}
