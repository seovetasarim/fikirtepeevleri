"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import FilterSidebar from "./FilterSidebar";
import { ETAPS, listings } from "@/data/listings";
import { emptyFilters, filtersToQuery, matches, type Filters } from "@/lib/filters";

/** İlan detay sayfasındaki sol filtre: "Filtrele" anasayfadaki sonuçlara götürür. */
export default function DetailFilters() {
  const router = useRouter();
  const [draft, setDraft] = useState<Filters>(emptyFilters);

  const previewCount = useMemo(() => listings.filter((l) => matches(l, draft)).length, [draft]);
  const etapCounts = useMemo(() => {
    const c: Record<number, number> = {};
    for (const n of ETAPS) c[n] = 0;
    for (const l of listings) if (matches(l, draft, "etaps")) c[l.etap]++;
    return c;
  }, [draft]);

  const go = () => {
    const q = filtersToQuery(draft, "onerilen", 1);
    router.push(q ? `/?${q}` : "/");
  };

  return (
    <FilterSidebar
      draft={draft}
      setDraft={setDraft}
      previewCount={previewCount}
      etapCounts={etapCounts}
      dirty={JSON.stringify(draft) !== JSON.stringify(emptyFilters)}
      onApply={go}
      onClear={() => setDraft(emptyFilters)}
      onSave={() => {
        try {
          const KEY = "fe-kayitli-aramalar";
          const q = filtersToQuery(draft, "onerilen", 1);
          const list: string[] = JSON.parse(localStorage.getItem(KEY) || "[]");
          if (!list.includes(q)) list.unshift(q);
          localStorage.setItem(KEY, JSON.stringify(list.slice(0, 20)));
        } catch {}
      }}
    />
  );
}
