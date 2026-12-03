"use client";

import { sendTalep } from "@/lib/talep";
import { useEffect, useState, type FormEvent } from "react";
import Icon from "./Icon";

const REQ_KEY = "fe-hizmet-talepleri";

export function saveRequest(data: Record<string, string>) {
  return sendTalep(`hizmet:${data.service ?? ""}`, data);
}

/** Hizmet talep formu (açılır pencere) – tüm hizmet sayfalarında ortak */
export default function ServiceRequest({ open, onClose, service, title }: { open: boolean; onClose: () => void; service: string; title: string }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [note, setNote] = useState("");
  const [kvkk, setKvkk] = useState(false);
  const [err, setErr] = useState("");
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) return setErr("Lütfen adınızı ve soyadınızı yazın.");
    if (phone.replace(/\D/g, "").length < 10) return setErr("Lütfen geçerli bir telefon numarası yazın.");
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setErr("E-posta adresini kontrol edin.");
    if (!kvkk) return setErr("Devam etmek için aydınlatma metnini onaylayın.");
    setErr("");
    saveRequest({ service, name: name.trim(), phone: phone.trim(), email: email.trim(), note: note.trim() })
      .then(() => setSent(true))
      .catch(() => setErr("Talebiniz gönderilemedi. Lütfen tekrar deneyin."));
  };

  return (
    <div className="sr-modal" role="dialog" aria-modal="true" aria-labelledby="sr-title" onClick={onClose}>
      <div className="sr-box" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="sr-x" aria-label="Kapat" onClick={onClose}>
          ×
        </button>
        <span className="sr-icon">
          <Icon name="svcContract" size={26} className="gold-icon" />
        </span>
        <h2 id="sr-title">{title}</h2>
        <p className="sr-sub">Formu doldurun, uzman ekibimiz en kısa sürede sizinle iletişime geçsin.</p>
        {sent ? (
          <div className="sr-sent" role="status">
            <Icon name="check" size={22} />
            Talebiniz alındı. Ekibimiz en kısa sürede sizinle iletişime geçecek.
          </div>
        ) : (
          <form onSubmit={submit} noValidate>
            <label className="sr-f">
              <Icon name="user" size={18} />
              <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Ad Soyad" aria-label="Ad Soyad" maxLength={60} />
            </label>
            <div className="sr-row">
              <label className="sr-f">
                <Icon name="phone" size={18} />
                <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Telefon" aria-label="Telefon" inputMode="tel" maxLength={20} />
              </label>
              <label className="sr-f">
                <Icon name="envelope" size={18} />
                <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="E-posta (isteğe bağlı)" aria-label="E-posta" inputMode="email" maxLength={80} />
              </label>
            </div>
            <textarea value={note} onChange={(e) => setNote(e.target.value)} placeholder="Kısaca ihtiyacınızı yazın (isteğe bağlı)" aria-label="Mesajınız" rows={3} maxLength={600} />
            <label className="sr-kvkk">
              <input type="checkbox" checked={kvkk} onChange={(e) => setKvkk(e.target.checked)} />
              <span>
                <a href="/yasal/kvkk-aydinlatma-metni" target="_blank">KVKK Aydınlatma Metni</a>’ni okudum, iletişime geçilmesini kabul ediyorum.
              </span>
            </label>
            {err && <p className="bd-err">{err}</p>}
            <button type="submit" className="ck-btn gold sr-submit">
              <Icon name="send" size={20} />
              Talebi Gönder
            </button>
            <p className="sr-lock">
              <Icon name="lock" size={14} /> Bilgileriniz gizlilik politikamız kapsamında korunmaktadır.
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
