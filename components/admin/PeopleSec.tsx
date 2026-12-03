"use client";

import { useEffect, useMemo, useState } from "react";
import { deleteDoc, doc, updateDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { fmtDate, fmtNum } from "@/lib/admin";
import Icon from "../Icon";
import type { AdminData, Nav } from "./AdminPanel";
import type { Prof } from "./adminData";
import { download, isOffice, toCsv } from "./adminData";
import { Confirm } from "./IlanlarSec";

const TYPE_LABEL: Record<string, string> = { bireysel: "Bireysel", ofis: "Emlak Ofisi", kurumsal: "Kurumsal" };

const setProfile = (uid: string, data: Record<string, unknown>) => updateDoc(doc(db, "profiller", uid), data);

function useIlanCount(data: AdminData) {
  return useMemo(() => {
    const m = new Map<string, number>();
    data.ilanlar.forEach((d) => m.set(d.ownerId, (m.get(d.ownerId) ?? 0) + 1));
    return m;
  }, [data.ilanlar]);
}

export function KullanicilarSec({ data, nav, q: q0 }: { data: AdminData; nav: Nav; q: string }) {
  const [q, setQ] = useState(q0);
  const [type, setType] = useState("");
  const [del, setDel] = useState<Prof | null>(null);
  useEffect(() => setQ(q0), [q0]);
  const counts = useIlanCount(data);
  const ql = q.trim().toLocaleLowerCase("tr");
  const rows = data.profiller
    .filter((p) => !type || p.type === type)
    .filter((p) => !ql || `${p.name} ${p.person} ${p.email} ${p.phone} ${p.company ?? ""}`.toLocaleLowerCase("tr").includes(ql))
    .sort((a, b) => b.createdAt - a.createdAt);

  const csv = () =>
    download(
      `kullanicilar-${new Date().toISOString().slice(0, 10)}.csv`,
      toCsv([["Ad", "Yetkili", "Tür", "E-posta", "Telefon", "İlçe", "Mahalle", "İlan", "Kayıt"], ...rows.map((p) => [p.name, p.person, TYPE_LABEL[p.type] ?? p.type, p.email, p.phone, p.district, p.hood, counts.get(p._id) ?? 0, fmtDate(p.createdAt)])]),
    );

  return (
    <>
      <div className="adm-head">
        <div>
          <h1>Kullanıcılar</h1>
          <p>Siteye kayıtlı tüm üyeler. Yeni üyeler sitedeki kayıt sayfasından katılır.</p>
        </div>
        <button className="adm-btn ghost" onClick={csv}>
          <Icon name="download" size={18} /> Excel (CSV) İndir
        </button>
      </div>
      <section className="adm-card">
        <div className="adm-filters">
          <label className="adm-input-ic">
            <Icon name="search" size={18} />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Ad, e-posta veya telefon" />
          </label>
          <select value={type} onChange={(e) => setType(e.target.value)} aria-label="Üye türü">
            <option value="">Tüm üyeler</option>
            <option value="bireysel">Bireysel</option>
            <option value="ofis">Emlak Ofisi</option>
            <option value="kurumsal">Kurumsal</option>
          </select>
          <span className="adm-count">{fmtNum(rows.length)} üye</span>
        </div>
        {rows.length === 0 ? (
          <p className="adm-empty">{data.loaded ? "Üye bulunamadı." : "Yükleniyor…"}</p>
        ) : (
          <div className="adm-table-wrap">
            <table className="adm-table">
              <thead>
                <tr>
                  <th>Üye</th>
                  <th>Tür</th>
                  <th>İletişim</th>
                  <th>Konum</th>
                  <th>İlan</th>
                  <th>Kayıt</th>
                  <th>İşlemler</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((p) => (
                  <tr key={p._id}>
                    <td>
                      <div className="adm-user-cell">
                        <span className="adm-av sm">{(p.name || "?").charAt(0).toUpperCase()}</span>
                        <span>
                          <b>{p.name}</b>
                          {p.person && p.person !== p.name && <small>{p.person}</small>}
                        </span>
                      </div>
                    </td>
                    <td>
                      <span className={`adm-st ${isOffice(p) ? (p.approved ? "aktif" : "inceleme") : "pasif"}`}>{TYPE_LABEL[p.type] ?? p.type}</span>
                    </td>
                    <td>
                      <a href={`mailto:${p.email}`}>{p.email}</a>
                      {p.phone && (
                        <small className="adm-sub-t">
                          <a href={`tel:${p.phone.replace(/[^\d+]/g, "")}`}>{p.phone}</a>
                        </small>
                      )}
                    </td>
                    <td>{[p.hood, p.district].filter(Boolean).join(", ") || "—"}</td>
                    <td>
                      {counts.get(p._id) ? (
                        <button className="adm-link" onClick={() => nav("ilanlar", { tab: "tum", q: p.name })}>
                          {counts.get(p._id)} ilan
                        </button>
                      ) : (
                        "0"
                      )}
                    </td>
                    <td className="nowrap">{fmtDate(p.createdAt)}</td>
                    <td>
                      <div className="adm-acts">
                        {isOffice(p) && p.slug && (
                          <a className="adm-ib" title="Ofis sayfası" href={`/emlak-ofisleri/${p.slug}`} target="_blank" rel="noreferrer">
                            <Icon name="eye" size={16} />
                          </a>
                        )}
                        <button className="adm-ib danger" title="Üye profilini sil" onClick={() => setDel(p)}>
                          ×
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
      {del && (
        <Confirm
          title="Üye profilini sil"
          text={`${del.name} (${del.email}) profili silinecek; ofis sayfası ve profil bilgileri kaybolur. İlanları silinmez, isterseniz İlan Yönetimi'nden ayrıca silebilirsiniz. Giriş hesabını tamamen kapatmak için Firebase konsolu → Authentication bölümünden de silmeniz gerekir. Bu işlem geri alınamaz.`}
          ok="Profili Sil"
          danger
          onClose={() => setDel(null)}
          onOk={async () => {
            await deleteDoc(doc(db, "profiller", del._id));
            await deleteDoc(doc(db, "users", del._id)).catch(() => {});
          }}
        />
      )}
    </>
  );
}

export function OfislerSec({ data, focus }: { data: AdminData; nav: Nav; focus: string }) {
  const [filter, setFilter] = useState<"" | "onay" | "onayli">(focus ? "" : "");
  const [busy, setBusy] = useState("");
  const counts = useIlanCount(data);
  const offices = data.profiller.filter(isOffice);
  const rows = offices
    .filter((p) => (filter === "onay" ? !p.approved : filter === "onayli" ? p.approved : true))
    .sort((a, b) => Number(a.approved) - Number(b.approved) || b.createdAt - a.createdAt);

  const toggle = async (p: Prof) => {
    setBusy(p._id);
    try {
      await setProfile(p._id, { approved: !p.approved });
    } finally {
      setBusy("");
    }
  };

  return (
    <>
      <div className="adm-head">
        <div>
          <h1>Emlak Ofisleri</h1>
          <p>Onayladığınız ofisler &quot;Onaylı Ofis&quot; rozetiyle görünür. Yetki belgesi ve vergi bilgilerini buradan kontrol edin.</p>
        </div>
      </div>
      <div className="adm-tabs">
        <button className={filter === "" ? "on" : ""} onClick={() => setFilter("")}>
          Tümü <b>{offices.length}</b>
        </button>
        <button className={filter === "onay" ? "on" : ""} onClick={() => setFilter("onay")}>
          Onay Bekleyen <b className={offices.some((p) => !p.approved) ? "hot" : ""}>{offices.filter((p) => !p.approved).length}</b>
        </button>
        <button className={filter === "onayli" ? "on" : ""} onClick={() => setFilter("onayli")}>
          Onaylı <b>{offices.filter((p) => p.approved).length}</b>
        </button>
      </div>
      {rows.length === 0 && <p className="adm-empty card">{data.loaded ? "Bu filtrede ofis yok." : "Yükleniyor…"}</p>}
      <div className="adm-office-grid">
        {rows.map((p) => (
          <article key={p._id} className={`adm-card adm-office${focus === p._id ? " focus" : ""}`}>
            <div className="adm-office-h">
              {p.logo ? <img src={p.logo} alt="" /> : <span className="adm-av">{p.name.charAt(0)}</span>}
              <div>
                <h3>{p.name}</h3>
                <small>{p.person}</small>
              </div>
              <span className={`adm-st ${p.approved ? "aktif" : "inceleme"}`}>{p.approved ? "Onaylı" : "Onay Bekliyor"}</span>
            </div>
            <dl>
              <dt>E-posta</dt>
              <dd>
                <a href={`mailto:${p.email}`}>{p.email}</a>
              </dd>
              <dt>Telefon</dt>
              <dd>{p.phone ? <a href={`tel:${p.phone.replace(/[^\d+]/g, "")}`}>{p.phone}</a> : "—"}</dd>
              <dt>Yetki Belge No</dt>
              <dd>{p.licenseNo || "—"}</dd>
              <dt>Vergi Dairesi</dt>
              <dd>{p.taxOffice || "—"}</dd>
              <dt>Adres</dt>
              <dd>{p.address || [p.hood, p.district].filter(Boolean).join(", ") || "—"}</dd>
              <dt>Danışman</dt>
              <dd>{1 + (p.team?.length ?? 0)}</dd>
              <dt>İlan</dt>
              <dd>{counts.get(p._id) ?? 0}</dd>
              <dt>Kayıt</dt>
              <dd>{fmtDate(p.createdAt)}</dd>
            </dl>
            <div className="adm-office-f">
              {p.slug && (
                <a className="adm-btn ghost sm" href={`/emlak-ofisleri/${p.slug}`} target="_blank" rel="noreferrer">
                  <Icon name="eye" size={16} /> Ofis Sayfası
                </a>
              )}
              <button className={`adm-btn sm ${p.approved ? "ghost" : "gold"}`} disabled={busy === p._id} onClick={() => toggle(p)}>
                {p.approved ? "Onayı Kaldır" : "Onayla"}
              </button>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
