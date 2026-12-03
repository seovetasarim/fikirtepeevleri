import "server-only";
import { listCollection } from "./fsRest";
import { fillStore, type StoreData } from "@/data/store";
import type { IlanDoc } from "./ilanModel";
import type { ProfileDoc, ReviewDoc } from "./profileModel";

/** Sunucuda Firestore verisini çekip sitedeki dizilere doldurur (60 sn önbellek) */
export async function loadStore(): Promise<StoreData> {
  if (process.env.FE_FIXTURE === "1") {
    const { FIXTURE_ILANLAR, FIXTURE_PROFILLER } = await import("./testFixture");
    const data: StoreData = { ilanlar: FIXTURE_ILANLAR, profiller: FIXTURE_PROFILLER, yorumlar: [], now: Math.floor(Date.now() / 60000) * 60000 };
    fillStore(data);
    return data;
  }
  const [ilanlar, profiller, yorumlar, ayarlar] = await Promise.all([
    listCollection<IlanDoc>("ilanlar"),
    listCollection<ProfileDoc>("profiller"),
    listCollection<ReviewDoc>("yorumlar"),
    listCollection<Record<string, unknown>>("ayarlar"),
  ]);
  // "şimdi" dakikaya yuvarlanır; sunucu ve tarayıcı aynı "x gün önce" değerini hesaplasın
  const data: StoreData = { ilanlar: ilanlar.map(({ _id, ...d }) => d), profiller: profiller.map(({ _id, ...p }) => ({ ...p, uid: p.uid || _id })), yorumlar: yorumlar.map(({ _id, ...r }) => r), ayarlar, now: Math.floor(Date.now() / 60000) * 60000 };
  fillStore(data);
  return data;
}
