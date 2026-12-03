"use client";

import { useState } from "react";
import Icon from "./Icon";
import ListingCard from "./ListingCard";
import { SelectDropdown } from "./Dropdown";
import TrustBar from "./TrustBar";
import BlogSection from "./BlogSection";
import type { Listing } from "@/data/listings";
import type { SortValue } from "@/lib/filters";

const sortOptions: { value: SortValue; label: string }[] = [
  { value: "onerilen", label: "Önerilen" },
  { value: "fiyat-artan", label: "Fiyat (artan)" },
  { value: "fiyat-azalan", label: "Fiyat (azalan)" },
  { value: "yeni", label: "En yeni" },
];

/** 1 … 4 5 [6] 7 8 … 25 biçiminde sayfa listesi */
function pageList(current: number, total: number): (number | "gap")[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const set = new Set([1, total, current - 1, current, current + 1]);
  if (current <= 4) [2, 3, 4, 5].forEach((n) => set.add(n));
  if (current >= total - 3) [total - 4, total - 3, total - 2, total - 1].forEach((n) => set.add(n));
  const nums = [...set].filter((n) => n >= 1 && n <= total).sort((a, b) => a - b);
  const out: (number | "gap")[] = [];
  nums.forEach((n, i) => {
    if (i > 0 && n - nums[i - 1] > 1) out.push("gap");
    out.push(n);
  });
  return out;
}

export default function ListingsArea({
  items,
  total,
  sort,
  onSort,
  page,
  totalPages,
  onPage,
  onClearAll,
  hasFilters,
}: {
  items: Listing[];
  total: number;
  sort: SortValue;
  onSort: (s: SortValue) => void;
  page: number;
  totalPages: number;
  onPage: (p: number) => void;
  onClearAll: () => void;
  hasFilters: boolean;
}) {
  const [view, setView] = useState<"grid" | "list">("grid");

  return (
    <section className="results" aria-live="polite">
      <div className="toolbar">
        <p className="result-count">
          <strong>{total}</strong> ilan listeleniyor
        </p>
        <div className="toolbar-right">
          <div className="sort">
            <span className="sort-label">Sıralama:</span>
            <SelectDropdown value={sort} options={sortOptions} onChange={onSort} icon="sort" ariaLabel="Sıralama" className="sort-dd" />
          </div>
          <div className="view-toggle" role="group" aria-label="Görünüm">
            <button type="button" className={view === "grid" ? "active" : ""} onClick={() => setView("grid")} aria-label="Izgara görünümü" aria-pressed={view === "grid"}>
              <Icon name="grid" size={22} />
            </button>
            <button type="button" className={view === "list" ? "active" : ""} onClick={() => setView("list")} aria-label="Liste görünümü" aria-pressed={view === "list"}>
              <Icon name="list" size={22} />
            </button>
          </div>
          <a href="#" className="btn btn-map">
            <Icon name="mapPin" size={22} />
            Harita
          </a>
        </div>
      </div>

      {items.length === 0 ? (
        <div className="empty-state">
          <Icon name="search" size={44} className="gold" />
          <h3>{total === 0 && !hasFilters ? "Henüz yayında ilan yok" : "Aradığınız kriterlere uygun ilan bulunamadı"}</h3>
          <p>
            {total === 0 && !hasFilters ? (
              <>
                Fikirtepe’deki ilk ilanı siz verin. <a href="/ilan-ver">Ücretsiz ilan ver</a>
              </>
            ) : (
              "Filtrelerden birkaçını kaldırarak veya kira aralığını genişleterek tekrar deneyin."
            )}
          </p>
          {hasFilters && (
            <button type="button" className="btn btn-gold" onClick={onClearAll}>
              <Icon name="refresh" size={18} />
              Filtreleri temizle
            </button>
          )}
        </div>
      ) : (
        <>
          <div className={`grid ${view}`}>
            {items.map((item) => (
              <ListingCard key={item.id} item={item} />
            ))}
          </div>

          {totalPages > 1 && (
            <nav className="pagination" aria-label="Sayfalar">
              <button type="button" className="page-btn" aria-label="Önceki sayfa" disabled={page === 1} onClick={() => onPage(page - 1)}>
                <Icon name="chevronDown" size={20} rotate={90} />
              </button>
              {pageList(page, totalPages).map((n, i) =>
                n === "gap" ? (
                  <span key={`g${i}`} className="page-gap">…</span>
                ) : (
                  <button
                    type="button"
                    key={n}
                    className={`page-btn${page === n ? " active" : ""}`}
                    aria-current={page === n ? "page" : undefined}
                    onClick={() => onPage(n)}
                  >
                    {n}
                  </button>
                ),
              )}
              <button type="button" className="page-btn" aria-label="Sonraki sayfa" disabled={page === totalPages} onClick={() => onPage(page + 1)}>
                <Icon name="chevronDown" size={20} rotate={-90} />
              </button>
            </nav>
          )}
        </>
      )}

      <TrustBar />
      <BlogSection />
    </section>
  );
}
