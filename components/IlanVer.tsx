"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Icon, { type IconName } from "@/components/Icon";
import { SelectDropdown } from "@/components/Dropdown";
import FeaturePicker from "@/components/FeaturePicker";
import { featureById } from "@/data/features";
import { PARCELS, findParcel, parcelCoord } from "@/data/parcels";
import { doc, setDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useAuth } from "@/lib/auth";
import { compressImage, savePhotos } from "@/lib/uploads";
import type { IlanDoc } from "@/lib/ilanModel";
import type { PropType } from "@/data/market";

const TYPE_MAP: Record<string, PropType> = {
  Daire: "Daire",
  Residence: "Residans",
  Villa: "Villa",
  "Müstakil Ev": "Müstakil Ev",
  Dubleks: "Daire",
  Ofis: "Ofis",
  Dükkân: "İş Yeri",
  Mağaza: "İş Yeri",
  Depo: "Depo / Antrepo",
  "Konut İmarlı": "Arsa",
  "Ticari İmarlı": "Arsa",
  Tarla: "Arsa",
  "Müstakil Bina": "Bina",
  "Komple Bina": "Bina",
};

/* ------------------------------------------------------------------ */
/* Sabitler                                                            */
/* ------------------------------------------------------------------ */

type Tur = "konut" | "isyeri" | "arsa" | "bina";

const TURLER: { id: Tur; label: string; desc: string; icon: IconName }[] = [
  { id: "konut", label: "Konut", desc: "Daire, residence, villa", icon: "office" },
  { id: "isyeri", label: "İşyeri", desc: "Ofis, dükkân, mağaza", icon: "shop" },
  { id: "arsa", label: "Arsa", desc: "Konut, ticari, tarla", icon: "land" },
  { id: "bina", label: "Bina", desc: "Müstakil bina, komple", icon: "apartment" },
];

const TIPLER: Record<Tur, string[]> = {
  konut: ["Daire", "Residence", "Villa", "Müstakil Ev", "Dubleks"],
  isyeri: ["Ofis", "Dükkân", "Mağaza", "Depo"],
  arsa: ["Konut İmarlı", "Ticari İmarlı", "Tarla"],
  bina: ["Müstakil Bina", "Komple Bina"],
};

const ODALAR = ["1+0", "1+1", "2+1", "3+1", "4+1", "5+1 ve üzeri"];
const PARA = ["TL", "USD", "EUR"];
const TAPU = ["Kat Mülkiyeti", "Kat İrtifakı", "Hisseli Tapu", "Müstakil Tapu", "Arsa Tapusu"];
const ISINMA = ["Merkezi (Pay Ölçer)", "Kombi (Doğalgaz)", "Yerden Isıtma", "Klima", "Yok"];

const STEPS: { title: string; sub: string; icon: IconName }[] = [
  { title: "İlan Bilgileri", sub: "Temel bilgiler", icon: "layers" },
  { title: "Konum Bilgileri", sub: "Adres ve harita", icon: "pinLine" },
  { title: "Detay ve Özellikler", sub: "Konutun tüm özellikleri", icon: "sliders" },
  { title: "Medya", sub: "Fotoğraf ve video", icon: "images" },
  { title: "Önizleme ve Yayın", sub: "Kontrol edip yayınlayın", icon: "publish" },
];

const TIPS: string[][] = [
  [
    "İlan bilgilerinizi eksiksiz doldurun.",
    "Gerçek ve güncel bilgiler kullanın.",
    "Doğru metrekare ve oda bilgisini girin.",
    "Nitelikli fotoğraflar ekleyerek ilginizi artırın.",
  ],
  [
    "Parsel ve blok bilgisini doğru seçin.",
    "Açık adresi yalnızca ilgilenenler görür.",
    "Haritadaki konumu kontrol edin.",
    "Ulaşım ve çevre bilgisini açıklamada belirtin.",
  ],
  [
    "Başlıkta oda sayısı ve öne çıkan özelliği yazın.",
    "Açıklamayı en az birkaç cümle tutun.",
    "Sitenin sosyal olanaklarını işaretleyin.",
    "Aidat ve ısınma bilgisini doğru girin.",
  ],
  [
    "Gün ışığında, yatay fotoğraflar çekin.",
    "Salon, mutfak, banyo ve manzarayı ekleyin.",
    "İlk fotoğraf kapak olarak kullanılır.",
    "Varsa kısa bir video bağlantısı ekleyin.",
  ],
  [
    "Tüm bilgileri son kez kontrol edin.",
    "Normal ilan vermek ücretsizdir.",
    "Öne çıkan ilanlar listelerde en üstte görünür.",
    "Yayın sonrası ilanınızı profilinizden düzenleyebilirsiniz.",
  ],
];

type Form = {
  tur: Tur;
  durum: string;
  tip: string;
  oda: string | null;
  brut: string;
  net: string;
  fiyat: string;
  fiyatPara: string;
  aidat: string;
  aidatPara: string;
  tapu: string;
  etap: number | null;
  blok: string | null;
  adres: string;
  baslik: string;
  aciklama: string;
  binaYasi: string;
  kat: string;
  toplamKat: string;
  banyo: string;
  isinma: string;
  esya: string;
  ozellikler: string[];
  video: string;
  plan: "normal" | "one-cikan";
  onay: boolean;
};

const EMPTY: Form = {
  tur: "konut",
  durum: "Kiralık",
  tip: "Daire",
  oda: null,
  brut: "",
  net: "",
  fiyat: "",
  fiyatPara: "TL",
  aidat: "",
  aidatPara: "TL",
  tapu: "Kat Mülkiyeti",
  etap: null,
  blok: null,
  adres: "",
  baslik: "",
  aciklama: "",
  binaYasi: "",
  kat: "",
  toplamKat: "",
  banyo: "1",
  isinma: "Merkezi (Pay Ölçer)",
  esya: "Eşyasız",
  ozellikler: [],
  video: "",
  plan: "normal",
  onay: false,
};

const DRAFT_KEY = "fe-ilan-taslak";
const PUBLISHED_KEY = "fe-ilanlarim";

const digits = (s: string) => s.replace(/\D/g, "");
const thousands = (s: string) => {
  const d = digits(s).replace(/^0+(?=\d)/, "");
  return d ? Number(d).toLocaleString("tr-TR") : "";
};

const opts = (arr: string[]) => arr.map((v) => ({ value: v, label: v }));

/* ------------------------------------------------------------------ */
/* Küçük yardımcı bileşenler                                           */
/* ------------------------------------------------------------------ */

function Field({
  label,
  required,
  error,
  className,
  children,
}: {
  label: string;
  required?: boolean;
  error?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`iv-field${error ? " has-error" : ""}${className ? " " + className : ""}`}>
      <span className="iv-label">
        {label}
        {required && <b aria-hidden="true"> *</b>}
      </span>
      {children}
      {error && <small className="iv-error">{error}</small>}
    </div>
  );
}

function CardHead({ icon, title, sub }: { icon: IconName; title: string; sub: string }) {
  return (
    <header className="iv-card-head">
      <Icon name={icon} className="gold-icon iv-card-icon" />
      <div>
        <h2>{title}</h2>
        <p>{sub}</p>
      </div>
    </header>
  );
}

/* ------------------------------------------------------------------ */
/* Sayfa                                                               */
/* ------------------------------------------------------------------ */

export default function IlanVer() {
  const [step, setStep] = useState(0);
  const [f, setF] = useState<Form>(EMPTY);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [photos, setPhotos] = useState<{ url: string; name: string; file: File }[]>([]);
  const [busy, setBusy] = useState(false);
  const [pubErr, setPubErr] = useState("");
  const [pubHref, setPubHref] = useState("");
  const { user, profile, ready } = useAuth();
  const [toast, setToast] = useState<string | null>(null);
  const [published, setPublished] = useState<string | null>(null);
  const mainRef = useRef<HTMLElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const set = <K extends keyof Form>(k: K, v: Form[K]) => {
    setF((p) => ({ ...p, [k]: v }));
    setErrors((e) => {
      if (!e[k as string]) return e;
      const n = { ...e };
      delete n[k as string];
      return n;
    });
  };

  // kaydedilmiş taslağı yükle
  useEffect(() => {
    try {
      const raw = localStorage.getItem(DRAFT_KEY);
      if (raw) {
        const d = JSON.parse(raw);
        setF({ ...EMPTY, ...d.form, onay: false });
        setStep(Math.min(Number(d.step) || 0, 3));
        setToast("Kaydedilmiş taslağınız yüklendi.");
      }
    } catch {
      /* depolama kullanılamıyor */
    }
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(t);
  }, [toast]);

  // önizleme URL'lerini temizle
  useEffect(() => () => photos.forEach((p) => URL.revokeObjectURL(p.url)), []); // eslint-disable-line react-hooks/exhaustive-deps

  const validate = (s: number): Record<string, string> => {
    const e: Record<string, string> = {};
    if (s === 0) {
      if (f.tur !== "arsa" && !f.oda) e.oda = "Oda sayısını seçin.";
      if (!digits(f.brut)) e.brut = "Brüt alanı girin.";
      if (digits(f.net) && digits(f.brut) && Number(digits(f.net)) > Number(digits(f.brut)))
        e.net = "Net alan brüt alandan büyük olamaz.";
      if (!digits(f.fiyat)) e.fiyat = "Fiyatı girin.";
    }
    if (s === 1) {
      if (!f.etap) e.etap = "Parsel seçin.";
      if (!f.blok) e.blok = "Blok seçin.";
    }
    if (s === 2) {
      if (f.baslik.trim().length < 10) e.baslik = "Başlık en az 10 karakter olmalı.";
      if (f.aciklama.trim().length < 30) e.aciklama = "Açıklama en az 30 karakter olmalı.";
    }
    if (s === 3) {
      if (photos.length === 0) e.photos = "En az 1 fotoğraf ekleyin.";
      if (f.video && !/^https?:\/\//.test(f.video)) e.video = "Geçerli bir bağlantı girin (https://…).";
    }
    if (s === 4) {
      if (!f.onay) e.onay = "Devam etmek için ilan kurallarını onaylayın.";
    }
    return e;
  };

  const scrollTop = () => mainRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });

  const next = () => {
    const e = validate(step);
    setErrors(e);
    if (Object.keys(e).length) {
      setTimeout(() => document.querySelector(".iv-field.has-error, .iv-error")?.scrollIntoView({ behavior: "smooth", block: "center" }), 30);
      return;
    }
    if (step === 4) {
      publish();
      return;
    }
    setStep(step + 1);
    scrollTop();
  };

  const goTo = (i: number) => {
    if (i <= step) {
      setStep(i);
      setErrors({});
      return;
    }
    // ileri sekmelere yalnızca aradaki adımlar geçerliyse
    for (let s = step; s < i; s++) {
      const e = validate(s);
      if (Object.keys(e).length) {
        setStep(s);
        setErrors(e);
        return;
      }
    }
    setStep(i);
    setErrors({});
  };

  const saveDraft = () => {
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify({ form: f, step, savedAt: Date.now() }));
      setToast("Taslak kaydedildi. Daha sonra kaldığınız yerden devam edebilirsiniz.");
    } catch {
      setToast("Taslak bu tarayıcıda kaydedilemedi.");
    }
  };

  const publish = async () => {
    if (!user || !user.emailVerified) {
      setPubErr("İlan yayınlamak için e-posta adresi doğrulanmış bir hesapla giriş yapmalısınız.");
      return;
    }
    setBusy(true);
    setPubErr("");
    try {
      const no = Date.now() - 1_700_000_000_000;
      const n = (v: string) => (digits(v) ? Number(digits(v)) : null);
      const feats = f.ozellikler;
      const type = TYPE_MAP[f.tip] ?? "Daire";
      const parcel = findParcel(f.etap ?? 0);
      const corp = profile?.type === "ofis" || profile?.type === "kurumsal";
      const pics: string[] = [];
      for (const p of photos) pics.push(await compressImage(p.file));
      const d: IlanDoc = {
        no,
        kind: f.durum === "Satılık" ? "satilik" : "kiralik",
        type,
        district: "Kadıköy",
        hood: "Fikirtepe",
        title: f.baslik.trim(),
        description: f.aciklama.trim(),
        price: n(f.fiyat) ?? 0,
        currency: f.fiyatPara,
        aidat: n(f.aidat) ?? 0,
        rooms: f.tur === "arsa" ? null : f.oda === "5+1 ve üzeri" ? "5+1" : f.oda,
        area: n(f.brut) ?? 0,
        netArea: n(f.net),
        floorNo: n(f.kat),
        totalFloors: n(f.toplamKat),
        age: n(f.binaYasi),
        baths: n(f.banyo),
        heating: f.tur === "arsa" || f.isinma === "Yok" ? null : f.isinma,
        deed: f.tapu,
        furnish: f.esya === "Eşyalı" ? "esyali" : f.esya.startsWith("Kısmen") ? "kismen" : "esyasiz",
        inSite: feats.includes("site"),
        elevator: feats.includes("asansor"),
        parking: feats.includes("otopark") || feats.includes("kapaliOtopark"),
        features: feats,
        parcel: parcel ? parcel.no : null,
        block: f.blok,
        address: "",
        video: f.video.trim(),
        photoCount: pics.length,
        photoUrls: [],
        ownerId: user.uid,
        ownerName: profile?.name || user.displayName || "Ev Sahibi",
        ownerType: corp ? "agency" : "owner",
        ownerAvatar: profile?.avatar ?? null,
        ownerSlug: corp ? profile?.slug ?? null : null,
        plan: "normal",
        status: "inceleme",
        createdAt: Date.now(),
        updatedAt: Date.now(),
      };
      await setDoc(doc(db, "ilanlar", String(no)), d);
      if (pics.length) await savePhotos(no, pics);
      // açık adres herkese açık ilan belgesine yazılmaz; yalnızca ilan sahibinin özel kaydında tutulur
      await setDoc(doc(db, "users", user.uid), { addresses: { [String(no)]: f.adres.trim() }, ...(f.plan === "one-cikan" ? { featureRequests: { [String(no)]: Date.now() } } : {}) }, { merge: true });
      try {
        localStorage.removeItem(DRAFT_KEY);
      } catch {}
      setPubHref(`/ilan/${no}`);
      setPublished(`#FE-${no}`);
      scrollTop();
    } catch (err) {
      const code = (err as { code?: string })?.code;
      setPubErr(code === "permission-denied" ? "İlan kaydedilemedi: e-posta adresinizin doğrulandığından emin olup tekrar giriş yapın." : "İlan kaydedilemedi. İnternet bağlantınızı kontrol edip tekrar deneyin.");
    } finally {
      setBusy(false);
    }
  };

  const addPhotos = (files: FileList | null) => {
    if (!files) return;
    const list = Array.from(files)
      .filter((x) => x.type.startsWith("image/"))
      .slice(0, 30 - photos.length)
      .map((x) => ({ url: URL.createObjectURL(x), name: x.name, file: x }));
    setPhotos((p) => [...p, ...list]);
    setErrors((e) => {
      const n = { ...e };
      delete n.photos;
      return n;
    });
  };

  const removePhoto = (i: number) =>
    setPhotos((p) => {
      URL.revokeObjectURL(p[i].url);
      return p.filter((_, k) => k !== i);
    });

  const makeCover = (i: number) => setPhotos((p) => [p[i], ...p.filter((_, k) => k !== i)]);

  const pc = f.etap ? parcelCoord(f.etap) : { lat: 40.9952, lon: 29.0486 };
  const lat = pc.lat;
  const lon = pc.lon + (f.blok ? (f.blok.charCodeAt(0) - 67) * 0.0004 : 0);
  const bbox = [lon - 0.007, lat - 0.004, lon + 0.007, lat + 0.004].map((v) => v.toFixed(5)).join(",");

  const title = useMemo(
    () => f.baslik || `Fikirtepe ${f.etap ? f.etap + ". Parsel " + (findParcel(f.etap)?.name ?? "") : ""} ${f.oda ?? ""} ${f.tip}`.replace(/\s+/g, " ").trim(),
    [f.baslik, f.etap, f.oda, f.tip],
  );

  return (
    <div className="iv-page">
      {/* ---------------- Hero ---------------- */}
      <section className="iv-hero">
        <h1>İlan Ver</h1>
        <p>Gayrimenkulünüzü binlerce kiracı ve alıcıya ulaştırın</p>
        <ul className="iv-hero-feats">
          <li>
            <Icon name="bolt" className="gold-icon" /> Hızlı ve Kolay
          </li>
          <li>
            <Icon name="target" className="gold-icon" /> Doğru Alıcıya Ulaşın
          </li>
          <li>
            <Icon name="barChart" className="gold-icon" /> Daha Fazla Görünürlük
          </li>
          <li>
            <Icon name="shieldOk" className="gold-icon" /> Güvenli İlan
          </li>
        </ul>
      </section>

      <div className="container iv-layout">
        {/* ---------------- Sol tanıtım kartı ---------------- */}
        <aside className="iv-promo">
          <div className="iv-promo-body">
            <h2>İlanınızı Hemen Ekleyin</h2>
            <p>Kiralık veya satılık gayrimenkulünüzü kolayca ilan vererek binlerce kişiye ulaştırın.</p>
            <ul>
              <li>
                <span className="iv-goldcheck" /> Kolay ve adım adım ilan girişi
              </li>
              <li>
                <span className="iv-goldcheck" /> Zengin medya (fotoğraf, video)
              </li>
              <li>
                <span className="iv-goldcheck" /> Mobil uyumlu ve hızlı
              </li>
              <li>
                <span className="iv-goldcheck" /> Güvenli ve onaylı yayın
              </li>
            </ul>
          </div>
        </aside>

        {/* ---------------- Ana panel ---------------- */}
        <section className="iv-main" ref={mainRef} aria-label="İlan verme formu">
          {!ready ? (
            <div className="iv-done iv-gate iv-wait" aria-busy="true">
              <span className="iv-spin" aria-hidden="true" />
              <p>Hesabınız kontrol ediliyor…</p>
            </div>
          ) : !user || !user.emailVerified ? (
            <div className="iv-done iv-gate">
              <span className="iv-done-badge">
                <Icon name={user ? "envelope" : "user2"} size={30} />
              </span>
              <h2>{user ? "E-posta adresinizi doğrulayın" : "İlan vermek için giriş yapın"}</h2>
              <p>
                {user
                  ? "İlan yayınlayabilmek için e-posta adresinize gönderdiğimiz doğrulama bağlantısına tıklayın, ardından tekrar giriş yapın."
                  : "Ücretsiz ilan vermek için hesabınıza giriş yapın ya da birkaç dakikada üye olun. İlanlarınızı profilinizden yönetebilirsiniz."}
              </p>
              <div className="iv-done-actions">
                <a href="/giris?next=/ilan-ver" className="iv-btn-white">
                  <Icon name="user2" size={20} className="gold-icon" /> Giriş Yap
                </a>
                {!user && (
                  <a href="/kayit" className="iv-btn-gold">
                    <Icon name="userPlus" size={20} /> Ücretsiz Üye Ol
                  </a>
                )}
              </div>
            </div>
          ) : published ? (
            <div className="iv-done">
              <span className="iv-done-badge">
                <Icon name="check" size={34} />
              </span>
              <h2>İlanınız onaya gönderildi!</h2>
              <p>
                <strong>{published}</strong> numaralı ilanınız ekibimizin onayına gönderildi. Onaylandığında listelerde ve arama sayfalarında görünür; durumunu Profil → İlanlarım bölümünden takip edebilirsiniz.
                {f.plan === "one-cikan" && " Öne çıkarma talebiniz alındı; ödeme ve onay için sizinle iletişime geçeceğiz."}
              </p>
              {pubHref && (
                <p>
                  <a href={pubHref} className="au-link strong">
                    İlanı görüntüle <Icon name="arrowRight" size={16} />
                  </a>
                </p>
              )}
              <div className="iv-done-actions">
                <a href="/" className="iv-btn-white">
                  <Icon name="homeFilled" size={20} className="gold-icon" /> Ana Sayfaya Dön
                </a>
                <button
                  type="button"
                  className="iv-btn-gold"
                  onClick={() => {
                    setPublished(null);
                    setF(EMPTY);
                    setPhotos([]);
                    setStep(0);
                  }}
                >
                  Yeni İlan Ver <Icon name="arrowRight" size={22} />
                </button>
              </div>
            </div>
          ) : (
            <>
              <ol className="iv-steps">
                {STEPS.map((s, i) => (
                  <li key={s.title} className={`iv-step${i === step ? " active" : ""}${i < step ? " done" : ""}`}>
                    <button type="button" onClick={() => goTo(i)} aria-current={i === step ? "step" : undefined}>
                      {i === step ? (
                        <span className="iv-step-num">{i + 1}</span>
                      ) : i < step ? (
                        <span className="iv-step-ring done">
                          <Icon name="check" size={18} />
                        </span>
                      ) : (
                        <span className="iv-step-ring">
                          <Icon name={s.icon} size={22} />
                        </span>
                      )}
                      <span className="iv-step-text">
                        <strong>{s.title}</strong>
                        <small>{s.sub}</small>
                      </span>
                    </button>
                    {i < STEPS.length - 1 && <Icon name="chevronThin" size={14} rotate={-90} className="iv-step-sep" />}
                  </li>
                ))}
              </ol>

              <div className="iv-grid">
                <div className="iv-card" key={step}>
                  {/* ---------- 1. İlan Bilgileri ---------- */}
                  {step === 0 && (
                    <>
                      <CardHead icon="layers" title="İlan Bilgileri" sub="İlanınızın temel bilgilerini girin." />
                      <Field label="İlan Türü" required>
                        <div className="iv-types" role="radiogroup" aria-label="İlan türü">
                          {TURLER.map((t) => (
                            <button
                              key={t.id}
                              type="button"
                              role="radio"
                              aria-checked={f.tur === t.id}
                              className={`iv-type${f.tur === t.id ? " on" : ""}`}
                              onClick={() => {
                                set("tur", t.id);
                                set("tip", TIPLER[t.id][0]);
                                if (t.id === "arsa") set("oda", null);
                              }}
                            >
                              {f.tur === t.id && <span className="iv-type-check" aria-hidden="true" />}
                              <Icon name={t.icon} className="gold-icon iv-type-icon" />
                              <strong>{t.label}</strong>
                              <small>{t.desc}</small>
                            </button>
                          ))}
                        </div>
                      </Field>

                      <div className="iv-row iv-row-5">
                        <Field label="İlan Durumu" required>
                          <SelectDropdown value={f.durum} options={opts(["Kiralık", "Satılık"])} onChange={(v) => set("durum", v)} ariaLabel="İlan durumu" />
                        </Field>
                        <Field label={f.tur === "konut" ? "Konut Tipi" : f.tur === "isyeri" ? "İşyeri Tipi" : f.tur === "arsa" ? "İmar Durumu" : "Bina Tipi"} required>
                          <SelectDropdown value={f.tip} options={opts(TIPLER[f.tur])} onChange={(v) => set("tip", v)} ariaLabel="Tip" />
                        </Field>
                        <Field label="Oda Sayısı" required={f.tur !== "arsa"} error={errors.oda}>
                          {f.tur === "arsa" ? (
                            <input className="iv-input" value="—" disabled aria-label="Oda sayısı" />
                          ) : (
                            <SelectDropdown value={f.oda} options={opts(ODALAR)} onChange={(v) => set("oda", v)} placeholder="Seçin" ariaLabel="Oda sayısı" />
                          )}
                        </Field>
                        <Field label="Brüt Alan (m²)" required error={errors.brut}>
                          <input className="iv-input" inputMode="numeric" placeholder="Örn: 135" value={f.brut} onChange={(e) => set("brut", digits(e.target.value).slice(0, 6))} />
                        </Field>
                        <Field label="Net Alan (m²)" error={errors.net}>
                          <input className="iv-input" inputMode="numeric" placeholder="Örn: 120" value={f.net} onChange={(e) => set("net", digits(e.target.value).slice(0, 6))} />
                        </Field>
                      </div>

                      <div className="iv-row iv-row-3">
                        <Field label="Fiyat" required error={errors.fiyat}>
                          <div className="iv-money">
                            <input className="iv-input" inputMode="numeric" placeholder={f.durum === "Kiralık" ? "Örn: 45.000" : "Örn: 8.500.000"} value={f.fiyat} onChange={(e) => set("fiyat", thousands(e.target.value).slice(0, 15))} />
                            <SelectDropdown value={f.fiyatPara} options={opts(PARA)} onChange={(v) => set("fiyatPara", v)} ariaLabel="Para birimi" className="iv-cur" />
                          </div>
                        </Field>
                        <Field label="Aidat">
                          <div className="iv-money">
                            <input className="iv-input" inputMode="numeric" placeholder="Örn: 2.500" value={f.aidat} onChange={(e) => set("aidat", thousands(e.target.value).slice(0, 9))} />
                            <SelectDropdown value={f.aidatPara} options={opts(PARA)} onChange={(v) => set("aidatPara", v)} ariaLabel="Aidat para birimi" className="iv-cur" />
                          </div>
                        </Field>
                        <Field label="Tapu Durumu">
                          <SelectDropdown value={f.tapu} options={opts(TAPU)} onChange={(v) => set("tapu", v)} ariaLabel="Tapu durumu" />
                        </Field>
                      </div>
                    </>
                  )}

                  {/* ---------- 2. Konum ---------- */}
                  {step === 1 && (
                    <>
                      <CardHead icon="pinLine" title="Konum Bilgileri" sub="İlanınızın bulunduğu parseli (proje) ve bloğu seçin." />
                      <div className="iv-row iv-row-3">
                        <Field label="İl">
                          <input className="iv-input" value="İstanbul" readOnly />
                        </Field>
                        <Field label="İlçe">
                          <input className="iv-input" value="Kadıköy" readOnly />
                        </Field>
                        <Field label="Mahalle">
                          <input className="iv-input" value="Fikirtepe" readOnly />
                        </Field>
                      </div>
                      <div className="iv-row iv-row-2">
                        <Field label="Parsel / Proje" required error={errors.etap}>
                          <SelectDropdown
                            value={f.etap}
                            options={PARCELS.map((p) => ({ value: p.no, label: `${p.no}. Parsel – ${p.name}` }))}
                            onChange={(v) => {
                              set("etap", v);
                              // parsel değişince o parselde olmayan blok sıfırlanır
                              if (f.blok && !findParcel(v)?.blocks.includes(f.blok)) set("blok", null);
                            }}
                            placeholder="Parsel seçin"
                            ariaLabel="Parsel"
                          />
                        </Field>
                        <Field label="Blok" required error={errors.blok}>
                          <SelectDropdown
                            value={f.blok}
                            options={(findParcel(f.etap)?.blocks ?? []).map((b) => ({ value: b, label: `${b} Blok` }))}
                            onChange={(v) => set("blok", v)}
                            placeholder={f.etap ? "Blok seçin" : "Önce parsel seçin"}
                            ariaLabel="Blok"
                          />
                        </Field>
                      </div>
                      <Field label="Açık Adres">
                        <textarea className="iv-input iv-textarea" rows={2} placeholder="Sokak, kapı ve daire numarası (yalnızca ilgilenenlerle paylaşılır)" value={f.adres} onChange={(e) => set("adres", e.target.value)} />
                      </Field>
                      <div className="iv-map">
                        <iframe title="Konum önizlemesi" src={`https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat.toFixed(5)},${lon.toFixed(5)}`} loading="lazy" />
                      </div>
                    </>
                  )}

                  {/* ---------- 3. Detay ve Özellikler ---------- */}
                  {step === 2 && (
                    <>
                      <CardHead icon="sliders" title="Detay ve Özellikler" sub="Başlık, açıklama ve konutun özellikleri." />
                      <Field label="İlan Başlığı" required error={errors.baslik}>
                        <input className="iv-input" maxLength={70} placeholder="Örn: Fikirtepe 6. Parsel Kuzu, Eşyalı 2+1 Daire" value={f.baslik} onChange={(e) => set("baslik", e.target.value)} />
                      </Field>
                      <Field label="Açıklama" required error={errors.aciklama}>
                        <textarea className="iv-input iv-textarea" rows={4} maxLength={2000} placeholder="Dairenin konumunu, manzarasını, site olanaklarını ve ulaşımı anlatın." value={f.aciklama} onChange={(e) => set("aciklama", e.target.value)} />
                        <small className="iv-count">{f.aciklama.length} / 2000</small>
                      </Field>
                      <div className="iv-row iv-row-6">
                        <Field label="Bina Yaşı">
                          <input className="iv-input" inputMode="numeric" placeholder="0" value={f.binaYasi} onChange={(e) => set("binaYasi", digits(e.target.value).slice(0, 3))} />
                        </Field>
                        <Field label="Bulunduğu Kat">
                          <input className="iv-input" inputMode="numeric" placeholder="8" value={f.kat} onChange={(e) => set("kat", digits(e.target.value).slice(0, 3))} />
                        </Field>
                        <Field label="Toplam Kat">
                          <input className="iv-input" inputMode="numeric" placeholder="18" value={f.toplamKat} onChange={(e) => set("toplamKat", digits(e.target.value).slice(0, 3))} />
                        </Field>
                        <Field label="Banyo">
                          <SelectDropdown value={f.banyo} options={opts(["1", "2", "3", "4+"])} onChange={(v) => set("banyo", v)} ariaLabel="Banyo sayısı" />
                        </Field>
                        <Field label="Isınma" className="iv-span2">
                          <SelectDropdown value={f.isinma} options={opts(ISINMA)} onChange={(v) => set("isinma", v)} ariaLabel="Isınma" />
                        </Field>
                      </div>
                      <FeaturePicker
                        esya={f.esya}
                        onEsya={(v) => set("esya", v)}
                        selected={f.ozellikler}
                        onChange={(v) => set("ozellikler", v)}
                      />
                    </>
                  )}

                  {/* ---------- 4. Medya ---------- */}
                  {step === 3 && (
                    <>
                      <CardHead icon="images" title="Medya" sub="Fotoğraf ekleyin; ilk fotoğraf kapak olur." />
                      <div
                        className={`iv-drop${errors.photos ? " has-error" : ""}`}
                        onDragOver={(e) => e.preventDefault()}
                        onDrop={(e) => {
                          e.preventDefault();
                          addPhotos(e.dataTransfer.files);
                        }}
                      >
                        <Icon name="images" className="gold-icon iv-drop-icon" />
                        <strong>Fotoğrafları buraya sürükleyin</strong>
                        <span>veya</span>
                        <button type="button" className="iv-btn-white small" onClick={() => fileRef.current?.click()}>
                          Bilgisayardan Seç
                        </button>
                        <small>JPG veya PNG · en fazla 30 fotoğraf</small>
                        <input ref={fileRef} type="file" accept="image/*" multiple hidden onChange={(e) => (addPhotos(e.target.files), (e.target.value = ""))} />
                      </div>
                      {errors.photos && <small className="iv-error">{errors.photos}</small>}
                      {photos.length > 0 && (
                        <ul className="iv-photos">
                          {photos.map((p, i) => (
                            <li key={p.url}>
                              <img src={p.url} alt={p.name} />
                              {i === 0 ? (
                                <span className="iv-cover">Kapak</span>
                              ) : (
                                <button type="button" className="iv-cover-btn" onClick={() => makeCover(i)}>
                                  Kapak yap
                                </button>
                              )}
                              <button type="button" className="iv-photo-x" aria-label="Fotoğrafı kaldır" onClick={() => removePhoto(i)}>
                                ×
                              </button>
                            </li>
                          ))}
                        </ul>
                      )}
                      <Field label="Video Bağlantısı" error={errors.video}>
                        <input className="iv-input" placeholder="https://youtube.com/…" value={f.video} onChange={(e) => set("video", e.target.value.trim())} />
                      </Field>
                    </>
                  )}

                  {/* ---------- 5. Önizleme ve Yayın ---------- */}
                  {step === 4 && (
                    <>
                      <CardHead icon="publish" title="Önizleme ve Yayın" sub="Bilgileri kontrol edin ve yayın tipini seçin." />
                      <div className="iv-preview">
                        <div className="iv-preview-photo">
                          {photos[0] ? <img src={photos[0].url} alt="Kapak fotoğrafı" /> : <Icon name="images" className="gold-icon" />}
                          <span>{photos.length} fotoğraf</span>
                        </div>
                        <div className="iv-preview-info">
                          <strong className="iv-preview-price">
                            {f.fiyat || "—"} {f.fiyatPara}
                            {f.durum === "Kiralık" && <span> / ay</span>}
                          </strong>
                          <h3>{title}</h3>
                          <p>
                            <Icon name="pinLine" size={14} className="gold-icon" /> Kadıköy, Fikirtepe
                            {f.etap ? ` · ${f.etap}. Parsel ${findParcel(f.etap)?.name ?? ""}` : ""}
                            {f.blok ? ` / ${f.blok} Blok` : ""}
                          </p>
                          <dl>
                            <div><dt>Tür</dt><dd>{TURLER.find((t) => t.id === f.tur)?.label} · {f.tip}</dd></div>
                            <div><dt>Oda</dt><dd>{f.oda ?? "—"}</dd></div>
                            <div><dt>Alan</dt><dd>{f.brut ? `${f.brut} m²` : "—"}{f.net ? ` (net ${f.net} m²)` : ""}</dd></div>
                            <div><dt>Aidat</dt><dd>{f.aidat ? `${f.aidat} ${f.aidatPara}` : "—"}</dd></div>
                            <div><dt>Eşya</dt><dd>{f.esya}</dd></div>
                            <div><dt>Özellik</dt><dd>{f.ozellikler.length ? f.ozellikler.length + " özellik" : "—"}</dd></div>
                          </dl>
                          {f.ozellikler.length > 0 && (
                            <ul className="iv-pv-feats">
                              {f.ozellikler.map((id) => {
                                const ft = featureById(id);
                                return (
                                  <li key={id}>
                                    <Icon name={ft?.icon ?? "check"} size={15} className="gold-icon" />
                                    {ft?.label ?? id.replace(/^ozel:/, "")}
                                  </li>
                                );
                              })}
                            </ul>
                          )}
                        </div>
                      </div>

                      <div className="iv-plans" role="radiogroup" aria-label="Yayın tipi">
                        <button type="button" role="radio" aria-checked={f.plan === "normal"} className={`iv-plan${f.plan === "normal" ? " on" : ""}`} onClick={() => set("plan", "normal")}>
                          <span className="iv-plan-radio" />
                          <span>
                            <strong>Normal İlan</strong>
                            <small>Listelerde tarih sırasıyla görünür.</small>
                          </span>
                          <em className="free">Ücretsiz</em>
                        </button>
                        <button type="button" role="radio" aria-checked={f.plan === "one-cikan"} className={`iv-plan${f.plan === "one-cikan" ? " on" : ""}`} onClick={() => set("plan", "one-cikan")}>
                          <span className="iv-plan-radio" />
                          <span>
                            <strong>
                              <Icon name="starFilled" size={15} className="gold-icon" /> Öne Çıkan İlan
                            </strong>
                            <small>Listelerin en üstünde, “Öne Çıkan” rozetiyle.</small>
                          </span>
                          <em>Ücretli</em>
                        </button>
                      </div>

                      <label className={`iv-agree${errors.onay ? " has-error" : ""}`}>
                        <input type="checkbox" checked={f.onay} onChange={(e) => set("onay", e.target.checked)} />
                        <span>
                          Bilgilerin doğru olduğunu ve <a href="/yasal/ilan-yayinlama-kurallari" target="_blank" rel="noopener">İlan Yayınlama Kuralları</a>’nı kabul ettiğimi onaylıyorum.
                        </span>
                      </label>
                      {errors.onay && <small className="iv-error">{errors.onay}</small>}
                    </>
                  )}
                </div>

                {/* ---------- İpuçları ---------- */}
                <aside className="iv-tips">
                  <h3>
                    <Icon name="bulb" className="gold-icon iv-tips-icon" /> Doğru İlan İçin İpuçları
                  </h3>
                  <ul>
                    {TIPS[step].map((t) => (
                      <li key={t}>
                        <span className="iv-greencheck">
                          <Icon name="check" size={13} />
                        </span>
                        {t}
                      </li>
                    ))}
                  </ul>
                </aside>
              </div>

              {pubErr && (
                <p className="iv-error iv-puberr" role="alert">
                  {pubErr}
                </p>
              )}
              <div className="iv-actions">
                <button type="button" className="iv-btn-white" onClick={saveDraft}>
                  <Icon name="save" size={22} /> Taslak Olarak Kaydet
                </button>
                <div className="iv-actions-right">
                  {step > 0 && (
                    <button type="button" className="iv-back" onClick={() => (setStep(step - 1), setErrors({}))}>
                      <Icon name="chevronThin" size={13} rotate={90} /> Geri
                    </button>
                  )}
                  <button type="button" className="iv-btn-gold" onClick={next} disabled={busy} aria-busy={busy}>
                    {busy ? "Yayınlanıyor…" : step === 4 ? "İlanı Yayınla" : "Devam Et"} <Icon name="arrowRight" size={24} />
                  </button>
                </div>
              </div>
            </>
          )}
        </section>
      </div>

      {toast && (
        <div className="iv-toast" role="status">
          <Icon name="check" size={16} /> {toast}
        </div>
      )}
    </div>
  );
}
