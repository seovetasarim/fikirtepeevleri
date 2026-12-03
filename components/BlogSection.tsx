"use client";

import { useMemo, useState } from "react";
import { useBlogStats } from "@/lib/blogStats";
import Icon, { type IconName } from "./Icon";
import { BLOG_CATEGORIES, BLOG_POSTS, type BlogPost } from "@/data/blog";
import { formatTL } from "@/data/listings";

const catName = (slug: string) => BLOG_CATEGORIES.find((c) => c.slug === slug)?.name ?? "";

const catIcon: Record<string, IconName> = {
  tumu: "svcLayers",
  "fikirtepe-rehberi": "projects",
  "emlak-yatirimi": "barChart",
  "konut-kredisi": "svcCoins",
  "kira-piyasasi": "key2",
  "tapu-hukuk": "svcScales",
  dekorasyon: "sofa",
};

function Meta({ post }: { post: BlogPost }) {
  const views = useBlogStats()(post.id).views;
  return (
    <span className="bmeta">
      <span>
        <Icon name="calendar" size={14} className="gold-icon" />
        {post.date}
      </span>
      <span>
        <Icon name="eye" size={15} className="gold-icon" />
        {formatTL(views)}
      </span>
    </span>
  );
}

function GoButton() {
  return (
    <span className="bgo" aria-hidden="true">
      <Icon name="svcArrow" size={16} />
    </span>
  );
}

function FeaturedCard({ post }: { post: BlogPost }) {
  return (
    <a href={post.href} className="bcard bfeatured">
      <span className="bcard-photo">
        <img src={post.image} alt="" />
      </span>
      <span className="bfeatured-shade" aria-hidden="true" />
      <span className="bfeatured-body">
        <span className="btag">{catName(post.category)}</span>
        <strong className="btitle lg">{post.title}</strong>
        <span className="bexcerpt">{post.excerpt}</span>
        <span className="bfoot">
          <Meta post={post} />
          <GoButton />
        </span>
      </span>
    </a>
  );
}

function SmallCard({ post }: { post: BlogPost }) {
  return (
    <a href={post.href} className="bcard bsmall">
      <span className="bcard-photo">
        <img src={post.image} alt="" loading="lazy" />
        <span className="btag on-photo">{catName(post.category)}</span>
      </span>
      <span className="bsmall-body">
        <strong className="btitle">{post.title}</strong>
        <span className="bfoot">
          <Meta post={post} />
          <GoButton />
        </span>
      </span>
    </a>
  );
}

export default function BlogSection() {
  const [active, setActive] = useState<string>("tumu");

  const counts = useMemo(() => {
    const c: Record<string, number> = { tumu: BLOG_POSTS.length };
    for (const p of BLOG_POSTS) c[p.category] = (c[p.category] ?? 0) + 1;
    return c;
  }, []);

  const posts = useMemo(
    () => (active === "tumu" ? BLOG_POSTS : BLOG_POSTS.filter((p) => p.category === active)).slice(0, 5),
    [active],
  );
  const [featured, ...rest] = posts;
  const cats = [{ slug: "tumu", name: "Tümü" }, ...BLOG_CATEGORIES];

  return (
    <section id="blog" className="blog" aria-labelledby="blog-title">
      <aside className="bside">
        <div className="bside-head">
          <Icon name="svcLayers" size={26} className="gold-icon" />
          <h2>Blog Kategorileri</h2>
        </div>

        <ul className="bcats">
          {cats.map((c) => (
            <li key={c.slug}>
              <button
                type="button"
                className={`bcat${active === c.slug ? " active" : ""}`}
                aria-pressed={active === c.slug}
                onClick={() => setActive(c.slug)}
              >
                <Icon name={catIcon[c.slug]} className="gold-icon bcat-icon" />
                <span className="bcat-name">{c.name}</span>
                <em>{counts[c.slug] ?? 0}</em>
              </button>
            </li>
          ))}
        </ul>

        <a href="#" className="bcard bpromo">
          <span className="bcard-photo">
            <img src="/blog/bolge.jpg" alt="" />
          </span>
          <span className="bfeatured-shade" aria-hidden="true" />
          <span className="bpromo-body">
            <strong>
              Fikirtepe <span className="gold-text">Bölge Rehberi</span>
            </strong>
            <small>Projeler, ulaşım, yatırım ve daha fazlası…</small>
            <span className="btag btn-like">
              Rehberi İncele <Icon name="chevronThin" size={11} rotate={-90} />
            </span>
          </span>
        </a>
      </aside>

      <div className="bmain">
        <header className="bhero">
          <span className="bhero-sky" aria-hidden="true" />
          <div className="bhero-text">
            <span className="bkicker">
              <Icon name="svcLayers" size={18} className="gold-icon" />
              BLOG
            </span>
            <h2 id="blog-title">
              Emlak <span className="gold-text">Rehberi</span>
            </h2>
            <p>Gayrimenkul, yatırım, kira ve Fikirtepe ile ilgili güncel yazılar, rehberler ve uzman içerikleri.</p>
          </div>
          <a href="#" className="nbtn bhero-btn">
            <Icon name="article" className="gold-icon nbtn-icon" />
            <span className="nbtn-sep" aria-hidden="true" />
            <span className="nbtn-label">Tüm Blog Yazıları</span>
          </a>
        </header>

        {featured && (
          <div className={`bgrid count-${rest.length}`} key={active}>
            <FeaturedCard post={featured} />
            {rest.map((p) => (
              <SmallCard key={p.id} post={p} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
