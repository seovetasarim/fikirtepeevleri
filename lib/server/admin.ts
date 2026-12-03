import { cert, getApps, initializeApp, type App } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
import { getFirestore } from "firebase-admin/firestore";

/**
 * Firebase Admin — yalnızca sunucuda (Vercel) çalışır.
 * FIREBASE_SERVICE_ACCOUNT: Firebase konsolu → Proje ayarları → Hizmet hesapları → "Yeni özel anahtar oluştur"
 * ile indirilen JSON dosyasının TAMAMI (tek satır ya da olduğu gibi).
 */
let app: App | null = null;

export function adminApp() {
  if (app) return app;
  if (getApps().length) return (app = getApps()[0]!);
  const raw = process.env.FIREBASE_SERVICE_ACCOUNT;
  if (!raw) throw new Error("FIREBASE_SERVICE_ACCOUNT tanımlı değil");
  const json = JSON.parse(raw.trim().startsWith("{") ? raw : Buffer.from(raw, "base64").toString("utf8"));
  if (typeof json.private_key === "string") json.private_key = json.private_key.replace(/\\n/g, "\n");
  app = initializeApp({ credential: cert(json) });
  return app;
}

export const adminAuth = () => getAuth(adminApp());
export const adminDb = () => getFirestore(adminApp());

/** İsteğin Authorization başlığındaki Firebase kimlik jetonunu doğrular */
export async function requireUser(req: Request) {
  const h = req.headers.get("authorization") ?? "";
  const token = h.startsWith("Bearer ") ? h.slice(7) : "";
  if (!token) throw Object.assign(new Error("Oturum bulunamadı."), { status: 401 });
  try {
    return await adminAuth().verifyIdToken(token);
  } catch {
    throw Object.assign(new Error("Oturumunuzun süresi dolmuş, tekrar giriş yapın."), { status: 401 });
  }
}
