import { createHash } from "node:crypto";
import { adminAuth, adminDb } from "@/lib/server/admin";
import { resetMail, sendMail } from "@/lib/server/mailer";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Şifre sıfırlama bağlantısını kendi alan adımızdan gönderir. Hesabın var olup olmadığını belli etmez. */
export async function POST(req: Request) {
  const ok = Response.json({ ok: true }, { headers: { "Cache-Control": "no-store" } });
  try {
    const { email } = (await req.json().catch(() => ({}))) as { email?: string };
    const mail = String(email ?? "").trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail) || mail.length > 120) return Response.json({ ok: false, message: "Geçerli bir e-posta adresi girin." }, { status: 400 });

    // aynı adrese 2 dakikada bir, saatte en fazla 5 bağlantı
    const ref = adminDb().doc(`sifreLimit/${createHash("sha256").update(mail).digest("hex")}`);
    const now = Date.now();
    const recent: number[] = (((await ref.get()).data()?.sends as number[]) ?? []).filter((t) => now - t < 3600000);
    if (recent.length >= 5 || (recent.length && now - recent[recent.length - 1] < 120000)) return ok;
    await ref.set({ sends: [...recent, now] });

    let link: string;
    try {
      link = await adminAuth().generatePasswordResetLink(mail, { url: "https://www.fikirtepeevleri.com/giris" });
    } catch {
      return ok; // hesap yok: sessizce geç
    }
    await sendMail(mail, resetMail(link));
    return ok;
  } catch (e) {
    console.error("[sifre]", (e as Error).message);
    return Response.json({ ok: false, message: "Şu an e-posta gönderilemiyor, biraz sonra tekrar deneyin." }, { status: 500 });
  }
}
