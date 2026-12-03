"use client";

import { useEffect, useState, type FormEvent } from "react";
import { browserLocalPersistence, browserSessionPersistence, setPersistence, signInWithEmailAndPassword } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "@/lib/firebase";
import { authError, logout, resetPassword } from "@/lib/auth";
import { useAdmin } from "@/lib/admin";
import Icon from "../Icon";
import CodeVerify from "../CodeVerify";
import { EMAIL_CODE, requestCode, verifyCode } from "@/lib/emailCode";

/** /yonetim/giris — yönetici girişi */
export default function AdminLogin() {
  const { state } = useAdmin();
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [show, setShow] = useState(false);
  const [remember, setRemember] = useState(true);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [info, setInfo] = useState("");
  const [code, setCode] = useState(false);

  useEffect(() => {
    if (state === "admin" && !code) window.location.replace("/yonetim");
  }, [state, code]);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setErr("");
    setInfo("");
    if (!email.trim() || !pw) return setErr("E-posta ve şifrenizi yazın.");
    setBusy(true);
    try {
      await setPersistence(auth, remember ? browserLocalPersistence : browserSessionPersistence);
      const c = await signInWithEmailAndPassword(auth, email.trim(), pw);
      const ok = (await getDoc(doc(db, "admins", c.user.uid))).exists();
      if (!ok) {
        await logout();
        setErr("Bu hesabın yönetim paneline erişim yetkisi yok.");
        return;
      }
      if (EMAIL_CODE) {
        // yönetici girişinde her seferinde e-posta kodu istenir
        await requestCode("giris");
        setCode(true);
        return;
      }
      window.location.replace("/yonetim");
    } catch (e2) {
      setErr((e2 as { code?: string })?.code ? authError(e2) : (e2 as Error)?.message || authError(e2));
    } finally {
      setBusy(false);
    }
  };

  const forgot = async () => {
    setErr("");
    if (!email.trim()) return setErr("Şifre sıfırlama bağlantısı için önce e-posta adresinizi yazın.");
    try {
      await resetPassword(email.trim());
      setInfo("Şifre sıfırlama bağlantısı e-posta adresinize gönderildi.");
    } catch (e2) {
      setErr(authError(e2));
    }
  };

  if (code)
    return (
      <CodeVerify
        email={auth.currentUser?.email ?? email}
        purpose="giris"
        onVerify={async (c) => {
          await verifyCode("giris", c);
          setTimeout(() => window.location.replace("/yonetim"), 600);
        }}
        onResend={async () => {
          await requestCode("giris");
        }}
        onChangeEmail={() => logout().then(() => setCode(false))}
      />
    );

  return (
    <main className="adl">
      <div className="adl-card">
        <img src="/header/logo-mark.png" alt="" className="adl-emblem" />
        <h1>Yönetim Paneli</h1>
        <p className="adl-sub">
          <span /> Admin Girişi <span />
        </p>

        <form onSubmit={submit} noValidate>
          <label className="adl-field">
            <Icon name="user2" size={26} />
            <input type="email" autoComplete="username" placeholder="E-posta" value={email} onChange={(e) => setEmail(e.target.value)} aria-label="E-posta" />
          </label>
          <label className="adl-field">
            <Icon name="lock" size={26} />
            <input
              type={show ? "text" : "password"}
              autoComplete="current-password"
              placeholder="Şifre"
              value={pw}
              onChange={(e) => setPw(e.target.value)}
              aria-label="Şifre"
            />
            <button type="button" className="adl-eye" aria-label={show ? "Şifreyi gizle" : "Şifreyi göster"} onClick={() => setShow((v) => !v)}>
              <Icon name={show ? "eye" : "eyeOff"} size={24} />
            </button>
          </label>

          <div className="adl-row">
            <label className="adl-check">
              <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} />
              <span aria-hidden="true">
                <Icon name="check" size={16} />
              </span>
              Beni Hatırla
            </label>
            <button type="button" className="adl-forgot" onClick={forgot}>
              Şifremi Unuttum?
            </button>
          </div>

          {err && <p className="adl-err">{err}</p>}
          {info && <p className="adl-info">{info}</p>}

          <button type="submit" className="adl-btn" disabled={busy}>
            <Icon name="login" size={26} />
            {busy ? "Giriş yapılıyor…" : "Giriş Yap"}
          </button>
        </form>

        <img src="/yonetim/skyline-line.png" alt="" className="adl-skyline" />
      </div>
    </main>
  );
}
