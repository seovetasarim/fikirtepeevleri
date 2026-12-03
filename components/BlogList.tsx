"use client";

import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { useBlogStats } from "@/lib/blogStats";
import Icon from "./Icon";
import { BLOG_CATEGORIES, BLOG_POSTS } from "@/data/blog";
import { formatTL } from "@/data/listings";
import { PopularPosts, BlogCategories, BlogNewsletter } from "./BlogSide";

const PER_PAGE = 6;

type Sort = "yeni" | "eski" | "okunan";
const SORTS: { id: Sort; label: string }[] = [
  { id: "yeni", label: "En Yeni" },
  { id: "eski", label: "En Eski" },
  { id: "okunan", label: "En Çok Okunan" },
];

const MONTHS = ["ocak", "şubat", "mart", "nisan", "mayıs", "haziran", "temmuz", "ağustos", "eylül", "ekim", "kasım", "aralık"];
const dateValue = (d: string) => {
  const [day, month, year] = d.toLocaleLowerCase("tr").split(" ");
  return Number(year) * 10000 + (MONTHS.indexOf(month) + 1) * 100 + Number(day);
};

const norm = (s: string) => s.toLocaleLowerCase("tr");
const catName = (slug: string) => BLOG_CATEGORIES.find((c) => c.slug === slug)?.name ?? "";

export default function BlogList() {
  const [cat, setCat] = useState("");
  const [sort, setSort] = useState<Sort>("yeni");
  const [q, setQ] = useState("");
  const [draft, setDraft] = useState("");
  const [page, setPage] = useState(1);
  const [sortOpen, setSortOpen] = useState(false);
  const ready = useRef(false);
  const topRef = useRef<HTMLDivElement>(null);
  const sortRef = useRef<HTMLDivElement>(null);

  // adres çubuğundan ilk durum
  useEffect(() => {
    const sp = new URLSearchParams(window.location.search);
    const k = sp.get("kategori") ?? "";
    if (BLOG_CATEGORIES.some((c) => c.slug === k)) setCat(k);
    const s = sp.get("sirala") as Sort | null;
    if (s && SORTS.some((x) => x.id === s)) setSort(s);
    const a = sp.get("ara") ?? "";
    setQ(a);
    setDraft(a);
    const n = Number(sp.get("sayfa"));
    if (n > 1) setPage(n);
    ready.current = true;
  }, []);

  // durum -> adres çubuğu
  useEffect(() => {
    if (!ready.current) return;
    const sp = new URLSearchParams();
    if (cat) sp.set("kategori", cat);
    if (sort !== "yeni") sp.set("sirala", sort);
    if (q) sp.set("ara", q);
    if (page > 1) sp.set("sayfa", String(page));
    const qs = sp.toString();
    window.history.replaceState(null, "", qs ? `/blog?${qs}` : "/blog");
  }, [cat, sort, q, page]);

  useEffect(() => {
    if (!sortOpen) return;
    const close = (e: MouseEvent) => !sortRef.current?.contains(e.target as Node) && setSortOpen(false);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setSortOpen(false);
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", esc);
    };
  }, [sortOpen]);

  const stat = useBlogStats();
  const list = useMemo(() => {
    const term = norm(q.trim());
    const out = BLOG_POSTS.filter(
      (p) => (!cat || p.category === cat) && (!term || norm(p.title).includes(term) || norm(p.excerpt).includes(term) || norm(catName(p.category)).includes(term)),
    );
    if (sort === "okunan") out.sort((a, b) => stat(b.id).views - stat(a.id).views || b.id - a.id);
    else out.sort((a, b) => (sort === "yeni" ? 1 : -1) * (dateValue(b.date) - dateValue(a.date)));
    return out;
  }, [cat, sort, q, stat]);

  const pages = Math.max(1, Math.ceil(list.length / PER_PAGE));
  const cur = Math.min(page, pages);
  const shown = list.slice((cur - 1) * PER_PAGE, cur * PER_PAGE);

  const go = (n: number) => {
    setPage(n);
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const search = (e: FormEvent) => {
    e.preventDefault();
    setQ(draft.trim());
    setPage(1);
  };

  // 1 2 3 4 5 … 12
  const nums = useMemo(() => {
    if (pages <= 7) return Array.from({ length: pages }, (_, i) => i + 1);
    const set = new Set([1, pages, cur - 1, cur, cur + 1]);
    if (cur <= 3) [2, 3, 4, 5].forEach((n) => set.add(n));
    if (cur >= pages - 2) [pages - 4, pages - 3, pages - 2, pages - 1].forEach((n) => set.add(n));
    const arr = [...set].filter((n) => n >= 1 && n <= pages).sort((a, b) => a - b);
    const out: (number | "…")[] = [];
    arr.forEach((n, i) => {
      if (i && n - arr[i - 1] > 1) out.push("…");
      out.push(n);
    });
    return out;
  }, [pages, cur]);

  return (
    <div className="bd-page bl-page">
      <section className="bd-hero">
        <h1 className="bd-hero-title">Emlak Blogu</h1>
        <p>
          Gayrimenkul dünyasından güncel içerikler, analizler,
          <br />
          uzman görüşleri ve yatırım rehberleri.
        </p>
        <img src="/detail/sim-swoosh.png" alt="" className="bd-swoosh" />
      </section>

      <div className="container bd-wrap">
        <nav className="bd-crumbs" aria-label="Sayfa yolu">
          <a href="/">
            <Icon name="homeFilled" size={17} className="gold-icon" />
            <span className="bl-home">Ana Sayfa</span>
          </a>
          <span aria-hidden="true">›</span>
          <span className="cur">Blog</span>
        </nav>

        <div className="bd-grid">
          <div className="bl-main" ref={topRef}>
            <div className="bl-head">
              <h2>
                {cat ? catName(cat) : "Tüm Blog Yazıları"}
                {q && <small> · “{q}” için {list.length} sonuç</small>}
              </h2>
              <div className="bl-sort" ref={sortRef}>
                <span id="bl-sort-l">Sıralama:</span>
                <button
                  type="button"
                  className="bl-sort-btn"
                  aria-haspopup="listbox"
                  aria-expanded={sortOpen}
                  aria-labelledby="bl-sort-l"
                  onClick={() => setSortOpen((o) => !o)}
                >
                  {SORTS.find((s) => s.id === sort)?.label}
                  <Icon name="chevronDown" size={16} />
                </button>
                {sortOpen && (
                  <ul className="bl-sort-menu" role="listbox" aria-labelledby="bl-sort-l">
                    {SORTS.map((s) => (
                      <li key={s.id} role="option" aria-selected={s.id === sort}>
                        <button
                          type="button"
                          onClick={() => {
                            setSort(s.id);
                            setPage(1);
                            setSortOpen(false);
                          }}
                        >
                          {s.label}
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            {(cat || q) && (
              <div className="bl-active">
                {cat && (
                  <button type="button" onClick={() => (setCat(""), setPage(1))}>
                    {catName(cat)} <span aria-hidden="true">×</span>
                  </button>
                )}
                {q && (
                  <button type="button" onClick={() => (setQ(""), setDraft(""), setPage(1))}>
                    “{q}” <span aria-hidden="true">×</span>
                  </button>
                )}
              </div>
            )}

            {shown.length === 0 ? (
              <div className="bl-empty">
                <Icon name="search" size={34} className="gold-icon" />
                <strong>Aradığınız kriterlere uygun yazı bulunamadı.</strong>
                <button type="button" className="bd-pill" onClick={() => (setCat(""), setQ(""), setDraft(""), setPage(1))}>
                  Tüm Yazıları Göster
                </button>
              </div>
            ) : (
              <ul className="bl-grid">
                {shown.map((p) => (
                  <li key={p.id} className="bl-card">
                    <a href={p.href} className="bl-photo" tabIndex={-1} aria-hidden="true">
                      <img src={p.image} alt="" loading="lazy" />
                      <span className="bd-cat bl-tag">{catName(p.category)}</span>
                    </a>
                    <div className="bl-body">
                      <div className="bl-meta">
                        <span>
                          <Icon name="calendar" size={16} />
                          {p.date}
                        </span>
                        <span>
                          <Icon name="eye" size={18} className="gold-icon" />
                          {formatTL(stat(p.id).views)}
                        </span>
                      </div>
                      <h3>
                        <a href={p.href}>{p.title}</a>
                      </h3>
                      <p>{p.excerpt}</p>
                      <a href={p.href} className="bd-pill bl-more">
                        Devamını Oku <Icon name="arrowRight" size={18} />
                      </a>
                    </div>
                  </li>
                ))}
              </ul>
            )}

            {pages > 1 && (
              <nav className="bl-pager" aria-label="Sayfalar">
                <button type="button" className="bl-pg" aria-label="Önceki sayfa" disabled={cur === 1} onClick={() => go(cur - 1)}>
                  <Icon name="chevronThin" size={18} rotate={90} />
                </button>
                {nums.map((n, i) =>
                  n === "…" ? (
                    <span key={`d${i}`} className="bl-dots">
                      …
                    </span>
                  ) : (
                    <button key={n} type="button" className={`bl-pg${n === cur ? " on" : ""}`} aria-current={n === cur ? "page" : undefined} onClick={() => go(n)}>
                      {n}
                    </button>
                  ),
                )}
                <button type="button" className="bl-pg" aria-label="Sonraki sayfa" disabled={cur === pages} onClick={() => go(cur + 1)}>
                  <Icon name="chevronThin" size={18} rotate={-90} />
                </button>
              </nav>
            )}
          </div>

          <aside className="bd-side">
            <form className="bl-search" role="search" onSubmit={search}>
              <input value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Blog’da ara..." aria-label="Blog’da ara" />
              <button type="submit" aria-label="Ara">
                <Icon name="search" size={21} />
              </button>
            </form>
            <BlogCategories
              active={cat}
              onPick={(s) => {
                setCat(s);
                setPage(1);
              }}
            />
            <PopularPosts />
            <BlogNewsletter />
          </aside>
        </div>
      </div>
    </div>
  );
}
