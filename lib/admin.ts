"use client";

import { useEffect, useState } from "react";
import { collection, doc, getDoc, onSnapshot, query, where, type DocumentData } from "firebase/firestore";
import { db } from "./firebase";
import { useAuth } from "./auth";

/** Yönetici mi? "admins/{uid}" belgesi yalnızca Firebase konsolundan eklenir. */
export function useAdmin() {
  const { user, ready } = useAuth();
  const [state, setState] = useState<"bekle" | "yok" | "yetkisiz" | "admin">("bekle");
  useEffect(() => {
    if (!ready) return;
    if (!user) {
      setState("yok");
      return;
    }
    let off = false;
    getDoc(doc(db, "admins", user.uid))
      .then((s) => !off && setState(s.exists() ? "admin" : "yetkisiz"))
      .catch(() => !off && setState("yetkisiz"));
    return () => {
      off = true;
    };
  }, [user, ready]);
  return { state, user };
}

/** Bir koleksiyonu canlı dinler (yalnızca yönetici açıkken) */
export function useCol<T = DocumentData>(name: string, enabled: boolean, filter?: [string, "==" | ">=", unknown]) {
  const [rows, setRows] = useState<(T & { _id: string })[]>([]);
  const [loaded, setLoaded] = useState(false);
  const key = filter ? filter.join("|") : "";
  useEffect(() => {
    if (!enabled) return;
    const ref = filter ? query(collection(db, name), where(filter[0], filter[1], filter[2])) : collection(db, name);
    return onSnapshot(
      ref,
      (snap) => {
        setRows(snap.docs.map((d) => ({ ...(d.data() as T), _id: d.id })));
        setLoaded(true);
      },
      () => setLoaded(true),
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [name, enabled, key]);
  return { rows, loaded };
}

export const fmtDate = (ms?: number) => (ms ? new Date(ms).toLocaleDateString("tr-TR", { day: "numeric", month: "short", year: "numeric" }) : "—");
export const fmtDateTime = (ms?: number) =>
  ms ? new Date(ms).toLocaleString("tr-TR", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }) : "—";
export const fmtNum = (n: number) => n.toLocaleString("tr-TR");
