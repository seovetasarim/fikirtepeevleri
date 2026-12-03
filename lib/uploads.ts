"use client";

import { deleteObject, getDownloadURL, getStorage, ref, uploadBytes } from "firebase/storage";
import { doc, setDoc, writeBatch } from "firebase/firestore";
import { app, db } from "./firebase";

/**
 * Üyelik belgeleri Firebase Storage'a yüklenir. Storage (Blaze planı) henüz açık değilse
 * hata fırlatır; arayüz kullanıcıya belgeyi profilinden sonra yükleyebileceğini söyler.
 */
export async function uploadMemberDoc(uid: string, id: string, file: File) {
  const st = getStorage(app);
  // SDK varsayılan olarak 10 dk tekrar dener; bağlantı koparsa kullanıcı sonsuza dek beklemesin
  st.maxUploadRetryTime = 30000;
  st.maxOperationRetryTime = 30000;
  const path = `belgeler/${uid}/${id}-${Date.now()}.${(file.name.split(".").pop() || "pdf").toLowerCase()}`;
  await Promise.race([
    uploadBytes(ref(st, path), file, { contentType: file.type }),
    new Promise((_, rej) => setTimeout(() => rej(new Error("upload-timeout")), 60000)),
  ]);
  await setDoc(doc(db, "users", uid), { documents: { [id]: { path, name: file.name, at: Date.now() } } }, { merge: true });
  return path;
}

/* ---------------- ilan fotoğrafları ---------------- */

/** Fotoğrafı en uzun kenarı 1600 px olacak şekilde JPEG'e sıkıştırır (≈150–350 KB) */
export async function compressImage(file: File, max = 1600, quality = 0.78): Promise<string> {
  const bmp = await createImageBitmap(file);
  const scale = Math.min(1, max / Math.max(bmp.width, bmp.height));
  const w = Math.round(bmp.width * scale);
  const h = Math.round(bmp.height * scale);
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  c.getContext("2d")!.drawImage(bmp, 0, 0, w, h);
  let q = quality;
  let url = c.toDataURL("image/jpeg", q);
  // Firestore belge sınırı 1 MB: güvenli tarafta kal
  while (url.length > 900_000 && q > 0.4) {
    q -= 0.1;
    url = c.toDataURL("image/jpeg", q);
  }
  return url;
}

/**
 * İlan fotoğrafları "ilanlar/{no}/foto/{i}" belgelerinde saklanır ve /foto/{no}/{i} adresinden sunulur.
 * Storage açıldığında bu fonksiyon Storage'a yükleyip photoUrls döndürecek şekilde değiştirilebilir.
 */
export async function savePhotos(no: number, dataUrls: string[]) {
  for (let i = 0; i < dataUrls.length; i += 4) {
    const b = writeBatch(db);
    dataUrls.slice(i, i + 4).forEach((d, k) => b.set(doc(db, "ilanlar", String(no), "foto", String(i + k)), { data: d, i: i + k }));
    await b.commit();
  }
}

/* ---------------- ofis fotoğrafları ve logo ---------------- */

/** Görseli JPEG/PNG Blob'a küçültür (logo saydamlığı korunsun diye PNG kalır) */
async function shrink(file: File, max: number, png = false): Promise<Blob> {
  const bmp = await createImageBitmap(file);
  const scale = Math.min(1, max / Math.max(bmp.width, bmp.height));
  const c = document.createElement("canvas");
  c.width = Math.round(bmp.width * scale);
  c.height = Math.round(bmp.height * scale);
  c.getContext("2d")!.drawImage(bmp, 0, 0, c.width, c.height);
  return new Promise((res, rej) => c.toBlob((b) => (b ? res(b) : rej(new Error("resim-okunamadi"))), png ? "image/png" : "image/jpeg", 0.82));
}

/**
 * Ofisin kendi fotoğrafını / logosunu Storage'a yükler ve herkese açık adresini döndürür.
 * Yol: ofis/{uid}/{foto|logo}-{zaman}.jpg  (kurallar: herkes okur, yalnızca sahibi yazar/siler)
 */
export async function uploadOfficeImage(uid: string, file: File, kind: "foto" | "logo") {
  if (!file.type.startsWith("image/")) throw new Error("resim-degil");
  if (file.size > 15 * 1024 * 1024) throw new Error("cok-buyuk");
  const png = kind === "logo" && file.type === "image/png";
  const blob = await shrink(file, kind === "logo" ? 600 : 1600, png);
  const st = getStorage(app);
  st.maxUploadRetryTime = 30000;
  const r = ref(st, `ofis/${uid}/${kind}-${Date.now()}.${png ? "png" : "jpg"}`);
  await uploadBytes(r, blob, { contentType: png ? "image/png" : "image/jpeg", cacheControl: "public, max-age=31536000" });
  return getDownloadURL(r);
}

/** Yüklenmiş ofis görselini Storage'dan siler (hazır site görselleri ve başka adresler atlanır) */
export async function deleteOfficeImage(url: string) {
  if (!url.includes("firebasestorage")) return;
  try {
    await deleteObject(ref(getStorage(app), url));
  } catch {
    /* dosya zaten yoksa sorun değil */
  }
}
