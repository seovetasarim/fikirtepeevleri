"use client";

import { sendTalep } from "@/lib/talep";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import Icon, { type IconName } from "./Icon";
import Brand from "./Brand";
import { GoldCheck } from "./AuthBits";
import { CONTACT, telHref, waHref, mapsHref, directionsHref } from "@/data/company";
import { isEmail } from "@/lib/session";

const TOPICS = ["İlan hakkında", "Üyelik ve hesap", "Paketler ve ödeme", "Kurumsal iş birliği", "Öneri / şikâyet", "Diğer"];
const MSG_KEY = "fe-iletisim-mesajlari";

const trust: { icon: IconName; title: string; text: string }[] = [
  { icon: "headset", title: "Hızlı Destek", text: "Uzman ekibimiz yanınızda." },
  { icon: "shieldCheck", title: "Güvenli İletişim", text: "Bilgileriniz gizlilikle korunur." },
  { icon: "bolt", title: "Hızlı Geri Dönüş", text: "Mesajlarınıza en kısa sürede yanıt." },
  { icon: "handshake", title: "Kurumsal İş Birliği", text: "Proje ve iş ortaklıkları için bize ulaşın." },
];

const digits = (v: string) => v.replace(/\D/g, "");
const phoneOk = (v: string) => {
  const d = digits(v).replace(/^(90|0)/, "");
  return d.length === 0 || d.length === 10;
};

type Errors = Partial<Record<"name" | "email" | "phone" | "topic" | "message" | "kvkk", string>>;

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [topic, setTopic] = useState("");
  const [message, setMessage] = useState("");
  const [kvkk, setKvkk] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const [topicOpen, setTopicOpen] = useState(false);
  const topicRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!topicOpen) return;
    const close = (e: MouseEvent) => !topicRef.current?.contains(e.target as Node) && setTopicOpen(false);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setTopicOpen(false);
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", esc);
    };
  }, [topicOpen]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const er: Errors = {};
    if (name.trim().length < 3) er.name = "Lütfen adınızı ve soyadınızı yazın.";
    if (!isEmail(email)) er.email = "Lütfen geçerli bir e-posta adresi yazın.";
    if (!phoneOk(phone)) er.phone = "Telefon numarası geçersiz görünüyor.";
    if (!topic) er.topic = "Lütfen bir konu seçin.";
    if (message.trim().length < 10) er.message = "Mesajınız en az 10 karakter olmalı.";
    if (!kvkk) er.kvkk = "Devam etmek için onay vermeniz gerekiyor.";
    setErrors(er);
    if (Object.keys(er).length) return;
    sendTalep("iletisim", { name: name.trim(), email: email.trim(), phone: phone.trim(), topic, message: message.trim() })
      .then(() => setSent(true))
      .catch(() => setErrors({ message: "Mesajınız gönderilemedi. Lütfen tekrar deneyin." }));
  };

  const reset = () => {
    setName("");
    setEmail("");
    setPhone("");
    setTopic("");
    setMessage("");
    setKvkk(false);
    setErrors({});
    setSent(false);
  };

  const clear = (k: keyof Errors) => errors[k] && setErrors((x) => ({ ...x, [k]: undefined }));

  return (
    <div className="ct-page">
      <section className="bd-hero ct-hero">
        <h1 className="bd-hero-title">İletişim</h1>
        <p>
          Sorularınız, önerileriniz ve iş birlikleri için
          <br />
          bizimle iletişime geçin.
        </p>
        <img src="/detail/sim-swoosh.png" alt="" className="bd-swoosh" />
      </section>

      <div className="container bd-wrap">
        <nav className="bd-crumbs" aria-label="Sayfa yolu">
          <a href="/">
            <Icon name="homeFilled" size={17} className="gold-icon" />
            <span className="bl-home">Ana Sayfa</span>
          </a>
          <span aria-hidden="true">›</span>
          <span className="cur">İletişim</span>
        </nav>

        {/* üst: başlık + kanallar */}
        <section className="ct-top">
          <div className="ct-intro">
            <span className="ab-kicker">Fikirtepe Evleri</span>
            <h2>
              Bizimle
              <br />
              İletişime Geçin
            </h2>
            <p>Gayrimenkul, ilan, kurumsal iş birliği veya her türlü sorunuz için bize aşağıdaki kanallardan ulaşabilirsiniz.</p>
            <span className="ab-rule" aria-hidden="true" />
          </div>

          <ul className="ct-channels">
            <li>
              <a href={telHref(CONTACT.phone)} className="ct-ch">
                <Icon name="phone" size={50} className="gold-icon" />
                <strong>Telefon</strong>
                <span className="ct-val">{CONTACT.phone}</span>
                <small>{CONTACT.phoneHours}</small>
              </a>
            </li>
            <li>
              <a href={`mailto:${CONTACT.email}`} className="ct-ch">
                <Icon name="envelope" size={50} className="gold-icon" />
                <strong>E-posta</strong>
                <span className="ct-val">{CONTACT.email}</span>
                <small>{CONTACT.emailNote}</small>
              </a>
            </li>
            <li>
              <a href={waHref(CONTACT.whatsapp)} target="_blank" rel="noopener noreferrer" className="ct-ch">
                <span className="ct-wa">
                  <Brand icon={faWhatsapp} />
                </span>
                <strong>WhatsApp</strong>
                <span className="ct-val">{CONTACT.whatsapp}</span>
                <small>{CONTACT.whatsappNote}</small>
              </a>
            </li>
            <li>
              <div className="ct-ch">
                <Icon name="mapPin" size={50} className="gold-icon" />
                <strong>Ofis Adresimiz</strong>
                <small className="ct-addr">{CONTACT.addressShort}</small>
                <a href={mapsHref(CONTACT.mapQuery)} target="_blank" rel="noopener noreferrer" className="ct-maplink">
                  Haritada Göster <Icon name="external" size={16} />
                </a>
              </div>
            </li>
          </ul>
        </section>

        {/* alt: ofis + form */}
        <section className="ct-main">
          <div className="ct-left">
            <img src="/iletisim/ofis.jpg" alt="Fikirtepe Evleri ofis resepsiyonu" className="ct-office" />
            <div className="ct-loc">
              <a href={mapsHref(CONTACT.mapQuery)} target="_blank" rel="noopener noreferrer" className="ct-map" aria-label="Ofisimizi Google Haritalar’da aç">
                <img src="/iletisim/harita.jpg" alt="" />
                <span className="ct-lbl l1">Kadıköy</span>
                <span className="ct-lbl l2">Fikirtepe</span>
                <span className="ct-road">D-100</span>
                <img src="/iletisim/pin.png" alt="" className="ct-pin" />
              </a>
              <div className="ct-loc-info">
                <div className="ct-li">
                  <Icon name="mapPin" size={26} className="gold-icon" />
                  <div>
                    <strong>Ofisimiz</strong>
                    <p>{CONTACT.address}</p>
                  </div>
                </div>
                <div className="ct-li">
                  <Icon name="clock" size={26} className="gold-icon" />
                  <div>
                    <strong>Çalışma Saatlerimiz</strong>
                    <dl>
                      {CONTACT.hours.map((h) => (
                        <div key={h.day}>
                          <dt>{h.day}</dt>
                          <dd className={h.time === "Kapalı" ? "off" : ""}>{h.time}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>
                <a href={directionsHref(CONTACT.mapQuery)} target="_blank" rel="noopener noreferrer" className="bd-pill ct-dir">
                  <Icon name="send" size={19} /> Yol Tarifi Al
                </a>
              </div>
            </div>
          </div>

          <div className="ct-form-card">
            <div className="ct-form-head">
              <img src="/iletisim/chat.png" alt="" />
              <div>
                <h2>Bize Mesaj Gönderin</h2>
                <p>Formu doldurun, ekibimiz en kısa sürede sizinle iletişime geçsin.</p>
              </div>
            </div>

            {sent ? (
              <div className="ct-sent" role="status">
                <img src="/ilan-ver/check-gold.png" alt="" />
                <strong>Mesajınız alındı, teşekkürler!</strong>
                <p>Ekibimiz en kısa sürede {email || "e-posta adresiniz"} üzerinden size dönüş yapacak.</p>
                <button type="button" className="bd-pill" onClick={reset}>
                  Yeni Mesaj Yaz
                </button>
              </div>
            ) : (
              <form onSubmit={submit} noValidate className="ct-form">
                <div className="ct-row">
                  <label className={`ct-f${errors.name ? " err" : ""}`}>
                    <Icon name="user" size={20} />
                    <input
                      value={name}
                      onChange={(e) => (setName(e.target.value), clear("name"))}
                      placeholder=" "
                      autoComplete="name"
                      maxLength={80}
                      aria-invalid={!!errors.name}
                    />
                    <span className="ct-ph">
                      Adınız Soyadınız <b>*</b>
                    </span>
                  </label>
                  <label className={`ct-f${errors.email ? " err" : ""}`}>
                    <Icon name="envelope" size={20} />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => (setEmail(e.target.value), clear("email"))}
                      placeholder=" "
                      autoComplete="email"
                      maxLength={120}
                      aria-invalid={!!errors.email}
                    />
                    <span className="ct-ph">
                      E-posta Adresiniz <b>*</b>
                    </span>
                  </label>
                </div>
                <div className="ct-row">
                  <label className={`ct-f${errors.phone ? " err" : ""}`}>
                    <Icon name="phone" size={20} />
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => (setPhone(e.target.value.replace(/[^\d+\s()-]/g, "")), clear("phone"))}
                      placeholder=" "
                      autoComplete="tel"
                      maxLength={20}
                      aria-invalid={!!errors.phone}
                    />
                    <span className="ct-ph">Telefon Numaranız</span>
                  </label>
                  <div className={`ct-f ct-select${errors.topic ? " err" : ""}`} ref={topicRef}>
                    <Icon name="listBullets" size={20} />
                    <button type="button" aria-haspopup="listbox" aria-expanded={topicOpen} onClick={() => setTopicOpen((o) => !o)}>
                      {topic || (
                        <span className="ct-ph static">
                          Konu Seçiniz <b>*</b>
                        </span>
                      )}
                    </button>
                    <Icon name="chevronDown" size={18} className="ct-chev" />
                    {topicOpen && (
                      <ul role="listbox" className="ct-menu">
                        {TOPICS.map((t) => (
                          <li key={t} role="option" aria-selected={t === topic}>
                            <button
                              type="button"
                              onClick={() => {
                                setTopic(t);
                                setTopicOpen(false);
                                clear("topic");
                              }}
                            >
                              {t}
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
                <label className={`ct-f ct-area${errors.message ? " err" : ""}`}>
                  <Icon name="chatSquare" size={20} />
                  <textarea
                    value={message}
                    onChange={(e) => (setMessage(e.target.value), clear("message"))}
                    placeholder=" "
                    rows={4}
                    maxLength={2000}
                    aria-invalid={!!errors.message}
                  />
                  <span className="ct-ph">
                    Mesajınız <b>*</b>
                  </span>
                </label>

                <div className={`ct-kvkk${errors.kvkk ? " err" : ""}`}>
                  <GoldCheck checked={kvkk} onChange={(v) => (setKvkk(v), clear("kvkk"))} error={!!errors.kvkk}>
                    Kişisel verilerimin işlenmesine ilişkin <a href="/yasal/gizlilik-politikasi" target="_blank" rel="noopener">Gizlilik Politikası</a>’nı okudum, kabul ediyorum.
                  </GoldCheck>
                </div>

                {Object.values(errors).some(Boolean) && (
                  <ul className="ct-errors" role="alert">
                    {Object.values(errors)
                      .filter(Boolean)
                      .map((m) => (
                        <li key={m}>{m}</li>
                      ))}
                  </ul>
                )}

                <button type="submit" className="ct-send">
                  <Icon name="send" size={24} />
                  Mesajı Gönder
                </button>
              </form>
            )}
          </div>
        </section>

        <ul className="ct-trust">
          {trust.map((t) => (
            <li key={t.title}>
              <Icon name={t.icon} size={46} className="gold-icon" />
              <span>
                <strong>{t.title}</strong>
                <small>{t.text}</small>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
