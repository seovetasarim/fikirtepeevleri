"use client";

import { addDoc, collection } from "firebase/firestore";
import { auth, db } from "./firebase";

/** Hizmet / iletişim / paket / değerleme talepleri Firestore "talepler" koleksiyonuna yazılır */
export async function sendTalep(type: string, data: Record<string, string | number | boolean | null>) {
  const clean = Object.fromEntries(Object.entries(data).map(([k, v]) => [k, typeof v === "string" ? v.slice(0, 2000) : v]));
  await addDoc(collection(db, "talepler"), {
    ...clean,
    type,
    name: String(data.name ?? data.company ?? "Üye").slice(0, 80) || "Üye",
    uid: auth.currentUser?.uid ?? null,
    page: typeof window !== "undefined" ? window.location.pathname : "",
    createdAt: Date.now(),
  });
}
