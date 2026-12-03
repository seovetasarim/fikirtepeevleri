import { createHmac, randomInt, timingSafeEqual } from "node:crypto";
import { FieldValue } from "firebase-admin/firestore";
import { adminAuth, adminDb, requireUser } from "@/lib/server/admin";
import { codeMail, sendMail } from "@/lib/server/mailer";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * E-posta doğrulama kodu
 *  POST { action: "gonder", purpose: "kayit" | "giris", device?: string, trust?: string }
 *  POST { action: "dogrula", purpose, code, device?, remember? }
 * Başlık: Authorization: Bearer <Firebase kimlik jetonu>
 *
 * Doğru kodda:
 *  - "kayit": hesap "e-postası doğrulandı" olarak işaretlenir
 *  - her iki durumda: oturuma "mfa" işareti konur (mfa = auth_time); yönetici kuralları bunu ister
 *  - remember: bu cihaz 30 gün güvenilir sayılır (yöneticiler hariç)
 */

const TTL = 10 * 60 * 1000; // kod geçerliliği
const COOLDOWN = 60 * 1000; // tekrar gönderme aralığı
const MAX_SENDS_HOUR = 6;
const MAX_TRIES = 5;
const TRUST_DAYS = 30;

const secret = () => {
  const s = process.env.CODE_SECRET;
  if (!s || s.length < 16) throw new Error("CODE_SECRET tanımlı değil");
  return s;
};
const hmac = (v: string) => createHmac("sha256", secret()).update(v).digest("hex");
const same = (a: string, b: string) => a.length === b.length && timingSafeEqual(Buffer.from(a), Buffer.from(b));

const json = (body: unknown, status = 200) => Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
const fail = (message: string, status = 400) => json({ ok: false, message }, status);

function trustToken(uid: string, device: string) {
  const exp = Date.now() + TRUST_DAYS * 86400000;
  return `${exp}.${hmac(`trust|${uid}|${device}|${exp}`)}`;
}
function trustValid(uid: string, device: string, token?: string) {
  if (!token || !device) return false;
  const [exp, sig] = token.split(".");
  if (!exp || !sig || Number(exp) < Date.now()) return false;
  return same(sig, hmac(`trust|${uid}|${device}|${exp}`));
}

async function markMfa(uid: string, authTime: number, extra: Record<string, unknown> = {}) {
  const auth = adminAuth();
  const u = await auth.getUser(uid);
  await auth.setCustomUserClaims(uid, { ...(u.customClaims ?? {}), mfa: authTime, ...extra });
}

export async function POST(req: Request) {
  try {
    const user = await requireUser(req);
    const body = (await req.json().catch(() => ({}))) as {
      action?: string;
      purpose?: string;
      code?: string;
      device?: string;
      trust?: string;
      remember?: boolean;
    };
    const purpose = body.purpose === "kayit" ? "kayit" : "giris";
    const email = user.email;
    if (!email) return fail("Hesapta e-posta adresi yok.");
    const db = adminDb();
    const isAdmin = (await db.doc(`admins/${user.uid}`).get()).exists;
    const ref = db.doc(`kodlar/${user.uid}`);

    if (body.action === "gonder") {
      // güvenilir cihaz: kod göndermeden oturumu onayla (yöneticiler hariç)
      if (purpose === "giris" && !isAdmin && trustValid(user.uid, String(body.device ?? ""), body.trust)) {
        await markMfa(user.uid, user.auth_time);
        return json({ ok: true, trusted: true });
      }
      const snap = await ref.get();
      const d = snap.data() ?? {};
      const now = Date.now();
      const recent: number[] = ((d.sends as number[]) ?? []).filter((t) => now - t < 3600000);
      if (d.sentAt && now - d.sentAt < COOLDOWN) return fail("Yeni kod istemeden önce biraz bekleyin.", 429);
      if (recent.length >= MAX_SENDS_HOUR) return fail("Çok fazla kod istendi. Lütfen bir saat sonra tekrar deneyin.", 429);

      const code = String(randomInt(0, 1_000_000)).padStart(6, "0");
      await ref.set({
        hash: hmac(`${user.uid}|${purpose}|${code}`),
        purpose,
        exp: now + TTL,
        tries: 0,
        sentAt: now,
        sends: [...recent, now],
      });
      const name = (user.name as string | undefined) ?? undefined;
      await sendMail(email, codeMail(code, purpose, name));
      return json({ ok: true, ttl: TTL / 1000, cooldown: COOLDOWN / 1000 });
    }

    if (body.action === "dogrula") {
      const code = String(body.code ?? "").replace(/\D/g, "");
      if (code.length !== 6) return fail("6 haneli kodu eksiksiz girin.");
      const snap = await ref.get();
      const d = snap.data();
      if (!d || d.purpose !== purpose) return fail("Önce yeni bir kod isteyin.");
      if (Date.now() > d.exp) return fail("Kodun süresi doldu. Lütfen yeni kod isteyin.");
      if ((d.tries ?? 0) >= MAX_TRIES) return fail("Çok fazla hatalı deneme yapıldı. Lütfen yeni kod isteyin.", 429);
      if (!same(d.hash, hmac(`${user.uid}|${purpose}|${code}`))) {
        await ref.update({ tries: FieldValue.increment(1) });
        const left = MAX_TRIES - (d.tries ?? 0) - 1;
        return fail(left > 0 ? `Kod hatalı. ${left} deneme hakkınız kaldı.` : "Kod hatalı. Lütfen yeni kod isteyin.");
      }
      await ref.delete();
      if (purpose === "kayit") await adminAuth().updateUser(user.uid, { emailVerified: true });
      await markMfa(user.uid, user.auth_time);
      const trust = body.remember && !isAdmin && body.device ? trustToken(user.uid, String(body.device)) : null;
      return json({ ok: true, trust });
    }

    return fail("Geçersiz istek.");
  } catch (e) {
    const err = e as Error & { status?: number };
    console.error("[kod]", err.message);
    if (err.status) return fail(err.message, err.status);
    return fail("İşlem şu an yapılamıyor, biraz sonra tekrar deneyin.", 500);
  }
}
