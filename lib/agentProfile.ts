import { OFFICES } from "@/data/offices";
import { avatarFor } from "@/data/avatars";

/**
 * İlan sahibinin profil resmi: emlak ofisleri kendi amblemini (ofis sayfasındakiyle aynı),
 * bireysel üyeler sistemdeki hazır avatarlardan seçtiğini kullanır.
 */
export function agentProfile(name: string, kind: "office" | "individual", seed: string | number) {
  if (kind === "office") {
    const o = OFFICES.find((x) => x.name === name);
    const fallback = OFFICES[[...name].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 0) % OFFICES.length];
    return { avatar: (o ?? fallback).logo, href: o ? `/emlak-ofisleri/${o.slug}` : undefined };
  }
  return { avatar: avatarFor(seed).src, href: undefined };
}
