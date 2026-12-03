"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { collection, deleteDoc, doc, getDocs, onSnapshot, query, setDoc, updateDoc, where } from "firebase/firestore";
import { avatarSrc } from "@/data/avatars";
import AvatarPicker from "./AvatarPicker";
import Icon, { type IconName } from "@/components/Icon";
import KwGrid from "@/components/KwGrid";
import { listings, formatTL } from "@/data/listings";
import { ALL_MARKET } from "@/data/market";
import { OFFICE_LOGOS, officePhotos } from "@/data/offices";
import { applyFilters, queryToState } from "@/lib/filters";
import { db } from "@/lib/firebase";
import { authError, logout, resendVerification, resetPassword, useAuth } from "@/lib/auth";
import { useFavorites } from "@/lib/favorites";
import { photoSrc, NO_PHOTO, toMarket, type IlanDoc, type IlanStatus } from "@/lib/ilanModel";
import { formatPhone, phoneDigits, type TeamMember } from "@/lib/profileModel";
import { deleteOfficeImage, uploadMemberDoc, uploadOfficeImage } from "@/lib/uploads";

const DRAFT_KEY = "fe-ilan-taslak";
const SAVED_KEY = "fe-kayitli-aramalar";

type Tab = "profil" | "ilanlar" | "favoriler" | "aramalar" | "mesajlar" | "ayarlar";

const TABS: { id: Tab; label: string; icon: IconName }[] = [
  { id: "profil", label: "Profilim", icon: "home" },
  { id: "ilanlar", label: "İlanlarım", icon: "layers" },
  { id: "favoriler", label: "Favorilerim", icon: "heart2" },
  { id: "aramalar", label: "Arama Kayıtlarım", icon: "search2" },
  { id: "mesajlar", label: "Mesajlarım", icon: "envelope" },
  { id: "ayarlar", label: "Hesap Ayarları", icon: "gear" },
];

type RowStatus = IlanStatus | "taslak";
type Filter = "tumu" | "inceleme" | "aktif" | "tamam" | "pasif" | "taslak";

const FILTERS: { id: Filter; label: string }[] = [
  { id: "tumu", label: "Tümü" },
  { id: "inceleme", label: "Onay Bekleyen" },
  { id: "aktif", label: "Yayında" },
  { id: "tamam", label: "Satıldı / Kiralandı" },
  { id: "pasif", label: "Pasif" },
  { id: "taslak", label: "Taslak" },
];

const STATUS_LABEL: Record<RowStatus, string> = {
  aktif: "Yayında",
  satildi: "Satıldı",
  kiralandi: "Kiralandı",
  pasif: "Pasif",
  inceleme: "Onay Bekliyor",
  reddedildi: "Reddedildi",
  taslak: "Taslak",
};

const TYPE_LABEL = { bireysel: "Bireysel Üye", ofis: "Emlak Ofisi", kurumsal: "Kurumsal Üye" } as const;

type Row = { key: string; no: number | null; doc: IlanDoc | null; title: string; price: string; image: string | null; status: RowStatus; date: string; href: string };
type Msg = { id: string; name: string; email: string; text: string; createdAt: number; read?: boolean; ilanNo?: string | null };

const fmtDate = (ms: number) => new Date(ms).toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" });

function readJSON<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function describeSearch(q: string) {
  const { filters: f } = queryToState("?" + q);
  const parts: string[] = [];
  if (f.etaps.length) parts.push(f.etaps.map((e) => `${e}. Parsel`).join(", "));
  if (f.blocks.length) parts.push(f.blocks.map((b) => `${b} Blok`).join(", "));
  if (f.rooms.length) parts.push(f.rooms.join(", "));
  if (f.priceMin || f.priceMax) parts.push(`${f.priceMin ? formatTL(f.priceMin) : "0"} – ${f.priceMax ? formatTL(f.priceMax) : "∞"} TL`);
  if (f.furnished.length) parts.push(f.furnished.map((x) => (x === "esyali" ? "Eşyalı" : "Eşyasız")).join(", "));
  return { label: parts.join(" · ") || "Tüm ilanlar", count: applyFilters(listings, f).length };
}

const DOCS = [
  { id: "vergi", title: "Vergi Levhası" },
  { id: "yetki", title: "Taşınmaz Ticareti Yetki Belgesi" },
  { id: "sicil", title: "Ticaret Sicil Gazetesi / Faaliyet Belgesi" },
];

export default function Profile() {
  const { user, profile, priv, ready } = useAuth();
  const { favs } = useFavorites();
  const [tab, setTab] = useState<Tab>("profil");
  const [filter, setFilter] = useState<Filter>("tumu");
  const [docs, setDocs] = useState<IlanDoc[]>([]);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [draft, setDraft] = useState<{ form: Record<string, unknown> } | null>(null);
  const [saved, setSaved] = useState<string[]>([]);
  const [menu, setMenu] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [confirmDel, setConfirmDel] = useState<Row | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const [pickAvatar, setPickAvatar] = useState(false);
  const [avatarDraft, setAvatarDraft] = useState(1);
  const [openMsg, setOpenMsg] = useState<string | null>(null);

  useEffect(() => {
    setDraft(readJSON(DRAFT_KEY, null));
    setSaved(readJSON(SAVED_KEY, []));
    const t = new URLSearchParams(window.location.search).get("tab") as Tab | null;
    if (t && TABS.some((x) => x.id === t)) setTab(t);
  }, []);

  // üyenin ilanları ve mesajları (canlı)
  useEffect(() => {
    if (!user) return;
    const off1 = onSnapshot(query(collection(db, "ilanlar"), where("ownerId", "==", user.uid)), (s) =>
      setDocs(s.docs.map((d) => d.data() as IlanDoc).sort((a, b) => b.createdAt - a.createdAt)),
    );
    const off2 = onSnapshot(
      query(collection(db, "mesajlar"), where("toUid", "==", user.uid)),
      (s) => setMsgs(s.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Msg, "id">) })).sort((a, b) => b.createdAt - a.createdAt)),
      () => {},
    );
    return () => {
      off1();
      off2();
    };
  }, [user]);

  useEffect(() => {
    if (pickAvatar) setAvatarDraft(profile?.avatar ?? 1);
  }, [pickAvatar, profile?.avatar]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2800);
    return () => clearTimeout(t);
  }, [toast]);

  useEffect(() => {
    if (!menu) return;
    const close = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setMenu(null);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, [menu]);

  const go = (t: Tab) => {
    setTab(t);
    window.history.replaceState(null, "", t === "profil" ? "/profil" : `/profil?tab=${t}`);
  };

  const rows: Row[] = useMemo(() => {
    const list: Row[] = docs.map((d) => ({
      key: String(d.no),
      no: d.no,
      doc: d,
      title: d.title,
      price: `₺${formatTL(d.price)}${d.kind === "kiralik" ? " / ay" : ""}`,
      image: d.photoCount ? photoSrc(d, 0) : NO_PHOTO,
      status: d.status,
      date: fmtDate(d.createdAt),
      href: `/ilan/${d.no}`,
    }));
    const draftRow: Row[] = draft
      ? [
          {
            key: "draft",
            no: null,
            doc: null,
            title: ((draft.form.baslik as string) || "Yarım kalan ilanınız") as string,
            price: draft.form.fiyat ? `₺${draft.form.fiyat}` : "Fiyat girilmedi",
            image: null,
            status: "taslak",
            date: "Kaydedilmedi",
            href: "/ilan-ver",
          },
        ]
      : [];
    return [...list, ...draftRow];
  }, [docs, draft]);

  const inFilter = (r: Row, f: Filter) =>
    f === "tumu" ? true : f === "aktif" ? r.status === "aktif" : f === "tamam" ? r.status === "satildi" || r.status === "kiralandi" : f === "inceleme" ? r.status === "inceleme" || r.status === "reddedildi" : r.status === f;
  const count = (f: Filter) => rows.filter((r) => inFilter(r, f)).length;
  const visible = rows.filter((r) => inFilter(r, filter));

  const favItems = useMemo(() => favs.map((id) => ALL_MARKET.find((m) => m.id === id)).filter((x): x is NonNullable<typeof x> => !!x), [favs]);
  const unread = msgs.filter((m) => !m.read).length;

  const badges: Partial<Record<Tab, number>> = { ilanlar: rows.length, favoriler: favItems.length, mesajlar: unread };

  const setStatus = async (r: Row, status: IlanStatus) => {
    setMenu(null);
    if (!r.no) return;
    try {
      await updateDoc(doc(db, "ilanlar", String(r.no)), { status, updatedAt: Date.now() });
      setToast(
        status === "satildi"
          ? "İlan “Satıldı” olarak işaretlendi. İlan sitede etiketli olarak görünmeye devam eder."
          : status === "kiralandi"
            ? "İlan “Kiralandı” olarak işaretlendi. İlan sitede etiketli olarak görünmeye devam eder."
            : status === "pasif"
              ? "İlan yayından kaldırıldı."
              : "İlan yeniden yayında.",
      );
    } catch (e) {
      setToast(authError(e));
    }
  };

  const remove = async (r: Row) => {
    setConfirmDel(null);
    if (r.key === "draft") {
      try {
        localStorage.removeItem(DRAFT_KEY);
      } catch {}
      setDraft(null);
      setToast("Taslak silindi.");
      return;
    }
    try {
      const photos = await getDocs(collection(db, "ilanlar", String(r.no), "foto"));
      await Promise.all(photos.docs.map((p) => deleteDoc(p.ref)));
      await deleteDoc(doc(db, "ilanlar", String(r.no)));
      setToast("İlan kalıcı olarak silindi.");
    } catch (e) {
      setToast(authError(e));
    }
  };

  const markRead = (m: Msg) => {
    setOpenMsg(openMsg === m.id ? null : m.id);
    if (!m.read) updateDoc(doc(db, "mesajlar", m.id), { read: true }).catch(() => {});
  };

  if (!ready)
    return (
      <div className="pf-page">
        <div className="iv-wait" aria-busy="true">
          <span className="iv-spin" aria-hidden="true" />
          <p>Hesabınız kontrol ediliyor…</p>
        </div>
      </div>
    );

  if (!user) {
    return (
      <div className="pf-page">
        <section className="pf-cover pf-cover-guest">
          <div className="pf-guest">
            <h1>Profilinize giriş yapın</h1>
            <p>İlanlarınızı, favorilerinizi ve mesajlarınızı yönetmek için giriş yapın.</p>
            <a href="/giris?next=/profil" className="iv-btn-gold">
              Giriş Yap <Icon name="arrowRight" size={22} />
            </a>
          </div>
        </section>
      </div>
    );
  }

  const corp = profile?.type === "ofis" || profile?.type === "kurumsal";
  const name = profile?.name || user.displayName || user.email || "Üye";
  const avatar = profile?.avatar ?? 1;
  const verified = user.emailVerified;

  /* ---------------- İlan listesi paneli ---------------- */
  const listPanel = (
    <section className="pf-card pf-list">
      <header className="pf-list-head">
        <h2>
          <Icon name="layers" className="gold-icon pf-h-icon" /> İlanlarım
        </h2>
        <a href="/ilan-ver" className="pf-btn-gold">
          <Icon name="plus" size={20} /> Yeni İlan Ver
        </a>
      </header>
      <div className="pf-filters" role="tablist">
        {FILTERS.map((f) => (
          <button key={f.id} type="button" role="tab" aria-selected={filter === f.id} className={`pf-filter${filter === f.id ? " on" : ""}`} onClick={() => setFilter(f.id)}>
            {f.label} ({count(f.id)})
          </button>
        ))}
      </div>
      {visible.length === 0 ? (
        <p className="pf-empty">
          {rows.length === 0 ? (
            <>
              Henüz ilanınız yok. <a href="/ilan-ver">Ücretsiz ilk ilanınızı verin</a>.
            </>
          ) : (
            "Bu bölümde ilan bulunmuyor."
          )}
        </p>
      ) : (
        <ul className="pf-rows">
          {visible.map((r) => (
            <li key={r.key} className="pf-row">
              <a href={r.href} className="pf-thumb">
                {r.image ? <img src={r.image} alt="" /> : <Icon name="images" className="gold-icon" />}
              </a>
              <div className="pf-row-main">
                <a href={r.href} className="pf-row-title">
                  {r.title}
                </a>
                <strong className="pf-row-price">{r.price}</strong>
                {r.status === "reddedildi" && (r.doc as { rejectReason?: string } | null)?.rejectReason && (
                  <small className="pf-reject">Ret nedeni: {(r.doc as { rejectReason?: string }).rejectReason}</small>
                )}
              </div>
              <div className="pf-metric pf-no">
                <span>{r.no ? `#FE-${r.no}` : "—"}</span>
                <small>İlan No</small>
              </div>
              <div className="pf-metric pf-date">
                <span>{r.date}</span>
                <small>Yayın Tarihi</small>
              </div>
              <span className={`pf-status ${r.status}`}>
                {r.status === "aktif" && <Icon name="check" size={13} />}
                {STATUS_LABEL[r.status]}
              </span>
              <div className="pf-more" ref={menu === r.key ? menuRef : undefined}>
                <button type="button" aria-label="İlan işlemleri" aria-expanded={menu === r.key} onClick={() => setMenu(menu === r.key ? null : r.key)}>
                  <span />
                  <span />
                  <span />
                </button>
                {menu === r.key && (
                  <ul className="pf-menu" role="menu">
                    <li>
                      <a role="menuitem" href={r.href}>
                        <Icon name={r.status === "taslak" ? "pencil" : "eye"} size={16} /> {r.status === "taslak" ? "Devam Et" : "İlanı Görüntüle"}
                      </a>
                    </li>
                    {r.doc && r.status === "aktif" && (
                      <li>
                        <button role="menuitem" type="button" onClick={() => setStatus(r, r.doc!.kind === "satilik" ? "satildi" : "kiralandi")}>
                          <Icon name="check" size={16} /> {r.doc.kind === "satilik" ? "Satıldı Olarak İşaretle" : "Kiralandı Olarak İşaretle"}
                        </button>
                      </li>
                    )}
                    {r.doc && r.status === "aktif" && (
                      <li>
                        <a role="menuitem" href="/paketler?tab=one-cikarma">
                          <Icon name="trendUp" size={16} /> Öne Çıkar
                        </a>
                      </li>
                    )}
                    {r.doc && r.status === "aktif" && (
                      <li>
                        <button role="menuitem" type="button" onClick={() => setStatus(r, "pasif")}>
                          <Icon name="eye" size={16} /> Yayından Kaldır
                        </button>
                      </li>
                    )}
                    {r.doc && r.status !== "aktif" && r.status !== "inceleme" && r.status !== "reddedildi" && (
                      <li>
                        <button role="menuitem" type="button" onClick={() => setStatus(r, "aktif")}>
                          <Icon name="check" size={16} /> Yeniden Yayına Al
                        </button>
                      </li>
                    )}
                    <li>
                      <button role="menuitem" type="button" className="danger" onClick={() => (setMenu(null), setConfirmDel(r))}>
                        <Icon name="logout" size={16} /> Kalıcı Olarak Sil
                      </button>
                    </li>
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );

  return (
    <div className="pf-page">
      {/* ---------------- Kapak ---------------- */}
      <section className="pf-cover">
        <div className="container pf-cover-inner">
          <div className="pf-avatar-wrap">
            <img src={corp && profile?.logo ? profile.logo : avatarSrc(avatar)} alt="Profil resmi" className="pf-avatar" />
            <button type="button" className="pf-avatar-edit" onClick={() => setPickAvatar(true)} aria-label="Profil resmini değiştir" title="Profil resmini değiştir">
              <Icon name="pencil" size={16} />
            </button>
          </div>
          <div className="pf-id">
            <h1>
              {name} {profile?.approved && <img src="/detail/badge-verified.png" alt="Onaylı üye" className="pf-verified" />}
            </h1>
            <p className="pf-type">{profile ? TYPE_LABEL[profile.type] : "Üye"}</p>
            <p className="pf-meta">
              <span>
                <Icon name="calendar" size={18} className="gold-icon" /> Üyelik: {fmtDate(profile?.createdAt || Date.parse(user.metadata.creationTime ?? "") || Date.now())}
              </span>
              <span>
                <Icon name="pinLine" size={18} className="gold-icon" /> {profile ? `${profile.hood}, ${profile.district}` : "İstanbul"}
              </span>
            </p>
          </div>
          {corp && profile?.slug && (
            <a href={`/emlak-ofisleri/${profile.slug}`} className="pf-view">
              <Icon name="eye" size={20} className="gold-icon" /> Ofis Sayfamı Gör
            </a>
          )}
        </div>
      </section>

      {!verified && (
        <div className="container">
          <p className="pf-alert" role="alert">
            <Icon name="envelope" size={20} /> E-posta adresiniz henüz doğrulanmadı. İlan verebilmek ve değerlendirme yazabilmek için {user.email} adresine gönderdiğimiz bağlantıya tıklayın.{" "}
            <button
              type="button"
              className="au-link"
              onClick={() =>
                resendVerification()
                  .then(() => setToast("Doğrulama bağlantısı tekrar gönderildi."))
                  .catch((e) => setToast(authError(e)))
              }
            >
              Tekrar gönder
            </button>
          </p>
        </div>
      )}

      <div className="container pf-layout">
        {/* ---------------- Sol menü ---------------- */}
        <aside className="pf-side">
          <nav className="pf-nav" aria-label="Profil menüsü">
            {TABS.map((t) => (
              <button key={t.id} type="button" className={`pf-nav-item${tab === t.id ? " on" : ""}`} aria-current={tab === t.id ? "page" : undefined} onClick={() => go(t.id)}>
                <Icon name={t.icon} className="pf-nav-icon" />
                <span>{t.label}</span>
                {badges[t.id] ? <em className="pf-count">{badges[t.id]}</em> : null}
              </button>
            ))}
          </nav>
          <div className="pf-side-art" />
          <button type="button" className="pf-logout" onClick={() => logout().then(() => (window.location.href = "/"))}>
            <Icon name="logout" size={22} /> Çıkış Yap
          </button>
        </aside>

        {/* ---------------- Orta ---------------- */}
        <div className="pf-center">
          {tab === "profil" && (
            <>
              <div className="pf-stats">
                <button type="button" className="pf-stat gold" onClick={() => go("ilanlar")}>
                  <Icon name="layers" className="gold-icon pf-stat-icon" />
                  <span>
                    <strong>{count("aktif")}</strong>
                    <small>Yayındaki İlanım</small>
                  </span>
                </button>
                <button type="button" className="pf-stat" onClick={() => (setFilter("tamam"), go("ilanlar"))}>
                  <Icon name="handshake" className="gold-icon pf-stat-icon" />
                  <span>
                    <strong>{count("tamam")}</strong>
                    <small>Satıldı / Kiralandı</small>
                  </span>
                </button>
                <button type="button" className="pf-stat" onClick={() => go("favoriler")}>
                  <Icon name="heart2" className="pf-stat-icon red" />
                  <span>
                    <strong>{favItems.length}</strong>
                    <small>Favori İlanım</small>
                  </span>
                </button>
                <button type="button" className="pf-stat" onClick={() => go("mesajlar")}>
                  <Icon name="chat" className="gold-icon pf-stat-icon" />
                  <span>
                    <strong>{msgs.length}</strong>
                    <small>Gelen Mesaj</small>
                  </span>
                </button>
              </div>
              {listPanel}
            </>
          )}

          {tab === "ilanlar" && listPanel}

          {tab === "favoriler" && (
            <section className="pf-card">
              <h2 className="pf-title">
                <Icon name="heart2" className="pf-h-icon red" /> Favorilerim
              </h2>
              {favItems.length === 0 ? (
                <p className="pf-empty">
                  Henüz favori ilanınız yok. İlanlardaki <Icon name="heart" size={16} /> simgesine dokunarak favorilerinize ekleyebilirsiniz.
                </p>
              ) : (
                <KwGrid items={favItems} />
              )}
            </section>
          )}

          {tab === "aramalar" && (
            <section className="pf-card">
              <h2 className="pf-title">
                <Icon name="search2" className="gold-icon pf-h-icon" /> Arama Kayıtlarım
              </h2>
              {saved.length === 0 ? (
                <p className="pf-empty">
                  Henüz kayıtlı aramanız yok. Ana sayfadaki filtrelerde <strong>Aramayı Kaydet</strong> ile ekleyebilirsiniz.
                </p>
              ) : (
                <ul className="pf-saved">
                  {saved.map((q) => {
                    const d = describeSearch(q);
                    return (
                      <li key={q}>
                        <Icon name="search2" className="gold-icon pf-saved-icon" />
                        <span>
                          <strong>{d.label}</strong>
                          <small>{d.count} ilan eşleşiyor</small>
                        </span>
                        <a href={`/?${q}`} className="pf-btn-white">
                          Sonuçları Gör
                        </a>
                        <button
                          type="button"
                          className="pf-x"
                          aria-label="Aramayı sil"
                          onClick={() => {
                            const next = saved.filter((x) => x !== q);
                            setSaved(next);
                            try {
                              localStorage.setItem(SAVED_KEY, JSON.stringify(next));
                            } catch {}
                          }}
                        >
                          ×
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </section>
          )}

          {tab === "mesajlar" && (
            <section className="pf-card">
              <h2 className="pf-title">
                <Icon name="chat" className="gold-icon pf-h-icon" /> Mesajlarım
              </h2>
              {msgs.length === 0 ? (
                <p className="pf-empty">Henüz mesajınız yok. İlanlarınıza ve ofis sayfanıza gelen mesajlar burada görünür.</p>
              ) : (
                <ul className="pf-msgs">
                  {msgs.map((m) => (
                    <li key={m.id} className={m.read ? "" : "unread"}>
                      <button type="button" className="pf-msg-btn" onClick={() => markRead(m)} aria-expanded={openMsg === m.id}>
                        <span className="pf-msg-avatar">{m.name.charAt(0).toLocaleUpperCase("tr")}</span>
                        <span className="pf-msg-body">
                          <strong>
                            {m.name} {m.ilanNo && <small>· {m.ilanNo}</small>}
                          </strong>
                          <span className={openMsg === m.id ? "full" : ""}>{m.text}</span>
                          {openMsg === m.id && (
                            <a href={`mailto:${m.email}`} className="pf-msg-reply" onClick={(e) => e.stopPropagation()}>
                              <Icon name="envelope" size={16} /> {m.email} adresine yanıtla
                            </a>
                          )}
                        </span>
                        <time>{fmtDate(m.createdAt)}</time>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          )}

          {tab === "ayarlar" && profile && <Settings key={profile.uid} onToast={setToast} />}
        </div>

        {/* ---------------- Sağ ---------------- */}
        <aside className="pf-right">
          <section className="pf-card pf-account">
            <header>
              <h2>
                <Icon name="user2" className="gold-icon pf-h-icon" /> Hesap Bilgilerim
              </h2>
              <button type="button" className="pf-edit" onClick={() => go("ayarlar")}>
                <Icon name="pencil" size={15} /> Düzenle
              </button>
            </header>
            <ul>
              <li>
                <Icon name="phone" size={20} /> {profile?.phone || "Telefon eklenmedi"}
              </li>
              <li>
                <Icon name="envelope" size={20} /> <span className="pf-ellipsis">{user.email}</span>
                {verified ? <em className="pf-ok">Doğrulandı</em> : <em className="pf-wait">Bekliyor</em>}
              </li>
              <li>
                <Icon name="pinLine" size={20} /> {profile ? `${profile.hood}, ${profile.district}` : "—"}
              </li>
            </ul>
          </section>

          <section className="pf-card pf-verify">
            <header>
              <h2>
                <Icon name="shieldOk" className="gold-icon pf-h-icon" /> Doğrulama Durumu
              </h2>
              {profile?.approved && <img src="/detail/badge-verified.png" alt="Onaylı hesap" title="Onaylı Hesap" className="pf-verify-badge" />}
            </header>
            <div className="pf-verify-body">
              <ul>
                {[
                  ["E-posta doğrulaması", verified],
                  ...(corp ? ([["Belgeler yüklendi", !!priv && Object.keys((priv as { documents?: object }).documents ?? {}).length > 0]] as [string, boolean][]) : []),
                  ["Onaylı hesap", !!profile?.approved],
                ].map(([x, ok]) => (
                  <li key={x as string} className={ok ? "" : "pending"}>
                    <span className={ok ? "iv-greencheck" : "pf-pending-dot"}>{ok ? <Icon name="check" size={13} /> : "…"}</span>
                    {x as string}
                  </li>
                ))}
              </ul>
              <img src="/profil/shield.png" alt="" className="pf-shield" />
            </div>
          </section>

          <section className="pf-card pf-quick">
            <h2>
              <Icon name="bolt" className="gold-icon pf-h-icon" /> Hızlı İşlemler
            </h2>
            <div className="pf-quick-grid">
              <a href="/ilan-ver" className="pf-q on">
                <Icon name="plus" size={22} className="gold-icon" /> İlan Ver
              </a>
              <button type="button" className="pf-q" onClick={() => go("ilanlar")}>
                <Icon name="layers" size={22} className="gold-icon" /> İlanlarımı Yönet
              </button>
              <a href="/paketler" className="pf-q">
                <Icon name="crown" size={22} className="gold-icon" /> Paketler ve Üyelik
              </a>
              <button type="button" className="pf-q" onClick={() => go("ayarlar")}>
                <Icon name="gear" size={22} className="gold-icon" /> Hesap Ayarları
              </button>
            </div>
          </section>
        </aside>
      </div>

      {pickAvatar && (
        <div className="avp-modal" role="dialog" aria-modal="true" aria-labelledby="avp-title" onClick={() => setPickAvatar(false)}>
          <div className="avp-box" onClick={(e) => e.stopPropagation()}>
            <h2 id="avp-title">{corp ? "Ofis Amblemi ve Profil Resmi" : "Profil Resminizi Seçin"}</h2>
            <p>
              Güvenlik ve kurumsal görünüm için profil resmi yüklenemez; aşağıdaki hazır resimlerden birini seçebilirsiniz. Seçtiğiniz resim profilinizde, ilanlarınızda ve
              değerlendirmelerinizde görünür.
            </p>
            <AvatarPicker value={avatarDraft} onChange={setAvatarDraft} />
            <div className="avp-actions">
              <button type="button" className="bd-pill" onClick={() => setPickAvatar(false)}>
                Vazgeç
              </button>
              <button
                type="button"
                className="bd-pill gold"
                onClick={async () => {
                  try {
                    await updateDoc(doc(db, "profiller", user.uid), { avatar: avatarDraft });
                    setPickAvatar(false);
                    setToast("Profil resminiz güncellendi.");
                  } catch (e) {
                    setToast(authError(e));
                  }
                }}
              >
                Kaydet <Icon name="check" size={16} />
              </button>
            </div>
          </div>
        </div>
      )}

      {confirmDel && (
        <div className="avp-modal" role="dialog" aria-modal="true" aria-labelledby="del-title" onClick={() => setConfirmDel(null)}>
          <div className="avp-box" onClick={(e) => e.stopPropagation()}>
            <h2 id="del-title">İlanı kalıcı olarak sil?</h2>
            <p>
              <strong>{confirmDel.title}</strong> ilanı ve fotoğrafları kalıcı olarak silinecek; bu işlem geri alınamaz. Satıldı veya kiralandıysa silmek yerine
              “Satıldı / Kiralandı olarak işaretle” seçeneğini kullanabilirsiniz.
            </p>
            <div className="avp-actions">
              <button type="button" className="bd-pill" onClick={() => setConfirmDel(null)}>
                Vazgeç
              </button>
              <button type="button" className="bd-pill danger" onClick={() => remove(confirmDel)}>
                Kalıcı Olarak Sil
              </button>
            </div>
          </div>
        </div>
      )}

      {toast && (
        <div className="iv-toast" role="status">
          <Icon name="check" size={16} /> {toast}
        </div>
      )}
    </div>
  );
}

/* ---------------- Hesap ayarları ---------------- */
const MAX_OFFICE_PHOTOS = 10;

function Settings({ onToast }: { onToast: (s: string) => void }) {
  const { user, profile, priv } = useAuth();
  const p = profile!;
  const corp = p.type === "ofis" || p.type === "kurumsal";
  const [f, setF] = useState({
    person: p.person || "",
    company: p.company || "",
    phone: p.phone || "",
    district: p.district || "Kadıköy",
    hood: p.hood || "Fikirtepe",
    about: p.about || "",
    licenseNo: p.licenseNo || "",
    taxOffice: p.taxOffice || "",
    address: p.address || "",
    logo: p.logo || OFFICE_LOGOS[0],
  });
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const set = (k: keyof typeof f, v: string) => setF((x) => ({ ...x, [k]: v }));

  /* ofis fotoğrafları: yüklenince/silinince profil anında güncellenir */
  const [photos, setPhotos] = useState<string[]>(() => officePhotos(p));
  const [phBusy, setPhBusy] = useState(false);
  const [logoBusy, setLogoBusy] = useState(false);
  const savePhotos = async (list: string[]) => {
    setPhotos(list);
    await updateDoc(doc(db, "profiller", p.uid), { photos: list, photo: list[0] ?? null });
  };
  const addPhotos = async (files: FileList | null) => {
    if (!files?.length || !user) return;
    const pick = [...files].filter((x) => x.type.startsWith("image/")).slice(0, MAX_OFFICE_PHOTOS - photos.length);
    if (!pick.length) return onToast("Lütfen fotoğraf (JPG, PNG) seçin.");
    setPhBusy(true);
    const added: string[] = [];
    let failed = 0;
    for (const file of pick) {
      try {
        added.push(await uploadOfficeImage(user.uid, file, "foto"));
      } catch {
        failed++;
      }
    }
    try {
      if (added.length) await savePhotos([...photos, ...added]);
      onToast(failed ? `${added.length} fotoğraf yüklendi, ${failed} fotoğraf yüklenemedi.` : "Fotoğraflar yüklendi. Ofis sayfanızda birkaç dakika içinde görünür.");
    } catch {
      onToast("Fotoğraflar kaydedilemedi. Lütfen tekrar deneyin.");
    } finally {
      setPhBusy(false);
    }
  };
  const removePhoto = async (u: string) => {
    try {
      await savePhotos(photos.filter((x) => x !== u));
      await deleteOfficeImage(u);
      onToast("Fotoğraf silindi.");
    } catch {
      onToast("Fotoğraf silinemedi. Lütfen tekrar deneyin.");
    }
  };
  const makeCover = async (i: number) => {
    const list = [photos[i], ...photos.filter((_, k) => k !== i)];
    try {
      await savePhotos(list);
      onToast("Kapak fotoğrafı değiştirildi.");
    } catch {
      onToast("Kaydedilemedi. Lütfen tekrar deneyin.");
    }
  };
  /* danışmanlar */
  const [team, setTeam] = useState<TeamMember[]>(() => p.team ?? []);
  const [tm, setTm] = useState({ name: "", phone: "", title: "" });
  const [tmBusy, setTmBusy] = useState(false);
  const saveTeam = async (list: TeamMember[]) => {
    await updateDoc(doc(db, "profiller", p.uid), { team: list });
    setTeam(list);
  };
  const addMember = async () => {
    const name = tm.name.trim().replace(/\s+/g, " ");
    if (name.split(" ").length < 2) return onToast("Danışmanın adını ve soyadını yazın.");
    if (phoneDigits(tm.phone).length !== 12) return onToast("Geçerli bir cep telefonu yazın (05xx xxx xx xx).");
    if (team.length >= 20) return onToast("En fazla 20 danışman ekleyebilirsiniz.");
    setTmBusy(true);
    try {
      await saveTeam([...team, { id: String(Date.now()), name, phone: formatPhone(tm.phone), ...(tm.title.trim() ? { title: tm.title.trim() } : {}) }]);
      setTm({ name: "", phone: "", title: "" });
      onToast("Danışman eklendi. Ofis sayfanızda birkaç dakika içinde görünür.");
    } catch {
      onToast("Danışman eklenemedi. Lütfen tekrar deneyin.");
    } finally {
      setTmBusy(false);
    }
  };
  const removeMember = async (id: string) => {
    try {
      await saveTeam(team.filter((m) => m.id !== id));
      onToast("Danışman kaldırıldı.");
    } catch {
      onToast("Kaldırılamadı. Lütfen tekrar deneyin.");
    }
  };
  const addLogo = async (file?: File) => {
    if (!file || !user) return;
    setLogoBusy(true);
    try {
      const url = await uploadOfficeImage(user.uid, file, "logo");
      const old = f.logo;
      set("logo", url);
      await updateDoc(doc(db, "profiller", p.uid), { logo: url });
      if (old && !OFFICE_LOGOS.includes(old)) await deleteOfficeImage(old);
      onToast("Logonuz yüklendi.");
    } catch {
      onToast("Logo yüklenemedi. JPG veya PNG bir görsel seçip tekrar deneyin.");
    } finally {
      setLogoBusy(false);
    }
  };

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    if (f.person.trim().split(/\s+/).length < 2) return setErr("Ad ve soyadınızı yazın.");
    if (corp && f.company.trim().length < 2) return setErr("Firma / ofis adını yazın.");
    setErr("");
    setBusy(true);
    try {
      await updateDoc(doc(db, "profiller", p.uid), {
        person: f.person.trim(),
        name: corp ? f.company.trim() : f.person.trim(),
        company: corp ? f.company.trim() : null,
        phone: f.phone.trim(),
        district: f.district.trim() || "Kadıköy",
        hood: f.hood.trim() || "Fikirtepe",
        about: f.about.trim().slice(0, 1500),
        ...(corp ? { licenseNo: f.licenseNo.trim() || null, taxOffice: f.taxOffice.trim() || null, address: f.address.trim(), logo: f.logo } : {}),
      });
      onToast("Bilgileriniz kaydedildi. Değişiklikler sitede birkaç dakika içinde görünür.");
    } catch (e2) {
      setErr(authError(e2));
    } finally {
      setBusy(false);
    }
  };

  const upload = async (id: string, file?: File) => {
    if (!file || !user) return;
    if (file.size > 10 * 1024 * 1024) {
      onToast("Belge en fazla 10 MB olabilir. Lütfen daha küçük bir PDF veya fotoğraf seçin.");
      return;
    }
    onToast("Belgeniz yükleniyor…");
    try {
      await uploadMemberDoc(user.uid, id, file);
      onToast("Belgeniz yüklendi; incelendikten sonra hesabınıza “Onaylı” rozeti eklenir.");
    } catch {
      onToast("Belge yüklenemedi. İnternet bağlantınızı kontrol edip tekrar deneyin.");
    }
  };

  const docs = ((priv as { documents?: Record<string, { name: string }> } | null)?.documents ?? {}) as Record<string, { name: string }>;

  return (
    <section className="pf-card">
      <h2 className="pf-title">
        <Icon name="gear" className="gold-icon pf-h-icon" /> Hesap Ayarları
      </h2>
      <form className="pf-form" onSubmit={save} noValidate>
        <label className="iv-field">
          <span className="iv-label">{corp ? "Yetkili Kişi" : "Ad Soyad"}</span>
          <input className="iv-input" value={f.person} onChange={(e) => set("person", e.target.value)} maxLength={80} />
        </label>
        {corp && (
          <label className="iv-field">
            <span className="iv-label">{p.type === "ofis" ? "Ofis Adı" : "Firma Adı"}</span>
            <input className="iv-input" value={f.company} onChange={(e) => set("company", e.target.value)} maxLength={120} />
          </label>
        )}
        <label className="iv-field">
          <span className="iv-label">Telefon</span>
          <input className="iv-input" inputMode="tel" value={f.phone} onChange={(e) => set("phone", e.target.value)} maxLength={20} placeholder="+90 5XX XXX XX XX" />
        </label>
        <label className="iv-field">
          <span className="iv-label">E-posta</span>
          <input className="iv-input" type="email" value={user?.email ?? ""} readOnly aria-readonly="true" />
        </label>
        <label className="iv-field">
          <span className="iv-label">İlçe</span>
          <input className="iv-input" value={f.district} onChange={(e) => set("district", e.target.value)} maxLength={40} />
        </label>
        <label className="iv-field">
          <span className="iv-label">Mahalle</span>
          <input className="iv-input" value={f.hood} onChange={(e) => set("hood", e.target.value)} maxLength={40} />
        </label>
        {corp && (
          <>
            <label className="iv-field">
              <span className="iv-label">Yetki Belgesi No</span>
              <input className="iv-input" value={f.licenseNo} onChange={(e) => set("licenseNo", e.target.value)} maxLength={20} />
            </label>
            <label className="iv-field">
              <span className="iv-label">Vergi Dairesi</span>
              <input className="iv-input" value={f.taxOffice} onChange={(e) => set("taxOffice", e.target.value)} maxLength={60} />
            </label>
            <label className="iv-field pf-wide">
              <span className="iv-label">Ofis Adresi</span>
              <input className="iv-input" value={f.address} onChange={(e) => set("address", e.target.value)} maxLength={200} />
            </label>
          </>
        )}
        <label className="iv-field pf-wide">
          <span className="iv-label">{corp ? "Ofis Hakkında" : "Hakkımda"}</span>
          <textarea className="iv-input" rows={4} value={f.about} onChange={(e) => set("about", e.target.value)} maxLength={1500} />
        </label>

        {corp && (
          <>
            <fieldset className="pf-pick pf-wide">
              <legend className="iv-label">Ofis Logosu</legend>
              <div className="pf-pick-grid">
                {f.logo && !OFFICE_LOGOS.includes(f.logo) && (
                  <button type="button" className="on" aria-pressed>
                    <img src={f.logo} alt="Yüklediğiniz logo" />
                  </button>
                )}
                {OFFICE_LOGOS.map((l) => (
                  <button key={l} type="button" className={f.logo === l ? "on" : ""} aria-pressed={f.logo === l} onClick={() => set("logo", l)}>
                    <img src={l} alt="" />
                  </button>
                ))}
                <label className={`pf-add${logoBusy ? " busy" : ""}`}>
                  {logoBusy ? <span className="iv-spin" aria-hidden="true" /> : <Icon name="plus" size={22} />}
                  <small>{logoBusy ? "Yükleniyor" : "Kendi logonuz"}</small>
                  <input type="file" accept="image/png,image/jpeg,image/webp" hidden disabled={logoBusy} onChange={(e) => (addLogo(e.target.files?.[0]), (e.target.value = ""))} />
                </label>
              </div>
            </fieldset>
            <fieldset className="pf-photos pf-wide">
              <legend className="iv-label">
                Ofis Fotoğrafları <small>({photos.length}/{MAX_OFFICE_PHOTOS} · ilk fotoğraf kapak olur)</small>
              </legend>
              <ul>
                {photos.map((u, i) => (
                  <li key={u}>
                    <img src={u} alt={`Ofis fotoğrafı ${i + 1}`} />
                    {i === 0 && <span className="pf-ph-cover">Kapak</span>}
                    <div className="pf-ph-acts">
                      {i > 0 && (
                        <button type="button" aria-label="Kapak yap" title="Kapak yap" onClick={() => makeCover(i)}>
                          <Icon name="starFilled" size={15} />
                        </button>
                      )}
                      <button type="button" aria-label="Fotoğrafı sil" title="Sil" onClick={() => removePhoto(u)}>
                        <Icon name="ckClose" size={14} />
                      </button>
                    </div>
                  </li>
                ))}
                {photos.length < MAX_OFFICE_PHOTOS && (
                  <li>
                    <label className={`pf-add${phBusy ? " busy" : ""}`}>
                      {phBusy ? <span className="iv-spin" aria-hidden="true" /> : <Icon name="plus" size={24} />}
                      <small>{phBusy ? "Yükleniyor…" : "Fotoğraf ekle"}</small>
                      <input type="file" accept="image/*" multiple hidden disabled={phBusy} onChange={(e) => (addPhotos(e.target.files), (e.target.value = ""))} />
                    </label>
                  </li>
                )}
              </ul>
              <p className="pf-hint">Ofisinizin vitrini, içi ve ekibinizin fotoğraflarını ekleyin. Değişiklikler anında kaydedilir.</p>
            </fieldset>
            <fieldset className="pf-team pf-wide">
              <legend className="iv-label">
                Danışmanlar <small>(ofis sayfanızda “Danışmanlarımız” bölümünde görünür)</small>
              </legend>
              {team.length > 0 && (
                <ul>
                  {team.map((m) => (
                    <li key={m.id}>
                      <span className="pf-tm-avatar">{m.name.charAt(0).toLocaleUpperCase("tr")}</span>
                      <span className="pf-tm-text">
                        <strong>{m.name}</strong>
                        <small>
                          {m.title || "Gayrimenkul Danışmanı"} · {formatPhone(m.phone)}
                        </small>
                      </span>
                      <button type="button" className="pf-btn-white" onClick={() => removeMember(m.id)}>
                        Kaldır
                      </button>
                    </li>
                  ))}
                </ul>
              )}
              <div className="pf-tm-add">
                <input className="iv-input" placeholder="Ad Soyad" value={tm.name} onChange={(e) => setTm((x) => ({ ...x, name: e.target.value }))} maxLength={60} />
                <input className="iv-input" placeholder="Cep telefonu (05xx xxx xx xx)" inputMode="tel" value={tm.phone} onChange={(e) => setTm((x) => ({ ...x, phone: e.target.value }))} maxLength={20} />
                <input className="iv-input" placeholder="Unvan (isteğe bağlı)" value={tm.title} onChange={(e) => setTm((x) => ({ ...x, title: e.target.value }))} maxLength={50} />
                <button type="button" className="pf-btn-gold" onClick={addMember} disabled={tmBusy}>
                  <Icon name="plus" size={16} /> Danışman Ekle
                </button>
              </div>
            </fieldset>
            <fieldset className="pf-docs pf-wide">
              <legend className="iv-label">Belgeler</legend>
              <ul>
                {DOCS.map((d) => (
                  <li key={d.id}>
                    <Icon name="document" size={22} className="gold-icon" />
                    <span>
                      <strong>{d.title}</strong>
                      <small>{docs[d.id] ? `Yüklendi: ${docs[d.id].name}` : "PDF, JPG veya PNG"}</small>
                    </span>
                    <label className="pf-btn-white">
                      {docs[d.id] ? "Değiştir" : "Yükle"}
                      <input type="file" accept=".pdf,.jpg,.jpeg,.png" hidden onChange={(e) => (upload(d.id, e.target.files?.[0]), (e.target.value = ""))} />
                    </label>
                  </li>
                ))}
              </ul>
            </fieldset>
          </>
        )}

        {err && (
          <p className="iv-error pf-wide" role="alert">
            {err}
          </p>
        )}
        <div className="pf-form-actions">
          <button
            type="button"
            className="pf-btn-white"
            onClick={() =>
              user?.email &&
              resetPassword(user.email)
                .then(() => onToast("Şifre değiştirme bağlantısı e-posta adresinize gönderildi."))
                .catch((e2) => setErr(authError(e2)))
            }
          >
            Şifremi Değiştir
          </button>
          <button type="submit" className="pf-btn-gold" disabled={busy}>
            {busy ? "Kaydediliyor…" : "Değişiklikleri Kaydet"}
          </button>
        </div>
      </form>
    </section>
  );
}
