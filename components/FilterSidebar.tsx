"use client";

import { useEffect, useState, type ReactNode } from "react";
import Icon, { type IconName } from "./Icon";
import { MultiDropdown, SelectDropdown } from "./Dropdown";
import { ETAPS, PRICE_MAX, PRICE_MIN, ROOM_OPTIONS, formatTL, type Feature } from "@/data/listings";
import type { Filters } from "@/lib/filters";
import { blocksFor, findParcel } from "@/data/parcels";

/* ---------- Yardımcı parçalar ---------- */

function Section({
  icon,
  title,
  hint,
  defaultOpen = true,
  active = false,
  children,
}: {
  icon: IconName;
  title: string;
  hint?: string;
  defaultOpen?: boolean;
  active?: boolean;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen);
  // Kapalı bölümde aktif filtre varsa aç (ör. linkten gelen arama)
  useEffect(() => {
    if (active) setOpen(true);
  }, [active]);
  return (
    <div className={`f-section${open ? " open" : ""}`}>
      <div className="f-icon">
        <Icon name={icon} size={30} />
      </div>
      <div className="f-body">
        <button type="button" className="f-head" onClick={() => setOpen(!open)} aria-expanded={open}>
          <span>
            {title}
            {hint && <em> {hint}</em>}
            {active && <i className="f-dot" aria-label="aktif filtre" />}
          </span>
          <Icon name="chevronDown" size={18} className="f-chevron" />
        </button>
        {open && <div className="f-content">{children}</div>}
      </div>
    </div>
  );
}

function Check({
  label,
  count,
  checked,
  onChange,
}: {
  label: string;
  count?: number;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <label className={`check${count === 0 && !checked ? " is-empty" : ""}`}>
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      <span className="box" />
      <span className="check-label">{label}</span>
      {count !== undefined && <span className="check-count">{count}</span>}
    </label>
  );
}

/** Binlik ayraçlı sayı kutusu; yazarken serbest, odaktan çıkınca değeri bildirir */
function NumInput({
  value,
  onCommit,
  placeholder,
  ariaLabel,
}: {
  value: number | null;
  onCommit: (v: number | null) => void;
  placeholder: string;
  ariaLabel: string;
}) {
  const fmt = (v: number | null) => (v === null ? "" : formatTL(v));
  const [text, setText] = useState(fmt(value));
  const [focused, setFocused] = useState(false);
  useEffect(() => {
    if (!focused) setText(fmt(value));
  }, [value, focused]);

  const parse = (t: string) => {
    const digits = t.replace(/\D/g, "").slice(0, 9);
    return digits === "" ? null : Number(digits);
  };

  return (
    <input
      value={text}
      placeholder={placeholder}
      aria-label={ariaLabel}
      inputMode="numeric"
      onFocus={() => setFocused(true)}
      onChange={(e) => {
        const t = e.target.value.replace(/[^\d.]/g, "");
        setText(t);
        onCommit(parse(t)); // her tuşta güncelle: Enter ile filtrele hemen çalışsın
      }}
      onBlur={() => {
        setFocused(false);
        setText(fmt(parse(text)));
      }}
    />
  );
}

/** Çift tutamaklı fiyat kaydırıcısı */
function PriceSlider({
  min,
  max,
  onChange,
}: {
  min: number | null;
  max: number | null;
  onChange: (min: number | null, max: number | null) => void;
}) {
  const STEP = 500;
  const lo = min ?? PRICE_MIN;
  const hi = max ?? PRICE_MAX;
  const pct = (v: number) => ((v - PRICE_MIN) / (PRICE_MAX - PRICE_MIN)) * 100;
  return (
    <div className="slider">
      <span className="track" />
      <span className="range-fill" style={{ left: `${pct(Math.min(lo, hi))}%`, right: `${100 - pct(Math.max(lo, hi))}%` }} />
      <input
        type="range"
        min={PRICE_MIN}
        max={PRICE_MAX}
        step={STEP}
        value={lo}
        aria-label="En düşük kira"
        onChange={(e) => {
          const v = Math.min(Number(e.target.value), hi - STEP);
          onChange(v <= PRICE_MIN ? null : v, max);
        }}
      />
      <input
        type="range"
        min={PRICE_MIN}
        max={PRICE_MAX}
        step={STEP}
        value={hi}
        aria-label="En yüksek kira"
        onChange={(e) => {
          const v = Math.max(Number(e.target.value), lo + STEP);
          onChange(min, v >= PRICE_MAX ? null : v);
        }}
      />
      <div className="slider-scale">
        <span>{formatTL(lo)} TL</span>
        <span>{hi >= PRICE_MAX ? `${formatTL(PRICE_MAX)}+ TL` : `${formatTL(hi)} TL`}</span>
      </div>
    </div>
  );
}

const floorOptions: { value: number | null; label: string }[] = [
  { value: null, label: "Farketmez" },
  { value: 0, label: "Bahçe katı" },
  ...Array.from({ length: 15 }, (_, i) => ({ value: i + 1, label: `${i + 1}. kat` })),
];

const toggleIn = <T,>(arr: T[], v: T, on: boolean) => (on ? (arr.includes(v) ? arr : [...arr, v]) : arr.filter((x) => x !== v));

/* ---------- Sidebar ---------- */

export default function FilterSidebar({
  draft,
  setDraft,
  previewCount,
  etapCounts,
  dirty,
  onApply,
  onClear,
  onSave,
}: {
  draft: Filters;
  setDraft: (f: Filters) => void;
  previewCount: number;
  etapCounts: Record<number, number>;
  dirty: boolean;
  onApply: () => void;
  onClear: () => void;
  onSave: () => void;
}) {
  const set = <K extends keyof Filters>(k: K, v: Filters[K]) => setDraft({ ...draft, [k]: v });
  const feat = (f: Feature, on: boolean) => set("features", toggleIn(draft.features, f, on));

  return (
    <aside className="filters" aria-label="İlan filtreleri">
      <div className="filters-head">
        <Icon name="filter" size={26} className="gold" />
        <h2>İlan Filtreleri</h2>
        <button type="button" className="clear-all" onClick={onClear}>
          Tümünü Temizle <Icon name="refresh" size={14} />
        </button>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          onApply();
        }}
      >
        <Section icon="building" title="Parsel / Blok Seçimi" active={draft.etaps.length > 0}>
          <div className="check-list parcel-list">
            {ETAPS.map((n) => (
              <Check
                key={n}
                label={`${n}. Parsel – ${findParcel(n)?.name ?? ""}`}
                count={etapCounts[n] ?? 0}
                checked={draft.etaps.includes(n)}
                onChange={(on) => {
                  const etaps = toggleIn(draft.etaps, n, on).sort((a, b) => a - b);
                  // seçili parsellerde olmayan bloklar düşer
                  const ok = blocksFor(etaps);
                  setDraft({ ...draft, etaps, blocks: draft.blocks.filter((b) => ok.includes(b)) });
                }}
              />
            ))}
          </div>
        </Section>

        <Section icon="layers" title="Blok Seç" hint="(Çoklu Seçim)" active={draft.blocks.length > 0}>
          <MultiDropdown
            values={draft.blocks}
            options={blocksFor(draft.etaps).map((b) => ({ value: b, label: `${b} Blok` }))}
            onChange={(v) => set("blocks", v)}
            placeholder={draft.etaps.length ? "Blok seçin" : "Blok seçin (A, B1, C …)"}
            ariaLabel="Blok seçimi"
            renderSummary={(s) => s.map((x) => x.value).join(", ") + " Blok"}
          />
        </Section>

        <Section icon="lira" title="Kira Aralığı" active={draft.priceMin !== null || draft.priceMax !== null}>
          <div className="range-inputs">
            <NumInput value={draft.priceMin} onCommit={(v) => set("priceMin", v)} placeholder="Min (TL)" ariaLabel="En düşük kira (TL)" />
            <span className="dash">–</span>
            <NumInput value={draft.priceMax} onCommit={(v) => set("priceMax", v)} placeholder="Max (TL)" ariaLabel="En yüksek kira (TL)" />
          </div>
          <PriceSlider
            min={draft.priceMin}
            max={draft.priceMax}
            onChange={(a, b) => setDraft({ ...draft, priceMin: a, priceMax: b })}
          />
        </Section>

        <Section icon="bed" title="Oda Sayısı" active={draft.rooms.length > 0}>
          <div className="chips" role="group" aria-label="Oda sayısı">
            {ROOM_OPTIONS.map((r) => {
              const on = draft.rooms.includes(r);
              return (
                <button
                  type="button"
                  key={r}
                  aria-pressed={on}
                  className={`chip${on ? " active" : ""}`}
                  onClick={() => set("rooms", toggleIn(draft.rooms, r, !on))}
                >
                  {r}
                </button>
              );
            })}
          </div>
        </Section>

        <Section icon="expand" title="Metrekare" active={draft.areaMin !== null || draft.areaMax !== null}>
          <div className="range-inputs">
            <NumInput value={draft.areaMin} onCommit={(v) => set("areaMin", v)} placeholder="Min (m²)" ariaLabel="En küçük metrekare" />
            <span className="dash">–</span>
            <NumInput value={draft.areaMax} onCommit={(v) => set("areaMax", v)} placeholder="Max (m²)" ariaLabel="En büyük metrekare" />
          </div>
        </Section>

        <Section icon="floors" title="Bulunduğu Kat" active={draft.floorMin !== null || draft.floorMax !== null}>
          <div className="range-inputs">
            <SelectDropdown
              className="small"
              value={draft.floorMin}
              options={floorOptions}
              onChange={(v) => set("floorMin", v)}
              placeholder="Min. kat"
              ariaLabel="En düşük kat"
            />
            <SelectDropdown
              className="small"
              value={draft.floorMax}
              options={floorOptions}
              onChange={(v) => set("floorMax", v)}
              placeholder="Max. kat"
              ariaLabel="En yüksek kat"
            />
          </div>
        </Section>

        <Section icon="sofa" title="Eşya Durumu" active={draft.furnished.length > 0}>
          <div className="check-grid">
            <Check label="Eşyalı" checked={draft.furnished.includes("esyali")} onChange={(on) => set("furnished", toggleIn(draft.furnished, "esyali", on))} />
            <Check label="Eşyasız" checked={draft.furnished.includes("esyasiz")} onChange={(on) => set("furnished", toggleIn(draft.furnished, "esyasiz", on))} />
          </div>
        </Section>

        <Section icon="building" title="Bina Özellikleri" active={draft.features.length > 0}>
          <div className="check-grid">
            <Check label="Otopark" checked={draft.features.includes("otopark")} onChange={(on) => feat("otopark", on)} />
            <Check label="Havuz" checked={draft.features.includes("havuz")} onChange={(on) => feat("havuz", on)} />
            <Check label="Güvenlik" checked={draft.features.includes("guvenlik")} onChange={(on) => feat("guvenlik", on)} />
            <Check label="Spor salonu" checked={draft.features.includes("spor")} onChange={(on) => feat("spor", on)} />
          </div>
        </Section>

        <Section icon="coins" title="Aidat Aralığı" defaultOpen={false} active={draft.aidatMin !== null || draft.aidatMax !== null}>
          <div className="range-inputs">
            <NumInput value={draft.aidatMin} onCommit={(v) => set("aidatMin", v)} placeholder="Min (TL)" ariaLabel="En düşük aidat (TL)" />
            <span className="dash">–</span>
            <NumInput value={draft.aidatMax} onCommit={(v) => set("aidatMax", v)} placeholder="Max (TL)" ariaLabel="En yüksek aidat (TL)" />
          </div>
        </Section>

        <div className="filters-actions">
          <button type="submit" className={`btn btn-gold btn-block btn-lg${dirty ? " pulse" : ""}`} disabled={previewCount === 0}>
            <Icon name="search" size={24} />
            Filtrele <span className="muted-count">({previewCount} İlan)</span>
          </button>
          <button type="button" className="btn btn-outline-dark btn-block btn-lg" onClick={onSave}>
            <Icon name="bookmark" size={22} />
            Aramayı Kaydet
          </button>
        </div>
      </form>
    </aside>
  );
}
