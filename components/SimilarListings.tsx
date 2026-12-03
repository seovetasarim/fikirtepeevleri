"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Icon, { type IconName } from "@/components/Icon";
import ListingCard from "@/components/ListingCard";
import { similarListings, type SimilarMode } from "@/lib/detail";

const MODES: { id: SimilarMode; label: string; icon: IconName }[] = [
  { id: "benzer", label: "Benzer İlanlar", icon: "layers" },
  { id: "bolge", label: "Aynı Bölgede", icon: "mapPin" },
  { id: "proje", label: "Aynı Projede", icon: "office" },
];

const GAP = 18;

export default function SimilarListings({ id }: { id: number }) {
  const [mode, setMode] = useState<SimilarMode>("benzer");
  const [page, setPage] = useState(0);
  const [per, setPer] = useState(4);
  const viewport = useRef<HTMLDivElement>(null);

  const items = useMemo(() => similarListings(id, mode), [id, mode]);
  const pages = Math.max(1, Math.ceil(items.length / per));
  const current = Math.min(page, pages - 1);

  // görünen kart sayısı alanın genişliğine göre
  useEffect(() => {
    const el = viewport.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => {
      const w = e.contentRect.width;
      setPer(w >= 1000 ? 4 : w >= 720 ? 3 : w >= 460 ? 2 : 1);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const go = (p: number) => setPage((p + pages) % pages);

  return (
    <section className="sim" aria-labelledby="sim-title">
      <header className="sim-head">
        <img src="/detail/sim-emblem.png" alt="" className="sim-emblem" />
        <div className="sim-heading">
          <h2 id="sim-title">Diğer İlanlarımız</h2>
          <img src="/detail/sim-swoosh.png" alt="" className="sim-swoosh" />
          <p>İlginizi çekebilecek benzer ilanlar</p>
        </div>
        <div className="sim-modes" role="tablist" aria-label="İlan listesi">
          {MODES.map((m) => (
            <button
              key={m.id}
              type="button"
              role="tab"
              aria-selected={mode === m.id}
              className={`sim-mode${mode === m.id ? " active" : ""}`}
              onClick={() => {
                setMode(m.id);
                setPage(0);
              }}
            >
              <Icon name={m.icon} className={`sim-mode-icon${mode === m.id ? "" : " gold-icon"}`} />
              {m.label}
            </button>
          ))}
        </div>
      </header>

      <div className="sim-panel">
        <button type="button" className="sim-arrow left" aria-label="Önceki ilanlar" onClick={() => go(current - 1)}>
          <Icon name="chevronThin" size={18} rotate={90} />
        </button>

        <div className="sim-viewport" ref={viewport}>
          {items.length === 0 ? (
            <p className="sim-empty">Bu kategoride başka ilan bulunmuyor.</p>
          ) : (
            <div
              className="sim-track"
              key={mode}
              style={
                {
                  "--per": per,
                  "--gap": `${GAP}px`,
                  transform: `translateX(calc(${-current} * (100% + ${GAP}px)))`,
                } as React.CSSProperties
              }
            >
              {items.map((it) => (
                <ListingCard key={it.id} item={it} variant="similar" />
              ))}
            </div>
          )}
        </div>

        <button type="button" className="sim-arrow right" aria-label="Sonraki ilanlar" onClick={() => go(current + 1)}>
          <Icon name="chevronThin" size={18} rotate={-90} />
        </button>

        <div className="sim-foot">
          <span className="sim-dots">
            {Array.from({ length: pages }, (_, i) => (
              <button
                key={i}
                type="button"
                className={`sim-dot${i === current ? " on" : ""}`}
                aria-label={`${i + 1}. sayfa`}
                onClick={() => setPage(i)}
              />
            ))}
          </span>
          <a href="/" className="sim-all">
            Tüm İlanları Gör
            <span className="sim-all-icon">
              <Icon name="chevronThin" size={12} rotate={-90} />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
