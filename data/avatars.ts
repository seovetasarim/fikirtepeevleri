/**
 * Sistemdeki hazır profil resimleri (ChatGPT ile üretilmiş kurumsal avatarlar).
 * Üyeler resim YÜKLEYEMEZ; yalnızca bu listeden seçer. Seçilen resim profil,
 * başlık menüsü, ilan detayı ve değerlendirmelerde aynı şekilde görünür.
 */
export type Avatar = { id: number; src: string; label: string };

export const AVATARS: Avatar[] = [
  { id: 1, src: "/avatars/avatar-1.png", label: "Takım elbiseli erkek" },
  { id: 2, src: "/avatars/avatar-2.png", label: "Uzun saçlı kadın" },
  { id: 3, src: "/avatars/avatar-3.png", label: "Başörtülü kadın" },
  { id: 4, src: "/avatars/avatar-4.png", label: "Sakallı erkek" },
  { id: 5, src: "/avatars/avatar-5.png", label: "Gözlüklü erkek" },
  { id: 6, src: "/avatars/avatar-6.png", label: "Gözlüklü kadın" },
  { id: 7, src: "/avatars/avatar-7.png", label: "Beyefendi" },
  { id: 8, src: "/avatars/avatar-8.png", label: "Kısa saçlı kadın" },
  { id: 9, src: "/avatars/avatar-9.png", label: "Bıyıklı erkek" },
  { id: 10, src: "/avatars/avatar-10.png", label: "At kuyruğu saçlı kadın" },
  { id: 11, src: "/avatars/avatar-11.png", label: "Papyonlu erkek" },
  { id: 12, src: "/avatars/avatar-12.png", label: "Hanımefendi" },
];

export const DEFAULT_AVATAR = 1;

export const avatarSrc = (id: number | null | undefined) => (AVATARS.find((a) => a.id === id) ?? AVATARS[0]).src;

/** Örnek kullanıcılar için: aynı isim her yerde aynı avatarı alır */
export function avatarFor(seed: string | number) {
  const s = String(seed);
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return AVATARS[h % AVATARS.length];
}

/** Giriş yapmış kullanıcının seçtiği avatar (tarayıcıda saklanır) */
export const AVATAR_KEY = "fe-profil-avatar";

export function readMyAvatar(): number {
  try {
    const v = Number(localStorage.getItem(AVATAR_KEY));
    return AVATARS.some((a) => a.id === v) ? v : DEFAULT_AVATAR;
  } catch {
    return DEFAULT_AVATAR;
  }
}

export function saveMyAvatar(id: number) {
  try {
    localStorage.setItem(AVATAR_KEY, String(id));
    window.dispatchEvent(new CustomEvent(AVATAR_KEY, { detail: id }));
  } catch {}
}
