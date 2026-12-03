/** Sunucu tarafı: Firestore REST API ile herkese açık koleksiyonları okur (SEO için sunucuda render) */
import { FIREBASE_CONFIG } from "./firebaseConfig";

const BASE = `https://firestore.googleapis.com/v1/projects/${FIREBASE_CONFIG.projectId}/databases/(default)/documents`;

type FsValue = {
  stringValue?: string;
  integerValue?: string;
  doubleValue?: number;
  booleanValue?: boolean;
  nullValue?: null;
  timestampValue?: string;
  arrayValue?: { values?: FsValue[] };
  mapValue?: { fields?: Record<string, FsValue> };
};

export function fromFs(v: FsValue): unknown {
  if ("stringValue" in v) return v.stringValue;
  if ("integerValue" in v) return Number(v.integerValue);
  if ("doubleValue" in v) return v.doubleValue;
  if ("booleanValue" in v) return v.booleanValue;
  if ("nullValue" in v) return null;
  if ("timestampValue" in v) return Date.parse(v.timestampValue!);
  if ("arrayValue" in v) return (v.arrayValue?.values ?? []).map(fromFs);
  if ("mapValue" in v) return fieldsToObj(v.mapValue?.fields ?? {});
  return null;
}

const fieldsToObj = (f: Record<string, FsValue>) => Object.fromEntries(Object.entries(f).map(([k, v]) => [k, fromFs(v)]));

/** koleksiyondaki tüm belgeler (sayfalı) */
export async function listCollection<T>(path: string, revalidate = 60, max = 2000): Promise<(T & { _id: string })[]> {
  const out: (T & { _id: string })[] = [];
  let token = "";
  try {
    while (out.length < max) {
      const url = `${BASE}/${path}?pageSize=300&key=${FIREBASE_CONFIG.apiKey}${token ? `&pageToken=${token}` : ""}`;
      const r = await fetch(url, { next: { revalidate, tags: [path] } });
      if (!r.ok) break;
      const j = (await r.json()) as { documents?: { name: string; fields?: Record<string, FsValue> }[]; nextPageToken?: string };
      for (const d of j.documents ?? []) out.push({ ...(fieldsToObj(d.fields ?? {}) as T), _id: d.name.split("/").pop()! });
      if (!j.nextPageToken) break;
      token = j.nextPageToken;
    }
  } catch {
    /* ağ hatasında boş liste: sayfa yine render edilir */
  }
  return out;
}

export async function getDoc<T>(path: string, revalidate = 300): Promise<T | null> {
  try {
    const r = await fetch(`${BASE}/${path}?key=${FIREBASE_CONFIG.apiKey}`, { next: { revalidate } });
    if (!r.ok) return null;
    const j = (await r.json()) as { fields?: Record<string, FsValue> };
    return fieldsToObj(j.fields ?? {}) as T;
  } catch {
    return null;
  }
}
