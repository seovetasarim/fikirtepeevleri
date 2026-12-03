"use client";

import { useMemo, useState } from "react";
import Icon from "./Icon";
import { ADVANCED_GROUPS, BASIC_FEATURES, FURNISH, type Feature } from "@/data/features";

const norm = (s: string) => s.toLocaleLowerCase("tr");

function FeatureBox({ f, on, onToggle }: { f: Feature; on: boolean; onToggle: () => void }) {
  return (
    <button type="button" role="checkbox" aria-checked={on} className={`fp-item${on ? " on" : ""}`} onClick={onToggle}>
      <Icon name={f.icon} size={30} className="fp-ic" />
      <span className="fp-lbl">{f.label}</span>
      <span className="fp-box" aria-hidden="true" />
    </button>
  );
}

/** İlan formunda eşya durumu + tüm özellikler (temel, gelişmiş kategoriler, arama ve özel özellik ekleme) */
export default function FeaturePicker({
  esya,
  onEsya,
  selected,
  onChange,
}: {
  esya: string;
  onEsya: (v: string) => void;
  selected: string[];
  onChange: (v: string[]) => void;
}) {
  const [advanced, setAdvanced] = useState(false);
  const [q, setQ] = useState("");
  const [custom, setCustom] = useState("");
  const toggle = (id: string) => onChange(selected.includes(id) ? selected.filter((x) => x !== id) : [...selected, id]);

  const term = norm(q.trim());
  const match = (f: Feature) => !term || norm(f.label).includes(term);
  const basic = BASIC_FEATURES.filter(match);
  const groups = useMemo(() => ADVANCED_GROUPS.map((g) => ({ ...g, items: g.items.filter(match) })).filter((g) => g.items.length), [term]); // eslint-disable-line react-hooks/exhaustive-deps
  const customs = selected.filter((x) => x.startsWith("ozel:"));
  const showAdvanced = advanced || !!term;

  const addCustom = () => {
    const label = custom.trim().replace(/\s+/g, " ").slice(0, 40);
    if (label.length < 2) return;
    const id = `ozel:${label}`;
    if (!selected.includes(id)) onChange([...selected, id]);
    setCustom("");
  };

  return (
    <div className="fp">
      <section className="fp-sec">
        <h3 className="fp-title">
          <Icon name="layers" size={36} className="gold-icon" />
          Eşya Durumu
        </h3>
        <div className="fp-furnish" role="radiogroup" aria-label="Eşya durumu">
          {FURNISH.map((x) => {
            const on = esya === x.label;
            return (
              <button key={x.id} type="button" role="radio" aria-checked={on} className={`fp-fur${on ? " on" : ""}`} onClick={() => onEsya(x.label)}>
                <Icon name={x.icon} size={36} className="fp-fur-ic" />
                {x.label}
                {on && <img src="/ilan-ver/check-gold.png" alt="" className="fp-fur-check" />}
              </button>
            );
          })}
        </div>
      </section>

      <section className="fp-sec">
        <div className="fp-head">
          <h3 className="fp-title">
            <Icon name="tag" size={36} className="gold-icon" />
            Özellikler
            {selected.length > 0 && <span className="fp-count">{selected.length} seçili</span>}
          </h3>
          <div className="fp-tools">
            <label className="fp-search">
              <Icon name="search" size={18} />
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Özellik ara..." aria-label="Özellik ara" />
            </label>
            <button type="button" className={`fp-adv${showAdvanced ? " open" : ""}`} aria-expanded={showAdvanced} onClick={() => setAdvanced((v) => !v)}>
              <Icon name="sliders" size={22} />
              Gelişmiş Özellikler
              <Icon name="chevronDown" size={16} className="fp-chev" />
            </button>
          </div>
        </div>

        {basic.length > 0 && (
          <div className="fp-grid">
            {basic.map((f) => (
              <FeatureBox key={f.id} f={f} on={selected.includes(f.id)} onToggle={() => toggle(f.id)} />
            ))}
          </div>
        )}

        {showAdvanced &&
          groups.map((g) => {
            const count = g.items.filter((f) => selected.includes(f.id)).length;
            return (
              <div key={g.id} className="fp-group">
                <h4>
                  <Icon name={g.icon} size={20} className="gold-icon" />
                  {g.title}
                  {count > 0 && <span className="fp-count">{count}</span>}
                  <button
                    type="button"
                    className="fp-all"
                    onClick={() => {
                      const ids = g.items.map((f) => f.id);
                      const allOn = ids.every((id) => selected.includes(id));
                      onChange(allOn ? selected.filter((x) => !ids.includes(x)) : [...new Set([...selected, ...ids])]);
                    }}
                  >
                    {g.items.every((f) => selected.includes(f.id)) ? "Seçimi Kaldır" : "Tümünü Seç"}
                  </button>
                </h4>
                <div className="fp-grid">
                  {g.items.map((f) => (
                    <FeatureBox key={f.id} f={f} on={selected.includes(f.id)} onToggle={() => toggle(f.id)} />
                  ))}
                </div>
              </div>
            );
          })}

        {term && !basic.length && !groups.length && <p className="fp-empty">“{q}” için özellik bulunamadı. Aşağıdan kendi özelliğinizi ekleyebilirsiniz.</p>}

        <div className="fp-custom">
          <span>Listede olmayan bir özellik mi var?</span>
          <div className="fp-custom-row">
            <input
              value={custom}
              onChange={(e) => setCustom(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  addCustom();
                }
              }}
              placeholder="Örn: Kış bahçesi"
              maxLength={40}
              aria-label="Özel özellik"
            />
            <button type="button" onClick={addCustom} disabled={custom.trim().length < 2}>
              <Icon name="plus" size={18} /> Ekle
            </button>
          </div>
          {customs.length > 0 && (
            <ul className="fp-tags">
              {customs.map((c) => (
                <li key={c}>
                  {c.slice(5)}
                  <button type="button" aria-label={`${c.slice(5)} özelliğini kaldır`} onClick={() => toggle(c)}>
                    ×
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </div>
  );
}
