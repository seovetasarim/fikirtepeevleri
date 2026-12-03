"use client";

import { useMemo, useState, type FormEvent } from "react";
import { useBlogStats } from "@/lib/blogStats";
import Icon from "./Icon";
import { BLOG_CATEGORIES, BLOG_POSTS } from "@/data/blog";
import { formatTL } from "@/data/listings";
import { isEmail } from "@/lib/session";

const NEWS_KEY = "fe-blog-bulten";

export const CAT_ICONS: Record<string, string> = {
  "fikirtepe-rehberi": "/blog/liste/cat-pin.png",
  "emlak-yatirimi": "/blog/liste/cat-chart.png",
  "konut-kredisi": "/blog/liste/cat-coins.png",
  "kira-piyasasi": "/blog/liste/cat-key.png",
  "tapu-hukuk": "/blog/liste/cat-scales.png",
  dekorasyon: "/blog/liste/cat-sofa.png",
};

export function PopularPosts({ exclude }: { exclude?: number }) {
  const stat = useBlogStats();
  // en çok okunan (gerçek görüntülenme); eşitlikte en yeni yazı önce
  const popular = BLOG_POSTS.filter((p) => p.id !== exclude)
    .sort((a, b) => stat(b.id).views - stat(a.id).views || b.id - a.id)
    .slice(0, 3);
  return (
    <section className="bd-box">
      <h3>Popüler Yazılar</h3>
      <ul className="bd-pop">
        {popular.map((p) => (
          <li key={p.id}>
            <a href={p.href}>
              <img src={p.image} alt="" loading="lazy" />
              <span>
                <strong>{p.title}</strong>
                <small>
                  <Icon name="eye" size={16} className="gold-icon" />
                  {formatTL(stat(p.id).views)}
                </small>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** active: seçili kategori; onPick verilirse sayfa içinde filtreler, yoksa /blog?kategori= adresine gider */
export function BlogCategories({ active, onPick, folder }: { active?: string; onPick?: (slug: string) => void; folder?: boolean }) {
  const counts = useMemo(() => {
    const c: Record<string, number> = {};
    for (const p of BLOG_POSTS) c[p.category] = (c[p.category] ?? 0) + 1;
    return c;
  }, []);
  return (
    <section className="bd-box">
      <h3>Kategoriler</h3>
      <ul className="bd-cats">
        {BLOG_CATEGORIES.map((c) => (
          <li key={c.slug}>
            <a
              href={`/blog?kategori=${c.slug}`}
              className={c.slug === active ? "on" : ""}
              aria-current={c.slug === active ? "true" : undefined}
              onClick={(e) => {
                if (!onPick) return;
                e.preventDefault();
                onPick(c.slug === active ? "" : c.slug);
              }}
            >
              {folder ? <Icon name="folder" size={18} className="gold-icon" /> : <img src={CAT_ICONS[c.slug]} alt="" className="bd-cat-ic" />}
              <span>{c.name}</span>
              <small>({counts[c.slug] ?? 0})</small>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function BlogNewsletter() {
  const [mail, setMail] = useState("");
  const [news, setNews] = useState<"" | "ok" | "err">("");
  const subscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!isEmail(mail)) return setNews("err");
    try {
      const list = JSON.parse(localStorage.getItem(NEWS_KEY) ?? "[]") as string[];
      if (!list.includes(mail.trim())) localStorage.setItem(NEWS_KEY, JSON.stringify([...list, mail.trim()]));
    } catch {}
    setNews("ok");
    setMail("");
  };
  return (
    <section className="bd-news">
      <div className="bd-news-head">
        <img src="/blog/detay/envelope.png" alt="" />
        <h3>Yeni Yazılardan Haberdar Olun</h3>
      </div>
      <p>Emlak dünyasındaki güncel içerikler, analizler ve fırsatlar e-posta kutunuzda.</p>
      <form onSubmit={subscribe} noValidate>
        <input
          type="email"
          value={mail}
          onChange={(e) => {
            setMail(e.target.value);
            setNews("");
          }}
          placeholder="E-posta adresiniz"
          aria-label="E-posta adresiniz"
        />
        <button type="submit" aria-label="Abone ol">
          <Icon name="send" size={20} />
        </button>
      </form>
      {news && <p className={`bd-news-msg ${news}`}>{news === "ok" ? "Teşekkürler, aboneliğiniz alındı." : "Lütfen geçerli bir e-posta adresi yazın."}</p>}
    </section>
  );
}
