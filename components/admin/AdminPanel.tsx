"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { logout } from "@/lib/auth";
import { useAdmin, useCol } from "@/lib/admin";
import Icon, { type IconName } from "../Icon";
import type { Abone, BlogYorum, DayStat, Ilan, OfisYorum, Prof, Talep } from "./adminData";
import { isOffice } from "./adminData";
import Overview from "./Overview";
import { IlanlarSec, type IlanTab } from "./IlanlarSec";
import { KullanicilarSec, OfislerSec } from "./PeopleSec";
import { BildirimlerSec, HizmetlerSec, IcerikSec } from "./InboxSec";
import { AyarlarSec, RaporlarSec } from "./ReportsSec";

export type Sec = "genel" | "ilanlar" | "kullanicilar" | "ofisler" | "hizmetler" | "icerik" | "bildirimler" | "raporlar" | "ayarlar";

export type AdminData = {
  ilanlar: Ilan[];
  profiller: Prof[];
  talepler: Talep[];
  gunler: DayStat[];
  ilanStat: { _id: string; views?: number }[];
  blogYorum: BlogYorum[];
  ofisYorum: OfisYorum[];
  bulten: Abone[];
  ayarlar: ({ _id: string } & Record<string, unknown>)[];
  loaded: boolean;
};

export type Nav = (s: Sec, opts?: { tab?: IlanTab; q?: string; focus?: string }) => void;

const MENU: { id: Sec; label: string; icon: IconName }[] = [
  { id: "genel", label: "Genel Bakış", icon: "grid2" },
  { id: "ilanlar", label: "İlan Yönetimi", icon: "list" },
  { id: "kullanicilar", label: "Kullanıcılar", icon: "users" },
  { id: "ofisler", label: "Emlak Ofisleri", icon: "office" },
  { id: "hizmetler", label: "Hizmetler", icon: "tools" },
  { id: "icerik", label: "İçerik Yönetimi", icon: "article" },
  { id: "bildirimler", label: "Bildirimler", icon: "bell" },
  { id: "raporlar", label: "Raporlar", icon: "barChart" },
  { id: "ayarlar", label: "Ayarlar", icon: "gear" },
];

const ILAN_SUB: { tab: IlanTab | "yeni"; label: string }[] = [
  { tab: "tum", label: "Tüm İlanlar" },
  { tab: "yeni", label: "Yeni İlan Ekle" },
  { tab: "onay", label: "Onay Bekleyenler" },
  { tab: "satildi", label: "Satıldı / Kiralandı" },
];

export default function AdminPanel() {
  const { state, user } = useAdmin();
  const on = state === "admin";

  useEffect(() => {
    if (state === "yok") window.location.replace("/yonetim/giris");
  }, [state]);

  const ilanlar = useCol<Ilan>("ilanlar", on);
  const profiller = useCol<Prof>("profiller", on);
  const talepler = useCol<Talep>("talepler", on);
  const gunler = useCol<DayStat>("istatistik", on);
  const ilanStat = useCol<{ views?: number }>("ilanStat", on);
  const blogYorum = useCol<BlogYorum>("blogYorum", on);
  const ofisYorum = useCol<OfisYorum>("yorumlar", on);
  const bulten = useCol<Abone>("bulten", on);
  const ayarlar = useCol<Record<string, unknown>>("ayarlar", on);

  const data: AdminData = {
    ilanlar: ilanlar.rows,
    profiller: profiller.rows,
    talepler: talepler.rows,
    gunler: gunler.rows,
    ilanStat: ilanStat.rows,
    blogYorum: blogYorum.rows,
    ofisYorum: ofisYorum.rows,
    bulten: bulten.rows,
    ayarlar: ayarlar.rows,
    loaded: ilanlar.loaded && profiller.loaded,
  };

  const [sec, setSec] = useState<Sec>("genel");
  const [tab, setTab] = useState<IlanTab>("tum");
  const [q, setQ] = useState("");
  const [focus, setFocus] = useState("");
  const [side, setSide] = useState(false);
  const [ilanOpen, setIlanOpen] = useState(true);
  const [bell, setBell] = useState(false);
  const [me, setMe] = useState(false);
  const [search, setSearch] = useState("");
  const mainRef = useRef<HTMLDivElement>(null);

  // adres çubuğundaki #bölüm ile açılır (yenilemede kaybolmaz)
  useEffect(() => {
    const h = window.location.hash.slice(1) as Sec;
    if (MENU.some((m) => m.id === h)) setSec(h);
  }, []);

  const nav: Nav = (s, opts) => {
    setSec(s);
    if (opts?.tab) setTab(opts.tab);
    setQ(opts?.q ?? "");
    setFocus(opts?.focus ?? "");
    setSide(false);
    setBell(false);
    setMe(false);
    history.replaceState(null, "", `#${s}`);
    mainRef.current?.scrollTo({ top: 0 });
    window.scrollTo({ top: 0 });
  };

  const pendingIlan = data.ilanlar.filter((d) => d.status === "inceleme");
  const pendingOfis = data.profiller.filter((p) => isOffice(p) && !p.approved);
  const newTalep = data.talepler.filter((t) => t.status !== "tamam");
  const notifCount = pendingIlan.length + pendingOfis.length + newTalep.length;

  const notifs = useMemo(() => {
    const list: { key: string; icon: IconName; text: string; at: number; go: () => void }[] = [];
    pendingIlan.forEach((d) =>
      list.push({ key: "i" + d._id, icon: "list", text: `Onay bekleyen ilan: ${d.title}`, at: d.createdAt, go: () => nav("ilanlar", { tab: "onay" }) }),
    );
    pendingOfis.forEach((p) =>
      list.push({ key: "o" + p._id, icon: "office", text: `Onay bekleyen ofis: ${p.name}`, at: p.createdAt, go: () => nav("ofisler", { focus: p._id }) }),
    );
    newTalep.forEach((t) =>
      list.push({ key: "t" + t._id, icon: "envelope", text: `Yeni talep: ${t.name}`, at: t.createdAt, go: () => nav("hizmetler", { focus: t._id }) }),
    );
    return list.sort((a, b) => b.at - a.at);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data.ilanlar, data.profiller, data.talepler]);

  const fullscreen = () => {
    if (document.fullscreenElement) document.exitFullscreen?.();
    else document.documentElement.requestFullscreen?.().catch(() => {});
  };

  const doSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const s = search.trim();
    if (!s) return;
    // e-posta → kullanıcılar, aksi halde ilanlar
    if (s.includes("@")) nav("kullanicilar", { q: s });
    else nav("ilanlar", { tab: "tum", q: s });
  };

  if (state === "bekle" || state === "yok")
    return (
      <main className="adm-gate">
        <span className="adm-spin" aria-label="Yükleniyor" />
      </main>
    );

  if (state === "yetkisiz")
    return (
      <main className="adm-gate">
        <div className="adm-gate-card">
          <Icon name="lock" size={34} />
          <h1>Yetkiniz yok</h1>
          <p>{user?.email} hesabının yönetim paneline erişim yetkisi bulunmuyor.</p>
          <button className="adm-btn gold" onClick={() => logout().then(() => window.location.replace("/yonetim/giris"))}>
            Farklı hesapla giriş yap
          </button>
        </div>
      </main>
    );

  const props = { data, nav };

  return (
    <div className={`adm${side ? " side-open" : ""}`}>
      <aside className="adm-side" aria-label="Yönetim menüsü">
        <a href="/" className="adm-brand" target="_blank" rel="noreferrer">
          <img src="/header/logo-mark.png" alt="" />
          <span className="adm-brand-t">
            <strong>
              Fikirtepe <b>Evleri</b>
            </strong>
            <small>Yönetim Paneli</small>
          </span>
        </a>
        <nav className="adm-menu">
          {MENU.map((m) => (
            <div key={m.id} className="adm-menu-group">
              <button
                className={`adm-mi${sec === m.id ? " active" : ""}`}
                onClick={() => {
                  if (m.id === "ilanlar") {
                    if (sec === "ilanlar") setIlanOpen((v) => !v);
                    else {
                      setIlanOpen(true);
                      nav("ilanlar", { tab: "tum" });
                    }
                  } else nav(m.id);
                }}
              >
                <Icon name={m.icon} size={22} />
                <span className="adm-mi-label">{m.label}</span>
                {m.id === "bildirimler" && notifCount > 0 && <b className="adm-badge">{notifCount}</b>}
                {m.id === "ilanlar" && pendingIlan.length > 0 && <b className="adm-badge soft">{pendingIlan.length}</b>}
                {m.id === "ilanlar" && <Icon name="chevronDown" size={16} className={`adm-chev${ilanOpen ? " up" : ""}`} />}
              </button>
              {m.id === "ilanlar" && ilanOpen && (
                <div className="adm-sub">
                  {ILAN_SUB.map((s) =>
                    s.tab === "yeni" ? (
                      <a key={s.tab} href="/ilan-ver" target="_blank" rel="noreferrer">
                        {s.label}
                      </a>
                    ) : (
                      <button key={s.tab} className={sec === "ilanlar" && tab === s.tab ? "on" : ""} onClick={() => nav("ilanlar", { tab: s.tab as IlanTab })}>
                        {s.label}
                      </button>
                    ),
                  )}
                </div>
              )}
            </div>
          ))}
        </nav>
        <img src="/header/menu-skyline.jpg" alt="" className="adm-side-sky" />
      </aside>
      <button className="adm-scrim" aria-label="Menüyü kapat" onClick={() => setSide(false)} />

      <div className="adm-body" ref={mainRef}>
        <header className="adm-top">
          <button className="adm-burger" aria-label="Menü" onClick={() => setSide((v) => !v)}>
            <span />
            <span />
            <span />
          </button>
          <form className="adm-search" onSubmit={doSearch} role="search">
            <Icon name="search" size={20} />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Panelde ara..." title="İlan no, başlık, ilan sahibi veya üye e-postası" aria-label="Panelde ara" />
          </form>
          <div className="adm-top-r">
            <div className="adm-pop-wrap">
              <button className="adm-ico" aria-label="Bildirimler" onClick={() => (setBell((v) => !v), setMe(false))}>
                <Icon name="bell" size={22} />
                {notifCount > 0 && <b className="adm-dot">{notifCount > 99 ? "99+" : notifCount}</b>}
              </button>
              {bell && (
                <div className="adm-pop adm-notif">
                  <div className="adm-pop-head">
                    Bildirimler <small>{notifCount} bekleyen</small>
                  </div>
                  {notifs.length === 0 && <p className="adm-empty sm">Bekleyen bildirim yok.</p>}
                  {notifs.slice(0, 8).map((n) => (
                    <button key={n.key} onClick={n.go}>
                      <Icon name={n.icon} size={18} />
                      <span>{n.text}</span>
                    </button>
                  ))}
                  {notifs.length > 0 && (
                    <button className="adm-pop-all" onClick={() => nav("bildirimler")}>
                      Tümünü gör
                    </button>
                  )}
                </div>
              )}
            </div>
            <button className="adm-ico hide-sm" aria-label="Tam ekran" onClick={fullscreen}>
              <Icon name="fullscreen" size={20} />
            </button>
            <div className="adm-pop-wrap">
              <button className="adm-me" onClick={() => (setMe((v) => !v), setBell(false))}>
                <span className="adm-av">{(user?.email ?? "A").charAt(0).toUpperCase()}</span>
                <span className="adm-me-t">
                  <b>Admin</b>
                  <small>Yönetici</small>
                </span>
                <Icon name="chevronDown" size={14} />
              </button>
              {me && (
                <div className="adm-pop adm-menu-pop">
                  <div className="adm-pop-head">
                    <small>{user?.email}</small>
                  </div>
                  <a href="/" target="_blank" rel="noreferrer">
                    <Icon name="external" size={18} /> Siteyi Görüntüle
                  </a>
                  <button onClick={() => nav("ayarlar")}>
                    <Icon name="gear" size={18} /> Ayarlar
                  </button>
                  <button onClick={() => logout().then(() => window.location.replace("/yonetim/giris"))}>
                    <Icon name="logout" size={18} /> Çıkış Yap
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        <main className="adm-main" onClick={() => (bell || me) && (setBell(false), setMe(false))}>
          {sec === "genel" && <Overview {...props} />}
          {sec === "ilanlar" && <IlanlarSec {...props} tab={tab} setTab={setTab} q={q} />}
          {sec === "kullanicilar" && <KullanicilarSec {...props} q={q} />}
          {sec === "ofisler" && <OfislerSec {...props} focus={focus} />}
          {sec === "hizmetler" && <HizmetlerSec {...props} focus={focus} />}
          {sec === "icerik" && <IcerikSec {...props} />}
          {sec === "bildirimler" && <BildirimlerSec items={notifs} />}
          {sec === "raporlar" && <RaporlarSec {...props} />}
          {sec === "ayarlar" && <AyarlarSec {...props} email={user?.email ?? ""} />}
        </main>
      </div>
    </div>
  );
}
