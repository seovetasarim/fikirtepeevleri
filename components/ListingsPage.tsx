"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import FilterSidebar from "./FilterSidebar";
import Icon from "./Icon";
import ListingsArea from "./ListingsArea";
import { ETAPS, PAGE_SIZE, listings } from "@/data/listings";
import {
  activeCount,
  applyFilters,
  emptyFilters,
  filtersToQuery,
  matches,
  queryToState,
  sortListings,
  type Filters,
  type SortValue,
} from "@/lib/filters";

const SAVED_KEY = "fe-kayitli-aramalar";

export default function ListingsPage() {
  const [applied, setApplied] = useState<Filters>(emptyFilters);
  const [draft, setDraft] = useState<Filters>(emptyFilters);
  const [sort, setSort] = useState<SortValue>("onerilen");
  const [page, setPage] = useState(1);
  const [toast, setToast] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  const [sheet, setSheet] = useState(false);
  // mobil alt menüdeki "İlan Ara" filtre sayfasını açar (ana sayfada olay, başka sayfadan ?ara=1 ile)
  useEffect(() => {
    const open = () => setSheet(true);
    window.addEventListener("fe-ilan-ara", open);
    if (new URLSearchParams(window.location.search).get("ara") === "1") setSheet(true);
    return () => window.removeEventListener("fe-ilan-ara", open);
  }, []);
  useEffect(() => {
    if (!sheet) return;
    const o = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const k = (e: KeyboardEvent) => e.key === "Escape" && setSheet(false);
    document.addEventListener("keydown", k);
    return () => {
      document.body.style.overflow = o;
      document.removeEventListener("keydown", k);
    };
  }, [sheet]);
  const topRef = useRef<HTMLDivElement>(null);

  // Linkteki aramayı yükle (ör. ?rooms=2%2B1&etaps=2)
  useEffect(() => {
    const s = queryToState(window.location.search);
    setApplied(s.filters);
    setDraft(s.filters);
    setSort(s.sort);
    setPage(s.page);
    setReady(true);
  }, []);

  // Uygulanan aramayı adres çubuğuna yaz (paylaşılabilir link, geri tuşu bozulmaz)
  useEffect(() => {
    if (!ready) return;
    const q = filtersToQuery(applied, sort, page);
    const url = window.location.pathname + (q ? `?${q}` : "");
    if (url !== window.location.pathname + window.location.search) window.history.replaceState(null, "", url);
  }, [applied, sort, page, ready]);

  const results = useMemo(() => sortListings(applyFilters(listings, applied), sort), [applied, sort]);
  const totalPages = Math.max(1, Math.ceil(results.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageItems = results.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const previewCount = useMemo(() => listings.filter((l) => matches(l, draft)).length, [draft]);
  const etapCounts = useMemo(() => {
    const c: Record<number, number> = {};
    for (const n of ETAPS) c[n] = 0;
    for (const l of listings) if (matches(l, draft, "etaps")) c[l.etap]++;
    return c;
  }, [draft]);
  const dirty = JSON.stringify(draft) !== JSON.stringify(applied);

  const scrollToTop = () => {
    const el = topRef.current;
    if (el && el.getBoundingClientRect().top < 0) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2600);
  }, []);

  const apply = () => {
    setSheet(false);
    setApplied(draft);
    setPage(1);
    scrollToTop();
  };

  const clearAll = () => {
    setDraft(emptyFilters);
    setApplied(emptyFilters);
    setPage(1);
  };

  const saveSearch = () => {
    const q = filtersToQuery(draft, sort, 1);
    try {
      const list: string[] = JSON.parse(localStorage.getItem(SAVED_KEY) || "[]");
      if (!list.includes(q)) list.unshift(q);
      localStorage.setItem(SAVED_KEY, JSON.stringify(list.slice(0, 20)));
      showToast("Aramanız kaydedildi");
    } catch {
      showToast("Arama kaydedilemedi");
    }
  };

  const goPage = (p: number) => {
    setPage(p);
    scrollToTop();
  };

  return (
    <main className="container layout" ref={topRef}>
      {sheet && <div className="mf-backdrop" onClick={() => setSheet(false)} aria-hidden="true" />}
      <div id="ilan-filtreleri" className={`mf-sheet${sheet ? " open" : ""}`}>
        <button type="button" className="mf-close" onClick={() => setSheet(false)} aria-label="Filtreleri kapat">
          <Icon name="ckClose" size={16} />
        </button>
      <FilterSidebar
        draft={draft}
        setDraft={setDraft}
        previewCount={previewCount}
        etapCounts={etapCounts}
        dirty={dirty}
        onApply={apply}
        onClear={clearAll}
        onSave={saveSearch}
      />
      </div>
      <ListingsArea
        items={pageItems}
        total={results.length}
        sort={sort}
        onSort={(s) => {
          setSort(s);
          setPage(1);
        }}
        page={safePage}
        totalPages={totalPages}
        onPage={goPage}
        onClearAll={clearAll}
        hasFilters={JSON.stringify(applied) !== JSON.stringify(emptyFilters)}
      />
      {toast && (
        <div className="toast" role="status">
          <span className="toast-dot" />
          {toast}
        </div>
      )}
    </main>
  );
}
