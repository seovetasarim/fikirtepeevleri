"use client";

import { useEffect, useMemo, useState } from "react";
import { fmtNum } from "@/lib/admin";
import type { IlanStatus } from "@/lib/ilanModel";
import Icon from "../Icon";
import type { AdminData, Nav } from "./AdminPanel";
import type { Ilan } from "./adminData";
import { fmtPrice, ilanUrl, kindLabel, removeIlan, setIlan } from "./adminData";
import { StatusBadge, Thumb } from "./Overview";

export type IlanTab = "tum" | "onay" | "aktif" | "satildi" | "pasif" | "reddedildi";

const TABS: { id: IlanTab; label: string; test: (d: Ilan) => boolean }[] = [
  { id: "tum", label: "Tümü", test: () => true },
  { id: "onay", label: "Onay Bekleyen", test: (d) => d.status === "inceleme" },
  { id: "aktif", label: "Yayında", test: (d) => d.status === "aktif" },
  { id: "satildi", label: "Satıldı / Kiralandı", test: (d) => d.status === "satildi" || d.status === "kiralandi" },
  { id: "pasif", label: "Pasif", test: (d) => d.status === "pasif" },
  { id: "reddedildi", label: "Reddedilen", test: (d) => d.status === "reddedildi" },
];

export function Confirm({ title, text, ok, danger, onOk, onClose, children }: { title: string; text?: string; ok: string; danger?: boolean; onOk: () => Promise<void> | void; onClose: () => void; children?: React.ReactNode }) {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  return (
    <div className="adm-modal" role="dialog" aria-modal="true" aria-label={title} onClick={onClose}>
      <div className="adm-modal-box sm" onClick={(e) => e.stopPropagation()}>
        <h3>{title}</h3>
        {text && <p>{text}</p>}
        {children}
        {err && <p className="adm-err">{err}</p>}
        <div className="adm-modal-f">
          <button className="adm-btn ghost" onClick={onClose}>
            Vazgeç
          </button>
          <button
            className={`adm-btn ${danger ? "danger" : "gold"}`}
            disabled={busy}
            onClick={async () => {
              setBusy(true);
              setErr("");
              try {
                await onOk();
                onClose();
              } catch (e) {
                setErr("İşlem yapılamadı: " + ((e as Error).message || "bilinmeyen hata"));
              } finally {
                setBusy(false);
              }
            }}
          >
            {busy ? "Bekleyin…" : ok}
          </button>
        </div>
      </div>
    </div>
  );
}

export function IlanEditModal({ d, onClose }: { d: Ilan; onClose: () => void }) {
  const [f, setF] = useState({
    title: d.title,
    price: String(d.price ?? ""),
    aidat: String(d.aidat ?? 0),
    description: d.description ?? "",
    kind: d.kind,
    status: d.status,
    plan: d.plan,
    agentName: d.agent?.name ?? "",
    agentPhone: d.agent?.phone ?? "",
    address: d.address ?? "",
  });
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setF((v) => ({ ...v, [k]: e.target.value }));

  const save = async () => {
    const price = Number(f.price.replace(/\D/g, ""));
    if (f.title.trim().length < 10) return setErr("Başlık en az 10 karakter olmalı.");
    if (!price) return setErr("Geçerli bir fiyat yazın.");
    setBusy(true);
    setErr("");
    try {
      await setIlan(d.no, {
        title: f.title.trim(),
        price,
        aidat: Number(f.aidat.replace(/\D/g, "")) || 0,
        description: f.description.trim(),
        kind: f.kind,
        status: f.status,
        plan: f.plan,
        address: f.address.trim(),
        agent: f.agentName.trim() && f.agentPhone.trim() ? { name: f.agentName.trim(), phone: f.agentPhone.trim() } : null,
      });
      onClose();
    } catch (e) {
      setErr("Kaydedilemedi: " + (e as Error).message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="adm-modal" role="dialog" aria-modal="true" aria-label="İlanı düzenle" onClick={onClose}>
      <div className="adm-modal-box" onClick={(e) => e.stopPropagation()}>
        <div className="adm-modal-h">
          <h3>İlanı Düzenle</h3>
          <small>
            No: {d.no} · {d.ownerName}
          </small>
          <button className="adm-x" aria-label="Kapat" onClick={onClose}>
            ×
          </button>
        </div>
        <div className="adm-form">
          <label className="full">
            Başlık
            <input value={f.title} onChange={set("title")} maxLength={120} />
          </label>
          <label>
            Fiyat (TL)
            <input value={f.price} onChange={set("price")} inputMode="numeric" />
          </label>
          <label>
            Aidat (TL)
            <input value={f.aidat} onChange={set("aidat")} inputMode="numeric" />
          </label>
          <label>
            Kategori
            <select value={f.kind} onChange={set("kind")}>
              <option value="satilik">Satılık</option>
              <option value="kiralik">Kiralık</option>
            </select>
          </label>
          <label>
            Durum
            <select value={f.status} onChange={set("status")}>
              <option value="inceleme">Onay Bekliyor</option>
              <option value="aktif">Yayında</option>
              <option value="satildi">Satıldı</option>
              <option value="kiralandi">Kiralandı</option>
              <option value="pasif">Pasif</option>
              <option value="reddedildi">Reddedildi</option>
            </select>
          </label>
          <label>
            Vitrin
            <select value={f.plan} onChange={set("plan")}>
              <option value="normal">Normal</option>
              <option value="one-cikan">Öne Çıkan</option>
            </select>
          </label>
          <label>
            Açık Adres (yayınlanmaz)
            <input value={f.address} onChange={set("address")} />
          </label>
          <label>
            Danışman Adı
            <input value={f.agentName} onChange={set("agentName")} placeholder="Boşsa ilan sahibi aranır" />
          </label>
          <label>
            Danışman Telefonu
            <input value={f.agentPhone} onChange={set("agentPhone")} placeholder="+90 5xx xxx xx xx" />
          </label>
          <label className="full">
            Açıklama
            <textarea rows={8} value={f.description} onChange={set("description")} />
          </label>
        </div>
        {err && <p className="adm-err">{err}</p>}
        <div className="adm-modal-f">
          <a className="adm-btn ghost" href={ilanUrl(d)} target="_blank" rel="noreferrer">
            <Icon name="eye" size={16} /> Görüntüle
          </a>
          <button className="adm-btn gold" onClick={save} disabled={busy}>
            {busy ? "Kaydediliyor…" : "Kaydet"}
          </button>
        </div>
      </div>
    </div>
  );
}

export function IlanlarSec({ data, tab, setTab, q: q0 }: { data: AdminData; nav: Nav; tab: IlanTab; setTab: (t: IlanTab) => void; q: string }) {
  const [q, setQ] = useState(q0);
  const [kind, setKind] = useState<"" | "satilik" | "kiralik">("");
  const [edit, setEdit] = useState<Ilan | null>(null);
  const [reject, setReject] = useState<Ilan | null>(null);
  const [reason, setReason] = useState("");
  const [del, setDel] = useState<Ilan | null>(null);
  const [busyId, setBusyId] = useState("");
  const [page, setPage] = useState(1);
  useEffect(() => setQ(q0), [q0]);
  useEffect(() => setPage(1), [tab, q, kind]);

  const views = useMemo(() => new Map(data.ilanStat.map((s) => [s._id, s.views ?? 0])), [data.ilanStat]);
  const t = TABS.find((x) => x.id === tab) ?? TABS[0];
  const ql = q.trim().toLocaleLowerCase("tr");
  const rows = data.ilanlar
    .filter(t.test)
    .filter((d) => !kind || d.kind === kind)
    .filter((d) => !ql || `${d.no} ${d.title} ${d.ownerName} ${d.hood} ${d.district}`.toLocaleLowerCase("tr").includes(ql))
    .sort((a, b) => (tab === "onay" ? a.createdAt - b.createdAt : b.createdAt - a.createdAt));
  const PER = 20;
  const pages = Math.max(1, Math.ceil(rows.length / PER));
  const shown = rows.slice((page - 1) * PER, page * PER);

  const run = async (d: Ilan, data2: Record<string, unknown>) => {
    setBusyId(d._id);
    try {
      await setIlan(d.no, data2);
    } finally {
      setBusyId("");
    }
  };

  return (
    <>
      <div className="adm-head">
        <div>
          <h1>İlan Yönetimi</h1>
          <p>Üyelerin verdiği ilanlar önce burada onaya düşer; onayladığınız ilan sitede yayına girer (en geç 1 dakika içinde).</p>
        </div>
        <a className="adm-btn gold" href="/ilan-ver" target="_blank" rel="noreferrer">
          <Icon name="plus" size={18} /> Yeni İlan Ekle
        </a>
      </div>

      <div className="adm-tabs" role="tablist">
        {TABS.map((x) => {
          const n = data.ilanlar.filter(x.test).length;
          return (
            <button key={x.id} role="tab" aria-selected={tab === x.id} className={tab === x.id ? "on" : ""} onClick={() => setTab(x.id)}>
              {x.label} <b className={x.id === "onay" && n > 0 ? "hot" : ""}>{n}</b>
            </button>
          );
        })}
      </div>

      <section className="adm-card">
        <div className="adm-filters">
          <label className="adm-input-ic">
            <Icon name="search" size={18} />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="İlan no, başlık, ilan sahibi veya mahalle" />
          </label>
          <select value={kind} onChange={(e) => setKind(e.target.value as typeof kind)} aria-label="Kategori">
            <option value="">Tüm kategoriler</option>
            <option value="satilik">Satılık</option>
            <option value="kiralik">Kiralık</option>
          </select>
          <span className="adm-count">{fmtNum(rows.length)} ilan</span>
        </div>

        {shown.length === 0 ? (
          <p className="adm-empty">{data.loaded ? (tab === "onay" ? "Onay bekleyen ilan yok. 🎉" : "Bu filtrede ilan yok.") : "Yükleniyor…"}</p>
        ) : (
          <div className="adm-table-wrap">
            <table className="adm-table">
              <thead>
                <tr>
                  <th>İlan</th>
                  <th>İlan Sahibi</th>
                  <th>Kategori</th>
                  <th>Fiyat</th>
                  <th>Görüntülenme</th>
                  <th>Durum</th>
                  <th>Tarih</th>
                  <th>İşlemler</th>
                </tr>
              </thead>
              <tbody>
                {shown.map((d) => {
                  const busy = busyId === d._id;
                  return (
                    <tr key={d._id} className={busy ? "busy" : ""}>
                      <td>
                        <div className="adm-ilan-cell">
                          <Thumb d={d} />
                          <span>
                            <a href={ilanUrl(d)} target="_blank" rel="noreferrer">
                              <b>{d.title}</b>
                            </a>
                            <small>
                              No: {d.no} · {d.hood} · {d.photoCount} foto
                              {d.plan === "one-cikan" && <em className="adm-tag">Öne Çıkan</em>}
                            </small>
                            {d.status === "reddedildi" && d.rejectReason && <small className="adm-reason">Ret nedeni: {d.rejectReason}</small>}
                          </span>
                        </div>
                      </td>
                      <td>
                        {d.ownerSlug ? (
                          <a href={`/emlak-ofisleri/${d.ownerSlug}`} target="_blank" rel="noreferrer">
                            {d.ownerName}
                          </a>
                        ) : (
                          d.ownerName
                        )}
                        <small className="adm-sub-t">{d.ownerType === "agency" ? "Emlak Ofisi" : "Bireysel"}</small>
                      </td>
                      <td>{kindLabel(d)}</td>
                      <td className="nowrap">{fmtPrice(d)}</td>
                      <td>{fmtNum(views.get(String(d.no)) ?? 0)}</td>
                      <td>
                        <StatusBadge s={d.status} />
                      </td>
                      <td className="nowrap">{new Date(d.createdAt).toLocaleDateString("tr-TR")}</td>
                      <td>
                        <div className="adm-acts wrap">
                          {d.status === "inceleme" && (
                            <>
                              <button className="adm-chip ok" disabled={busy} onClick={() => run(d, { status: "aktif", rejectReason: null })}>
                                <Icon name="check" size={14} /> Onayla
                              </button>
                              <button className="adm-chip no" disabled={busy} onClick={() => (setReason(""), setReject(d))}>
                                Reddet
                              </button>
                            </>
                          )}
                          {(d.status === "pasif" || d.status === "reddedildi" || d.status === "satildi" || d.status === "kiralandi") && (
                            <button className="adm-chip ok" disabled={busy} onClick={() => run(d, { status: "aktif", rejectReason: null })}>
                              Yayına Al
                            </button>
                          )}
                          {d.status === "aktif" && (
                            <>
                              <button className="adm-chip" disabled={busy} onClick={() => run(d, { status: "pasif" })}>
                                Pasife Al
                              </button>
                              <button className="adm-chip" disabled={busy} onClick={() => run(d, { plan: d.plan === "one-cikan" ? "normal" : "one-cikan" })}>
                                {d.plan === "one-cikan" ? "Vitrinden Çıkar" : "Öne Çıkar"}
                              </button>
                            </>
                          )}
                          <button className="adm-ib" title="Düzenle" onClick={() => setEdit(d)}>
                            <Icon name="pencil" size={16} />
                          </button>
                          <button className="adm-ib danger" title="Sil" onClick={() => setDel(d)}>
                            ×
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
        {pages > 1 && (
          <div className="adm-pager">
            <button disabled={page === 1} onClick={() => setPage(page - 1)}>
              ‹
            </button>
            <span>
              {page} / {pages}
            </span>
            <button disabled={page === pages} onClick={() => setPage(page + 1)}>
              ›
            </button>
          </div>
        )}
      </section>

      {edit && <IlanEditModal d={edit} onClose={() => setEdit(null)} />}
      {reject && (
        <Confirm
          title="İlanı reddet"
          text={`"${reject.title}" yayınlanmayacak. İlan sahibi ilan yönetiminde "Reddedildi" olarak görür.`}
          ok="Reddet"
          danger
          onClose={() => setReject(null)}
          onOk={() => setIlan(reject.no, { status: "reddedildi", rejectReason: reason.trim().slice(0, 300) || null })}
        >
          <label className="adm-field-l">
            Ret nedeni (isteğe bağlı, ilan sahibine gösterilir)
            <textarea rows={3} value={reason} onChange={(e) => setReason(e.target.value)} placeholder="Örn: Fotoğraflar ilana ait değil / fiyat hatalı" />
          </label>
        </Confirm>
      )}
      {del && (
        <Confirm
          title="İlanı kalıcı olarak sil"
          text={`"${del.title}" (No: ${del.no}) ve tüm fotoğrafları silinecek. Bu işlem geri alınamaz.`}
          ok="Kalıcı Olarak Sil"
          danger
          onClose={() => setDel(null)}
          onOk={() => removeIlan(del.no)}
        />
      )}
    </>
  );
}

export type { IlanStatus };
