"use client";

import { useEffect, useState, type FormEvent } from "react";
import { faWhatsapp, faFacebookF, faXTwitter, faLinkedinIn } from "@fortawesome/free-brands-svg-icons";
import Icon from "./Icon";
import Brand from "./Brand";
import { BLOG_CATEGORIES, findPost } from "@/data/blog";
import { PopularPosts, BlogCategories, BlogNewsletter } from "./BlogSide";
import { ARTICLES, AUTHOR, readMinutes } from "@/data/blogArticles";
import { formatTL } from "@/data/listings";
import RichText from "./RichText";
import { avatarFor, avatarSrc, readMyAvatar } from "@/data/avatars";
import { slugify } from "@/data/blog";
import { countView, isLiked, toggleLike as toggleLikeDb, useBlogStats } from "@/lib/blogStats";
import { useAuth } from "@/lib/auth";
import { addDoc, collection, onSnapshot, query, where } from "firebase/firestore";
import { db } from "@/lib/firebase";

const SAVED_KEY = "fe-blog-kayitli";
type Comment = { id?: string; name: string; text: string; date: string; avatar?: number; createdAt?: number };

function readJSON<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeJSON(key: string, v: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(v));
  } catch {}
}

const today = () => new Date().toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" });

export default function BlogDetail({ slug }: { slug: string }) {
  const post = findPost(slug)!;
  const article = ARTICLES[post.id] ?? { intro: post.excerpt, sections: [] };
  const category = BLOG_CATEGORIES.find((c) => c.slug === post.category);
  const minutes = readMinutes(article);
  const stat = useBlogStats()(post.id);
  const { user: fbUser, profile } = useAuth();

  const [saved, setSaved] = useState(false);
  const [liked, setLiked] = useState(false);
  const [comments, setComments] = useState<Comment[]>([]);
  const [showComments, setShowComments] = useState(false);
  const [toast, setToast] = useState("");
  const user = fbUser ? profile?.name || profile?.person || fbUser.displayName || null : null;

  useEffect(() => {
    setSaved(readJSON<number[]>(SAVED_KEY, []).includes(post.id));
    setLiked(isLiked(post.id));
    countView(post.id);
    // yorumlar: Firestore "blogYorum" (herkese açık, yalnızca üyeler yazar)
    return onSnapshot(
      query(collection(db, "blogYorum"), where("postId", "==", post.id)),
      (snap) => {
        const list = snap.docs
          .map((d) => ({ id: d.id, ...(d.data() as Omit<Comment, "id">) }))
          .sort((a, b) => (a.createdAt ?? 0) - (b.createdAt ?? 0));
        setComments(list);
      },
      () => {},
    );
  }, [post.id]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 2200);
    return () => clearTimeout(t);
  }, [toast]);

  const toggleIn = (key: string, on: boolean) => {
    const list = readJSON<number[]>(key, []).filter((id) => id !== post.id);
    writeJSON(key, on ? [...list, post.id] : list);
  };

  const toggleSave = () => {
    toggleIn(SAVED_KEY, !saved);
    setToast(saved ? "Yazı kaydedilenlerden çıkarıldı." : "Yazı kaydedildi.");
    setSaved(!saved);
  };

  const [likeBusy, setLikeBusy] = useState(false);
  const toggleLike = async () => {
    if (likeBusy) return;
    setLikeBusy(true);
    try {
      setLiked(await toggleLikeDb(post.id));
    } catch {
      setToast("Beğeni kaydedilemedi. Lütfen tekrar deneyin.");
    } finally {
      setLikeBusy(false);
    }
  };

  const pageUrl = () => (typeof window === "undefined" ? "" : window.location.href);
  const share = (kind: "wa" | "fb" | "x" | "in") => {
    const u = encodeURIComponent(pageUrl());
    const t = encodeURIComponent(post.title);
    const href = {
      wa: `https://wa.me/?text=${t}%20${u}`,
      fb: `https://www.facebook.com/sharer/sharer.php?u=${u}`,
      x: `https://twitter.com/intent/tweet?text=${t}&url=${u}`,
      in: `https://www.linkedin.com/sharing/share-offsite/?url=${u}`,
    }[kind];
    window.open(href, "_blank", "noopener,noreferrer,width=640,height=560");
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(pageUrl());
      setToast("Bağlantı kopyalandı.");
    } catch {
      setToast("Bağlantı kopyalanamadı.");
    }
  };

  // yorum formu
  const cName = "";
  const [cText, setCText] = useState("");
  const [cErr, setCErr] = useState("");
  const sendComment = async (e: FormEvent) => {
    e.preventDefault();
    if (!fbUser) return setCErr("Yorum yazmak için giriş yapmalısınız.");
    const name = (user ?? cName).trim();
    if (name.length < 2) return setCErr("Lütfen adınızı yazın.");
    if (cText.trim().length < 3) return setCErr("Lütfen yorumunuzu yazın.");
    try {
      await addDoc(collection(db, "blogYorum"), {
        postId: post.id,
        uid: fbUser.uid,
        name: name.slice(0, 60),
        text: cText.trim().slice(0, 1000),
        date: today(),
        avatar: profile?.avatar ?? readMyAvatar() ?? null,
        createdAt: Date.now(),
      });
      setCText("");
      setCErr("");
      setToast("Yorumunuz yayınlandı.");
    } catch {
      setCErr("Yorumunuz gönderilemedi. Lütfen tekrar deneyin.");
    }
  };

  const openComments = () => {
    setShowComments(true);
    requestAnimationFrame(() => document.getElementById("yorumlar")?.scrollIntoView({ behavior: "smooth", block: "start" }));
  };

  return (
    <div className="bd-page">
      <section className="bd-hero">
        <div className="bd-hero-title">Emlak Blogu</div>
        <p>
          Gayrimenkul, yatırım, Fikirtepe ve İstanbul emlak piyasası hakkında
          <br />
          uzman içerikler, rehberler ve güncel haberler
        </p>
        <img src="/detail/sim-swoosh.png" alt="" className="bd-swoosh" />
      </section>

      <div className="container bd-wrap">
        <nav className="bd-crumbs" aria-label="Sayfa yolu">
          <a href="/" aria-label="Ana sayfa">
            <Icon name="home" size={17} className="gold-icon" />
          </a>
          <a href="/blog">Blog</a>
          <span aria-hidden="true">›</span>
          <a href={`/blog?kategori=${post.category}`}>{category?.name}</a>
          <span aria-hidden="true">›</span>
          <span className="cur">{post.title}</span>
        </nav>

        <div className="bd-grid">
          <article className="bd-main">
            <span className="bd-cat">{category?.name}</span>
            <h1 className="bd-title">{post.title}</h1>
            <p className="bd-lead">{post.excerpt}</p>

            <div className="bd-meta">
              <span className="bd-author">
                <img src={AUTHOR.avatar} alt="" />
                <span>
                  <strong>{AUTHOR.name}</strong>
                  <small>{AUTHOR.title}</small>
                </span>
              </span>
              <span className="bd-mi">
                <Icon name="calendar" size={20} className="gold-icon" />
                {post.date}
              </span>
              <span className="bd-mi">
                <Icon name="eye" size={21} className="gold-icon" />
                {formatTL(stat.views)} Görüntülenme
              </span>
              <span className="bd-mi">
                <Icon name="clock" size={20} className="gold-icon" />
                {minutes} Dakika Okuma
              </span>
              <button
                type="button"
                className={`bd-save${saved ? " on" : ""}`}
                aria-pressed={saved}
                aria-label={saved ? "Kaydedilenlerden çıkar" : "Yazıyı kaydet"}
                onClick={toggleSave}
              >
                <Icon name="bookmark" size={22} />
              </button>
            </div>

            <img
              src={article.cover ?? post.image}
              alt={post.title}
              className="bd-cover"
              fetchPriority="high"
            />

            {article.long ? (
              <>
                <RichText text={article.intro} className="bd-prose bd-intro" />

                <nav className="bd-toc" aria-label="İçindekiler">
                  <strong>
                    <Icon name="listBullets" size={20} className="gold-icon" />
                    İçindekiler
                  </strong>
                  <ol>
                    {article.sections.map((s) => (
                      <li key={s.title}>
                        <a href={`#${slugify(s.title)}`}>{s.title.replace(/^\d+\.\s+/, "")}</a>
                      </li>
                    ))}
                    {article.faq && article.faq.length > 0 && (
                      <li>
                        <a href="#sikca-sorulan-sorular">Sıkça Sorulan Sorular</a>
                      </li>
                    )}
                  </ol>
                </nav>

                {article.sections.map((s) => (
                  <section key={s.title} id={slugify(s.title)} className="bd-sec">
                    <h2>{s.title}</h2>
                    {s.image && (
                      <figure className="bd-fig">
                        <img src={s.image} alt={`${s.title} – ${post.title}`} loading="lazy" />
                      </figure>
                    )}
                    <RichText text={s.text} className="bd-prose" />
                  </section>
                ))}

                {article.faq && article.faq.length > 0 && (
                  <section id="sikca-sorulan-sorular" className="bd-sec bd-faq">
                    <h2>Sıkça Sorulan Sorular</h2>
                    {article.faq.map((f, i) => (
                      <details key={f.q} open={i === 0}>
                        <summary>
                          <span>{f.q}</span>
                          <Icon name="chevronDown" size={18} className="gold-icon" />
                        </summary>
                        <p>{f.a}</p>
                      </details>
                    ))}
                  </section>
                )}
              </>
            ) : (
              <>
                <p className="bd-text">{article.intro}</p>

                {article.sections.length > 0 && (
                  <ol className="bd-sections">
                    {article.sections.map((s, i) => (
                      <li key={s.title} className={s.image ? "has-img" : ""}>
                        <div>
                          <h3>
                            <span className="bd-num">{i + 1}</span>
                            {s.title}
                          </h3>
                          <p>{s.text}</p>
                        </div>
                        {s.image && <img src={s.image} alt="" loading="lazy" />}
                      </li>
                    ))}
                  </ol>
                )}

                {article.outro && <p className="bd-text">{article.outro}</p>}
              </>
            )}

            <footer className="bd-actions">
              <div className="bd-share">
                <strong>Bu Yazıyı Paylaş</strong>
                <button type="button" className="bd-sb wa" aria-label="WhatsApp ile paylaş" onClick={() => share("wa")}>
                  <Brand icon={faWhatsapp} />
                </button>
                <button type="button" className="bd-sb fb" aria-label="Facebook’ta paylaş" onClick={() => share("fb")}>
                  <Brand icon={faFacebookF} />
                </button>
                <button type="button" className="bd-sb x" aria-label="X’te paylaş" onClick={() => share("x")}>
                  <Brand icon={faXTwitter} />
                </button>
                <button type="button" className="bd-sb in" aria-label="LinkedIn’de paylaş" onClick={() => share("in")}>
                  <Brand icon={faLinkedinIn} />
                </button>
                <button type="button" className="bd-sb ln" aria-label="Bağlantıyı kopyala" onClick={copyLink}>
                  <Icon name="link" size={19} />
                </button>
              </div>
              <div className="bd-react">
                <button type="button" className={`bd-pill${liked ? " on" : ""}`} aria-pressed={liked} onClick={toggleLike} disabled={likeBusy}>
                  <Icon name="thumbsUp" size={21} />
                  Beğen ({formatTL(stat.likes)})
                </button>
                <button type="button" className="bd-pill" onClick={openComments}>
                  <Icon name="comment" size={21} />
                  Yorum Yap ({comments.length})
                </button>
              </div>
            </footer>

            {showComments && (
              <section id="yorumlar" className="bd-comments">
                <h3>Yorumlar</h3>
                {comments.length === 0 ? (
                  <p className="bd-empty">Henüz yorum yok. İlk yorumu siz yazın.</p>
                ) : (
                  <ul>
                    {comments.map((c, i) => (
                      <li key={c.id ?? i}>
                        <img src={c.avatar ? avatarSrc(c.avatar) : avatarFor(c.name).src} alt="" className="bd-cav-img" />
                        <div>
                          <strong>{c.name}</strong>
                          <small>{c.date}</small>
                          <p>{c.text}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
                {!fbUser ? (
                  <p className="bd-empty">
                    Yorum yazmak için <a href="/giris">giriş yapın</a> ya da <a href="/kayit">üye olun</a>.
                  </p>
                ) : (
                <form onSubmit={sendComment} noValidate>
                  <textarea value={cText} onChange={(e) => setCText(e.target.value)} placeholder="Yorumunuzu yazın…" aria-label="Yorumunuz" rows={3} maxLength={1000} />
                  {cErr && <p className="bd-err">{cErr}</p>}
                  <button type="submit" className="bd-pill gold">
                    Yorumu Gönder <Icon name="arrowRight" size={20} />
                  </button>
                </form>
                )}
              </section>
            )}
          </article>

          <aside className="bd-side">
            <section className="bd-box">
              <h3>Yazar Hakkında</h3>
              <div className="bd-au">
                <img src={AUTHOR.avatar} alt="" />
                <span>
                  <strong>
                    {AUTHOR.name}
                    <img src="/blog/detay/verified.png" alt="Onaylı yazar" className="bd-ver" />
                  </strong>
                  <small>{AUTHOR.title}</small>
                </span>
              </div>
              <p className="bd-bio">{AUTHOR.bio}</p>
              <a href="/blog" className="bd-pill wide">
                Tüm Yazılarını Gör <Icon name="arrowRight" size={20} />
              </a>
            </section>

            <PopularPosts exclude={post.id} />
            <BlogCategories active={post.category} folder />
            <BlogNewsletter />
          </aside>
        </div>
      </div>

      {toast && (
        <div className="bd-toast" role="status">
          {toast}
        </div>
      )}
    </div>
  );
}
