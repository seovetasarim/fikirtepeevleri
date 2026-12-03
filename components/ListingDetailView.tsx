"use client";

import { useFavorites } from "@/lib/favorites";
import StatusRibbon from "./StatusRibbon";
import { useCallback, useEffect, useRef, useState } from "react";
import PhotoLightbox, { useSwipe } from "./PhotoLightbox";
import DetailTabs from "@/components/DetailTabs";
import Icon from "./Icon";
import Brand from "./Brand";
import { faWhatsapp, faFacebookF, faXTwitter, faLinkedinIn } from "@fortawesome/free-brands-svg-icons";
import { formatTL } from "@/data/listings";
import type { ListingDetail } from "@/lib/detail";

function SectionTitle({ children }: { children: React.ReactNode }) {
  return <h2 className="dtitle">{children}</h2>;
}

/* ---------- Galeri ---------- */
function Gallery({ d }: { d: ListingDetail }) {
  const [i, setI] = useState(0);
  const { has, toggle } = useFavorites();
  const fav = has(d.listing.id);
  const [full, setFull] = useState(false);
  const n = d.gallery.length;
  const prev = useCallback(() => setI((x) => (x - 1 + n) % n), [n]);
  const next = useCallback(() => setI((x) => (x + 1) % n), [n]);
  const swipe = useSwipe(prev, next);
  const thumbsRef = useRef<HTMLDivElement>(null);
  const SHOW = 5;

  // galeri kapalıyken sayfadaki ok tuşları fotoğraf değiştirir
  useEffect(() => {
    if (full) return;
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t.closest("input, textarea, select, [contenteditable]")) return;
      if (e.key === "ArrowLeft") prev();
      else if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [prev, next, full]);

  // mobilde aktif küçük resim görünür kalsın
  useEffect(() => {
    const box = thumbsRef.current;
    const el = box?.children[i] as HTMLElement | undefined;
    if (box && el && box.scrollWidth > box.clientWidth) box.scrollTo({ left: el.offsetLeft - (box.clientWidth - el.offsetWidth) / 2, behavior: "smooth" });
  }, [i]);

  const open = (k = i) => {
    setI(k);
    setFull(true);
  };

  return (
    <div className="dgallery">
      <div className="dphoto" {...swipe.handlers}>
        <button
          type="button"
          className="dphoto-open"
          onClick={() => !swipe.moved.current && open()}
          aria-label={`${d.title} – fotoğrafı büyüt (${i + 1} / ${n})`}
        >
          <img key={d.gallery[i]} src={d.gallery[i]} alt={`${d.title} - fotoğraf ${i + 1}`} fetchPriority={i === 0 ? "high" : undefined} draggable={false} />
        </button>
        <StatusRibbon status={d.listing.status} variant="detail" />
        <div className="dbadges">
          {d.listing.featured && (
            <span className="badge-featured in-row">
              <Icon name="starFilled" size={15} />
              ÖNE ÇIKAN
            </span>
          )}
          <span className="dbadge navy">PROJEYE UYGUN</span>
        </div>
        <button type="button" className={`dfav${fav ? " on" : ""}`} aria-label="Favorilere ekle" aria-pressed={fav} onClick={() => toggle(d.listing.id)}>
          <Icon name="heart" size={28} />
        </button>
        {n > 1 && (
          <>
            <button type="button" className="darrow left" aria-label="Önceki fotoğraf" onClick={prev}>
              <Icon name="chevronThin" size={18} rotate={90} />
            </button>
            <button type="button" className="darrow right" aria-label="Sonraki fotoğraf" onClick={next}>
              <Icon name="chevronThin" size={18} rotate={-90} />
            </button>
          </>
        )}
        <button type="button" className="dcount" onClick={() => open()} aria-label="Tam ekran galeri">
          <Icon name="fullscreen" size={20} />
          {i + 1} / {n}
        </button>
        <span className="ddots" aria-hidden="true">
          {d.gallery.map((_, k) => (
            <i key={k} className={k === i ? "on" : ""} />
          ))}
        </span>
      </div>
      <div className="dthumbs" ref={thumbsRef}>
        {d.gallery.map((src, k) => {
          const more = k === SHOW - 1 && n > SHOW ? n - SHOW : 0;
          return (
            <button
              key={src + k}
              type="button"
              className={`dthumb${k === i ? " active" : ""}${k >= SHOW ? " extra" : ""}${more ? " has-more" : ""}`}
              onClick={() => (more && window.matchMedia("(min-width: 761px)").matches ? open(k) : setI(k))}
              aria-label={more ? `Tüm fotoğrafları gör (+${more})` : `Fotoğraf ${k + 1}`}
            >
              <img src={src} alt={`${d.title} – küçük fotoğraf ${k + 1}`} loading="lazy" draggable={false} />
              {more > 0 && <span className="dthumb-more">+{more}</span>}
            </button>
          );
        })}
      </div>

      {full && <PhotoLightbox photos={d.gallery} index={i} title={d.title} onIndex={setI} onClose={() => setFull(false)} />}
    </div>
  );
}

/* ---------- Paylaş ---------- */
function Share({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);
  const [url, setUrl] = useState("");
  useEffect(() => setUrl(window.location.href), []);
  const enc = encodeURIComponent;
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {}
  };
  return (
    <section className="dcard">
      <SectionTitle>Bu İlanı Paylaş</SectionTitle>
      <div className="dshare">
        <button type="button" className="dshare-btn link" onClick={copy} aria-label="Bağlantıyı kopyala">
          <Icon name="link" size={22} />
        </button>
        <a className="dshare-btn wa" href={`https://wa.me/?text=${enc(title + " " + url)}`} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp ile paylaş">
          <Brand icon={faWhatsapp} />
        </a>
        <a className="dshare-btn fb" href={`https://www.facebook.com/sharer/sharer.php?u=${enc(url)}`} target="_blank" rel="noopener noreferrer" aria-label="Facebook ile paylaş">
          <Brand icon={faFacebookF} />
        </a>
        <a className="dshare-btn x" href={`https://x.com/intent/post?text=${enc(title)}&url=${enc(url)}`} target="_blank" rel="noopener noreferrer" aria-label="X ile paylaş">
          <Brand icon={faXTwitter} />
        </a>
        <a className="dshare-btn li" href={`https://www.linkedin.com/sharing/share-offsite/?url=${enc(url)}`} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn ile paylaş">
          <Brand icon={faLinkedinIn} />
        </a>
      </div>
      {copied && <span className="dcopied">Bağlantı kopyalandı</span>}
    </section>
  );
}

export default function ListingDetailView({ d }: { d: ListingDetail }) {
  const l = d.listing;
  const a0 = d.agent;
  // ilan sahibinin profilinde seçtiği hazır resim / ofis amblemi (sunucudan gelir)
  const a = a0;

  return (
    <div className="dwrap">
    <div className="dmain">
      {/* ---------- 1. sütun: galeri ve detaylar ---------- */}
      <div className="dcol dcol-a">
        <Gallery d={d} />
      </div>

      {/* ---------- 2. sütun: başlık, fiyat, iletişim, konum, evraklar ---------- */}
      <div className="dcol dcol-b">
        <header className="dhead">
          <h1>{d.title}</h1>
          <span className="dloc">
            <Icon name="mapPin" size={18} className="gold-icon" />
            {d.location ?? "İstanbul, Kadıköy, Fikirtepe"}
          </span>
        </header>

        <div className="dstats">
          {d.stats.map((s) => (
            <div key={s.label} className="dstat">
              <Icon name={s.icon} className="gold-icon dstat-icon" />
              <strong>{s.value}</strong>
              <small>{s.label}</small>
            </div>
          ))}
        </div>

        <div className="dprice">
          <strong>
            {formatTL(l.price)} TL {d.priceSuffix !== "" && <span>{d.priceSuffix ?? "/ ay"}</span>}
          </strong>
          {d.deposit > 0 && (
            <span className="ddeposit">
              <Icon name="info" size={20} />
              <span>
                Kira Depozitosu:
                <br />
                {formatTL(d.deposit)} TL
              </span>
            </span>
          )}
        </div>

        <div className="dactions">
          <a href={`tel:${a.mobile}`} className="dbtn gold">
            <Icon name="phone" size={20} />
            <span className="dbtn-sep" />
            Hemen Ara
          </a>
          <a href={`mailto:${a.email}?subject=${encodeURIComponent(d.ilanNo + " – " + d.title)}`} className="dbtn navy">
            <Icon name="envelope" size={20} className="gold-icon" />
            <span className="dbtn-sep" />
            Mesaj Gönder
          </a>
          <a
            href={`https://wa.me/${a.whatsapp}?text=${encodeURIComponent(d.ilanNo + " numaralı ilanınız hakkında bilgi almak istiyorum.")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="dbtn navy wide wa"
          >
            <Brand icon={faWhatsapp} className="dbtn-brand" />
            <span className="dbtn-sep" />
            WhatsApp
          </a>
        </div>
      </div>

      <DetailTabs d={d} />

      {/* ---------- 3. sütun: danışman, paylaş, ilan bilgileri ---------- */}
      <div className="dcol dcol-c">
        <section className="dcard dagent">
          <div className="dagent-top">
            <span className={`dagent-avatar office${a.kind === "office" ? " is-office" : " is-person"}`} aria-hidden="true">
              <img src={a.avatar} alt="" />
              {a.verified && <img src="/detail/badge-verified.png" alt="" className="dagent-verified" />}
            </span>
            <div className="dagent-id">
              <strong>{a.href ? <a href={a.href}>{a.name}</a> : a.name}</strong>
              <small>{a.kind === "office" ? "Emlak Ofisi" : "Sahibinden"} · {a.since}’den beri üye</small>
              {a.person && (
                <span className="dagent-person">
                  <Icon name="user" size={14} /> Danışman: <b>{a.person}</b>
                </span>
              )}
            </div>
            <button type="button" className="dagent-fav" aria-label="Takip et">
              <Icon name="heart" size={22} className="gold-icon" />
            </button>
          </div>

          <ul className="dbadges-row" aria-label="Üyelik">
            {a.kind === "office" ? (
              <li className="dmember">
                <img src="/detail/badge-corporate.png" alt="" />
                Kurumsal Üye
              </li>
            ) : (
              <li className="dmember">
                <img src="/detail/badge-individual.png" alt="" />
                Bireysel Üye
              </li>
            )}
            {a.verified ? (
              <li className="dmember verified">
                <img src="/detail/badge-verified.png" alt="" />
                Onaylı Üye
              </li>
            ) : (
              <li className="dmember muted">Onay bekliyor</li>
            )}
          </ul>

          <a href={`mailto:${a.email}?subject=${encodeURIComponent(d.ilanNo + " – " + d.title)}`} className="dbtn gold block">
            <Icon name="envelope" size={20} />
            <span className="dbtn-sep" />
            {a.kind === "office" ? "Danışmana Sor" : "Ev Sahibine Sor"}
          </a>

          <div className={`dcall${a.landline ? "" : " three"}`}>
            <a href={`tel:${a.mobile}`} className="dcall-btn" aria-label="Cep telefonunu ara">
              <Icon name="mobile" size={22} className="gold-icon" />
              <span>Cep</span>
            </a>
            {a.landline && (
              <a href={`tel:${a.landline}`} className="dcall-btn" aria-label="Sabit hattı ara">
                <Icon name="landline" size={22} className="gold-icon" />
                <span>Sabit</span>
              </a>
            )}
            <a href={`mailto:${a.email}?subject=${encodeURIComponent(d.ilanNo)}`} className="dcall-btn" aria-label="E-posta gönder">
              <Icon name="envelope" size={22} className="gold-icon" />
              <span>E-posta</span>
            </a>
            <a
              href={`https://wa.me/${a.whatsapp}?text=${encodeURIComponent(d.ilanNo + " numaralı ilanınız hakkında bilgi almak istiyorum.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="dcall-btn"
              aria-label="WhatsApp ile yaz"
            >
              <Brand icon={faWhatsapp} className="dcall-wa" />
              <span>WhatsApp</span>
            </a>
          </div>

          <a href={a.href ?? "/"} className="dbtn navy wide block">
            Tüm İlanlarını Gör <Icon name="chevronThin" size={12} rotate={-90} />
          </a>
        </section>

        <Share title={d.title} />

        <aside className="dwarn" aria-labelledby="dwarn-title">
          <Icon name="shieldOk" className="dwarn-mark" />
          <h2 id="dwarn-title" className="dwarn-title">
            <Icon name="warning" className="dwarn-title-icon" />
            Önemli Uyarı
          </h2>
          <p>
            Bu ilanda yer alan bilgiler, ilanı veren kişi veya kurum tarafından sağlanmıştır. İlan içeriğinin
            doğruluğu, güncelliği ve yasal durumu ile ilgili sorumluluk ilan sahibine aittir. İşlem yapmadan önce
            yerinde görmenizi ve gerekli kontrolleri yapmanızı tavsiye ederiz.
          </p>
          <ul className="dwarn-tips">
            <li>
              <Icon name="pinLine" className="dwarn-tip-icon" />
              Yerinde Görün
            </li>
            <li>
              <Icon name="docSearch" className="dwarn-tip-icon" />
              Belgeleri Kontrol Edin
            </li>
            <li>
              <Icon name="shieldOk" className="dwarn-tip-icon" />
              Güvenli İşlem Yapın
            </li>
          </ul>
        </aside>
      </div>
    </div>
    </div>
  );
}
