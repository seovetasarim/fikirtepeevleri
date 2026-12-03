"use client";

import { useEffect, useMemo, useState } from "react";
import { setDoc, doc, deleteDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { fmtDate, fmtNum } from "@/lib/admin";
import { logout, resetPassword } from "@/lib/auth";
import { CONTACT } from "@/data/company";
import Icon from "../Icon";
import type { AdminData, Nav } from "./AdminPanel";
import { dayLabel, download, fmtPrice, ilanUrl, lastDays, toCsv } from "./adminData";
import { AreaChart, RangeSelect, Thumb } from "./Overview";
import { Confirm } from "./IlanlarSec";

export function RaporlarSec({ data }: { data: AdminData; nav: Nav }) {
  const [range, setRange] = useState(30);
  const [delAbone, setDelAbone] = useState("");
  const days = useMemo(() => lastDays(range), [range]);
  const byDay = useMemo(() => new Map(data.gunler.map((g) => [g._id, g])), [data.gunler]);
  const rows = days.map((k) => ({ k, v: byDay.get(k)?.visitors ?? 0, p: byDay.get(k)?.pageviews ?? 0, i: byDay.get(k)?.ilanViews ?? 0 }));
  const tot = rows.reduce((a, r) => ({ v: a.v + r.v, p: a.p + r.p, i: a.i + r.i }), { v: 0, p: 0, i: 0 });
  const allTime = data.gunler.reduce((a, g) => ({ v: a.v + (g.visitors ?? 0), p: a.p + (g.pageviews ?? 0) }), { v: 0, p: 0 });
  const best = rows.reduce((a, r) => (r.v > a.v ? r : a), rows[0] ?? { k: "", v: 0, p: 0, i: 0 });

  const views = new Map(data.ilanStat.map((s) => [s._id, s.views ?? 0]));
  const top = data.ilanlar
    .map((d) => ({ d, v: views.get(String(d.no)) ?? 0 }))
    .filter((x) => x.v > 0)
    .sort((a, b) => b.v - a.v)
    .slice(0, 10);

  const bulten = [...data.bulten].sort((a, b) => (b.createdAt ?? 0) - (a.createdAt ?? 0));

  const csv = () =>
    download(
      `site-istatistik-${days[0]}_${days[days.length - 1]}.csv`,
      toCsv([["Tarih", "Tekil Ziyaretçi", "Sayfa Görüntülenme", "İlan Görüntülenme"], ...rows.map((r) => [r.k, r.v, r.p, r.i]), ["Toplam", tot.v, tot.p, tot.i]]),
    );

  return (
    <>
      <div className="adm-head">
        <div>
          <h1>Raporlar</h1>
          <p>Gerçek ziyaretçi verisi: aynı tarayıcı günde bir kez &quot;tekil ziyaretçi&quot; sayılır; botlar ve yönetim paneli sayılmaz.</p>
        </div>
        <div className="adm-head-r">
          <RangeSelect value={range} onChange={setRange} />
          <button className="adm-btn ghost" onClick={csv}>
            <Icon name="download" size={18} /> CSV
          </button>
        </div>
      </div>

      <div className="adm-stats">
        <div className="adm-stat">
          <span className="adm-stat-ic">
            <Icon name="users" size={28} />
          </span>
          <div className="adm-stat-b">
            <small>Tekil Ziyaretçi</small>
            <strong>{fmtNum(tot.v)}</strong>
            <span className="adm-trend neutral">Günlük ort. {fmtNum(Math.round(tot.v / range))}</span>
          </div>
        </div>
        <div className="adm-stat">
          <span className="adm-stat-ic">
            <Icon name="document" size={28} />
          </span>
          <div className="adm-stat-b">
            <small>Sayfa Görüntülenme</small>
            <strong>{fmtNum(tot.p)}</strong>
            <span className="adm-trend neutral">Ziyaret başına {tot.v ? (tot.p / tot.v).toLocaleString("tr-TR", { maximumFractionDigits: 1 }) : 0} sayfa</span>
          </div>
        </div>
        <div className="adm-stat">
          <span className="adm-stat-ic">
            <Icon name="eye" size={28} />
          </span>
          <div className="adm-stat-b">
            <small>İlan Görüntülenme</small>
            <strong>{fmtNum(tot.i)}</strong>
            <span className="adm-trend neutral">Seçili dönem</span>
          </div>
        </div>
        <div className="adm-stat">
          <span className="adm-stat-ic">
            <Icon name="trendUp" size={28} />
          </span>
          <div className="adm-stat-b">
            <small>En Yoğun Gün</small>
            <strong>{best?.v ? dayLabel(best.k) : "—"}</strong>
            <span className="adm-trend neutral">{fmtNum(best?.v ?? 0)} ziyaretçi</span>
          </div>
        </div>
      </div>

      <section className="adm-card">
        <div className="adm-card-h">
          <h2>Günlük Ziyaretçi</h2>
          <small>
            Tüm zamanlar: {fmtNum(allTime.v)} ziyaretçi · {fmtNum(allTime.p)} sayfa
          </small>
        </div>
        <AreaChart
          days={days}
          series={[
            { name: "Ziyaretçi", color: "#E2A93A", values: rows.map((r) => r.v), area: true },
            { name: "Sayfa Görüntülenme", color: "#0B1F4A", values: rows.map((r) => r.p) },
            { name: "İlan Görüntülenme", color: "#2E9E6B", values: rows.map((r) => r.i) },
          ]}
        />
      </section>

      <div className="adm-row2 eq">
        <section className="adm-card">
          <div className="adm-card-h">
            <h2>Gün Gün</h2>
          </div>
          <div className="adm-table-wrap tall">
            <table className="adm-table compact">
              <thead>
                <tr>
                  <th>Tarih</th>
                  <th className="r">Ziyaretçi</th>
                  <th className="r">Sayfa</th>
                  <th className="r">İlan</th>
                </tr>
              </thead>
              <tbody>
                {[...rows].reverse().map((r) => (
                  <tr key={r.k}>
                    <td>{new Date(r.k + "T12:00:00").toLocaleDateString("tr-TR", { weekday: "short", day: "numeric", month: "short" })}</td>
                    <td className="r">{fmtNum(r.v)}</td>
                    <td className="r">{fmtNum(r.p)}</td>
                    <td className="r">{fmtNum(r.i)}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <td>Toplam</td>
                  <td className="r">{fmtNum(tot.v)}</td>
                  <td className="r">{fmtNum(tot.p)}</td>
                  <td className="r">{fmtNum(tot.i)}</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </section>
        <section className="adm-card">
          <div className="adm-card-h">
            <h2>En Çok Görüntülenen İlanlar</h2>
          </div>
          {top.length === 0 && <p className="adm-empty sm">Henüz görüntülenme verisi yok.</p>}
          <ol className="adm-toplist">
            {top.map(({ d, v }, i) => (
              <li key={d._id}>
                <span className="adm-rank">{i + 1}</span>
                <Thumb d={d} />
                <a href={ilanUrl(d)} target="_blank" rel="noreferrer">
                  <b>{d.title}</b>
                  <small>{fmtPrice(d)}</small>
                </a>
                <strong>{fmtNum(v)}</strong>
              </li>
            ))}
          </ol>
        </section>
      </div>

      <section className="adm-card">
        <div className="adm-card-h">
          <h2>E-Bülten Aboneleri</h2>
          <div className="adm-head-r">
            <small>{fmtNum(bulten.length)} abone</small>
            {bulten.length > 0 && (
              <button className="adm-btn ghost sm" onClick={() => download("bulten-aboneleri.csv", toCsv([["E-posta", "Tarih"], ...bulten.map((b) => [b.email ?? b._id, fmtDate(b.createdAt)])]))}>
                <Icon name="download" size={16} /> CSV
              </button>
            )}
          </div>
        </div>
        {bulten.length === 0 ? (
          <p className="adm-empty sm">Henüz abone yok.</p>
        ) : (
          <ul className="adm-chips">
            {bulten.map((b) => (
              <li key={b._id}>
                {b.email ?? b._id}
                <button aria-label="Aboneyi sil" onClick={() => setDelAbone(b._id)}>
                  ×
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
      {delAbone && <Confirm title="Aboneyi sil" text={`${delAbone} bülten listesinden çıkarılacak.`} ok="Sil" danger onClose={() => setDelAbone("")} onOk={() => deleteDoc(doc(db, "bulten", delAbone))} />}
    </>
  );
}

type Hours = { day: string; time: string }[];

export function AyarlarSec({ data, email }: { data: AdminData; nav: Nav; email: string }) {
  const saved = data.ayarlar.find((a) => a._id === "site") as Record<string, unknown> | undefined;
  const base = { ...CONTACT, ...(saved ?? {}) } as typeof CONTACT;
  const [f, setF] = useState({
    phone: base.phone,
    phoneHours: base.phoneHours,
    whatsapp: base.whatsapp,
    email: base.email,
    address: base.address,
    addressShort: base.addressShort,
    mapQuery: base.mapQuery,
  });
  const [hours, setHours] = useState<Hours>(base.hours);
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  const [pwMsg, setPwMsg] = useState("");

  useEffect(() => {
    if (!saved) return;
    const b = { ...CONTACT, ...saved } as typeof CONTACT;
    setF({ phone: b.phone, phoneHours: b.phoneHours, whatsapp: b.whatsapp, email: b.email, address: b.address, addressShort: b.addressShort, mapQuery: b.mapQuery });
    setHours(b.hours);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [JSON.stringify(saved)]);

  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setF((v) => ({ ...v, [k]: e.target.value }));

  const save = async () => {
    if (!/\d{7,}/.test(f.phone.replace(/\D/g, ""))) return setMsg("Telefon numarasını kontrol edin.");
    setBusy(true);
    setMsg("");
    try {
      await setDoc(doc(db, "ayarlar", "site"), {
        ...Object.fromEntries(Object.entries(f).map(([k, v]) => [k, v.trim()])),
        hours: hours.filter((h) => h.day.trim()).map((h) => ({ day: h.day.trim(), time: h.time.trim() })),
        updatedAt: Date.now(),
      });
      setMsg("Kaydedildi. Değişiklikler sitede en geç 1 dakika içinde görünür.");
    } catch (e) {
      setMsg("Kaydedilemedi: " + (e as Error).message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <div className="adm-head">
        <div>
          <h1>Ayarlar</h1>
          <p>Sitenin her yerinde (üst bilgi, alt bilgi, iletişim sayfası, WhatsApp butonu) kullanılan iletişim bilgileri.</p>
        </div>
      </div>
      <section className="adm-card">
        <div className="adm-card-h">
          <h2>
            <Icon name="phone" size={20} /> İletişim Bilgileri
          </h2>
        </div>
        <div className="adm-form">
          <label>
            Telefon
            <input value={f.phone} onChange={set("phone")} />
          </label>
          <label>
            Telefon Saatleri
            <input value={f.phoneHours} onChange={set("phoneHours")} />
          </label>
          <label>
            WhatsApp
            <input value={f.whatsapp} onChange={set("whatsapp")} />
          </label>
          <label>
            E-posta
            <input value={f.email} onChange={set("email")} type="email" />
          </label>
          <label className="full">
            Açık Adres
            <textarea rows={2} value={f.address} onChange={set("address")} />
          </label>
          <label>
            Kısa Adres
            <textarea rows={2} value={f.addressShort} onChange={set("addressShort")} />
          </label>
          <label>
            Harita Araması (Google Maps)
            <textarea rows={2} value={f.mapQuery} onChange={set("mapQuery")} />
          </label>
        </div>
        <h3 className="adm-sub-h">Çalışma Saatleri</h3>
        <div className="adm-hours">
          {hours.map((h, i) => (
            <div key={i}>
              <input value={h.day} onChange={(e) => setHours(hours.map((x, j) => (j === i ? { ...x, day: e.target.value } : x)))} placeholder="Gün" aria-label="Gün" />
              <input value={h.time} onChange={(e) => setHours(hours.map((x, j) => (j === i ? { ...x, time: e.target.value } : x)))} placeholder="09:00 - 18:00" aria-label="Saat" />
              <button className="adm-ib danger" aria-label="Satırı sil" onClick={() => setHours(hours.filter((_, j) => j !== i))}>
                ×
              </button>
            </div>
          ))}
          <button className="adm-link" onClick={() => setHours([...hours, { day: "", time: "" }])}>
            <Icon name="plus" size={16} /> Satır ekle
          </button>
        </div>
        {msg && <p className="adm-info">{msg}</p>}
        <div className="adm-modal-f left">
          <button className="adm-btn gold" onClick={save} disabled={busy}>
            <Icon name="save" size={16} /> {busy ? "Kaydediliyor…" : "Kaydet"}
          </button>
        </div>
      </section>

      <section className="adm-card">
        <div className="adm-card-h">
          <h2>
            <Icon name="shieldCheck" size={20} /> Yönetici Hesabı
          </h2>
        </div>
        <p className="adm-note">
          Giriş yapılan hesap: <b>{email}</b>
        </p>
        {pwMsg && <p className="adm-info">{pwMsg}</p>}
        <div className="adm-modal-f left">
          <button
            className="adm-btn ghost"
            onClick={() =>
              resetPassword(email)
                .then(() => setPwMsg("Şifre değiştirme bağlantısı e-posta adresinize gönderildi."))
                .catch(() => setPwMsg("Bağlantı gönderilemedi, biraz sonra tekrar deneyin."))
            }
          >
            <Icon name="lock" size={16} /> Şifremi Değiştir
          </button>
          <button className="adm-btn ghost" onClick={() => logout().then(() => window.location.replace("/yonetim/giris"))}>
            <Icon name="logout" size={16} /> Çıkış Yap
          </button>
        </div>
      </section>
    </>
  );
}
