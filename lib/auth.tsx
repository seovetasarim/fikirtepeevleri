"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  reload,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  type User,
} from "firebase/auth";
import { doc, onSnapshot, serverTimestamp, setDoc } from "firebase/firestore";
import { auth, db } from "./firebase";
import type { AccountType, ProfileDoc } from "./profileModel";
import { trSlug } from "./slug";
import { EMAIL_CODE, mfaOk, requestPasswordReset } from "./emailCode";

export type PrivateUser = {
  email: string;
  phone: string;
  type: AccountType;
  taxNo: string | null;
  favorites: number[];
  savedSearches: { q: string; label: string; at: number }[];
};

type Ctx = {
  user: User | null;
  /** şifreyle girmiş ama e-posta kodunu henüz girmemiş kullanıcı */
  pending: User | null;
  profile: ProfileDoc | null;
  priv: PrivateUser | null;
  ready: boolean;
};

const AuthCtx = createContext<Ctx>({ user: null, pending: null, profile: null, priv: null, ready: false });

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [pending, setPending] = useState<User | null>(null);
  const [profile, setProfile] = useState<ProfileDoc | null>(null);
  const [priv, setPriv] = useState<PrivateUser | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let offP = () => {};
    let offU = () => {};
    let run = 0;
    const handle = async (u: User | null) => {
      const my = ++run;
      offP();
      offU();
      setProfile(null);
      setPriv(null);
      if (u && EMAIL_CODE && !(await mfaOk(u))) {
        if (my !== run) return;
        // e-posta kodu girilmeden oturum açılmış sayılmaz
        setUser(null);
        setPending(u);
        setReady(true);
        return;
      }
      if (my !== run) return;
      setPending(null);
      setUser(u);
      if (!u) {
        setReady(true);
        return;
      }
      offP = onSnapshot(
        doc(db, "profiller", u.uid),
        (s) => {
          setProfile(s.exists() ? ({ ...(s.data() as ProfileDoc), uid: u.uid }) : null);
          setReady(true);
        },
        () => setReady(true),
      );
      offU = onSnapshot(doc(db, "users", u.uid), (s) => setPriv(s.exists() ? (s.data() as PrivateUser) : null), () => {});
    };
    const off = onAuthStateChanged(auth, (u) => void handle(u));
    const recheck = () => void handle(auth.currentUser);
    window.addEventListener("fe-auth-recheck", recheck);
    return () => {
      off();
      window.removeEventListener("fe-auth-recheck", recheck);
      offP();
      offU();
    };
  }, []);

  const v = useMemo(() => ({ user, pending, profile, priv, ready }), [user, pending, profile, priv, ready]);
  return <AuthCtx.Provider value={v}>{children}</AuthCtx.Provider>;
}

export const useAuth = () => useContext(AuthCtx);

/* ---------------- işlemler ---------------- */

const PROD = "https://www.fikirtepeevleri.com";
// Doğrulama/şifre bağlantısının döneceği adres Firebase'de yetkili olmalı; aksi halde e-posta hiç gönderilmez.
// Yerel ağ adresi (192.168…) veya başka bir alan adından açıldıysa canlı siteye yönlendir.
const SITE =
  typeof window !== "undefined" && /^(localhost|127\.0\.0\.1|(www\.)?fikirtepeevleri\.com)$/.test(window.location.hostname)
    ? window.location.origin
    : PROD;

/** Doğrulama e-postası: dönüş adresi reddedilirse dönüş adresi olmadan yine de gönder */
async function sendVerify(u: User) {
  try {
    await sendEmailVerification(u, { url: `${SITE}/giris?dogrulandi=1` });
  } catch {
    await sendEmailVerification(u);
  }
}

export type RegisterInput = {
  type: AccountType;
  name: string;
  company?: string;
  taxNo?: string;
  email: string;
  phone: string;
  password: string;
  avatar?: number;
};

export async function registerAccount(i: RegisterInput) {
  const cred = await createUserWithEmailAndPassword(auth, i.email.trim(), i.password);
  const u = cred.user;
  const display = i.type === "bireysel" ? i.name.trim() : (i.company || i.name).trim();
  await updateProfile(u, { displayName: display });
  const now = Date.now();
  const profile: ProfileDoc = {
    uid: u.uid,
    type: i.type,
    name: display,
    person: i.name.trim(),
    slug: `${trSlug(display)}-${u.uid.slice(0, 5).toLowerCase()}`,
    company: i.type === "bireysel" ? null : (i.company ?? "").trim() || null,
    district: "Kadıköy",
    hood: "Fikirtepe",
    phone: i.phone,
    email: i.email.trim(),
    about: "",
    avatar: i.avatar ?? 1,
    logo: null,
    photo: null,
    licenseNo: null,
    taxOffice: null,
    address: "",
    services: [],
    approved: false,
    rating: 0,
    reviews: 0,
    since: new Date().getFullYear(),
    createdAt: now,
  };
  await setDoc(doc(db, "profiller", u.uid), profile);
  await setDoc(doc(db, "users", u.uid), {
    email: i.email.trim(),
    phone: i.phone,
    type: i.type,
    taxNo: i.taxNo?.trim() || null,
    favorites: [],
    savedSearches: [],
    createdAt: serverTimestamp(),
  });
  if (!EMAIL_CODE) await sendVerify(u);
  return u;
}

export async function resendVerification() {
  if (!auth.currentUser) throw new Error("no-user");
  await sendVerify(auth.currentUser);
}

/** e-posta doğrulandı mı? (bağlantıya tıkladıktan sonra yeniden kontrol) */
export async function refreshVerified() {
  if (!auth.currentUser) return false;
  await reload(auth.currentUser);
  await auth.currentUser.getIdToken(true);
  return auth.currentUser.emailVerified;
}

export async function login(email: string, password: string) {
  const c = await signInWithEmailAndPassword(auth, email.trim(), password);
  return c.user;
}

export const logout = () => signOut(auth);

export const resetPassword = (email: string) =>
  EMAIL_CODE ? requestPasswordReset(email) : sendPasswordResetEmail(auth, email.trim(), { url: `${SITE}/giris` }).catch(() => sendPasswordResetEmail(auth, email.trim()));

/** Firebase hata kodlarını Türkçe mesaja çevirir */
export function authError(e: unknown): string {
  const code = (e as { code?: string })?.code ?? "";
  const map: Record<string, string> = {
    "auth/email-already-in-use": "Bu e-posta adresiyle zaten bir hesap var. Giriş yapmayı deneyin.",
    "auth/invalid-email": "Geçerli bir e-posta adresi yazın.",
    "auth/weak-password": "Şifre en az 8 karakter olmalı.",
    "auth/invalid-credential": "E-posta adresi veya şifre hatalı.",
    "auth/wrong-password": "E-posta adresi veya şifre hatalı.",
    "auth/user-not-found": "Bu e-posta adresiyle kayıtlı hesap bulunamadı.",
    "auth/too-many-requests": "Çok fazla deneme yapıldı. Lütfen birkaç dakika sonra tekrar deneyin.",
    "auth/network-request-failed": "Bağlantı hatası. İnternet bağlantınızı kontrol edin.",
    "auth/user-disabled": "Bu hesap devre dışı bırakılmış.",
    "permission-denied": "Bu işlem için yetkiniz yok. E-posta adresinizi doğruladığınızdan emin olun.",
  };
  return map[code] ?? "Bir hata oluştu. Lütfen tekrar deneyin.";
}
