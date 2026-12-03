"use client";

import { useEffect, useRef, useState } from "react";
import CodeVerify from "@/components/CodeVerify";
import { EMAIL_CODE, requestCode, verifyCode, type CodePurpose } from "@/lib/emailCode";
import Icon from "@/components/Icon";
import { AuthBrand, AuthInput, GoldCheck, GoogleG, PasswordInput } from "@/components/AuthBits";
import { isEmail, nextPath } from "@/lib/session";
import { authError, login, resendVerification, resetPassword, logout } from "@/lib/auth";
import { googleLogin } from "@/lib/googleAuth";
import { useAuth } from "@/lib/auth";

const REMEMBER_KEY = "fe-hatirla";

export default function Login() {
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [remember, setRemember] = useState(true);
  const [errors, setErrors] = useState<{ email?: string; pw?: string }>({});
  const [forgot, setForgot] = useState(false);
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [formErr, setFormErr] = useState("");
  const [unverified, setUnverified] = useState(false);
  const { user: me, pending, ready } = useAuth();
  const [codeFor, setCodeFor] = useState<CodePurpose | null>(null);
  const flowRef = useRef(false);
  useEffect(() => {
    if (ready && me?.emailVerified && !busy && !codeFor) window.location.replace(nextPath());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, me]);
  // önceki ziyaretten kalan, kodu girilmemiş oturumu kapat (temiz giriş)
  useEffect(() => {
    if (ready && pending && !flowRef.current) logout();
  }, [ready, pending]);

  /** şifre / Google girişinden sonra e-posta kodu adımı */
  const afterLogin = async (verified: boolean) => {
    if (!EMAIL_CODE) return false;
    const purpose: CodePurpose = verified ? "giris" : "kayit";
    const r = await requestCode(purpose);
    if (r.trusted) return false;
    setCodeFor(purpose);
    return true;
  };

  useEffect(() => {
    try {
      const saved = localStorage.getItem(REMEMBER_KEY);
      if (saved) setEmail(saved);
    } catch {}
    if (new URLSearchParams(window.location.search).get("dogrulandi")) setToast("E-posta adresiniz doğrulandı. Şimdi giriş yapabilirsiniz.");
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(t);
  }, [toast]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const er: typeof errors = {};
    if (!isEmail(email)) er.email = "Geçerli bir e-posta adresi girin.";
    if (!forgot && pw.length < 6) er.pw = "Şifrenizi girin.";
    setErrors(er);
    setFormErr("");
    if (Object.keys(er).length) return;

    setBusy(true);
    try {
      if (forgot) {
        await resetPassword(email);
        setSent(true);
        return;
      }
      try {
        if (remember) localStorage.setItem(REMEMBER_KEY, email.trim());
        else localStorage.removeItem(REMEMBER_KEY);
      } catch {}
      flowRef.current = true;
      const u = await login(email, pw);
      if (await afterLogin(u.emailVerified)) return;
      if (!u.emailVerified) {
        setUnverified(true);
        return;
      }
      window.location.href = nextPath();
    } catch (err) {
      // şifre sıfırlamada hesabın var olup olmadığını belli etme
      if (forgot && (err as { code?: string })?.code === "auth/user-not-found") setSent(true);
      else setFormErr((err as { code?: string })?.code ? authError(err) : (err as Error)?.message || authError(err));
    } finally {
      setBusy(false);
    }
  };

  const google = async () => {
    setFormErr("");
    try {
      flowRef.current = true;
      await googleLogin();
      if (await afterLogin(true)) return;
      window.location.href = nextPath();
    } catch (err) {
      const c = (err as { code?: string })?.code;
      if (c !== "auth/popup-closed-by-user" && c !== "auth/cancelled-popup-request") setFormErr(authError(err));
    }
  };

  const resend = async () => {
    try {
      await resendVerification();
      setToast("Doğrulama bağlantısı tekrar gönderildi.");
    } catch (err) {
      setFormErr(authError(err));
    }
  };

  if (codeFor)
    return (
      <CodeVerify
        email={pending?.email ?? me?.email ?? email}
        purpose={codeFor}
        showRemember={codeFor === "giris"}
        onVerify={async (code, rem) => {
          await verifyCode(codeFor, code, rem);
          setTimeout(() => (window.location.href = nextPath()), 700);
        }}
        onResend={async () => {
          await requestCode(codeFor);
        }}
        onChangeEmail={() => {
          flowRef.current = false;
          logout().then(() => setCodeFor(null));
        }}
      />
    );

  return (
    <div className="au-login">
      {/* sol: fotoğraf + başlık */}
      <section className="au-login-hero" aria-label="Fikirtepe Evleri">
        <div className="au-login-copy">
          <h1>
            Hayalinizdeki
            <br />
            Gayrimenkule
            <br />
            Bir Adım Daha Yakın
          </h1>
          <span className="au-rule" />
          <p>
            Kiralık, satılık ve proje ilanlarıyla
            <br />
            doğru gayrimenkule kolayca ulaşın.
          </p>
          <ul className="au-feats">
            <li>
              <Icon name="home" className="gold-icon" /> Geniş İlan Ağı
            </li>
            <li>
              <Icon name="shieldOk" className="gold-icon" /> Güvenli İşlem
            </li>
            <li>
              <Icon name="users" className="gold-icon" /> Doğrulanmış İlanlar
            </li>
          </ul>
        </div>
      </section>

      {/* sağ: form kartı */}
      <section className="au-login-side">
        <form className="au-card" onSubmit={submit} noValidate>
          <AuthBrand />
          <h2 className="au-title">{forgot ? "Şifre Sıfırlama" : "Hoş Geldiniz"}</h2>
          <p className="au-sub">
            {forgot
              ? "Hesabınıza ait e-posta adresini girin, şifre sıfırlama bağlantısını gönderelim."
              : "Hesabınıza giriş yaparak ilanlarınızı yönetebilir, favorilerinizi takip edebilirsiniz."}
          </p>

          {unverified ? (
            <div className="au-sent warn" role="alert">
              <Icon name="envelope" size={26} className="gold-icon" />
              <span>
                <strong>E-posta adresiniz henüz doğrulanmadı.</strong> {email} adresine gönderdiğimiz bağlantıya tıklayıp tekrar giriş yapın.{" "}
                <button type="button" className="au-link" onClick={resend}>
                  Bağlantıyı tekrar gönder
                </button>
                {" · "}
                <button type="button" className="au-link" onClick={() => (logout(), setUnverified(false))}>
                  Başka hesapla gir
                </button>
              </span>
            </div>
          ) : sent ? (
            <div className="au-sent">
              <Icon name="envelope" size={26} className="gold-icon" />
              <span>
                <strong>{email}</strong> adresine sıfırlama bağlantısı gönderildi. Gelen kutunuzu (ve gereksiz klasörünü) kontrol edin.
              </span>
            </div>
          ) : (
            <>
              <AuthInput
                icon="envelope"
                type="email"
                autoComplete="email"
                placeholder="E-posta adresiniz"
                aria-label="E-posta adresi"
                value={email}
                error={errors.email}
                onChange={(e) => (setEmail(e.target.value), setErrors((x) => ({ ...x, email: undefined })))}
              />
              {!forgot && (
                <PasswordInput
                  autoComplete="current-password"
                  placeholder="Şifreniz"
                  aria-label="Şifre"
                  value={pw}
                  error={errors.pw}
                  onChange={(e) => (setPw(e.target.value), setErrors((x) => ({ ...x, pw: undefined })))}
                />
              )}
            </>
          )}

          {!forgot && (
            <div className="au-row">
              <GoldCheck checked={remember} onChange={setRemember}>
                Beni hatırla
              </GoldCheck>
              <button type="button" className="au-link" onClick={() => (setForgot(true), setErrors({}))}>
                Şifremi unuttum?
              </button>
            </div>
          )}

          {formErr && (
            <small className="au-error static center" role="alert">
              {formErr}
            </small>
          )}

          {!sent && !unverified && (
            <button type="submit" className="au-btn-gold" disabled={busy}>
              <Icon name={forgot ? "send" : "login"} size={26} />
              {busy ? "Lütfen bekleyin…" : forgot ? "Bağlantı Gönder" : "Giriş Yap"}
            </button>
          )}

          {forgot ? (
            <button type="button" className="au-back" onClick={() => (setForgot(false), setSent(false))}>
              <Icon name="arrowLeft" size={18} /> Girişe dön
            </button>
          ) : (
            <>
              <div className="au-or">
                <span>veya</span>
              </div>
              <button type="button" className="au-btn-white" onClick={google}>
                <GoogleG /> Google ile Giriş Yap
              </button>
              <p className="au-foot">
                Hesabın yok mu?{" "}
                <a href="/kayit" className="au-link strong">
                  Kayıt Ol <Icon name="arrowRight" size={18} />
                </a>
              </p>
            </>
          )}
        </form>
      </section>

      {toast && (
        <div className="iv-toast" role="status">
          <Icon name="info" size={16} /> {toast}
        </div>
      )}
    </div>
  );
}
