"use client";

import { getIdTokenResult, reload, type User } from "firebase/auth";
import { auth } from "./firebase";

/**
 * Kendi alan adımızdan gönderilen 6 haneli e-posta kodları.
 * Vercel'de NEXT_PUBLIC_EMAIL_CODE=1 olunca devreye girer; o zamana kadar eski (Firebase bağlantılı) doğrulama çalışır.
 */
export const EMAIL_CODE = process.env.NEXT_PUBLIC_EMAIL_CODE === "1";

export type CodePurpose = "kayit" | "giris";

function deviceId() {
  try {
    let id = localStorage.getItem("fe-device");
    if (!id) {
      id = crypto.randomUUID();
      localStorage.setItem("fe-device", id);
    }
    return id;
  } catch {
    return "";
  }
}

const trustKey = (uid: string) => `fe-trust-${uid}`;

async function call(body: Record<string, unknown>) {
  const u = auth.currentUser;
  if (!u) throw new Error("Oturum bulunamadı, tekrar giriş yapın.");
  const token = await u.getIdToken();
  const res = await fetch("/api/kod", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
    body: JSON.stringify({ ...body, device: deviceId() }),
  });
  const data = (await res.json().catch(() => ({}))) as { ok?: boolean; message?: string; trusted?: boolean; trust?: string | null };
  if (!res.ok || !data.ok) throw new Error(data.message || "İşlem yapılamadı, biraz sonra tekrar deneyin.");
  return data;
}

/** Oturum e-posta koduyla onaylanmış mı? (mfa işareti = bu oturumun giriş zamanı) */
export async function mfaOk(u: User, force = false) {
  if (!EMAIL_CODE) return true;
  try {
    const r = await getIdTokenResult(u, force);
    return r.claims.mfa != null && Number(r.claims.mfa) === Number(r.claims.auth_time);
  } catch {
    return false;
  }
}

/** Kod gönderir. Güvenilir cihazda giriş kodu gerekmezse { trusted: true } döner. */
export async function requestCode(purpose: CodePurpose) {
  const uid = auth.currentUser?.uid ?? "";
  let trust: string | undefined;
  try {
    trust = localStorage.getItem(trustKey(uid)) ?? undefined;
  } catch {
    /* yok say */
  }
  const r = await call({ action: "gonder", purpose, trust });
  if (r.trusted) await finish();
  return { trusted: !!r.trusted };
}

/** Kodu doğrular; başarılıysa oturumu yeniler */
export async function verifyCode(purpose: CodePurpose, code: string, remember = false) {
  const uid = auth.currentUser?.uid ?? "";
  const r = await call({ action: "dogrula", purpose, code, remember });
  try {
    if (r.trust) localStorage.setItem(trustKey(uid), r.trust);
  } catch {
    /* yok say */
  }
  await finish();
}

async function finish() {
  const u = auth.currentUser;
  if (!u) return;
  await reload(u);
  await u.getIdToken(true);
  window.dispatchEvent(new Event("fe-auth-recheck"));
}

/** Şifre sıfırlama bağlantısı (kendi alan adımızdan) */
export async function requestPasswordReset(email: string) {
  const res = await fetch("/api/sifre", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email: email.trim() }) });
  const data = (await res.json().catch(() => ({}))) as { ok?: boolean; message?: string };
  if (!res.ok || !data.ok) throw new Error(data.message || "E-posta gönderilemedi.");
}
