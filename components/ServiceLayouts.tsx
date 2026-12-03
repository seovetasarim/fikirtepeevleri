"use client";

import { useState, type FormEvent } from "react";
import { faGoogle, faMeta, faYoutube } from "@fortawesome/free-brands-svg-icons";
import Icon, { type IconName } from "./Icon";
import Brand from "./Brand";
import ServiceRequest, { saveRequest } from "./ServiceRequest";
import { GoldWave } from "./ServicesPage";
import { SERVICES, serviceHref, serviceName, type ServiceItem } from "@/data/services";
import { GENERIC, KIRALAMA_FAQ, type Feature, type Step } from "@/data/serviceLayouts";
import { CONTACT, telHref, waHref } from "@/data/company";
import { LOCATIONS } from "@/data/market";
import { avatarSrc } from "@/data/avatars";

const SV = "/hizmetler/sv";
const others = (slug: string, pick: string[]) => pick.filter((p) => p !== slug).slice(0, 4).map((p) => SERVICES.find((s) => s.slug === p)!).filter(Boolean);

function useRequest(s: ServiceItem, title: string) {
  const [open, setOpen] = useState(false);
  const modal = <ServiceRequest open={open} onClose={() => setOpen(false)} service={s.slug} title={title} />;
  return { openReq: () => setOpen(true), modal };
}

function Crumb({ s }: { s: ServiceItem }) {
  return (
    <nav className="sv-crumb" aria-label="Sayfa yolu">
      <Icon name="homeFilled" size={18} className="gold-icon" />
      <a href="/hizmetler">Hizmetler</a>
      <span aria-hidden="true">›</span>
      <strong>{serviceName(s)}</strong>
    </nav>
  );
}

function Ring({ icon, size = "md" }: { icon: IconName; size?: "sm" | "md" | "lg" }) {
  return (
    <span className={`sv-ring ${size}`} aria-hidden="true">
      <Icon name={icon} className="gold-icon" />
    </span>
  );
}

/* ======================= Diğer hizmetler kartları ======================= */
function OthersA({ slug }: { slug: string }) {
  const list = others(slug, ["alim-satim-danismanligi", "kira-sozlesmesi-hazirlama", "dask-konut-sigortasi", "evden-eve-nakliyat", "hukuki-danismanlik", "gayrimenkul-degerleme"]);
  return (
    <section className="sv-others-a">
      <h2 className="sv-h2">Diğer Hizmetlerimiz</h2>
      <ul>
        {list.map((o) => (
          <li key={o.slug}>
            <a href={serviceHref(o)}>
              <img src={o.photo} alt="" loading="lazy" />
              <span className="sv-oa-bar">
                <Ring icon={o.icon} size="sm" />
                <strong>{serviceName(o)}</strong>
                <span className="sv-go" aria-hidden="true">
                  <Icon name="arrowRight" size={16} />
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

function OthersB({ slug }: { slug: string }) {
  const list = others(slug, ["alim-satim-danismanligi", "kira-sozlesmesi-hazirlama", "dask-konut-sigortasi", "hukuki-danismanlik", "gayrimenkul-degerleme"]);
  return (
    <section className="sv-others-b">
      <div className="sv-ob-head">
        <h2 className="sv-h2 plain">
          <Icon name="grid2" size={30} className="gold-icon" /> Diğer Hizmetlerimiz
        </h2>
        <a href="/hizmetler" className="sv-outline">
          Tüm Hizmetleri Gör <Icon name="arrowRight" size={16} />
        </a>
      </div>
      <ul>
        {list.map((o) => (
          <li key={o.slug}>
            <a href={serviceHref(o)}>
              <img src={o.photo} alt="" loading="lazy" />
              <Icon name={o.icon} size={40} className="gold-icon sv-ob-icon" />
              <strong>{serviceName(o)}</strong>
              <span className="sv-ob-go" aria-hidden="true">
                <Icon name="arrowRight" size={16} />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

function StepsRow({ steps, numbered = false }: { steps: Step[]; numbered?: boolean }) {
  return (
    <ol className={`sv-steps${numbered ? " numbered" : ""}`}>
      {steps.map((st, i) => (
        <li key={st.title}>
          <span className="sv-step-ic">
            <Ring icon={st.icon} size="lg" />
            {numbered && <b className="sv-step-no">{i + 1}</b>}
          </span>
          <strong>{st.title}</strong>
          <p>{st.text}</p>
        </li>
      ))}
    </ol>
  );
}

/* ======================= Ortak şablon ======================= */
export function GenericLayout({ s }: { s: ServiceItem }) {
  const g = GENERIC[s.slug];
  const { openReq, modal } = useRequest(s, `${serviceName(s)} Talebi`);
  return (
    <div className="sv sv-dark">
      <section className="sv-hero sv-hero-genel">
        <img src={`${SV}/hero-genel.jpg`} alt="" className="sv-hero-bg" />
        <div className="container sv-hero-in">
          <a href="/hizmetler" className="sv-badge">
            <Icon name="homeFilled" size={18} className="gold-icon" /> Hizmetler
          </a>
          <h1>
            {g.heroTitle[0]}
            {g.heroTitle[1] && (
              <>
                <br />
                {g.heroTitle[1]}
              </>
            )}
          </h1>
          <p className="sv-lead">{g.heroText}</p>
          <span className="hz-line" aria-hidden="true" />
          <div className="sv-btns">
            <button type="button" className="ck-btn gold sv-btn" onClick={openReq}>
              <Icon name="calendar" size={22} /> {g.primary} <Icon name="arrowRight" size={18} />
            </button>
            <a href={telHref(CONTACT.phone)} className="ck-btn navy sv-btn">
              <Icon name="phone" size={20} /> Hemen Bilgi Al
            </a>
          </div>
        </div>
      </section>

      <div className="container">
        <section className="sv-about">
          <img src={g.aboutImage} alt={serviceName(s)} className="sv-frame-img" />
          <div>
            <h2 className="sv-h2">Hizmet Hakkında</h2>
            <p className="sv-p">{g.aboutText}</p>
            <ul className="sv-badges">
              {g.badges.map((b) => (
                <li key={b.label}>
                  <Icon name={b.icon} size={36} className="gold-icon" />
                  <span>{b.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="sv-block">
          <h2 className="sv-h2 line">Nasıl Çalışır?</h2>
          <StepsRow steps={g.steps} />
        </section>

        <section className="sv-cta">
          <img src={`${SV}/emblem-1.png`} alt="" className="sv-cta-emblem" />
          <strong className="sv-cta-title">
            {g.ctaTitle[0]}
            <br />
            {g.ctaTitle[1]}
          </strong>
          <span className="sv-cta-sep" aria-hidden="true" />
          <p>{g.ctaText}</p>
          <button type="button" className="ck-btn gold sv-cta-btn" onClick={openReq}>
            <Icon name="pencil" size={22} /> {g.ctaButton} <Icon name="arrowRight" size={18} />
          </button>
        </section>

        <OthersA slug={s.slug} />
      </div>
      {modal}
    </div>
  );
}

/* ======================= Gayrimenkul Değerleme ======================= */
const TYPES = ["Daire", "Müstakil Ev", "Villa", "Residans", "İş Yeri", "Ofis", "Arsa", "Bina"];

export function DegerlemeLayout({ s }: { s: ServiceItem }) {
  const [f, setF] = useState({ type: "", il: "İstanbul", ilce: "", hood: "", m2: "", name: "", phone: "", email: "" });
  const [err, setErr] = useState("");
  const [sent, setSent] = useState(false);
  const set = (k: keyof typeof f, v: string) => setF((p) => ({ ...p, [k]: v, ...(k === "ilce" ? { hood: "" } : {}) }));
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!f.type) return setErr("Gayrimenkul türünü seçin.");
    if (!f.ilce) return setErr("İlçe seçin.");
    if (f.name.trim().length < 2) return setErr("Adınızı ve soyadınızı yazın.");
    if (f.phone.replace(/\D/g, "").length < 10) return setErr("Geçerli bir telefon numarası yazın.");
    if (f.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) return setErr("E-posta adresini kontrol edin.");
    setErr("");
    saveRequest({ service: s.slug, ...f })
      .then(() => setSent(true))
      .catch(() => setErr("Talebiniz gönderilemedi. Lütfen tekrar deneyin."));
  };
  const features: Feature[] = [
    { icon: "shieldOk", label: "Uzman\nDeğerleme Ekibi" },
    { icon: "barChart", label: "Güncel\nPiyasa Verileri" },
    { icon: "svcContract", label: "Detaylı\nRaporlama" },
    { icon: "shieldCheck", label: "Güvenilir ve\nŞeffaf Süreç" },
  ];
  const steps: Step[] = [
    { icon: "svcContract", title: "Talep Oluşturun", text: "Formu doldurarak değerleme talebinizi iletin." },
    { icon: "calendar", title: "Analiz ve İnceleme", text: "Uzmanlarımız, taşınmaz ve bölge verilerini detaylıca inceler." },
    { icon: "barChart", title: "Raporlama", text: "Güncel piyasa verileriyle detaylı değerleme raporu hazırlanır." },
    { icon: "check", title: "Sonuç ve Teslim", text: "Hazırlanan rapor size dijital olarak iletilir." },
  ];
  return (
    <div className="sv sv-dark">
      <section className="sv-hero sv-hero-deg">
        <img src={`${SV}/hero-degerleme.jpg`} alt="" className="sv-hero-bg" />
        <div className="container sv-hero-in">
          <div className="sv-title-icon">
            <span className="sv-tile" aria-hidden="true">
              <Icon name="barChart" className="gold-icon" />
            </span>
            <h1>
              Gayrimenkul
              <br />
              <span className="gold">Değerleme Hizmeti</span>
            </h1>
          </div>
          <p className="sv-lead">Nitelikli uzman ekibimizle, konut, işyeri, arsa ve ticari mülklerinizin güncel piyasa değerini profesyonel raporlarla belirliyoruz.</p>
          <span className="hz-line" aria-hidden="true" />
          <ul className="sv-feats">
            {features.map((x) => (
              <li key={x.label}>
                <Ring icon={x.icon} />
                <span>{x.label}</span>
              </li>
            ))}
          </ul>
        </div>
        <span className="sv-hero-arc" aria-hidden="true" />
      </section>

      <div className="container sv-deg-grid">
        <div>
          <section className="sv-what">
            <img src={`${SV}/icerik-2.jpg`} alt="Gayrimenkul değerleme" className="sv-round-img" />
            <div>
              <h2 className="sv-h2 sans">Gayrimenkul Değerleme Nedir?</h2>
              <p className="sv-p">Gayrimenkulün konumu, fiziksel özellikleri, imar durumu, bölge rayiçleri ve piyasa koşulları dikkate alınarak belirlenen, bağımsız ve objektif piyasa değeridir.</p>
              <ul className="sv-checks">
                <li>Satış ve kiralama kararlarında doğru fiyatlama</li>
                <li>Banka kredisi ve teminat işlemleri için güvenilir rapor</li>
                <li>Yatırım planlaması ve portföy yönetiminde yol gösterici</li>
              </ul>
            </div>
          </section>
          <section className="sv-block bordered">
            <h2 className="sv-h2 sans">Değerleme Süreci Nasıl İşler?</h2>
            <StepsRow steps={steps} numbered />
          </section>
        </div>

        <aside className="sv-form-card" id="talep">
          <h2>
            <Icon name="svcContract" size={34} className="gold-icon" /> Değerleme Talep Formu
          </h2>
          <p>Gayrimenkulünüz için hızlıca değerleme talebi oluşturun.</p>
          {sent ? (
            <div className="sr-sent" role="status">
              <Icon name="check" size={22} /> Talebiniz alındı. Uzmanımız en kısa sürede sizinle iletişime geçecek.
            </div>
          ) : (
            <form onSubmit={submit} noValidate>
              <label className="sv-field">
                <Icon name="home" size={20} />
                <select value={f.type} onChange={(e) => set("type", e.target.value)} aria-label="Gayrimenkul Türü">
                  <option value="">Gayrimenkul Türü</option>
                  {TYPES.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </label>
              <div className="sv-row2">
                <label className="sv-field">
                  <Icon name="mapPin" size={20} />
                  <select value={f.il} onChange={(e) => set("il", e.target.value)} aria-label="İl">
                    <option>İstanbul</option>
                  </select>
                </label>
                <label className="sv-field">
                  <Icon name="mapPin" size={20} />
                  <select value={f.ilce} onChange={(e) => set("ilce", e.target.value)} aria-label="İlçe">
                    <option value="">İlçe</option>
                    {Object.keys(LOCATIONS).map((d) => (
                      <option key={d}>{d}</option>
                    ))}
                  </select>
                </label>
              </div>
              <label className="sv-field">
                <Icon name="mapFold" size={20} />
                <input list="sv-hoods" value={f.hood} onChange={(e) => set("hood", e.target.value)} placeholder="Mahalle" aria-label="Mahalle" />
                <datalist id="sv-hoods">
                  {(LOCATIONS[f.ilce] ?? []).map((h) => (
                    <option key={h} value={h} />
                  ))}
                </datalist>
              </label>
              <label className="sv-field">
                <b className="sv-m2">m²</b>
                <input value={f.m2} onChange={(e) => set("m2", e.target.value.replace(/\D/g, ""))} placeholder="Brüt m² (isteğe bağlı)" aria-label="Brüt metrekare" inputMode="numeric" />
              </label>
              <label className="sv-field">
                <Icon name="user" size={20} />
                <input value={f.name} onChange={(e) => set("name", e.target.value)} placeholder="Ad Soyad" aria-label="Ad Soyad" />
              </label>
              <div className="sv-row2">
                <label className="sv-field">
                  <Icon name="phone" size={20} />
                  <input value={f.phone} onChange={(e) => set("phone", e.target.value)} placeholder="Telefon" aria-label="Telefon" inputMode="tel" />
                </label>
                <label className="sv-field">
                  <Icon name="envelope" size={20} />
                  <input value={f.email} onChange={(e) => set("email", e.target.value)} placeholder="E-posta" aria-label="E-posta" inputMode="email" />
                </label>
              </div>
              {err && <p className="bd-err">{err}</p>}
              <button type="submit" className="ck-btn gold sv-form-btn">
                <Icon name="send" size={22} /> Değerleme Talebi Oluştur
              </button>
              <p className="sv-lock">
                <Icon name="lock" size={14} /> Bilgileriniz gizlilik politikamız kapsamında korunmaktadır.
              </p>
            </form>
          )}
        </aside>
      </div>

      <div className="container">
        <OthersB slug={s.slug} />
      </div>
    </div>
  );
}

/* ======================= Gayrimenkul Danışmanlığı ======================= */
export function DanismanlikLayout({ s }: { s: ServiceItem }) {
  const { openReq, modal } = useRequest(s, "Danışmanla İletişime Geçin");
  const [showPhone, setShowPhone] = useState(false);
  const scope = ["Alım – Satım Danışmanlığı", "Yatırım Analizi ve Getiri Raporu", "Piyasa Değerleme (Ekspertiz)", "Portföy Yönetimi", "Kira ve Kiracı Yönetimi", "Tapu ve Resmî İşlemler Desteği"];
  const why: Step[] = [
    { icon: "shieldOk", title: "Uzman Kadro", text: "Bölgeye hâkim, deneyimli danışmanlarımızla çalışın." },
    { icon: "layers", title: "Kapsamlı Hizmet", text: "Tüm süreci tek noktadan profesyonelce yönetin." },
    { icon: "bolt", title: "Hızlı ve Etkin Süreç", text: "Zaman kaybetmeden sonuca ulaşın." },
    { icon: "users", title: "Kişiye Özel Çözümler", text: "İhtiyacınıza en uygun stratejiyi birlikte belirleyelim." },
  ];
  const process: Step[] = [
    { icon: "chat", title: "İhtiyaç Analizi", text: "Talep ve beklentilerinizi detaylı olarak dinliyoruz." },
    { icon: "search", title: "Piyasa Araştırması", text: "Bölge ve portföy analizini yapıyoruz." },
    { icon: "barChart", title: "Strateji ve Planlama", text: "Size özel en uygun çözümü oluşturuyoruz." },
    { icon: "document", title: "Süreç Yönetimi", text: "Tüm resmî işlemleri takip ediyoruz." },
    { icon: "key", title: "Sonuç ve Teslim", text: "Tapu ve teslim sürecini güvenle tamamlıyoruz." },
  ];
  const masked = CONTACT.phone.replace(/\d{2} \d{2}$/, "•• ••");
  return (
    <div className="sv sv-dark">
      <section className="sv-hero sv-hero-dan">
        <img src={`${SV}/hero-danismanlik.jpg`} alt="" className="sv-hero-bg" />
        <div className="container sv-hero-in">
          <Crumb s={s} />
          <h1>
            Gayrimenkul
            <br />
            <span className="gold">Danışmanlığı</span>
          </h1>
          <p className="sv-lead">Gayrimenkul alım, satım ve yatırım süreçlerinizde uzman ekibimizle yanınızdayız.</p>
          <span className="hz-line wide" aria-hidden="true" />
          <ul className="sv-feats inline">
            <li>
              <Icon name="shieldOk" size={38} className="gold-icon" />
              <span>Güvenilir{"\n"}Danışmanlık</span>
            </li>
            <li>
              <Icon name="barChart" size={38} className="gold-icon" />
              <span>Doğru{"\n"}Yatırım Analizi</span>
            </li>
            <li>
              <Icon name="handshake" size={42} className="gold-icon" />
              <span>Başlangıçtan{"\n"}Tapu Teslimine Destek</span>
            </li>
          </ul>
        </div>
      </section>

      <div className="container sv-dan">
        <section className="sv-panel sv-scope">
          <img src={`${SV}/icerik-3.jpg`} alt="Gayrimenkul danışmanlığı" />
          <div>
            <h2 className="sv-h2">Hizmet Kapsamımız</h2>
            <p className="sv-p">Gayrimenkul süreçlerinizde, ihtiyaçlarınıza özel profesyonel danışmanlık sunuyor, en doğru kararı vermeniz için tüm süreci şeffaf, güvenli ve planlı şekilde yönetiyoruz.</p>
            <ul className="sv-checks two">
              {scope.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="sv-panel sv-agent">
          <div className="sv-agent-top">
            <img src="/footer/emblem.png" alt="" />
            <div>
              <small>Danışmanlık Hattı</small>
              <strong>Fikirtepe Evleri</strong>
              <span>Gayrimenkul Danışmanlık Ekibi</span>
              <span className="sv-stars">
                <em>Hafta içi 09:00 – 18:00</em>
              </span>
            </div>
          </div>
          <div className="sv-agent-btns">
            {showPhone ? (
              <a href={telHref(CONTACT.phone)} className="sv-abtn">
                <Icon name="phoneRing" size={24} className="gold-icon" />
                {CONTACT.phone.replace("+90 ", "0")}
              </a>
            ) : (
              <button type="button" className="sv-abtn" onClick={() => setShowPhone(true)} aria-label="Telefon numarasını göster">
                <Icon name="phoneRing" size={24} className="gold-icon" />
                {masked.replace("+90 ", "0")}
              </button>
            )}
            <a href={waHref(CONTACT.whatsapp)} target="_blank" rel="noopener noreferrer" className="sv-abtn">
              <Icon name="chat" size={24} className="gold-icon" />
              WhatsApp ile Yaz
            </a>
            <a href={`mailto:${CONTACT.email}?subject=${encodeURIComponent("Gayrimenkul danışmanlığı")}`} className="sv-abtn">
              <Icon name="envelope" size={24} className="gold-icon" />
              E-Posta Gönder
            </a>
            <button type="button" className="sv-abtn" onClick={openReq}>
              <Icon name="calendarCheck" size={24} className="gold-icon" />
              Randevu Oluştur
            </button>
          </div>
        </section>

        <section className="sv-panel sv-why">
          <h2 className="sv-h2 sans">
            <Icon name="award" size={32} className="gold-icon" /> Neden Biz?
          </h2>
          <ul>
            {why.map((w) => (
              <li key={w.title}>
                <Icon name={w.icon} size={40} className="gold-icon" />
                <span>
                  <strong>{w.title}</strong>
                  <small>{w.text}</small>
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section className="sv-panel sv-proc">
          <h2 className="sv-h2 sans">
            <Icon name="layers" size={32} className="gold-icon" /> Çalışma Sürecimiz
          </h2>
          <ol>
            {process.map((p, i) => (
              <li key={p.title}>
                <b className="sv-num">{i + 1}</b>
                <Icon name={p.icon} size={40} className="gold-icon" />
                <strong>{p.title}</strong>
                <small>{p.text}</small>
              </li>
            ))}
          </ol>
        </section>

        <section className="sv-cta wide">
          <img src={`${SV}/emblem-4.png`} alt="" className="sv-cta-emblem big" />
          <div className="sv-cta-mid">
            <strong className="sv-cta-serif">Gayrimenkul Danışmanlığımızdan Yararlanın</strong>
            <p>Uzman ekibimizle hemen iletişime geçin, size en uygun çözümü birlikte planlayalım.</p>
          </div>
          <button type="button" className="ck-btn gold sv-cta-btn" onClick={openReq}>
            <Icon name="user" size={24} /> Danışmanla İletişime Geç <Icon name="arrowRight" size={20} />
          </button>
        </section>
      </div>
      {modal}
    </div>
  );
}

/* ======================= Kiralama Yönetimi ======================= */
export function KiralamaLayout({ s }: { s: ServiceItem }) {
  const { openReq, modal } = useRequest(s, "Kiralama Yönetimi Talebi");
  const [allFaq, setAllFaq] = useState(false);
  const scope: (Step & { img: string })[] = [
    { icon: "search", title: "Doğru Kiracı Bulma", text: "Mülkünüz için güvenilir ve uygun kiracı adaylarını özenle seçiyoruz.", img: "/hizmetler/alim-satim.jpg" },
    { icon: "svcContract", title: "Sözleşme ve Hukuki Süreç", text: "Kira sözleşmesini hazırlıyor, tüm yasal süreçleri profesyonelce yönetiyoruz.", img: "/hizmetler/sozlesme.jpg" },
    { icon: "calendarCheck", title: "Kira Takibi ve Tahsilat", text: "Kira ödemelerini düzenli takip ediyor, zamanında tahsilatını sağlıyoruz.", img: `${SV}/icerik-8.jpg` },
    { icon: "tools", title: "Bakım ve Destek", text: "Kiracılık süresince oluşabilecek teknik sorunları hızlıca çözüyoruz.", img: `${SV}/icerik-9.jpg` },
  ];
  const adv = ["Zaman ve emek tasarrufu", "Güvenilir ve referanslı kiracılar", "Düzenli kira takibi", "Hukuki güvence ve sözleşme desteği", "Mülk bakım ve yönetim hizmetleri", "Profesyonel ve şeffaf süreç"];
  const steps: Step[] = [
    { icon: "clipboard", title: "1. Başvuru", text: "Form üzerinden hizmet talebinizi oluşturun." },
    { icon: "search", title: "2. Değerlendirme", text: "Mülkünüzü yerinde inceleyip kira analizi yapalım." },
    { icon: "users", title: "3. Kiracı Seçimi", text: "Uygun ve güvenilir kiracı adaylarını size sunalım." },
    { icon: "svcContract", title: "4. Sözleşme", text: "Kira sözleşmesini hazırlayalım ve yasal süreçleri tamamlayalım." },
    { icon: "gear", title: "5. Yönetim", text: "Kira takibi, bakım ve tüm süreç yönetimini biz üstlenelim." },
  ];
  const faq = KIRALAMA_FAQ;
  const shown = allFaq ? faq : faq.slice(0, 6);
  return (
    <div className="sv sv-light">
      <section className="sv-hero sv-hero-kir">
        <img src={`${SV}/hero-kiralama.jpg`} alt="" className="sv-hero-bg" />
        <div className="container sv-hero-in">
          <Icon name="houseKey" size={64} className="gold-icon sv-hero-mark" />
          <h1>
            Kiralama
            <br />
            Yönetimi
          </h1>
          <p className="sv-lead">
            Mülkünüzü güvenle kiraya verin,
            <br />
            tüm süreci profesyonel ekibimize bırakın.
          </p>
          <span className="hz-line" aria-hidden="true" />
          <ul className="sv-feats stack">
            {[
              ["shieldOk", "Güvenli Kiracı"],
              ["document", "Sözleşme Yönetimi"],
              ["svcCoins", "Kira Takibi"],
              ["gear", "Tam Süreç Yönetimi"],
            ].map(([ic, l]) => (
              <li key={l}>
                <Icon name={ic as IconName} size={34} className="gold-icon" />
                <span>{l}</span>
              </li>
            ))}
          </ul>
          <button type="button" className="ck-btn gold sv-btn" onClick={openReq}>
            <Icon name="calendar" size={22} /> Hizmet Talebi Oluştur <Icon name="arrowRight" size={18} />
          </button>
        </div>
        <GoldWave />
      </section>

      <div className="container">
        <div className="sv-head-row">
          <h2 className="sv-h2 dark">Hizmet Kapsamımız</h2>
          <p>Kiralama sürecinin tüm aşamalarını sizin adınıza planlıyor, yönetiyor ve sonuçlandırıyoruz.</p>
        </div>
        <ul className="sv-scope4">
          {scope.map((c) => (
            <li key={c.title}>
              <img src={c.img} alt="" loading="lazy" />
              <Icon name={c.icon} size={52} className="gold-icon sv-s4-icon" />
              <strong>{c.title}</strong>
              <p>{c.text}</p>
            </li>
          ))}
        </ul>

        <section className="sv-adv">
          <img src={`${SV}/icerik-4.jpg`} alt="Kiralık daire salon" />
          <div className="sv-adv-card">
            <h2>Ev Sahipleri İçin Avantajlar</h2>
            <ul className="sv-checks two light">
              {adv.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
            <img src={`${SV}/emblem-2.png`} alt="" className="sv-adv-emblem" />
          </div>
        </section>

        <div className="sv-head-row">
          <h2 className="sv-h2 dark">Kiralama Yönetimi Nasıl Çalışır?</h2>
          <p>Sadece 5 adımda, mülkünüzü güvenle kiraya veriyoruz.</p>
        </div>
        <ol className="sv-steps5">
          {steps.map((st) => (
            <li key={st.title}>
              <span className="sv-navy-dot">
                <Icon name={st.icon} size={28} className="gold-icon" />
              </span>
              <strong>{st.title}</strong>
              <p>{st.text}</p>
            </li>
          ))}
        </ol>

        <div className="sv-head-row">
          <h2 className="sv-h2 dark">Sıkça Sorulan Sorular</h2>
          {faq.length > 6 && (
            <button type="button" className="sv-outline light" onClick={() => setAllFaq((v) => !v)}>
              {allFaq ? "Daha az göster" : "Tüm soruları görüntüle"} <Icon name="arrowRight" size={16} />
            </button>
          )}
        </div>
        <div className="sv-faq2">
          {shown.map((f) => (
            <details key={f.q}>
              <summary>
                <span>{f.q}</span>
                <b aria-hidden="true">+</b>
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>

        <section className="sv-cta keys">
          <img src={`${SV}/icerik-7.jpg`} alt="" className="sv-cta-photo" />
          <div className="sv-cta-mid">
            <strong className="sv-cta-serif">Mülkünüzü Profesyonelce Yönetelim</strong>
            <p>Kira verme sürecinin tüm yükünü üzerinizden alalım. Hemen hizmet talebinizi oluşturun.</p>
          </div>
          <button type="button" className="ck-btn gold sv-cta-btn" onClick={openReq}>
            <Icon name="calendar" size={22} /> Hizmet Talebi Oluştur <Icon name="arrowRight" size={18} />
          </button>
        </section>
      </div>
      {modal}
    </div>
  );
}

/* ======================= İlan Tanıtım Hizmeti ======================= */
export function TanitimLayout({ s }: { s: ServiceItem }) {
  const { openReq, modal } = useRequest(s, "İlan Tanıtım Teklifi");
  const scope: { icon: IconName; title: string; img: string }[] = [
    { icon: "camera", title: "Profesyonel\nFotoğraf Çekimi", img: `${SV}/tanitim-1.jpg` },
    { icon: "video", title: "Tanıtım Videosu\nve Drone Çekimi", img: `${SV}/tanitim-2.jpg` },
    { icon: "cube", title: "3D Sanal Tur\n(360° Görüntü)", img: `${SV}/tanitim-3.jpg` },
    { icon: "pencil", title: "Etkileyici\nİlan Metni", img: `${SV}/tanitim-4.jpg` },
    { icon: "mapPin", title: "Lokasyon ve\nÇevre Analizi", img: `${SV}/tanitim-5.jpg` },
    { icon: "barChart", title: "Sosyal Medya\nTanıtım Paketleri", img: `${SV}/tanitim-6.jpg` },
  ];
  const where: { icon?: IconName; brand?: typeof faGoogle; title: string; sub: string; color?: string }[] = [
    { icon: "home", title: "Web Sitemiz", sub: "(Öne Çıkan İlanlarda)" },
    { brand: faGoogle, title: "Google", sub: "Arama Ağı", color: "#4285F4" },
    { brand: faMeta, title: "Meta", sub: "Hedefli Reklamlar", color: "#0866FF" },
    { brand: faYoutube, title: "YouTube", sub: "Video Tanıtımı", color: "#FF0000" },
    { icon: "envelope", title: "E-posta Bülteni", sub: "Kayıtlı Alıcı Ağı" },
    { icon: "bell", title: "Bildirim", sub: "(Duyuru)" },
    { icon: "users", title: "Sosyal Medya", sub: "Organik Paylaşımlar" },
    { icon: "share", title: "Sektörel", sub: "Partner Ağımız" },
  ];
  const results: { icon: IconName; value: string; label: string }[] = [
    { icon: "eye", value: "%300+", label: "Daha Fazla\nGörüntülenme" },
    { icon: "phoneRing", value: "%250+", label: "Daha Fazla\nİletişim Talebi" },
    { icon: "handshake", value: "%70+", label: "Daha Hızlı\nSatış / Kiralama" },
  ];
  const steps: Step[] = [
    { icon: "clipboard", title: "Planlama", text: "Hedef kitle ve strateji belirlenir." },
    { icon: "camera", title: "Hazırlık", text: "Fotoğraf, video ve içerikler oluşturulur." },
    { icon: "rocket", title: "Yayına Alma", text: "Tüm kanallarda tanıtım başlatılır." },
    { icon: "barChart", title: "Raporlama", text: "Performans sonuçları sizinle paylaşılır." },
  ];
  return (
    <div className="sv sv-light">
      <section className="sv-hero sv-hero-tan">
        <img src={`${SV}/hero-tanitim.jpg`} alt="" className="sv-hero-bg" />
        <div className="container sv-hero-in">
          <span className="sv-kicker">
            <Icon name="houseKey" size={40} className="gold-icon" /> İlan Tanıtım Hizmeti <i aria-hidden="true" />
          </span>
          <h1 className="sv-h1-3">
            Gayrimenkul İlanınıza
            <br />
            Daha Fazla <span className="gold">Görünürlük,</span>
            <br />
            <span className="gold">Daha Hızlı Sonuç!</span>
          </h1>
          <p className="sv-lead">İlanlarınızı doğru kitleye ulaştırarak daha fazla görüntülenme, telefon talebi ve satış/kiralama fırsatı sunuyoruz.</p>
          <div className="sv-btns">
            <button type="button" className="ck-btn gold sv-btn" onClick={openReq}>
              <Icon name="rocket" size={24} /> Teklif Al <Icon name="arrowRight" size={18} />
            </button>
            <a href="#tanitim-sureci" className="ck-btn navy sv-btn">
              <Icon name="playCircle" size={24} /> Tanıtım Süreci
            </a>
          </div>
          <a href="/" className="sv-float-card" aria-label="Örnek öne çıkan ilan">
            <img src="/listings/6.jpg" alt="" />
            <span className="sv-fc-badge">
              <Icon name="starFilled" size={14} /> Öne Çıkan İlan
            </span>
            <Icon name="heart" size={26} className="sv-fc-heart" />
            <span className="sv-fc-body">
              <strong>Fikirtepe’de 3+1 Lüks Daire</strong>
              <small>
                <Icon name="mapPin" size={14} /> Kadıköy / Fikirtepe
              </small>
              <span className="sv-fc-stats">
                <span>
                  <Icon name="eye" size={18} /> 12.480
                </span>
                <span>
                  <Icon name="phone" size={16} /> 186
                </span>
                <span>
                  <Icon name="starFilled" size={16} className="gold-icon" /> 42
                </span>
              </span>
            </span>
          </a>
        </div>
        <GoldWave />
      </section>

      <div className="container">
        <div className="sv-head-row">
          <h2 className="sv-h2 dark sans">Hizmet Kapsamında Neler Var?</h2>
          <p>İlanınızın en iyi şekilde öne çıkması için profesyonel bir tanıtım süreci yürütüyoruz.</p>
        </div>
        <ul className="sv-scope6">
          {scope.map((c) => (
            <li key={c.title}>
              <span className="sv-s6-head">
                <Icon name={c.icon} size={34} className="gold-icon" />
                <strong>{c.title}</strong>
              </span>
              <img src={c.img} alt="" loading="lazy" />
            </li>
          ))}
        </ul>

        <div className="sv-tan-row">
          <section>
            <h2 className="sv-h2 dark sans">İlanınız Nerelerde Tanıtılır?</h2>
            <p className="sv-sub">Çoklu kanal tanıtımı ile ilanınızı binlerce potansiyel alıcıya ulaştırıyoruz.</p>
            <ul className="sv-where">
              {where.map((w) => (
                <li key={w.title}>
                  {w.brand ? <Brand icon={w.brand} className="sv-brand" style={{ color: w.color }} /> : <Icon name={w.icon!} size={34} className="gold-icon" />}
                  <span>
                    <strong>{w.title}</strong>
                    <small>{w.sub}</small>
                  </span>
                </li>
              ))}
            </ul>
          </section>
          <section className="sv-results">
            <h2 className="sv-h2 dark sans">Bekleyebileceğiniz Sonuçlar</h2>
            <ul>
              {results.map((r) => (
                <li key={r.value}>
                  <Icon name={r.icon} size={38} className="gold-icon" />
                  <b>{r.value}</b>
                  <span>{r.label}</span>
                </li>
              ))}
            </ul>
            <p className="sv-note">* Öne çıkarılmayan ilanlara göre ortalama hedef değerlerdir; sonuçlar ilanın özelliklerine ve piyasa koşullarına göre değişebilir.</p>
          </section>
        </div>

        <div className="sv-tan-row bottom" id="tanitim-sureci">
          <section>
            <h2 className="sv-h2 dark sans">Tanıtım Süreci Nasıl İşler?</h2>
            <ol className="sv-mini-steps">
              {steps.map((st, i) => (
                <li key={st.title}>
                  <b className="sv-num">{i + 1}</b>
                  <Icon name={st.icon} size={34} className="gold-icon" />
                  <strong>{st.title}</strong>
                  <small>{st.text}</small>
                </li>
              ))}
            </ol>
          </section>
          <section className="sv-cta compact">
            <img src={`${SV}/emblem-3.png`} alt="" className="sv-cta-emblem" />
            <div className="sv-cta-mid">
              <strong className="sv-cta-serif sm">
                İlanınızı Birlikte
                <br />
                Daha Değerli Hale Getirelim
              </strong>
              <p>Size özel tanıtım planı ve fiyat teklifi için hemen bize ulaşın.</p>
            </div>
            <button type="button" className="ck-btn gold sv-cta-btn sm" onClick={openReq}>
              <Icon name="chat" size={22} /> Teklif Al <Icon name="arrowRight" size={18} />
            </button>
          </section>
        </div>
      </div>
      {modal}
    </div>
  );
}

/* ======================= Kredi ve Finansman Rehberliği ======================= */
export function KrediLayout({ s }: { s: ServiceItem }) {
  const { openReq, modal } = useRequest(s, "Finansman Başvurusu");
  const steps: Step[] = [
    { icon: "pencil", title: "Başvuru Yapın", text: "Formu doldurarak finansman talebinizi iletip süreci başlatın." },
    { icon: "headset", title: "Uzman Analizi", text: "Gelir, kredi notu ve isteklerinize göre en uygun seçenekleri belirleyelim." },
    { icon: "bank", title: "Banka Teklifleri", text: "Bankaların size özel kredi ve finansman tekliflerini karşılaştıralım." },
    { icon: "handshake", title: "Sonuç ve Süreç", text: "Onaylanan finansman ile evinizin alım sürecini birlikte tamamlayalım." },
  ];
  const docs: { icon: IconName; label: string }[] = [
    { icon: "idCard", label: "T.C. Kimlik Kartı (Ön ve Arka Yüz)" },
    { icon: "document", label: "Gelir Belgesi (Maaş Bordrosu, SGK Dökümü vb.)" },
    { icon: "home", label: "İkametgâh Belgesi" },
    { icon: "listBullets", label: "Kredi Başvuru Formu (Tarafımızdan sağlanır)" },
  ];
  return (
    <div className="sv sv-dark sv-kredi">
      <section className="sv-hero sv-hero-kre">
        <img src={`${SV}/hero-kredi.jpg`} alt="" className="sv-hero-bg" />
        <div className="container sv-hero-in">
          <span className="sv-kicker dark">
            <Icon name="housePercent" size={44} className="gold-icon" /> Kredi ve Finansman Rehberliği
          </span>
          <h1>
            Ev Sahibi Olmanın
            <br />
            En Doğru <span className="gold">Finansman Yolu</span>
          </h1>
          <p className="sv-lead">Uzman ekibimizle, ihtiyaçlarınıza en uygun konut kredisi, finansman ve ödeme planlarını karşılaştırın, hayalinizdeki eve bir adım daha yaklaşın.</p>
          <span className="hz-line" aria-hidden="true" />
          <ul className="sv-feats inline">
            {[
              ["layers", "Banka\nKarşılaştırması"],
              ["calculator", "Ödeme Planı\nHesaplama"],
              ["percent", "En Uygun\nFaiz Oranları"],
              ["headset", "Uzman\nDanışman Desteği"],
            ].map(([ic, l]) => (
              <li key={l}>
                <Icon name={ic as IconName} size={40} className="gold-icon" />
                <span>{l}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="container sv-kre-grid">
        <section className="sv-panel sv-kre-what">
          <img src={`${SV}/icerik-5.jpg`} alt="Konut finansmanı" />
          <div>
            <h2 className="sv-h2 sans">Finansman Rehberliği Nedir?</h2>
            <p className="sv-p">Konut sahibi olmak isteyenler için, farklı bankaların kredi seçeneklerini analiz ederek size en uygun finansman modelini sunan profesyonel danışmanlık hizmetidir.</p>
          </div>
        </section>
        <section className="sv-panel sv-kre-who">
          <h2 className="sv-h2 sans">
            <Icon name="users" size={34} className="gold-icon" /> Kimler Başvurabilir?
          </h2>
          <ul className="sv-checks boxed">
            <li>Konut kredisi kullanmak isteyen bireyler</li>
            <li>Düzenli ve belgelenebilir geliri bulunanlar</li>
            <li>Kredi notu, banka kriterlerine uygun olanlar</li>
            <li>Satın almak istediği konutun ekspertiz değerine uygun finansman talep edenler</li>
          </ul>
        </section>
        <section className="sv-panel sv-kre-proc">
          <h2 className="sv-h2 sans">
            <Icon name="clipboard" size={34} className="gold-icon" /> Başvuru Süreci
          </h2>
          <ol>
            {steps.map((st, i) => (
              <li key={st.title}>
                <Ring icon={st.icon} size="lg" />
                <b>{i + 1}</b>
                <strong>{st.title}</strong>
                <small>{st.text}</small>
              </li>
            ))}
          </ol>
        </section>
        <section className="sv-panel sv-kre-docs">
          <h2 className="sv-h2 sans">
            <Icon name="document" size={34} className="gold-icon" /> Gerekli Belgeler
          </h2>
          <ul>
            {docs.map((d) => (
              <li key={d.label}>
                <Icon name={d.icon} size={24} />
                {d.label}
              </li>
            ))}
          </ul>
          <img src={`${SV}/icerik-6.jpg`} alt="" className="sv-kre-docimg" />
        </section>

        <section className="sv-cta wide">
          <Icon name="trendUp" size={70} className="gold-icon sv-cta-ic" />
          <strong className="sv-cta-title">
            Size En Uygun
            <br />
            Finansman Planını Birlikte Belirleyelim
          </strong>
          <span className="sv-cta-sep" aria-hidden="true" />
          <p>Konut kredisi, ödeme planı ve finansman seçenekleri için uzman ekibimizle hemen görüşün.</p>
          <button type="button" className="ck-btn gold sv-cta-btn" onClick={openReq}>
            <Icon name="document" size={24} /> Finansman Başvurusu <Icon name="arrowRight" size={20} />
          </button>
        </section>
        <p className="sv-note dark">Kredi onayı ve faiz oranları bankaların kendi değerlendirmesine bağlıdır. Fikirtepe Evleri bir finans kuruluşu değildir; bankalarla iletişim ve başvuru süreçlerinde rehberlik eder.</p>
      </div>
      {modal}
    </div>
  );
}

export const LAYOUT_OF: Record<string, (p: { s: ServiceItem }) => React.ReactElement> = {
  "gayrimenkul-degerleme": DegerlemeLayout,
  "alim-satim-danismanligi": DanismanlikLayout,
  "kiralama-hizmetleri": KiralamaLayout,
  "ilan-tanitim-hizmeti": TanitimLayout,
  "kredi-finansman-rehberligi": KrediLayout,
};
