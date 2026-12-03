"use client";

import { useState } from "react";
import Icon, { type IconName } from "@/components/Icon";
import type { ListingDetail } from "@/lib/detail";

const TABS: { id: string; label: string; icon: IconName }[] = [
  { id: "detay", label: "İlan Detayları", icon: "layers" },
  { id: "ozellik", label: "Öne Çıkan Özellikler", icon: "star" },
  { id: "bilgi", label: "Detaylı Bilgiler", icon: "grid2" },
  { id: "konum", label: "Konum ve Çevre", icon: "mapPin" },
  { id: "evrak", label: "Evraklar", icon: "document" },
];

function Title({ children }: { children: React.ReactNode }) {
  return <h2 className="tp-title">{children}</h2>;
}

function Highlights({ d }: { d: ListingDetail }) {
  return (
    <div className="tp-feats">
      {d.highlights.map((h) => (
        <span key={h.label} className="tp-feat">
          <Icon name={h.icon} className="gold-icon tp-feat-icon" />
          <span>{h.label}</span>
        </span>
      ))}
    </div>
  );
}

function FactsCard({ d }: { d: ListingDetail }) {
  return (
    <dl className="tp-card tp-facts">
      {d.facts.map((f) => (
        <div key={f.label} className="tp-fact">
          <Icon name={f.icon} className="gold-icon tp-fact-icon" />
          <span>
            <dt>{f.label}</dt>
            <dd>{f.value}</dd>
          </span>
        </div>
      ))}
    </dl>
  );
}

export default function DetailTabs({ d }: { d: ListingDetail }) {
  const [tab, setTab] = useState(0);
  const go = (i: number) => setTab((i + TABS.length) % TABS.length);
  const { lat, lon } = d.map;
  const bbox = [lon - 0.006, lat - 0.0035, lon + 0.006, lat + 0.0035].map((v) => v.toFixed(5)).join(",");

  return (
    <section className="tp" aria-label="İlan bilgileri">
      <div className="tp-bar" role="tablist">
        {TABS.map((t, i) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            id={`tp-tab-${t.id}`}
            aria-selected={tab === i}
            aria-controls={`tp-panel-${t.id}`}
            className={`tp-tab${tab === i ? " active" : ""}`}
            onClick={() => setTab(i)}
          >
            <Icon name={t.icon} className={`tp-tab-icon${tab === i ? "" : " gold-icon"}`} />
            {t.label}
          </button>
        ))}
      </div>

      <div className="tp-body" role="tabpanel" id={`tp-panel-${TABS[tab].id}`} aria-labelledby={`tp-tab-${TABS[tab].id}`}>
        {tab === 0 && (
          <div className="tp-split" key="detay">
            <div className="tp-left">
              <Title>İlan Detayları</Title>
              <p className="tp-text">{d.description}</p>
              <Highlights d={d} />
            </div>
            <FactsCard d={d} />
          </div>
        )}

        {tab === 1 && (
          <div className="tp-split" key="ozellik">
            <div className="tp-left">
              <Title>Öne Çıkan Özellikler</Title>
              <p className="tp-text">
                Site içinde, sosyal olanakları zengin ve ulaşımı kolay bir projede yer alan dairenin öne çıkan
                özellikleri.
              </p>
              <Highlights d={d} />
            </div>
            <ul className="tp-card tp-checks">
              {d.chips.map((c) => (
                <li key={c}>
                  <Icon name="check" size={18} className="gold-icon" />
                  {c}
                </li>
              ))}
              <li>
                <Icon name="check" size={18} className="gold-icon" />
                {d.listing.furnished ? "Eşyalı Teslim" : "Eşyasız Teslim"}
              </li>
              <li>
                <Icon name="check" size={18} className="gold-icon" />
                Asansör
              </li>
            </ul>
          </div>
        )}

        {tab === 2 && (
          <div className="tp-split" key="bilgi">
            <div className="tp-left">
              <Title>Detaylı Bilgiler</Title>
              <dl className="tp-table">
                {[
                  ...d.info.filter(([k]) => k !== "Isınma"),
                  ...d.moreFacts.filter(([k]) => k !== "İlan No"),
                ]
                  // aynı başlık iki listede de olabilir (ör. "İlan Tipi"): tabloda bir kez göster
                  .filter(([k], i, all) => all.findIndex(([x]) => x === k) === i)
                  .map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <FactsCard d={d} />
          </div>
        )}

        {tab === 3 && (
          <div className="tp-split" key="konum">
            <div className="tp-left">
              <Title>Konum ve Çevre</Title>
              <p className="tp-text tp-loc">
                <Icon name="mapPin" size={18} className="gold-icon" /> {d.map.label}
              </p>
              {d.nearby.length > 0 && (
              <ul className="tp-near">
                {d.nearby.map((n) => (
                  <li key={n.label}>
                    <Icon name={n.icon} className="gold-icon tp-feat-icon" />
                    <span>{n.label}</span>
                    <strong>{n.distance}</strong>
                  </li>
                ))}
              </ul>
              )}
              {d.nearby.length > 0 && <small className="tp-note">Mesafeler yaklaşıktır.</small>}
            </div>
            <div className="tp-card tp-mapcard">
              <iframe
                title="İlan konumu haritası"
                src={`https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat.toFixed(5)},${lon.toFixed(5)}`}
                loading="lazy"
              />
              <a
                className="dtag-btn"
                href={`https://www.openstreetmap.org/?mlat=${lat.toFixed(5)}&mlon=${lon.toFixed(5)}#map=17/${lat.toFixed(5)}/${lon.toFixed(5)}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Haritada Gör <Icon name="chevronThin" size={11} rotate={-90} />
              </a>
            </div>
          </div>
        )}

        {tab === 4 && (
          <div className="tp-split" key="evrak">
            <div className="tp-left">
              <Title>Evraklar</Title>
              <p className="tp-text">
                İlana ait belgeleri inceleyebilir ve indirebilirsiniz. Asıllarını görüşme sırasında ilan sahibinden
                talep edebilirsiniz.
              </p>
            </div>
            {d.documents.length === 0 ? (
              <p className="tp-card tp-text">Bu ilana henüz belge eklenmemiş. Tapu ve kat planı gibi belgeleri görüşme sırasında ilan sahibinden talep edebilirsiniz.</p>
            ) : (
            <ul className="tp-card tp-docs">
              {d.documents.map((doc) => (
                <li key={doc}>
                  <a href="#" className="tp-doc">
                    <Icon name="document" className="gold-icon tp-fact-icon" />
                    <span>
                      <strong>{doc}</strong>
                      <small>PDF belgesi</small>
                    </span>
                    <Icon name="download" size={26} className="gold-icon" />
                  </a>
                </li>
              ))}
            </ul>
            )}
          </div>
        )}
      </div>

      <nav className="tp-pager" aria-label="Sekmeler arasında gezin">
        <button type="button" className="tp-arrow" aria-label="Önceki sekme" onClick={() => go(tab - 1)}>
          <Icon name="chevronThin" size={16} rotate={90} />
        </button>
        <span className="tp-dots">
          {TABS.map((t, i) => (
            <button
              key={t.id}
              type="button"
              className={`tp-dot${tab === i ? " on" : ""}`}
              aria-label={t.label}
              onClick={() => setTab(i)}
            />
          ))}
        </span>
        <button type="button" className="tp-arrow" aria-label="Sonraki sekme" onClick={() => go(tab + 1)}>
          <Icon name="chevronThin" size={16} rotate={-90} />
        </button>
      </nav>
    </section>
  );
}
