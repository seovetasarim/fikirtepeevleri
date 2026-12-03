"use client";

import { useEffect, useState } from "react";
import { collection, doc, getDoc, increment, onSnapshot, runTransaction, setDoc } from "firebase/firestore";
import { db } from "./firebase";

/**
 * Blog yazılarının gerçek sayaçları: Firestore "blog/{yazıId}" = { views, likes }.
 * Görüntülenme: aynı tarayıcıdan aynı yazı günde bir kez sayılır.
 * Beğeni: tarayıcı başına bir beğeni (geri alınabilir).
 */
export type BlogStat = { views: number; likes: number };

const VIEW_KEY = "fe-blog-goruntulenme";
const LIKE_KEY = "fe-blog-begeni";

let cache: Record<string, BlogStat> = {};
const subs = new Set<(s: Record<string, BlogStat>) => void>();
let unsub: (() => void) | null = null;

function listen() {
  if (unsub) return;
  unsub = onSnapshot(
    collection(db, "blog"),
    (snap) => {
      const next: Record<string, BlogStat> = {};
      snap.forEach((d) => {
        const v = d.data() as Partial<BlogStat>;
        next[d.id] = { views: v.views ?? 0, likes: v.likes ?? 0 };
      });
      cache = next;
      subs.forEach((f) => f(cache));
    },
    () => {},
  );
}

/** Tüm yazıların sayaçları (canlı) */
export function useBlogStats() {
  const [stats, setStats] = useState<Record<string, BlogStat>>(cache);
  useEffect(() => {
    subs.add(setStats);
    listen();
    setStats(cache);
    return () => {
      subs.delete(setStats);
    };
  }, []);
  return (id: number): BlogStat => stats[String(id)] ?? { views: 0, likes: 0 };
}

function readMap(key: string): Record<string, number> {
  try {
    return JSON.parse(localStorage.getItem(key) || "{}");
  } catch {
    return {};
  }
}

/** Yazı açıldığında görüntülenmeyi bir artırır (aynı tarayıcıda günde bir kez) */
export async function countView(id: number) {
  const seen = readMap(VIEW_KEY);
  const day = Math.floor(Date.now() / 86400000);
  if (seen[id] === day) return;
  try {
    const ref = doc(db, "blog", String(id));
    const snap = await getDoc(ref);
    if (snap.exists()) await setDoc(ref, { views: increment(1) }, { merge: true });
    else await setDoc(ref, { views: 1, likes: 0 });
    localStorage.setItem(VIEW_KEY, JSON.stringify({ ...seen, [id]: day }));
  } catch {
    /* sayaç yazılamazsa sayfa yine çalışır */
  }
}

export const isLiked = (id: number) => !!readMap(LIKE_KEY)[id];

/** Beğeniyi açar/kapatır; yeni durumu döndürür */
export async function toggleLike(id: number): Promise<boolean> {
  const liked = readMap(LIKE_KEY);
  const on = !liked[id];
  const ref = doc(db, "blog", String(id));
  await runTransaction(db, async (tx) => {
    const s = await tx.get(ref);
    if (!s.exists()) {
      tx.set(ref, { views: 0, likes: on ? 1 : 0 });
      return;
    }
    const cur = (s.data().likes as number) ?? 0;
    if (!on && cur <= 0) return;
    tx.update(ref, { likes: increment(on ? 1 : -1) });
  });
  if (on) liked[id] = 1;
  else delete liked[id];
  localStorage.setItem(LIKE_KEY, JSON.stringify(liked));
  return on;
}
