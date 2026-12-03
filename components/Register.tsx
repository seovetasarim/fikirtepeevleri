"use client";

import { useEffect, useRef, useState } from "react";
import Icon, { type IconName } from "@/components/Icon";
import { AuthBrand, AuthInput, GoldCheck, PasswordInput } from "@/components/AuthBits";
import { isEmail } from "@/lib/session";
import { authError, refreshVerified, registerAccount, resendVerification, useAuth } from "@/lib/auth";
import { uploadMemberDoc } from "@/lib/uploads";
import { auth } from "@/lib/firebase";
import CodeVerify from "@/components/CodeVerify";
import { EMAIL_CODE, requestCode, verifyCode } from "@/lib/emailCode";
import type { AccountType } from "@/lib/profileModel";

type Kind = AccountType;

const KINDS: { id: Kind; title: string; desc: string; icon: IconName }[] = [
  { id: "bireysel", title: "Bireysel Hesap", desc: "Kişisel kullanım için ilan verin ve yönetin.", icon: "user2" },
  { id: "ofis", title: "Emlak Ofisi Hesabı", desc: "Yetkili emlak ofisi olarak kurumsal ilanlar yayınlayın.", icon: "office" },
  { id: "kurumsal", title: "Kurumsal / Firma Hesabı", desc: "Şirket, yapı firması veya yatırımcı hesabı oluşturun.", icon: "projects" },
];

const STEPS = ["Hesap Bilgileri", "Belgeler", "E-posta Onayı", "Tamamla"];

type Doc = { id: string; title: string; required: boolean };
const DOCS: Record<Kind, Doc[]> = {
  bireysel: [{ id: "kimlik", title: "Kimlik Belgesi (ön yüz)", required: false }],
  ofis: [
    { id: "vergi", title: "Vergi Levhası", required: true },
    { id: "sicil", title: "Ticaret Sicil Gazetesi veya Faaliyet Belgesi", required: true },
    { id: "yetki", title: "Yetki Belgesi (İmza Sirküleri / Vekalet)", required: true },
    { id: "ruhsat", title: "Ofis Ruhsatı (Varsa)", required: false },
  ],
  kurumsal: [
    { id: "vergi", title: "Vergi Levhası", required: true },
    { id: "sicil", title: "Ticaret Sicil Gazetesi veya Faaliyet Belgesi", required: true },
    { id: "yetki", title: "Yetki Belgesi (İmza Sirküleri / Vekalet)", required: true },
  ],
};

const MAX_MB = 10;
const OK_TYPES = ["application/pdf", "image/jpeg", "image/png"];

const digits = (s: string) => s.replace(/\D/g, "");
const fmtPhone = (s: string) => {
  const d = digits(s).replace(/^0/, "").slice(0, 10);
  return [d.slice(0, 3), d.slice(3, 6), d.slice(6, 8), d.slice(8, 10)].filter(Boolean).join(" ");
};

export default function Register() {
  const [step, setStep] = useState(0);
  const [kind, setKind] = useState<Kind>("ofis");
  const [f, setF] = useState({ company: "", tax: "", name: "", email: "", phone: "", pw: "", terms: false });
  const [files, setFiles] = useState<Record<string, File>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [timer, setTimer] = useState(0);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState("");
  const cardRef = useRef<HTMLDivElement>(null);
  const { user, ready } = useAuth();
  const startedRef = useRef(false);
  useEffect(() => {
    if (ready && user?.emailVerified && !startedRef.current) window.location.replace("/profil");
  }, [ready, user]);

  const corp = kind !== "bireysel";
  const set = (k: keyof typeof f, v: string | boolean) => {
    setF((p) => ({ ...p, [k]: v }));
    setErrors((e) => {
      if (!e[k]) return e;
      const n = { ...e };
      delete n[k];
      return n;
    });
  };

  useEffect(() => {
    if (timer <= 0) return;
    const t = setTimeout(() => setTimer(timer - 1), 1000);
    return () => clearTimeout(t);
  }, [timer]);

  const validate = (s: number) => {
    const e: Record<string, string> = {};
    if (s === 0) {
      if (corp && f.company.trim().length < 2) e.company = kind === "ofis" ? "Ofis adını girin." : "Firma adını girin.";
      if (corp && ![10, 11].includes(digits(f.tax).length)) e.tax = "10 haneli vergi no veya 11 haneli T.C. kimlik no girin.";
      if (f.name.trim().split(/\s+/).length < 2) e.name = "Ad ve soyadınızı girin.";
      if (!isEmail(f.email)) e.email = "Geçerli bir e-posta adresi girin.";
      if (!/^5\d{9}$/.test(digits(f.phone))) e.phone = "5 ile başlayan 10 haneli cep numaranızı girin.";
      if (f.pw.length < 8 || !/[A-Za-zÇĞİÖŞÜçğıöşü]/.test(f.pw) || !/\d/.test(f.pw)) e.pw = "En az 8 karakter; harf ve rakam içermeli.";
      if (!f.terms) e.terms = "Devam etmek için koşulları kabul edin.";
    }
    return e;
  };

  const top = () => cardRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });

  const goNext = async () => {
    const e = validate(step);
    setErrors(e);
    if (Object.keys(e).length) {
      setTimeout(() => document.querySelector(".has-error, .au-error")?.scrollIntoView({ behavior: "smooth", block: "center" }), 30);
      return;
    }
    setNote("");
    if (step === 0) {
      startedRef.current = true;
      setBusy(true);
      try {
        await registerAccount({ type: kind, name: f.name, company: corp ? f.company : undefined, taxNo: corp ? f.tax : undefined, email: f.email, phone: "+90 " + fmtPhone(f.phone), password: f.pw });
        setTimer(60);
        setStep(1);
        top();
      } catch (err) {
        const msg = authError(err);
        setErrors(/e-posta/i.test(msg) ? { email: msg } : /şifre/i.test(msg) ? { pw: msg } : { form: msg });
      } finally {
        setBusy(false);
      }
      return;
    }
    if (step === 1) {
      const picked = Object.entries(files);
      const me = auth.currentUser ?? user;
      if (picked.length && me) {
        setBusy(true);
        let failed = 0;
        for (const [id, file] of picked) {
          try {
            await uploadMemberDoc(me.uid, id, file);
          } catch {
            failed++;
          }
        }
        setBusy(false);
        if (failed) setNote("Belge yükleme şu an kullanılamıyor. Hesabınız oluşturuldu; belgelerinizi daha sonra profilinizden yükleyebilirsiniz.");
      }
      setStep(2);
      top();
      if (EMAIL_CODE) requestCode("kayit").catch((err) => setErrors({ code: (err as Error).message }));
      return;
    }
    if (step === 2) {
      setBusy(true);
      try {
        const ok = await refreshVerified();
        if (!ok) {
          setErrors({ code: "E-posta adresiniz henüz doğrulanmadı. Gelen kutunuzdaki (ve spam klasöründeki) bağlantıya tıklayın, sonra tekrar deneyin." });
          return;
        }
        setStep(3);
        top();
      } finally {
        setBusy(false);
      }
    }
  };

  const resend = async () => {
    try {
      await resendVerification();
      setTimer(60);
      setNote("Doğrulama bağlantısı tekrar gönderildi.");
    } catch (err) {
      setErrors({ code: authError(err) });
    }
  };

  const pickFile = (id: string, file: File | undefined) => {
    if (!file) return;
    if (!OK_TYPES.includes(file.type)) {
      setErrors((e) => ({ ...e, [`doc-${id}`]: "Yalnızca PDF, JPG veya PNG yükleyebilirsiniz." }));
      return;
    }
    if (file.size > MAX_MB * 1024 * 1024) {
      setErrors((e) => ({ ...e, [`doc-${id}`]: `Dosya en fazla ${MAX_MB} MB olabilir.` }));
      return;
    }
    setFiles((p) => ({ ...p, [id]: file }));
    setErrors((e) => {
      const n = { ...e };
      delete n[`doc-${id}`];
      return n;
    });
  };

  return (
    <div className="au-reg">
      <header className="au-reg-top">
        <AuthBrand light />
        <div className="au-reg-login">
          <span>Zaten hesabınız var mı?</span>
          <a href="/giris" className="au-btn-navy">
            <Icon name="user2" size={22} /> Giriş Yap
          </a>
        </div>
      </header>

      <div className="au-reg-grid">
        {/* sol tanıtım */}
        <aside className="au-reg-promo">
          <h1>
            Hemen
            <br />
            Üyelik Oluştur
          </h1>
          <p>
            <em>İlan</em> verin, portföyünüzü yönetin, daha fazla alıcıya ulaşın.
          </p>
          <img src="/detail/sim-swoosh.png" alt="" className="au-swoosh" />
          <ul className="au-reg-feats">
            <li>
              <Icon name="megaphone" className="gold-icon" />
              <span>
                <strong>Kolay İlan Yönetimi</strong>
                İlanlarınızı hızlıca ekleyin ve yönetin.
              </span>
            </li>
            <li>
              <Icon name="barChart" className="gold-icon" />
              <span>
                <strong>Daha Fazla Görünürlük</strong>
                Binlerce potansiyel müşteriye ulaşın.
              </span>
            </li>
            <li>
              <Icon name="shieldOk" className="gold-icon" />
              <span>
                <strong>Güvenli ve Onaylı Hesap</strong>
                Yetkilendirilmiş emlak ofisleri ile güvenli ticaret.
              </span>
            </li>
            <li>
              <Icon name="headset" className="gold-icon" />
              <span>
                <strong>Profesyonel Destek</strong>
                Tüm süreçte yanınızdayız.
              </span>
            </li>
          </ul>
        </aside>

        {/* form kartı */}
        <section className="au-reg-card" ref={cardRef} aria-label="Üyelik formu">
          <ol className="au-steps">
            {STEPS.map((s, i) => (
              <li key={s} className={i === step ? "on" : i < step ? "done" : ""}>
                <span className="au-step-dot">{i < step ? <Icon name="check" size={16} /> : i + 1}</span>
                <span className="au-step-label">{s}</span>
              </li>
            ))}
          </ol>

          {/* ---------- 1. Hesap türü + temel bilgiler ---------- */}
          {step === 0 && (
            <div className="au-pane" key="s0">
              <div className="au-pane-head">
                <Icon name="user2" className="gold-icon au-pane-icon" />
                <div>
                  <h2>Hesap Türünü Seçin</h2>
                  <p>Size uygun hesap türünü seçerek kayıt işlemine başlayın.</p>
                </div>
              </div>
              <div className="au-kinds" role="radiogroup" aria-label="Hesap türü">
                {KINDS.map((k) => (
                  <button
                    key={k.id}
                    type="button"
                    role="radio"
                    aria-checked={kind === k.id}
                    className={`au-kind${kind === k.id ? " on" : ""}`}
                    onClick={() => (setKind(k.id), setErrors({}))}
                  >
                    {kind === k.id && <span className="iv-type-check" aria-hidden="true" />}
                    <Icon name={k.icon} className="gold-icon au-kind-icon" />
                    <strong>{k.title}</strong>
                    <small>{k.desc}</small>
                  </button>
                ))}
              </div>

              <div className="au-sub-card">
                <h3>
                  <Icon name="office" className="gold-icon" /> Temel Bilgiler
                </h3>
                <div className="au-form-grid">
                  {corp && (
                    <label className="au-field">
                      <span>
                        {kind === "ofis" ? "Ofis Adı" : "Firma Adı"} <b>*</b>
                      </span>
                      <AuthInput icon="office" placeholder={kind === "ofis" ? "Örn: Fikirtepe Emlak Ofisi" : "Örn: Fikirtepe Yapı A.Ş."} value={f.company} error={errors.company} onChange={(e) => set("company", e.target.value)} />
                    </label>
                  )}
                  {corp && (
                    <label className="au-field">
                      <span>
                        Vergi Numarası / T.C. <b>*</b>
                      </span>
                      <AuthInput icon="idCard" inputMode="numeric" placeholder="Vergi numarası girin" value={f.tax} error={errors.tax} onChange={(e) => set("tax", digits(e.target.value).slice(0, 11))} />
                    </label>
                  )}
                  <label className="au-field">
                    <span>
                      {corp ? "Yetkili Kişi (Ad Soyad)" : "Ad Soyad"} <b>*</b>
                    </span>
                    <AuthInput icon="user2" autoComplete="name" placeholder="Adınız ve soyadınız" value={f.name} error={errors.name} onChange={(e) => set("name", e.target.value)} />
                  </label>
                  <label className="au-field">
                    <span>
                      E-posta Adresi <b>*</b>
                    </span>
                    <AuthInput icon="envelope" type="email" autoComplete="email" placeholder="E-posta adresiniz" value={f.email} error={errors.email} onChange={(e) => set("email", e.target.value)} />
                  </label>
                  <label className="au-field">
                    <span>
                      Telefon Numarası <b>*</b>
                    </span>
                    <div className={`au-phone${errors.phone ? " has-error" : ""}`}>
                      <span className="au-cc">
                        <span className="au-flag" aria-hidden="true" /> +90
                      </span>
                      <input inputMode="tel" autoComplete="tel-national" placeholder="5XX XXX XX XX" value={fmtPhone(f.phone)} onChange={(e) => set("phone", digits(e.target.value).replace(/^(90|0)(?=5)/, "").slice(0, 10))} aria-label="Cep telefonu" />
                      {errors.phone && <small className="au-error">{errors.phone}</small>}
                    </div>
                  </label>
                  <label className="au-field">
                    <span>
                      Şifre <b>*</b>
                    </span>
                    <PasswordInput autoComplete="new-password" placeholder="En az 8 karakter" value={f.pw} error={errors.pw} onChange={(e) => set("pw", e.target.value)} />
                  </label>
                </div>
                <GoldCheck checked={f.terms} onChange={(v) => set("terms", v)} error={!!errors.terms}>
                  <a href="/yasal/kullanim-kosullari" target="_blank" rel="noopener" className="au-ulink">Kullanım Koşulları</a> ve <a href="/yasal/gizlilik-politikasi" target="_blank" rel="noopener" className="au-ulink">Gizlilik Politikası</a>’nı okudum, kabul ediyorum.
                </GoldCheck>
                {errors.terms && <small className="au-error static">{errors.terms}</small>}
              </div>
            </div>
          )}

          {/* ---------- 2. Belgeler ---------- */}
          {step === 1 && (
            <div className="au-pane" key="s1">
              <div className="au-pane-head">
                <Icon name="shieldOk" className="gold-icon au-pane-icon" />
                <div>
                  <h2>{corp ? "Kurumsal Doğrulama" : "Kimlik Doğrulama"}</h2>
                  <p>
                    {corp
                      ? `${kind === "ofis" ? "Emlak ofisi" : "Firma"} hesabınızın “Onaylı” rozeti alabilmesi için aşağıdaki belgeleri yükleyin. Bu adımı atlayıp belgeleri daha sonra profilinizden de yükleyebilirsiniz.`
                      : "İsteğe bağlı: kimliğinizi doğrulayarak “Onaylı Üye” rozeti alın. Bu adımı atlayabilirsiniz."}
                  </p>
                </div>
              </div>
              <ul className="au-docs">
                {DOCS[kind].map((d) => {
                  const file = files[d.id];
                  const err = errors[`doc-${d.id}`];
                  return (
                    <li key={d.id} className={`au-doc${file ? " ok" : ""}${err ? " has-error" : ""}`}>
                      <Icon name="document" className="au-doc-icon" />
                      <span className="au-doc-text">
                        <strong>
                          {d.title} {d.required && <b>*</b>}
                        </strong>
                        <small>{file ? `${file.name} · ${(file.size / 1024 / 1024).toFixed(1)} MB` : `PDF, JPG, PNG (Maks. ${MAX_MB} MB)`}</small>
                        {err && <small className="au-error static">{err}</small>}
                      </span>
                      <label className="au-upload" aria-label={`${d.title} yükle`}>
                        <input type="file" accept=".pdf,.jpg,.jpeg,.png" onChange={(e) => (pickFile(d.id, e.target.files?.[0]), (e.target.value = ""))} />
                        <Icon name={file ? "check" : "cloudUpload"} size={26} />
                      </label>
                    </li>
                  );
                })}
              </ul>
              <div className="au-why">
                <Icon name="info" className="gold-icon au-why-icon" />
                <div>
                  <strong>{corp ? "Neden Evrak Yüklemeliyim?" : "Neden Kimlik Doğrulaması?"}</strong>
                  <p>
                    {corp
                      ? "Kurumsal hesapların güvenilirliğini sağlamak, ilan kalitesini artırmak ve kullanıcılarımıza daha güvenli bir platform sunmak için doğrulama yapılmaktadır."
                      : "Onaylı üyelerin ilanları daha çok güven verir ve daha fazla ilgi görür. Belgeleriniz yalnızca doğrulama için kullanılır."}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* ---------- 3. E-posta onayı ---------- */}
          {step === 2 && EMAIL_CODE && (
            <div className="au-pane" key="s2c">
              {errors.code && <small className="au-error static center">{errors.code}</small>}
              <CodeVerify
                embedded
                email={f.email.trim()}
                purpose="kayit"
                onVerify={async (code) => {
                  await verifyCode("kayit", code);
                  setTimeout(() => {
                    setStep(3);
                    top();
                  }, 700);
                }}
                onResend={async () => {
                  await requestCode("kayit");
                }}
              />
            </div>
          )}
          {step === 2 && !EMAIL_CODE && (
            <div className="au-pane au-verify" key="s2">
              <div className="au-pane-head">
                <Icon name="envelope" className="gold-icon au-pane-icon" />
                <div>
                  <h2>E-posta Adresinizi Onaylayın</h2>
                  <p>
                    <strong>{f.email.trim()}</strong> adresine bir doğrulama bağlantısı gönderdik. Bağlantıya tıkladıktan sonra aşağıdaki butona basın.
                  </p>
                </div>
              </div>
              <ul className="au-mailsteps">
                <li>
                  <b>1</b> E-posta kutunuzu açın (gelmediyse <em>Spam / Gereksiz</em> klasörüne bakın).
                </li>
                <li>
                  <b>2</b> “Fikirtepe Evleri” konulu e-postadaki bağlantıya tıklayın.
                </li>
                <li>
                  <b>3</b> Bu sayfaya dönüp “E-postamı Onayladım” butonuna basın.
                </li>
              </ul>
              {errors.code && <small className="au-error static center">{errors.code}</small>}
              <p className="au-resend">
                E-posta gelmedi mi?{" "}
                {timer > 0 ? (
                  <span>{timer} sn sonra tekrar gönderebilirsiniz</span>
                ) : (
                  <button type="button" className="au-link" onClick={resend}>
                    Bağlantıyı tekrar gönder
                  </button>
                )}
              </p>
            </div>
          )}

          {/* ---------- 4. Tamamla ---------- */}
          {step === 3 && (
            <div className="au-pane au-done" key="s3">
              <img src="/profil/shield.png" alt="" className="au-done-shield" />
              <h2>Üyeliğiniz oluşturuldu!</h2>
              <p>
                Hoş geldiniz, <strong>{f.name.trim().split(/\s+/)[0]}</strong>. E-posta adresiniz doğrulandı.{" "}
                {corp
                  ? "Artık ilan verebilirsiniz. Yüklediğiniz belgeler incelendikten sonra ofisinize “Onaylı” rozeti eklenir."
                  : "Artık ilan verebilir, favorilerinizi ve aramalarınızı kaydedebilirsiniz."}
              </p>
              <div className="au-done-actions">
                <a href="/profil" className="au-btn-light">
                  <Icon name="user2" size={22} /> Profilime Git
                </a>
                <a href="/ilan-ver" className="au-btn-gold small">
                  <Icon name="plus" size={22} /> İlan Ver
                </a>
              </div>
            </div>
          )}

          {note && <p className="au-note" role="status">{note}</p>}
          {errors.form && <small className="au-error static center">{errors.form}</small>}
          {step < 3 && !(EMAIL_CODE && step === 2) && (
            <div className="au-actions">
              <button type="button" className="au-btn-light" disabled={step > 0} onClick={() => step === 0 && (window.location.href = "/")}>
                <Icon name="arrowLeft" size={24} /> Geri Dön
              </button>
              <button type="button" className="au-btn-gold" onClick={goNext} disabled={busy} aria-busy={busy}>
                {busy ? "Lütfen bekleyin…" : step === 0 ? "Hesabı Oluştur" : step === 1 && Object.keys(files).length === 0 ? "Atla ve Devam Et" : step === 2 ? "E-postamı Onayladım" : "Devam Et"}
                <Icon name="arrowRight" size={26} />
              </button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
