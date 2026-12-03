"use client";

import { useEffect, useState } from "react";
import { arrayRemove, arrayUnion, doc, setDoc } from "firebase/firestore";
import { db } from "./firebase";
import { useAuth } from "./auth";

const KEY = "fe-favori-ilanlar";
const EVT = "fe-favs";

const readLocal = (): number[] => {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? "[]");
  } catch {
    return [];
  }
};

/**
 * Favori ilanlar: üye girişi varsa Firestore'daki hesabında, yoksa tarayıcıda saklanır.
 * Giriş yapıldığında tarayıcıdaki favoriler hesaba aktarılır.
 */
export function useFavorites() {
  const { user, priv } = useAuth();
  const [local, setLocal] = useState<number[]>([]);

  useEffect(() => {
    setLocal(readLocal());
    const on = () => setLocal(readLocal());
    window.addEventListener(EVT, on);
    window.addEventListener("storage", on);
    return () => {
      window.removeEventListener(EVT, on);
      window.removeEventListener("storage", on);
    };
  }, []);

  // girişten sonra tarayıcıdaki favorileri hesaba taşı
  useEffect(() => {
    if (!user || !priv) return;
    const l = readLocal();
    const missing = l.filter((x) => !(priv.favorites ?? []).includes(x));
    if (missing.length) setDoc(doc(db, "users", user.uid), { favorites: arrayUnion(...missing) }, { merge: true }).catch(() => {});
    if (l.length) {
      try {
        localStorage.removeItem(KEY);
      } catch {}
    }
  }, [user, priv]);

  const favs = user ? (priv?.favorites ?? []) : local;

  const toggle = (id: number) => {
    const on = favs.includes(id);
    if (user) {
      setDoc(doc(db, "users", user.uid), { favorites: on ? arrayRemove(id) : arrayUnion(id) }, { merge: true }).catch(() => {});
      return;
    }
    const next = on ? local.filter((x) => x !== id) : [...local, id];
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {}
    setLocal(next);
    window.dispatchEvent(new Event(EVT));
  };

  return { favs, toggle, has: (id: number) => favs.includes(id) };
}
