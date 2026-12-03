"use client";

import { useEffect, useMemo, useState } from "react";
import { deleteDoc, doc, setDoc, updateDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { fmtDateTime, fmtNum } from "@/lib/admin";
import { BLOG_POSTS } from "@/data/blog";
import Icon, { type IconName } from "../Icon";
import type { AdminData, Nav } from "./AdminPanel";
import type { Talep } from "./adminData";
import { download, fieldLabel, TALEP_LABEL, TALEP_META, toCsv } from "./adminData";
import { Confirm } from "./IlanlarSec";

export function HizmetlerSec({ data, focus }: { data: AdminData; nav: Nav; focus: string }) {
  const [tab, setTab] = useState<"yeni" | "tamam" | "tum">("yeni");
  const [type, setType] = useState("");
  const [del, setDel] = useState<Talep | null>(null);
  const [open, setOpen] = useState(focus);
  useEffect(() => setOpen(focus), [focus]);

  const types = useMemo(() => [...new Set(data.talepler.map((t) => TALEP_LABEL(t.type)))].sort(), [data.talepler]);
  const rows = data.talepler
    .filter((t) => (tab === "yeni" ? t.status !== "tamam" : tab === "tamam" ? t.status === "tamam" : true))
    .filter((t) => !type || TALEP_LABEL(t.type) === type)
    .sort((a, b) => b.createdAt - a.createdAt);

  const mark = (t: Talep, status: string) => updateDoc(doc(db, "talepler", t._id), { status });

  const csv = () => {
    const keys = [...new Set(rows.flatMap((t) => Object.keys(t).filter((k) => !TALEP_META.has(k))))];
    download(
      `talepler-${new Date().toISOString().slice(0, 10)}.csv`,
      toCsv([["Tarih", "Tür", "Ad", ...keys.map(fieldLabel), "Durum"], ...rows.map((t) => [fmtDateTime(t.createdAt), TALEP_LABEL(t.type), t.name, ...keys.map((k) => String(t[k] ?? "")), t.status === "tamam" ? "Tamamlandı" : "Yeni"])]),
    );
  };

  return (
    <>
      <div className="adm-head">
        <div>
          <h1>Hizmet Talepleri</h1>
          <p>Hizmet, iletişim, paket ve değerleme formlarından gelen tüm talepler.</p>
        </div>
        <button className="adm-btn ghost" onClick={csv}>
          <Icon name="download" size={18} /> Excel (CSV) İndir
        </button>
      </div>
      <div className="adm-tabs">
        <button className={tab === "yeni" ? "on" : ""} onClick={() => setTab("yeni")}>
          Yeni <b className={data.talepler.some((t) => t.status !== "tamam") ? "hot" : ""}>{data.talepler.filter((t) => t.status !== "tamam").length}</b>
        </button>
        <button className={tab === "tamam" ? "on" : ""} onClick={() => setTab("tamam")}>
          Tamamlanan <b>{data.talepler.filter((t) => t.status === "tamam").length}</b>
        </button>
        <button className={tab === "tum" ? "on" : ""} onClick={() => setTab("tum")}>
          Tümü <b>{data.talepler.length}</b>
        </button>
        <select className="adm-tabs-sel" value={type} onChange={(e) => setType(e.target.value)} aria-label="Talep türü">
          <option value="">Tüm türler</option>
          {types.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </div>
      {rows.length === 0 && <p className="adm-empty card">{tab === "yeni" ? "Yeni talep yok." : "Talep bulunamadı."}</p>}
      <div className="adm-inbox">
        {rows.map((t) => {
          const fields = Object.entries(t).filter(([k, v]) => !TALEP_META.has(k) && v !== "" && v != null);
          const email = typeof t.email === "string" ? t.email : "";
          const phone = typeof t.phone === "string" ? t.phone : "";
          const isOpen = open === t._id;
          return (
            <article key={t._id} className={`adm-card adm-msg${t.status === "tamam" ? " done" : ""}${isOpen ? " open" : ""}`}>
              <button className="adm-msg-h" onClick={() => setOpen(isOpen ? "" : t._id)} aria-expanded={isOpen}>
                <span className="adm-msg-ic">
                  <Icon name={t.type === "iletisim" ? "envelope" : t.type.startsWith("paket") ? "crown" : "tools"} size={20} />
                </span>
                <span className="adm-msg-t">
                  <b>{t.name}</b>
                  <small>{TALEP_LABEL(t.type)}</small>
                </span>
                <time>{fmtDateTime(t.createdAt)}</time>
                {t.status !== "tamam" && <i className="adm-new">Yeni</i>}
                <Icon name="chevronDown" size={16} className={`adm-chev${isOpen ? " up" : ""}`} />
              </button>
              {isOpen && (
                <div className="adm-msg-b">
                  <dl>
                    {fields.map(([k, v]) => (
                      <div key={k}>
                        <dt>{fieldLabel(k)}</dt>
                        <dd>{String(v)}</dd>
                      </div>
                    ))}
                    {typeof t.page === "string" && t.page && (
                      <div>
                        <dt>Gönderildiği Sayfa</dt>
                        <dd>
                          <a href={t.page} target="_blank" rel="noreferrer">
                            {t.page}
                          </a>
                        </dd>
                      </div>
                    )}
                  </dl>
                  <div className="adm-msg-f">
                    {phone && (
                      <a className="adm-btn ghost sm" href={`tel:${phone.replace(/[^\d+]/g, "")}`}>
                        <Icon name="phone" size={16} /> Ara
                      </a>
                    )}
                    {phone && (
                      <a className="adm-btn ghost sm" href={`https://wa.me/${phone.replace(/\D/g, "").replace(/^0/, "90")}`} target="_blank" rel="noreferrer">
                        <Icon name="chat" size={16} /> WhatsApp
                      </a>
                    )}
                    {email && (
                      <a className="adm-btn ghost sm" href={`mailto:${email}`}>
                        <Icon name="envelope" size={16} /> E-posta
                      </a>
                    )}
                    <span className="grow" />
                    {t.status === "tamam" ? (
                      <button className="adm-btn ghost sm" onClick={() => mark(t, "yeni")}>
                        Yeniye Al
                      </button>
                    ) : (
                      <button className="adm-btn gold sm" onClick={() => mark(t, "tamam")}>
                        <Icon name="check" size={16} /> Tamamlandı
                      </button>
                    )}
                    <button className="adm-ib danger" title="Sil" onClick={() => setDel(t)}>
                      ×
                    </button>
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>
      {del && <Confirm title="Talebi sil" text={`${del.name} adlı kişinin talebi kalıcı olarak silinecek.`} ok="Sil" danger onClose={() => setDel(null)} onOk={() => deleteDoc(doc(db, "talepler", del._id))} />}
    </>
  );
}

function DuyuruCard({ data }: { data: AdminData }) {
  const cur = data.ayarlar.find((a) => a._id === "duyuru") as { active?: boolean; text?: string; link?: string; linkText?: string } | undefined;
  const [f, setF] = useState({ active: false, text: "", link: "", linkText: "" });
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    if (cur) setF({ active: !!cur.active, text: cur.text ?? "", link: cur.link ?? "", linkText: cur.linkText ?? "" });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [JSON.stringify(cur)]);
  const save = async (active: boolean) => {
    if (active && f.text.trim().length < 5) return setMsg("Duyuru metnini yazın.");
    setBusy(true);
    setMsg("");
    try {
      await setDoc(doc(db, "ayarlar", "duyuru"), { active, text: f.text.trim().slice(0, 200), link: f.link.trim(), linkText: f.linkText.trim().slice(0, 40), updatedAt: Date.now() });
      setMsg(active ? "Duyuru yayında. Sitede 1 dakika içinde görünür." : "Duyuru kaldırıldı.");
    } catch (e) {
      setMsg("Kaydedilemedi: " + (e as Error).message);
    } finally {
      setBusy(false);
    }
  };
  return (
    <section className="adm-card" id="duyuru">
      <div className="adm-card-h">
        <h2>
          <Icon name="megaphone" size={20} /> Site Duyurusu
        </h2>
        <span className={`adm-st ${cur?.active ? "aktif" : "pasif"}`}>{cur?.active ? "Yayında" : "Kapalı"}</span>
      </div>
      <p className="adm-note">Sitenin en üstünde ince bir şerit olarak görünür (kampanya, yeni proje, çalışma saatleri vb.).</p>
      <div className="adm-form">
        <label className="full">
          Duyuru Metni
          <input value={f.text} maxLength={200} onChange={(e) => setF({ ...f, text: e.target.value })} placeholder="Örn: Fikirtepe 11. Etap'ta yeni kiralık daireler yayında!" />
        </label>
        <label>
          Bağlantı (isteğe bağlı)
          <input value={f.link} onChange={(e) => setF({ ...f, link: e.target.value })} placeholder="/kiralik" />
        </label>
        <label>
          Bağlantı Yazısı
          <input value={f.linkText} maxLength={40} onChange={(e) => setF({ ...f, linkText: e.target.value })} placeholder="İncele" />
        </label>
      </div>
      {f.text && (
        <div className="adm-ann-prev">
          <span>{f.text}</span>
          {f.link && <u>{f.linkText || "İncele"} →</u>}
        </div>
      )}
      {msg && <p className="adm-info">{msg}</p>}
      <div className="adm-modal-f left">
        <button className="adm-btn gold" disabled={busy} onClick={() => save(true)}>
          <Icon name="megaphone" size={16} /> Duyuruyu Yayınla
        </button>
        {cur?.active && (
          <button className="adm-btn ghost" disabled={busy} onClick={() => save(false)}>
            Duyuruyu Kaldır
          </button>
        )}
      </div>
    </section>
  );
}

export function IcerikSec({ data }: { data: AdminData; nav: Nav }) {
  const [del, setDel] = useState<{ col: string; id: string; name: string } | null>(null);
  const posts = useMemo(() => new Map(BLOG_POSTS.map((p) => [p.id, p])), []);
  const offices = useMemo(() => new Map(data.profiller.map((p) => [p._id, p])), [data.profiller]);
  useEffect(() => {
    if (window.location.hash === "#icerik") document.getElementById("duyuru")?.scrollIntoView({ block: "start" });
  }, []);
  const bc = [...data.blogYorum].sort((a, b) => b.createdAt - a.createdAt);
  const oc = [...data.ofisYorum].sort((a, b) => b.createdAt - a.createdAt);
  return (
    <>
      <div className="adm-head">
        <div>
          <h1>İçerik Yönetimi</h1>
          <p>Site duyurusu, blog yorumları ve ofis değerlendirmeleri.</p>
        </div>
      </div>
      <DuyuruCard data={data} />

      <div className="adm-row2 eq">
        <section className="adm-card">
          <div className="adm-card-h">
            <h2>Blog Yorumları</h2>
            <small>{fmtNum(bc.length)} yorum</small>
          </div>
          {bc.length === 0 && <p className="adm-empty sm">Henüz blog yorumu yok.</p>}
          <ul className="adm-comments">
            {bc.map((c) => {
              const p = posts.get(c.postId);
              return (
                <li key={c._id}>
                  <div>
                    <b>{c.name}</b> <time>{fmtDateTime(c.createdAt)}</time>
                    {p && (
                      <a href={`/blog/${p.slug}`} target="_blank" rel="noreferrer" className="adm-sub-t">
                        {p.title}
                      </a>
                    )}
                    <p>{c.text}</p>
                  </div>
                  <button className="adm-ib danger" title="Yorumu sil" onClick={() => setDel({ col: "blogYorum", id: c._id, name: c.name })}>
                    ×
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
        <section className="adm-card">
          <div className="adm-card-h">
            <h2>Ofis Değerlendirmeleri</h2>
            <small>{fmtNum(oc.length)} değerlendirme</small>
          </div>
          {oc.length === 0 && <p className="adm-empty sm">Henüz değerlendirme yok.</p>}
          <ul className="adm-comments">
            {oc.map((c) => (
              <li key={c._id}>
                <div>
                  <b>{c.name}</b> <span className="adm-stars">{"★".repeat(c.rating)}</span> <time>{fmtDateTime(c.createdAt)}</time>
                  <small className="adm-sub-t">{offices.get(c.officeUid)?.name ?? "Ofis"}</small>
                  <p>{c.text}</p>
                </div>
                <button className="adm-ib danger" title="Değerlendirmeyi sil" onClick={() => setDel({ col: "yorumlar", id: c._id, name: c.name })}>
                  ×
                </button>
              </li>
            ))}
          </ul>
        </section>
      </div>
      {del && <Confirm title="Yorumu sil" text={`${del.name} adlı kişinin yorumu kalıcı olarak silinecek.`} ok="Sil" danger onClose={() => setDel(null)} onOk={() => deleteDoc(doc(db, del.col, del.id))} />}
    </>
  );
}

export function BildirimlerSec({ items }: { items: { key: string; icon: IconName; text: string; at: number; go: () => void }[] }) {
  return (
    <>
      <div className="adm-head">
        <div>
          <h1>Bildirimler</h1>
          <p>Onay bekleyen ilanlar, onay bekleyen ofisler ve yanıtlanmamış talepler.</p>
        </div>
      </div>
      <section className="adm-card">
        {items.length === 0 ? (
          <p className="adm-empty">Her şey yolunda — bekleyen iş yok.</p>
        ) : (
          <ul className="adm-notif-list">
            {items.map((n) => (
              <li key={n.key}>
                <button onClick={n.go}>
                  <span className="adm-msg-ic">
                    <Icon name={n.icon} size={18} />
                  </span>
                  <span>{n.text}</span>
                  <time>{fmtDateTime(n.at)}</time>
                  <Icon name="arrowRight" size={16} />
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
