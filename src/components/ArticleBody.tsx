"use client";

import Link from "next/link";
import type { Post } from "@/content/posts";

function parts(text: string) {
  const tokens = text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g);
  return tokens.map((token, index) => {
    const bold = token.match(/^\*\*([^*]+)\*\*$/);
    if (bold) return <strong key={index}>{bold[1]}</strong>;
    const link = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) {
      const href = link[2];
      if (href.startsWith("/")) return <Link key={index} href={href}>{link[1]}</Link>;
      return <a key={index} href={href} target="_blank" rel="noreferrer">{link[1]}</a>;
    }
    return <span key={index}>{token}</span>;
  });
}

export default function ArticleBody({ post }: { post: Post }) {
  const blocks = post.body.trim().split(/\n\n+/);
  return (
    <article className="article">
      <p className="plans-kicker">{post.kind}</p>
      <h1>{post.title}</h1>
      <time>{post.date}</time>
      <img src="/hero/fikirtepe-hero.png" alt="" style={{ objectPosition: post.photo }} />
      <div className="article-body">
        {blocks.map((block, index) => {
          if (block.startsWith("## ")) return <h2 key={index}>{block.slice(3)}</h2>;
          return <p key={index}>{parts(block)}</p>;
        })}
      </div>
    </article>
  );
}
