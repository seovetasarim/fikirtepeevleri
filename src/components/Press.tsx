"use client";

import Link from "next/link";
import { useMemo, useState, type CSSProperties } from "react";
import { posts, type PostKind } from "@/content/posts";

const tabs: Array<"Tümü" | PostKind> = [
  "Tümü",
  "Yazılı Basın",
  "Görsel Basın",
  "Dijital Basın",
];

export default function Press() {
  const [tab, setTab] = useState<(typeof tabs)[number]>("Yazılı Basın");
  const [page, setPage] = useState(0);

  const visible = useMemo(
    () => posts.filter((post) => tab === "Tümü" || post.kind === tab),
    [tab],
  );
  const maxPage = Math.max(visible.length - 3, 0);
  const start = Math.min(page, maxPage);

  function choose(next: (typeof tabs)[number]) {
    setTab(next);
    setPage(0);
  }

  return (
    <section className="press" id="medya" aria-labelledby="press-title">
      <div className="press-side">
        <p>Medya</p>
        <h2 id="press-title">Fikirtepe Haberleri</h2>
        <ul>
          {tabs.slice(1).map((item) => (
            <li key={item}>
              <button
                type="button"
                className={tab === item ? "is-active" : undefined}
                onClick={() => choose(item)}
              >
                {item}
              </button>
            </li>
          ))}
        </ul>
        <button type="button" className="press-all" onClick={() => choose("Tümü")}>
          Tümünü Gör <span aria-hidden>›</span>
        </button>
      </div>

      <div className="press-main">
        {visible.length === 0 ? (
          <p className="press-empty">Bu başlıkta henüz kayıt yok.</p>
        ) : (
          <div className="press-viewport">
            <ul className="press-track" style={{ "--press-i": start } as CSSProperties}>
              {visible.map((post) => (
                <li key={post.slug}>
                  <img
                    src="/hero/fikirtepe-hero.png"
                    alt=""
                    style={{ objectPosition: post.photo }}
                  />
                  <div>
                    <h3>{post.title}</h3>
                    <p>{post.excerpt}</p>
                  </div>
                  <footer>
                    <time>{post.date}</time>
                    <Link href={`/blog/${post.slug}`}>Daha Fazlası</Link>
                  </footer>
                </li>
              ))}
            </ul>
          </div>
        )}
        {maxPage > 0 ? (
          <div className="press-nav" role="tablist" aria-label="Haber sayfaları">
            {Array.from({ length: maxPage + 1 }, (_, index) => (
              <button
                key={index}
                type="button"
                className={index === start ? "is-on" : undefined}
                aria-label={`${index + 1}. haber grubu`}
                onClick={() => setPage(index)}
              />
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
