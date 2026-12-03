"use client";

import { useEffect, useRef, useState, type ClipboardEvent, type KeyboardEvent } from "react";
import Icon from "./Icon";

/** c***@gmail.com biçiminde gizler */
export const maskEmail = (e: string) => {
  const [u, d] = e.split("@");
  if (!d) return e;
  return `${u.slice(0, 1)}${"*".repeat(Math.max(3, Math.min(6, u.length - 1)))}@${d}`;
};

const fmt = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
const fmt2 = (s: number) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

type Props = {
  email: string;
  /** "kayit": e-posta doğrulama, "giris": giriş doğrulaması */
  purpose?: "kayit" | "giris";
  /** kod doğruysa resolve, yanlışsa hata mesajıyla reject */
  onVerify: (code: string, remember: boolean) => Promise<void>;
  onResend: () => Promise<void>;
  onChangeEmail?: () => void;
  /** kod geçerlilik süresi (sn) */
  ttl?: number;
  /** tekrar gönderme bekleme süresi (sn) */
  cooldown?: number;
  /** sayfa yerine başka bir sayfanın içinde (kayıt adımı) */
  embedded?: boolean;
  /** "Bu cihazı 30 gün hatırla" seçeneği */
  showRemember?: boolean;
};

/** 6 haneli e-posta doğrulama kodu ekranı (tasarım: ChatGPT, lacivert-altın) */
export default function CodeVerify({ email, purpose = "kayit", onVerify, onResend, onChangeEmail, ttl = 600, cooldown = 60, embedded = false, showRemember = false }: Props) {
  const [remember, setRemember] = useState(true);
  const [digits, setDigits] = useState<string[]>(Array(6).fill(""));
  const [left, setLeft] = useState(ttl);
  const [wait, setWait] = useState(cooldown);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [info, setInfo] = useState("");
  const [ok, setOk] = useState(false);
  const refs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    refs.current[0]?.focus();
    const t = setInterval(() => {
      setLeft((v) => Math.max(0, v - 1));
      setWait((v) => Math.max(0, v - 1));
    }, 1000);
    return () => clearInterval(t);
  }, []);

  const code = digits.join("");

  const submit = async (c = code) => {
    if (c.length !== 6 || busy) return;
    if (left === 0) return setErr("Kodun süresi doldu. Lütfen yeni kod isteyin.");
    setBusy(true);
    setErr("");
    setInfo("");
    try {
      await onVerify(c, remember);
      setOk(true);
    } catch (e) {
      setErr((e as Error).message || "Kod doğrulanamadı.");
      setDigits(Array(6).fill(""));
      setTimeout(() => refs.current[0]?.focus(), 30);
    } finally {
      setBusy(false);
    }
  };

  const setAt = (i: number, v: string) => {
    const d = v.replace(/\D/g, "");
    if (!d) {
      setDigits((x) => x.map((y, j) => (j === i ? "" : y)));
      return;
    }
    // birden çok rakam (otomatik doldurma) gelirse dağıt
    const next = [...digits];
    for (let k = 0; k < d.length && i + k < 6; k++) next[i + k] = d[k];
    setDigits(next);
    setErr("");
    const nextIdx = Math.min(5, i + d.length);
    refs.current[nextIdx]?.focus();
    if (next.every(Boolean)) submit(next.join(""));
  };

  const onKey = (i: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !digits[i] && i > 0) {
      refs.current[i - 1]?.focus();
      setDigits((x) => x.map((y, j) => (j === i - 1 ? "" : y)));
      e.preventDefault();
    } else if (e.key === "ArrowLeft" && i > 0) refs.current[i - 1]?.focus();
    else if (e.key === "ArrowRight" && i < 5) refs.current[i + 1]?.focus();
    else if (e.key === "Enter") submit();
  };

  const onPaste = (e: ClipboardEvent<HTMLInputElement>) => {
    const d = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    if (!d) return;
    e.preventDefault();
    setAt(0, d);
  };

  const resend = async () => {
    if (wait > 0 || busy) return;
    setErr("");
    setInfo("");
    try {
      await onResend();
      setLeft(ttl);
      setWait(cooldown);
      setDigits(Array(6).fill(""));
      setInfo("Yeni kod gönderildi. Gelen kutunuzu (ve gereksiz klasörünü) kontrol edin.");
      refs.current[0]?.focus();
    } catch (e2) {
      setErr((e2 as Error).message || "Kod gönderilemedi, biraz sonra tekrar deneyin.");
    }
  };

  const card = (
      <section className={`cv-card${ok ? " ok" : ""}${embedded ? " embedded" : ""}`}>
        <div className="cv-emblem">
          <span />
          <img src="/auth/verify-emblem.png" alt="" />
          <span />
        </div>
        {ok ? (
          <>
            <h1>Doğrulama Başarılı</h1>
            <p className="cv-sub">Hesabınız doğrulandı, yönlendiriliyorsunuz…</p>
          </>
        ) : (
          <>
            <h1>{purpose === "giris" ? "Giriş Doğrulaması" : "E-posta Adresinizi Doğrulayın"}</h1>
            <p className="cv-sub">
              <b>{maskEmail(email)}</b> adresine 6 haneli bir doğrulama kodu gönderdik.
            </p>

            <div className="cv-boxes" role="group" aria-label="6 haneli doğrulama kodu">
              {digits.map((d, i) => (
                <input
                  key={i}
                  ref={(el) => {
                    refs.current[i] = el;
                  }}
                  className={d ? "filled" : ""}
                  value={d}
                  onChange={(e) => setAt(i, e.target.value)}
                  onKeyDown={(e) => onKey(i, e)}
                  onPaste={onPaste}
                  onFocus={(e) => e.target.select()}
                  inputMode="numeric"
                  autoComplete={i === 0 ? "one-time-code" : "off"}
                  maxLength={i === 0 ? 6 : 1}
                  aria-label={`${i + 1}. hane`}
                  disabled={busy}
                />
              ))}
            </div>

            <p className={`cv-timer${left < 60 ? " warn" : ""}`}>
              <Icon name="clock" size={20} />
              {left > 0 ? (
                <>
                  Kodun geçerlilik süresi: <b>{fmt2(left)}</b>
                </>
              ) : (
                <b>Kodun süresi doldu</b>
              )}
            </p>

            {showRemember && (
              <label className="cv-remember">
                <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} />
                <span aria-hidden="true">
                  <Icon name="check" size={14} />
                </span>
                Bu cihazı 30 gün hatırla
              </label>
            )}

            {err && (
              <p className="cv-err" role="alert">
                {err}
              </p>
            )}
            {info && <p className="cv-info">{info}</p>}

            <button className="cv-btn" onClick={() => submit()} disabled={busy || code.length !== 6}>
              {busy ? "Doğrulanıyor…" : "Doğrula ve Devam Et"}
            </button>

            <p className="cv-resend">
              Kod gelmedi mi?{" "}
              <button onClick={resend} disabled={wait > 0}>
                Tekrar Gönder{wait > 0 ? ` (${fmt(wait)})` : ""}
              </button>
            </p>

            <div className="cv-foot">
              {onChangeEmail ? (
                <button onClick={onChangeEmail}>
                  <Icon name="arrowLeft" size={18} /> {purpose === "giris" ? "Farklı hesapla giriş yap" : "E-posta adresini değiştir"}
                </button>
              ) : (
                <span />
              )}
              <span className="cv-secure">
                <Icon name="lock" size={17} /> Güvenli doğrulama
              </span>
            </div>
          </>
        )}
      </section>
  );
  if (embedded) return card;
  return (
    <main className="cv">
      <a href="/" className="cv-brand">
        Fikirtepe <b>Evleri</b>
      </a>
      {card}
    </main>
  );
}
