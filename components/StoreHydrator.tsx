"use client";

import { fillStore, type StoreData } from "@/data/store";

/** Sunucudan gelen Firestore verisini tarayıcıdaki dizilere doldurur (çocuklardan önce render edilir) */
export default function StoreHydrator({ data }: { data: StoreData }) {
  fillStore(data);
  return null;
}
