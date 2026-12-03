"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import Icon, { type IconName } from "./Icon";
import Brand from "./Brand";
import { MarketListingCard } from "./ListingCard";
import { findOffice, officeInfo, officeListings, OFFICES } from "@/data/offices";
import { REVIEWS } from "@/data/store";
import { addDoc, collection, doc, setDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useAuth } from "@/lib/auth";
import { useFavorites } from "@/lib/favorites";
import type { ReviewDoc } from "@/lib/profileModel";
import { formatTL } from "@/data/listings";
import { formatPhone, phoneDigits, type TeamMember } from "@/lib/profileModel";
import { isEmail } from "@/lib/session";
import { avatarSrc } from "@/data/avatars";
import AvatarPicker from "./AvatarPicker";

const FAV_KEY = "fe-favori-ofisler";
const FOLLOW_KEY = "fe-takip-ofisler";

type Tab = "hakkinda" | "ilanlar" | "yorumlar" | "belgeler" | "iletisim";

const SERVICES: { icon: IconName; label: string }[] = [
  { icon: "home", label: "Konut Alım-Satım" },
  { icon: "key", label: "Kiralama Hizmetleri" },
  { icon: "trendUp", label: "Yatırım Danışmanlığı" },
  { icon: "layers", label: "Proje Danışmanlığı" },
  { icon: "scales", label: "Ekspertiz Hizmeti" },
  { icon: "document", label: "Tapu Süreç Takibi" },
];

function read<T>(k: string, fb: T): T {
  try {
    const r = localStorage.getItem(k);
    return r ? (JSON.parse(r) as T) : fb;
  } catch {
    return fb;
  }
}
const write = (k: string, v: unknown) => {
  try {
    localStorage.setItem(k, JSON.stringify(v));
  } catch {}
};

export default function OfficeDetail({ slug }: { slug: string }) {
  const o = findOffice(slug)!;
  const info = officeInfo(o);
  const listings = useMemo(() => officeListings(o), [o]);
  // ofisin kendi yüklediği fotoğraflar; hiç yoksa "fotoğraf yok" görseli
  const photos = useMemo(() => (o.photos.length ? o.photos : [o.photo]), [o.photos, o.photo]);
  const many = photos.length > 1;

  const [idx, setIdx] = useState(0);
  const [full, setFull] = useState(false);
  const [tab, setTab] = useState<Tab>("hakkinda");
  const [fav, setFav] = useState(false);
  const [follow, setFollow] = useState(false);
  const [showPhone, setShowPhone] = useState(false);
  const [toast, setToast] = useState("");
  const [myReviews, setMyReviews] = useState<ReviewDoc[]>([]);
  const { user, profile, ready } = useAuth();

  useEffect(() => {
    setFav(read<number[]>(FAV_KEY, []).includes(o.id));
    setFollow(read<number[]>(FOLLOW_KEY, []).includes(o.id));
    const h = window.location.hash.replace("#", "") as Tab;
    if (["hakkinda", "ilanlar", "yorumlar", "belgeler", "iletisim"].includes(h)) setTab(h);
  }, [o.id]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 2200);
    return () => clearTimeout(t);
  }, [toast]);

  useEffect(() => {
    if (!full) return;
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") setFull(false);
      if (e.key === "ArrowRight") setIdx((i) => (i + 1) % photos.length);
      if (e.key === "ArrowLeft") setIdx((i) => (i - 1 + photos.length) % photos.length);
    };
    document.addEventListener("keydown", k);
    return () => document.removeEventListener("keydown", k);
  }, [full, photos.length]);

  const toggleIn = (key: string, on: boolean) => {
    const list = read<number[]>(key, []).filter((x) => x !== o.id);
    write(key, on ? [...list, o.id] : list);
  };

  const share = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) await navigator.share({ title: o.name, url });
      else {
        await navigator.clipboard.writeText(url);
        setToast("Bağlantı kopyalandı.");
      }
    } catch {}
  };

  const go = (t: Tab) => {
    setTab(t);
    history.replaceState(null, "", `#${t}`);
    document.getElementById("of-tabs")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const reviews = useMemo(() => {
    const mine = new Set(myReviews.map((r) => r.uid));
    return [...myReviews, ...(REVIEWS.get(o.uid) ?? []).filter((r) => !mine.has(r.uid))];
  }, [myReviews, o.uid]);
  const rating = reviews.length ? Math.round((reviews.reduce((a, r) => a + r.rating, 0) / reviews.length) * 10) / 10 : 0;
  // gerçek puan dağılımı
  const dist = useMemo(
    () => [5, 4, 3, 2, 1].map((n) => [n, reviews.length ? Math.round((reviews.filter((r) => r.rating === n).length / reviews.length) * 100) : 0]) as [number, number][],
    [reviews],
  );
  const dateText = (ms: number) => new Date(ms).toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" });
  const featured = listings.slice(0, 4);

  // yorum formu
  const [rName, setRName] = useState("");
  const [rStar, setRStar] = useState(0);
  const [rText, setRText] = useState("");
  const [rErr, setRErr] = useState("");
  const [rAvatar, setRAvatar] = useState(1);
  const [rBusy, setRBusy] = useState(false);
  useEffect(() => {
    if (profile) {
      setRName((n) => n || (profile.person || profile.name).split(" ").map((w, i) => (i === 0 ? w : w[0] + ".")).join(" "));
      if (profile.avatar) setRAvatar(profile.avatar);
    }
  }, [profile]);
  const sendReview = async (e: FormEvent) => {
    e.preventDefault();
    if (!user) return setRErr("Değerlendirme yazmak için giriş yapın.");
    if (!user.emailVerified) return setRErr("Değerlendirme yazmak için e-posta adresinizi doğrulayın.");
    if (user.uid === o.uid) return setRErr("Kendi ofisinizi değerlendiremezsiniz.");
    if (rName.trim().length < 2) return setRErr("Lütfen adınızı yazın.");
    if (!rStar) return setRErr("Lütfen puan verin.");
    if (rText.trim().length < 10) return setRErr("Yorumunuz en az 10 karakter olmalı.");
    const r: ReviewDoc = { uid: user.uid, officeUid: o.uid, name: rName.trim(), avatar: rAvatar, rating: rStar, text: rText.trim(), createdAt: Date.now() };
    setRBusy(true);
    try {
      await setDoc(doc(db, "yorumlar", `${o.uid}_${user.uid}`), r);
      setMyReviews([r]);
      setRStar(0);
      setRText("");
      setRErr("");
      setToast("Değerlendirmeniz eklendi, teşekkürler.");
    } catch {
      setRErr("Değerlendirmeniz gönderilemedi. Lütfen tekrar deneyin.");
    } finally {
      setRBusy(false);
    }
  };

  // iletişim formu
  const [mName, setMName] = useState("");
  const [mMail, setMMail] = useState("");
  const [mText, setMText] = useState("");
  const [mErr, setMErr] = useState("");
  const [mSent, setMSent] = useState(false);
  const sendMsg = async (e: FormEvent) => {
    e.preventDefault();
    if (mName.trim().length < 3) return setMErr("Lütfen adınızı ve soyadınızı yazın.");
    if (!isEmail(mMail)) return setMErr("Lütfen geçerli bir e-posta adresi yazın.");
    if (mText.trim().length < 10) return setMErr("Mesajınız en az 10 karakter olmalı.");
    try {
      await addDoc(collection(db, "mesajlar"), { toUid: o.uid, fromUid: user?.uid ?? null, name: mName.trim(), email: mMail.trim(), text: mText.trim(), read: false, createdAt: Date.now(), source: "ofis-sayfasi" });
      setMErr("");
      setMSent(true);
    } catch {
      setMErr("Mesajınız gönderilemedi. Lütfen tekrar deneyin.");
    }
  };

  const maskedPhone = info.phone.replace(/\d{2} \d{2}$/, "•• ••");
  const mapsQ = encodeURIComponent(`${info.address.replace("\n", " ")}`);
  const similar = OFFICES.filter((x) => x.id !== o.id && x.district === o.district).slice(0, 3);

  return (
    <div className="od-page">
      <div className="container">
        <nav className="od-crumbs" aria-label="Sayfa yolu">
          <a href="/" aria-label="Ana sayfa">
            <Icon name="homeFilled" size={20} className="gold-icon" />
          </a>
          <span aria-hidden="true">›</span>
          <a href="/emlak-ofisleri">Emlak Ofisleri</a>
          <span aria-hidden="true">›</span>
          <strong>{o.name}</strong>
        </nav>

        {/* üst bölüm */}
        <section className="od-top">
          <div className="od-gallery">
            <div className="od-main">
              <img src={photos[idx]} alt={`${o.name} ofis fotoğrafı ${idx + 1}`} />
              {o.approved && (
                <span className="od-badge">
                  <Icon name="check" size={14} /> Onaylı Emlak Ofisi
                </span>
              )}
              <button type="button" className="od-full" aria-label="Tam ekran" onClick={() => setFull(true)}>
                <Icon name="fullscreen" size={22} />
              </button>
              {many && (
                <>
                  <button type="button" className="od-nav prev" aria-label="Önceki fotoğraf" onClick={() => setIdx((i) => (i - 1 + photos.length) % photos.length)}>
                    <Icon name="chevronThin" size={18} rotate={90} />
                  </button>
                  <button type="button" className="od-nav next" aria-label="Sonraki fotoğraf" onClick={() => setIdx((i) => (i + 1) % photos.length)}>
                    <Icon name="chevronThin" size={18} rotate={-90} />
                  </button>
                </>
              )}
              <span className="od-counter">
                <Icon name="images" size={18} /> {idx + 1} / {photos.length}
              </span>
            </div>
            {many && (
              <div className="od-thumbs">
                {photos.slice(0, photos.length > 5 ? 4 : 5).map((p, i) => (
                  <button key={p} type="button" className={i === idx ? "on" : ""} aria-label={`Fotoğraf ${i + 1}`} onClick={() => setIdx(i)}>
                    <img src={p} alt="" />
                  </button>
                ))}
                {photos.length > 5 && (
                  <button type="button" className="od-more" onClick={() => (setIdx(4), setFull(true))}>
                    <img src={photos[4]} alt="" />
                    <span>
                      <b>+{photos.length - 4}</b>
                      Fotoğraf
                    </span>
                  </button>
                )}
              </div>
            )}
          </div>

          <div className="od-head">
            <div className="od-id">
              <img src={o.logo} alt="" className="od-logo" />
              <div className="od-id-text">
                <h1>
                  {o.name}
                  {o.approved && <img src="/detail/badge-verified.png" alt="Onaylı ofis" className="od-ver" />}
                </h1>
                <span className="od-sub">
                  {o.corporate ? "Kurumsal Emlak Ofisi" : "Emlak Ofisi"} <i aria-hidden="true">•</i> {o.district} / {o.hood} / İstanbul
                </span>
                <span className="od-meta">
                  <span className="of-rate">
                    <Icon name="starFilled" size={18} className="of-star" />
                    <b>{rating.toLocaleString("tr-TR", { minimumFractionDigits: 1 })}</b>
                  </span>
                  <small>({formatTL(reviews.length)} Değerlendirme)</small>
                  <span className="od-sep" />
                  <Icon name="users" size={18} />
                  <b>{formatTL(info.followers + (follow ? 1 : 0))}</b> Takipçi
                </span>
              </div>
              <div className="od-acts">
                <button type="button" className="od-sq" aria-label="Paylaş" onClick={share}>
                  <Icon name="share" size={20} />
                </button>
                <button
                  type="button"
                  className={`od-sq${fav ? " on" : ""}`}
                  aria-pressed={fav}
                  aria-label={fav ? "Favorilerden çıkar" : "Favorilere ekle"}
                  onClick={() => {
                    toggleIn(FAV_KEY, !fav);
                    setFav(!fav);
                  }}
                >
                  <Icon name={fav ? "heart2" : "heart"} size={20} />
                </button>
                <button
                  type="button"
                  className={`od-follow${follow ? " on" : ""}`}
                  aria-pressed={follow}
                  onClick={() => {
                    toggleIn(FOLLOW_KEY, !follow);
                    setFollow(!follow);
                    setToast(follow ? "Takipten çıkıldı." : "Ofis takip ediliyor; yeni ilanlardan haberdar olacaksınız.");
                  }}
                >
                  <Icon name={follow ? "check" : "userPlus"} size={20} />
                  {follow ? "Takip Ediliyor" : "Takip Et"}
                </button>
              </div>
            </div>

            <div className="od-head-row">
              <ul className="od-stats">
                <li>
                  <Icon name="house" size={34} className="gold-icon" />
                  <strong>{formatTL(Math.max(o.listings, listings.length))}</strong>
                  <small>Toplam İlan</small>
                </li>
                <li>
                  <Icon name="handshake" size={34} className="gold-icon" />
                  <strong>{2026 - o.since} Yıl</strong>
                  <small>Sektör Deneyimi</small>
                </li>
                <li>
                  <Icon name="users" size={34} className="gold-icon" />
                  <strong>{info.consultants}</strong>
                  <small>Danışman</small>
                </li>
                <li>
                  <Icon name="award" size={34} className="gold-icon" />
                  <strong>{o.licensed ? "Yetki Belgeli" : "Üye Ofis"}</strong>
                  <small>{o.corporate ? "Kurumsal Ofis" : "Bireysel Ofis"}</small>
                </li>
              </ul>

              <div className="od-contact">
                {showPhone ? (
                  <a href={`tel:+${info.mobile}`} className="od-phone">
                    <Icon name="phoneRing" size={32} className="gold-icon" />
                    {info.phone}
                  </a>
                ) : (
                  <button type="button" className="od-phone" onClick={() => setShowPhone(true)}>
                    <Icon name="phoneRing" size={32} className="gold-icon" />
                    <span>
                      {maskedPhone}
                      <small>Numarayı göster</small>
                    </span>
                  </button>
                )}
                <a href={`mailto:${info.email}?subject=${encodeURIComponent("Fikirtepe Evleri üzerinden bilgi talebi")}`} className="dbtn gold od-cbtn">
                  <Icon name="envelope" size={20} />
                  Mesaj Gönder
                </a>
                <a href={`https://wa.me/${info.mobile}`} target="_blank" rel="noopener noreferrer" className="od-wbtn">
                  <Brand icon={faWhatsapp} className="od-wa" />
                  WhatsApp ile İletişim
                </a>
                <button type="button" className="od-wbtn" onClick={() => go("iletisim")}>
                  <Icon name="calendarCheck" size={22} />
                  Randevu Oluştur
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* alt bölüm */}
        <div className="od-grid">
          <div className="od-left">
            <nav className="od-tabs" id="of-tabs" role="tablist" aria-label="Ofis bölümleri">
              {(
                [
                  ["hakkinda", "home", "Hakkında"],
                  ["ilanlar", "layers", `Ofis İlanları (${formatTL(listings.length)})`],
                  ["yorumlar", "star", `Değerlendirmeler (${formatTL(reviews.length)})`],
                  ["belgeler", "document", "Belgeler"],
                  ["iletisim", "mapPin", "İletişim"],
                ] as [Tab, IconName, string][]
              ).map(([id, ic, label]) => (
                <button key={id} type="button" role="tab" aria-selected={tab === id} className={tab === id ? "on" : ""} onClick={() => go(id)}>
                  <Icon name={ic} size={22} />
                  {label}
                </button>
              ))}
            </nav>

            {tab === "hakkinda" && (
              <>
                <section className="od-card od-about">
                  <div className="od-about-text">
                    <h2>{o.name} Hakkında</h2>
                    <p>{o.about}</p>
                  </div>
                  <img src="/ofisler/about.png" alt="" className="od-about-art" />
                  <h3>Hizmetlerimiz</h3>
                  <ul className="od-services">
                    {SERVICES.map((s) => (
                      <li key={s.label}>
                        <Icon name={s.icon} size={30} className="gold-icon" />
                        {s.label}
                      </li>
                    ))}
                  </ul>
                </section>

                {info.team.length > 0 && (
                  <section className="od-card od-team">
                    <h2 className="od-h2">Danışmanlarımız</h2>
                    <ul>
                      {[{ id: "owner", name: o.profile.person || o.name, phone: info.phone, title: "Ofis Sahibi / Yetkili" }, ...info.team].map((m) => (
                        <TeamCard key={m.id} m={m} />
                      ))}
                    </ul>
                  </section>
                )}

                <section className="od-featured">
                  <div className="od-sec-head">
                    <h2>Ofisin Öne Çıkan İlanları</h2>
                    <button type="button" className="bd-pill" onClick={() => go("ilanlar")}>
                      Tüm İlanları Gör <Icon name="arrowRight" size={18} />
                    </button>
                  </div>
                  <div className="grid grid od-list">
                    {featured.map((l) => (
                      <MarketListingCard key={l.id} l={l} />
                    ))}
                  </div>
                </section>
              </>
            )}

            {tab === "ilanlar" && (
              <section className="od-card">
                <h2 className="od-h2">Ofis İlanları</h2>
                <div className="grid grid od-list">
                  {listings.map((l) => (
                    <MarketListingCard key={l.id} l={l} />
                  ))}
                </div>
              </section>
            )}

            {tab === "yorumlar" && (
              <section className="od-card">
                <div className="od-rsum">
                  <div className="od-rscore">
                    <strong>{rating.toLocaleString("tr-TR", { minimumFractionDigits: 1 })}</strong>
                    <span className="od-rstars" aria-label={`5 üzerinden ${rating.toLocaleString("tr-TR")} puan`}>
                      {[1, 2, 3, 4, 5].map((n) => (
                        <i key={n} className={n <= Math.round(rating) ? "on" : ""} aria-hidden="true">
                          ★
                        </i>
                      ))}
                    </span>
                    <small>{formatTL(reviews.length)} değerlendirme</small>
                  </div>
                  <ul className="od-rbars" aria-label="Puan dağılımı">
                    {dist.map(([n, pct]) => (
                      <li key={n}>
                        <span>{n} ★</span>
                        <b>
                          <i style={{ width: `${pct}%` }} />
                        </b>
                        <em>%{pct}</em>
                      </li>
                    ))}
                  </ul>
                </div>
                {reviews.length === 0 && <p className="od-note">Bu ofis için henüz değerlendirme yapılmamış. İlk değerlendirmeyi siz yazın.</p>}
                <ul className="od-reviews">
                  {reviews.map((r, i) => (
                    <li key={i}>
                      <header>
                        <img src={avatarSrc(r.avatar)} alt="" className="od-rav" />
                        <span>
                          <strong>{r.name}</strong>
                          <small>{dateText(r.createdAt)}</small>
                        </span>
                        <span className="od-rs" aria-label={`${r.rating} yıldız`}>
                          {[1, 2, 3, 4, 5].map((n) => (
                            <i key={n} className={n <= r.rating ? "on" : ""} aria-hidden="true">
                              ★
                            </i>
                          ))}
                        </span>
                      </header>
                      <p>{r.text}</p>
                    </li>
                  ))}
                </ul>
                <form className="od-form" onSubmit={sendReview} noValidate>
                  <h3>Değerlendirme Yazın</h3>
                  <div className="od-form-row">
                    <span className="od-form-lbl">Puanınız</span>
                    <div className="od-stars" role="radiogroup" aria-label="Puan">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <button key={n} type="button" role="radio" aria-checked={rStar === n} aria-label={`${n} yıldız`} className={n <= rStar ? "on" : ""} onClick={() => setRStar(n)}>
                          ★
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="od-form-row top">
                    <span className="od-form-lbl">Profil resminiz</span>
                    <AvatarPicker value={rAvatar} onChange={setRAvatar} compact label="Profil resminizi seçin" />
                  </div>
                  <input value={rName} onChange={(e) => setRName(e.target.value)} placeholder="Adınız" aria-label="Adınız" maxLength={60} />
                  <textarea value={rText} onChange={(e) => setRText(e.target.value)} placeholder="Deneyiminizi paylaşın…" aria-label="Yorumunuz" rows={3} maxLength={1000} />
                  {rErr && <p className="bd-err">{rErr}</p>}
                  {ready && !user && (
                    <p className="od-note">
                      Değerlendirme yazmak için <a href={`/giris?next=/emlak-ofisleri/${o.slug}%23yorumlar`}>giriş yapın</a>.
                    </p>
                  )}
                  <button type="submit" className="bd-pill gold" disabled={rBusy}>
                    {rBusy ? "Gönderiliyor…" : "Gönder"} <Icon name="arrowRight" size={18} />
                  </button>
                </form>
              </section>
            )}

            {tab === "belgeler" && (
              <section className="od-card">
                <h2 className="od-h2">Belgeler</h2>
                <ul className="od-docs">
                  {[
                    ["Taşınmaz Ticareti Yetki Belgesi", info.licenseNo ? `Belge No: ${info.licenseNo}` : "Belge numarası girilmedi", o.approved && o.licensed],
                    ["Vergi Levhası", info.taxOffice || "Vergi dairesi belirtilmedi", o.approved],
                    ["Kurumsal Üyelik", o.corporate ? "Kurumsal üye" : "Emlak ofisi üyesi", o.approved],
                  ].map(([t, d, ok]) => (
                    <li key={t as string}>
                      <Icon name="document" size={28} className="gold-icon" />
                      <div>
                        <strong>{t}</strong>
                        <small>{d}</small>
                      </div>
                      <span className={`od-st${ok ? " ok" : ""}`}>{ok ? "Doğrulandı" : "Bekliyor"}</span>
                    </li>
                  ))}
                </ul>
                <p className="od-note">
                  <Icon name="info" size={16} /> {o.approved ? "Belgeler Fikirtepe Evleri ekibi tarafından kontrol edilmiştir." : "Belgeler Fikirtepe Evleri ekibinin incelemesini bekliyor."}
                </p>
              </section>
            )}

            {tab === "iletisim" && (
              <section className="od-card">
                <h2 className="od-h2">İletişim ve Randevu</h2>
                {mSent ? (
                  <div className="od-sent">
                    <img src="/ilan-ver/check-gold.png" alt="" />
                    <strong>Mesajınız {o.name} ofisine iletildi.</strong>
                    <p>Ofis en kısa sürede {mMail} adresinden size dönüş yapacak.</p>
                  </div>
                ) : (
                  <form className="od-form" onSubmit={sendMsg} noValidate>
                    <input value={mName} onChange={(e) => setMName(e.target.value)} placeholder="Adınız Soyadınız" aria-label="Adınız Soyadınız" maxLength={80} />
                    <input type="email" value={mMail} onChange={(e) => setMMail(e.target.value)} placeholder="E-posta adresiniz" aria-label="E-posta adresiniz" maxLength={120} />
                    <textarea
                      value={mText}
                      onChange={(e) => setMText(e.target.value)}
                      placeholder="Mesajınız veya randevu için uygun olduğunuz gün ve saat…"
                      aria-label="Mesajınız"
                      rows={4}
                      maxLength={2000}
                    />
                    {mErr && <p className="bd-err">{mErr}</p>}
                    <button type="submit" className="bd-pill gold">
                      Gönder <Icon name="send" size={18} />
                    </button>
                  </form>
                )}
              </section>
            )}
          </div>

          <aside className="od-side">
            <section className="od-card od-official">
              <h2>
                <Icon name="shieldOk" size={28} className="gold-icon" /> Yetki ve Resmi Bilgiler
              </h2>
              <dl>
                {[
                  ["Ticari Unvan", info.title],
                  ["Yetki Belgesi No", o.licensed ? info.licenseNo : "—"],
                  ["Vergi No", info.taxNo],
                  ["MERSİS No", info.mersis],
                ].map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                    {v !== "—" && <img src="/blog/detay/verified.png" alt="Doğrulandı" />}
                  </div>
                ))}
              </dl>
            </section>

            <section className="od-card od-loc">
              <h2>
                <Icon name="mapPin" size={28} className="gold-icon" /> Konum ve İletişim
              </h2>
              <div className="od-loc-body">
                <a href={`https://www.google.com/maps/search/?api=1&query=${mapsQ}`} target="_blank" rel="noopener noreferrer" className="od-map" aria-label="Haritada aç">
                  <img src="/iletisim/harita.jpg" alt="" />
                  <img src="/iletisim/pin.png" alt="" className="od-pin" />
                </a>
                <ul>
                  <li>
                    <Icon name="mapPin" size={20} />
                    <span>{info.address}</span>
                  </li>
                  <li>
                    <Icon name="phone" size={20} />
                    {showPhone ? <a href={`tel:+${info.mobile}`}>{info.phone}</a> : <button type="button" onClick={() => setShowPhone(true)}>{maskedPhone} · Göster</button>}
                  </li>
                  <li>
                    <Icon name="envelope" size={20} />
                    <a href={`mailto:${info.email}`}>{info.email}</a>
                  </li>
                  <li>
                    <Icon name="clock" size={20} />
                    <span>
                      {info.hours.map(([d, h]) => (
                        <span key={d} className="od-hr">
                          {d}: {h}
                        </span>
                      ))}
                    </span>
                  </li>
                </ul>
              </div>
              <a href={`https://www.google.com/maps/dir/?api=1&destination=${mapsQ}`} target="_blank" rel="noopener noreferrer" className="od-dir" aria-label="Yol tarifi al">
                <Icon name="external" size={20} />
              </a>
            </section>

            {similar.length > 0 && (
              <section className="od-card od-similar">
                <h2>
                  <Icon name="office" size={26} className="gold-icon" /> {o.district}’deki Diğer Ofisler
                </h2>
                <ul>
                  {similar.map((s) => (
                    <li key={s.id}>
                      <a href={`/emlak-ofisleri/${s.slug}`}>
                        <img src={s.logo} alt="" />
                        <span>
                          <strong>{s.name}</strong>
                          <small>
                            ★ {s.rating.toLocaleString("tr-TR", { minimumFractionDigits: 1 })} · {s.hood}
                          </small>
                        </span>
                        <Icon name="chevronThin" size={14} rotate={-90} />
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </aside>
        </div>
      </div>

      {full && (
        <div className="ab-modal od-lightbox" role="dialog" aria-modal="true" aria-label="Fotoğraflar" onMouseDown={(e) => e.target === e.currentTarget && setFull(false)}>
          <button type="button" className="ab-x" aria-label="Kapat" onClick={() => setFull(false)}>
            ×
          </button>
          <button type="button" className="od-nav prev" aria-label="Önceki fotoğraf" onClick={() => setIdx((i) => (i - 1 + photos.length) % photos.length)}>
            <Icon name="chevronThin" size={18} rotate={90} />
          </button>
          <img src={photos[idx]} alt="" />
          <button type="button" className="od-nav next" aria-label="Sonraki fotoğraf" onClick={() => setIdx((i) => (i + 1) % photos.length)}>
            <Icon name="chevronThin" size={18} rotate={-90} />
          </button>
          <span className="od-lb-count">
            {idx + 1} / {photos.length}
          </span>
        </div>
      )}

      {toast && (
        <div className="bd-toast" role="status">
          {toast}
        </div>
      )}
    </div>
  );
}

/** Ofis danışmanı kartı: numara ilk başta gizli, "Göster" ile açılır */
function TeamCard({ m }: { m: TeamMember }) {
  const [show, setShow] = useState(false);
  const ph = formatPhone(m.phone);
  const d = phoneDigits(m.phone);
  const initials = m.name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w.charAt(0).toLocaleUpperCase("tr"))
    .join("");
  return (
    <li>
      <span className="od-tm-avatar" aria-hidden="true">
        {initials}
      </span>
      <span className="od-tm-text">
        <strong>{m.name}</strong>
        <small>{m.title || "Gayrimenkul Danışmanı"}</small>
        {show ? (
          <a href={`tel:+${d}`} className="od-tm-phone">
            <Icon name="phone" size={15} /> {ph}
          </a>
        ) : (
          <button type="button" className="od-tm-phone" onClick={() => setShow(true)}>
            <Icon name="phone" size={15} /> {ph.replace(/\d{2} \d{2}$/, "•• ••")} <u>Göster</u>
          </button>
        )}
      </span>
      {d && (
        <a href={`https://wa.me/${d}`} target="_blank" rel="noopener noreferrer" className="od-tm-wa" aria-label={`${m.name} ile WhatsApp`}>
          <Brand icon={faWhatsapp} />
        </a>
      )}
    </li>
  );
}
