"use client";

import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { auth, db } from "./firebase";
import type { ProfileDoc } from "./profileModel";
import { trSlug } from "./slug";

/** Google ile giriş; ilk girişte bireysel profil oluşturulur (Google e-postaları doğrulanmıştır) */
export async function googleLogin() {
  const p = new GoogleAuthProvider();
  p.setCustomParameters({ prompt: "select_account" });
  const { user: u } = await signInWithPopup(auth, p);
  const ref = doc(db, "profiller", u.uid);
  if (!(await getDoc(ref)).exists()) {
    const name = u.displayName || (u.email ?? "Üye").split("@")[0];
    const profile: ProfileDoc = {
      uid: u.uid,
      type: "bireysel",
      name,
      person: name,
      slug: `${trSlug(name)}-${u.uid.slice(0, 5).toLowerCase()}`,
      company: null,
      district: "Kadıköy",
      hood: "Fikirtepe",
      phone: "",
      email: u.email ?? "",
      about: "",
      avatar: 1,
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
      createdAt: Date.now(),
    };
    await setDoc(ref, profile);
    await setDoc(doc(db, "users", u.uid), { email: u.email ?? "", phone: "", type: "bireysel", taxNo: null, favorites: [], savedSearches: [], createdAt: Date.now() });
  }
  return u;
}
