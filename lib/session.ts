/** Üyelik sistemi (sunucu) gelene kadar demo oturum: tarayıcıda saklanır. */
export const USER_KEY = "fe-demo-user";
export const MEMBER_KEY = "fe-kayitli-uye";

export type Member = {
  type: "bireysel" | "ofis" | "kurumsal";
  name: string;
  company?: string;
  email: string;
  phone: string;
};

export function signIn(name: string) {
  try {
    localStorage.setItem(USER_KEY, JSON.stringify({ name, plan: "Standart" }));
  } catch {}
}

export function readMember(): Member | null {
  try {
    const raw = localStorage.getItem(MEMBER_KEY);
    return raw ? (JSON.parse(raw) as Member) : null;
  } catch {
    return null;
  }
}

export function saveMember(m: Member) {
  try {
    localStorage.setItem(MEMBER_KEY, JSON.stringify(m));
  } catch {}
}

/** ?next=/profil gibi yalnızca site içi yollara izin ver */
export function nextPath(fallback = "/profil") {
  if (typeof window === "undefined") return fallback;
  const n = new URLSearchParams(window.location.search).get("next");
  return n && n.startsWith("/") && !n.startsWith("//") ? n : fallback;
}

export const isEmail = (s: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s.trim());
