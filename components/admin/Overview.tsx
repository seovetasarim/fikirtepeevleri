"use client";

import { useMemo, useState } from "react";
import { fmtNum } from "@/lib/admin";
import { photoSrc, NO_PHOTO } from "@/lib/ilanModel";
import Icon, { type IconName } from "../Icon";
import type { AdminData, Nav } from "./AdminPanel";
import { dayLabel, fmtPrice, ilanUrl, isOffice, kindLabel, lastDays, setIlan, STATUS_LABEL, trend, windowCount } from "./adminData";
import { IlanEditModal } from "./IlanlarSec";
import type { Ilan } from "./adminData";

const RANGES = [
  { d: 7, label: "Son 7 Gün" },
  { d: 30, label: "Son 30 Gün" },
  { d: 90, label: "Son 90 Gün" },
];

export function RangeSelect({ value, onChange }: { value: number; onChange: (d: number) => void }) {
  return (
    <label className="adm-range">
      <Icon name="calendar" size={18} />
      <select value={value} onChange={(e) => onChange(Number(e.target.value))} aria-label="Zaman aralığı">
        {RANGES.map((r) => (
          <option key={r.d} value={r.d}>
            {r.label}
          </option>
        ))}
      </select>
      <Icon name="chevronDown" size={14} />
    </label>
  );
}

function StatCard({ icon, label, value, t, note }: { icon: IconName; label: string; value: number; t: { up: boolean; text: string }; note: string }) {
  return (
    <div className="adm-stat">
      <span className="adm-stat-ic">
        <Icon name={icon} size={30} />
      </span>
      <div className="adm-stat-b">
        <small>{label}</small>
        <strong>{fmtNum(value)}</strong>
        <span className={`adm-trend${t.up ? "" : " down"}`} title={note}>
          {t.text !== "Yeni" && <i>{t.up ? "↑" : "↓"}</i>} {t.text}
        </span>
      </div>
    </div>
  );
}

/** Alan grafiği: altın alan = ziyaretçi, lacivert çizgi = ilan görüntülenme */
export function AreaChart({ days, series }: { days: string[]; series: { name: string; color: string; values: number[]; area?: boolean }[] }) {
  const [hover, setHover] = useState<number | null>(null);
  const W = 720;
  const H = 260;
  const P = { l: 44, r: 14, t: 16, b: 30 };
  const max = Math.max(4, ...series.flatMap((s) => s.values));
  const nice = Math.ceil(max / 4) * 4;
  const x = (i: number) => P.l + (days.length < 2 ? 0 : (i * (W - P.l - P.r)) / (days.length - 1));
  const y = (v: number) => P.t + (H - P.t - P.b) * (1 - v / nice);
  const path = (vals: number[]) => vals.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join("");
  const step = Math.max(1, Math.ceil(days.length / 7));
  return (
    <div className="adm-chart">
      <div className="adm-legend">
        {series.map((s) => (
          <span key={s.name}>
            <i style={{ background: s.color }} /> {s.name}
          </span>
        ))}
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label="Günlük ziyaretçi ve ilan görüntülenme grafiği"
        onMouseLeave={() => setHover(null)}
        onMouseMove={(e) => {
          const r = (e.currentTarget as SVGSVGElement).getBoundingClientRect();
          const px = ((e.clientX - r.left) / r.width) * W;
          const i = Math.round(((px - P.l) / (W - P.l - P.r)) * (days.length - 1));
          setHover(Math.max(0, Math.min(days.length - 1, i)));
        }}
      >
        <defs>
          <linearGradient id="admGold" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#E2A93A" stopOpacity="0.45" />
            <stop offset="1" stopColor="#E2A93A" stopOpacity="0.02" />
          </linearGradient>
        </defs>
        {[0, 1, 2, 3, 4].map((k) => (
          <g key={k}>
            <line x1={P.l} x2={W - P.r} y1={y((nice * k) / 4)} y2={y((nice * k) / 4)} className="adm-grid" />
            <text x={P.l - 8} y={y((nice * k) / 4) + 4} textAnchor="end" className="adm-axis">
              {fmtNum((nice * k) / 4)}
            </text>
          </g>
        ))}
        {days.map((d, i) =>
          i % step === 0 || i === days.length - 1 ? (
            <text key={d} x={x(i)} y={H - 8} textAnchor="middle" className="adm-axis">
              {dayLabel(d)}
            </text>
          ) : null,
        )}
        {series.map((s) =>
          s.area ? <path key={s.name + "a"} d={`${path(s.values)}L${x(days.length - 1)},${y(0)}L${x(0)},${y(0)}Z`} fill="url(#admGold)" /> : null,
        )}
        {series.map((s) => (
          <path key={s.name} d={path(s.values)} fill="none" stroke={s.color} strokeWidth={2.5} strokeLinejoin="round" strokeLinecap="round" />
        ))}
        {hover !== null && (
          <g>
            <line x1={x(hover)} x2={x(hover)} y1={P.t} y2={H - P.b} className="adm-hover-line" />
            {series.map((s) => (
              <circle key={s.name} cx={x(hover)} cy={y(s.values[hover])} r={4.5} fill="#fff" stroke={s.color} strokeWidth={2.5} />
            ))}
          </g>
        )}
      </svg>
      {hover !== null && (
        <div className="adm-tip" style={{ left: `${(x(hover) / W) * 100}%` }}>
          <b>{dayLabel(days[hover])}</b>
          {series.map((s) => (
            <span key={s.name}>
              <i style={{ background: s.color }} /> {s.name}: <strong>{fmtNum(s.values[hover])}</strong>
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

function Donut({ parts }: { parts: { label: string; value: number; color: string }[] }) {
  const total = parts.reduce((a, b) => a + b.value, 0);
  const R = 70;
  const C = 2 * Math.PI * R;
  let acc = 0;
  return (
    <div className="adm-donut">
      <div className="adm-donut-svg">
        <svg viewBox="0 0 200 200" role="img" aria-label="İlan dağılımı">
          <circle cx="100" cy="100" r={R} fill="none" stroke="#EEF1F6" strokeWidth="28" />
          {total > 0 &&
            parts.map((p) => {
              const len = (p.value / total) * C;
              const el = (
                <circle
                  key={p.label}
                  cx="100"
                  cy="100"
                  r={R}
                  fill="none"
                  stroke={p.color}
                  strokeWidth="28"
                  strokeDasharray={`${len} ${C - len}`}
                  strokeDashoffset={-acc}
                  transform="rotate(-90 100 100)"
                />
              );
              acc += len;
              return el;
            })}
        </svg>
        <div className="adm-donut-c">
          <strong>{fmtNum(total)}</strong>
          <small>Toplam</small>
        </div>
      </div>
      <ul>
        {parts.map((p) => (
          <li key={p.label}>
            <i style={{ background: p.color }} />
            <span>{p.label}</span>
            <b>{fmtNum(p.value)}</b>
            <small>{total ? `%${Math.round((p.value / total) * 100)}` : "%0"}</small>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function StatusBadge({ s }: { s: Ilan["status"] }) {
  return <span className={`adm-st ${s}`}>{STATUS_LABEL[s] ?? s}</span>;
}

export function Thumb({ d }: { d: Ilan }) {
  return (
    <img
      className="adm-thumb"
      src={d.photoCount ? photoSrc(d, 0) : NO_PHOTO}
      alt=""
      loading="lazy"
      onError={(e) => ((e.target as HTMLImageElement).src = NO_PHOTO)}
    />
  );
}

export default function Overview({ data, nav }: { data: AdminData; nav: Nav }) {
  const [range, setRange] = useState(30);
  const [edit, setEdit] = useState<Ilan | null>(null);
  const [menu, setMenu] = useState<string | null>(null);

  const days = useMemo(() => lastDays(range), [range]);
  const byDay = useMemo(() => new Map(data.gunler.map((g) => [g._id, g])), [data.gunler]);
  const sum = (keys: string[], f: "visitors" | "pageviews" | "ilanViews") => keys.reduce((a, k) => a + (byDay.get(k)?.[f] ?? 0), 0);
  const prevDays = useMemo(() => lastDays(range * 2).slice(0, range), [range]);

  const totalViews = data.ilanStat.reduce((a, b) => a + (b.views ?? 0), 0);
  const offices = data.profiller.filter(isOffice);
  const [ic, ip] = windowCount(data.ilanlar, (d) => d.createdAt, range);
  const [uc, up] = windowCount(data.profiller, (p) => p.createdAt, range);
  const [oc, op] = windowCount(offices, (p) => p.createdAt, range);
  const vc = sum(days, "ilanViews");
  const vp = sum(prevDays, "ilanViews");

  const live = data.ilanlar.filter((d) => d.status !== "reddedildi");
  const recent = [...data.ilanlar].sort((a, b) => b.createdAt - a.createdAt).slice(0, 6);
  const todayV = byDay.get(days[days.length - 1]);

  const act = async (d: Ilan, status: Ilan["status"]) => {
    setMenu(null);
    await setIlan(d.no, { status });
  };

  return (
    <>
      <div className="adm-head">
        <div>
          <h1>Genel Bakış</h1>
          <p>
            Bugün <b>{fmtNum(todayV?.visitors ?? 0)}</b> ziyaretçi · <b>{fmtNum(todayV?.pageviews ?? 0)}</b> sayfa görüntülenme
          </p>
        </div>
        <RangeSelect value={range} onChange={setRange} />
      </div>

      <div className="adm-stats">
        <StatCard icon="list" label="Toplam İlan" value={data.ilanlar.length} t={trend(ic, ip)} note={`Bu dönem ${ic} yeni ilan`} />
        <StatCard icon="eye" label="İlan Görüntülenme" value={totalViews} t={trend(vc, vp)} note={`Bu dönem ${vc} görüntülenme`} />
        <StatCard icon="users" label="Kayıtlı Kullanıcı" value={data.profiller.length} t={trend(uc, up)} note={`Bu dönem ${uc} yeni üye`} />
        <StatCard icon="office" label="Emlak Ofisi" value={offices.length} t={trend(oc, op)} note={`Bu dönem ${oc} yeni ofis`} />
      </div>

      <div className="adm-row2">
        <section className="adm-card">
          <div className="adm-card-h">
            <h2>İlan Performansı</h2>
            <small>
              {fmtNum(sum(days, "visitors"))} ziyaretçi · {fmtNum(vc)} ilan görüntülenme
            </small>
          </div>
          <AreaChart
            days={days}
            series={[
              { name: "Ziyaretçi", color: "#E2A93A", values: days.map((k) => byDay.get(k)?.visitors ?? 0), area: true },
              { name: "İlan Görüntülenme", color: "#0B1F4A", values: days.map((k) => byDay.get(k)?.ilanViews ?? 0) },
            ]}
          />
        </section>
        <section className="adm-card">
          <div className="adm-card-h">
            <h2>İlan Dağılımı</h2>
          </div>
          <Donut
            parts={[
              { label: "Satılık", value: live.filter((d) => d.kind === "satilik" && d.status !== "inceleme").length, color: "#0B1F4A" },
              { label: "Kiralık", value: live.filter((d) => d.kind === "kiralik" && d.status !== "inceleme").length, color: "#E2A93A" },
              { label: "Onay Bekleyen", value: live.filter((d) => d.status === "inceleme").length, color: "#9AA6BA" },
            ]}
          />
        </section>
      </div>

      <div className="adm-row2 b">
        <section className="adm-card">
          <div className="adm-card-h">
            <h2>Son Eklenen İlanlar</h2>
            <button className="adm-link" onClick={() => nav("ilanlar", { tab: "tum" })}>
              Tümünü Gör <Icon name="arrowRight" size={16} />
            </button>
          </div>
          {recent.length === 0 ? (
            <p className="adm-empty">{data.loaded ? "Henüz ilan yok." : "Yükleniyor…"}</p>
          ) : (
            <div className="adm-table-wrap">
              <table className="adm-table">
                <thead>
                  <tr>
                    <th>İlan</th>
                    <th>Kategori</th>
                    <th className="hide-md">Konum</th>
                    <th>Fiyat</th>
                    <th>Durum</th>
                    <th>Tarih</th>
                    <th aria-label="İşlemler" />
                  </tr>
                </thead>
                <tbody>
                  {recent.map((d) => (
                    <tr key={d._id}>
                      <td>
                        <div className="adm-ilan-cell">
                          <Thumb d={d} />
                          <span>
                            <b>{d.title}</b>
                            <small>No: {d.no}</small>
                          </span>
                        </div>
                      </td>
                      <td>{kindLabel(d)}</td>
                      <td className="hide-md">
                        {d.hood}, {d.district}
                      </td>
                      <td className="nowrap">{fmtPrice(d)}</td>
                      <td>
                        <StatusBadge s={d.status} />
                      </td>
                      <td className="nowrap">{new Date(d.createdAt).toLocaleDateString("tr-TR")}</td>
                      <td>
                        <div className="adm-acts">
                          {d.status === "inceleme" && (
                            <button className="adm-ib ok" title="Onayla ve yayınla" onClick={() => act(d, "aktif")}>
                              <Icon name="check" size={16} />
                            </button>
                          )}
                          <button className="adm-ib" title="Düzenle" onClick={() => setEdit(d)}>
                            <Icon name="pencil" size={16} />
                          </button>
                          <div className="adm-pop-wrap">
                            <button className="adm-ib" title="Diğer" onClick={() => setMenu(menu === d._id ? null : d._id)}>
                              ⋯
                            </button>
                            {menu === d._id && (
                              <div className="adm-pop adm-row-pop">
                                <a href={ilanUrl(d)} target="_blank" rel="noreferrer">
                                  <Icon name="eye" size={16} /> İlanı Görüntüle
                                </a>
                                {d.status !== "aktif" && (
                                  <button onClick={() => act(d, "aktif")}>
                                    <Icon name="check" size={16} /> Yayına Al
                                  </button>
                                )}
                                {d.status === "aktif" && (
                                  <button onClick={() => act(d, "pasif")}>
                                    <Icon name="eyeOff" size={16} /> Pasife Al
                                  </button>
                                )}
                                <button onClick={() => (setMenu(null), nav("ilanlar", { tab: "tum", q: String(d.no) }))}>
                                  <Icon name="list" size={16} /> Tüm İşlemler
                                </button>
                              </div>
                            )}
                          </div>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <section className="adm-card">
          <div className="adm-card-h">
            <h2>Hızlı İşlemler</h2>
          </div>
          <div className="adm-quick">
            <a className="adm-q gold" href="/ilan-ver" target="_blank" rel="noreferrer">
              <Icon name="plusCircle" size={22} /> Yeni İlan Ekle
            </a>
            <button className="adm-q" onClick={() => nav("ilanlar", { tab: "onay" })}>
              <Icon name="check" size={22} /> İlan Onayla
              {data.ilanlar.some((d) => d.status === "inceleme") && <b className="adm-badge">{data.ilanlar.filter((d) => d.status === "inceleme").length}</b>}
            </button>
            <button className="adm-q" onClick={() => nav("kullanicilar")}>
              <Icon name="userPlus" size={22} /> Kullanıcılar
            </button>
            <button className="adm-q" onClick={() => nav("ofisler")}>
              <Icon name="buildingCheck" size={22} /> Emlak Ofisleri
            </button>
            <button className="adm-q" onClick={() => nav("icerik", { focus: "duyuru" })}>
              <Icon name="megaphone" size={22} /> Duyuru Yayınla
            </button>
            <button className="adm-q" onClick={() => nav("raporlar")}>
              <Icon name="barChart" size={22} /> Raporları Görüntüle
            </button>
          </div>
        </section>
      </div>

      {edit && <IlanEditModal d={edit} onClose={() => setEdit(null)} />}
    </>
  );
}
