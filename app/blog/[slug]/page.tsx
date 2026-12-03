import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BlogDetail from "@/components/BlogDetail";
import { BLOG_CATEGORIES, BLOG_POSTS, findPost } from "@/data/blog";
import { ARTICLES, AUTHOR, wordCount } from "@/data/blogArticles";
import { SITE_URL } from "@/lib/slug";

type Props = { params: Promise<{ slug: string }> };

const MONTHS = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];
/** "2 Aralık 2026" → "2026-12-02" */
const isoDate = (d: string) => {
  const [day, mon, year] = d.split(" ");
  const m = MONTHS.indexOf(mon) + 1;
  return m > 0 ? `${year}-${String(m).padStart(2, "0")}-${day.padStart(2, "0")}` : undefined;
};

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = findPost((await params).slug);
  if (!post) return { title: "Yazı bulunamadı | Fikirtepe Evleri", robots: { index: false } };
  const a = ARTICLES[post.id];
  const cover = a?.cover ?? post.image;
  return {
    title: `${post.title} | Fikirtepe Evleri Blog`,
    description: post.excerpt,
    alternates: { canonical: post.href },
    robots: { index: true, follow: true, "max-image-preview": "large" },
    openGraph: {
      type: "article",
      locale: "tr_TR",
      siteName: "Fikirtepe Evleri",
      url: post.href,
      title: post.title,
      description: post.excerpt,
      publishedTime: isoDate(post.date),
      authors: [AUTHOR.name],
      section: BLOG_CATEGORIES.find((c) => c.slug === post.category)?.name,
      images: [{ url: cover, width: 1536, height: 1024, alt: post.title }],
    },
    twitter: { card: "summary_large_image", title: post.title, description: post.excerpt, images: [cover] },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const post = findPost((await params).slug);
  if (!post) notFound();
  const a = ARTICLES[post.id];
  const url = SITE_URL + post.href;
  const category = BLOG_CATEGORIES.find((c) => c.slug === post.category);

  const ld: object[] = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      "@id": url + "#yazi",
      mainEntityOfPage: url,
      headline: post.title,
      description: post.excerpt,
      image: [SITE_URL + (a?.cover ?? post.image)],
      datePublished: isoDate(post.date),
      dateModified: isoDate(post.date),
      inLanguage: "tr-TR",
      articleSection: category?.name,
      ...(a ? { wordCount: wordCount(a) } : {}),
      author: { "@type": "Person", name: AUTHOR.name, jobTitle: AUTHOR.title },
      publisher: { "@type": "Organization", name: "Fikirtepe Evleri", url: SITE_URL },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Ana Sayfa", item: SITE_URL + "/" },
        { "@type": "ListItem", position: 2, name: "Blog", item: SITE_URL + "/blog" },
        ...(category ? [{ "@type": "ListItem", position: 3, name: category.name, item: `${SITE_URL}/blog?kategori=${category.slug}` }] : []),
        { "@type": "ListItem", position: category ? 4 : 3, name: post.title, item: url },
      ],
    },
  ];
  if (a?.faq?.length) {
    ld.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: a.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    });
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
      <BlogDetail slug={post.slug} />
    </>
  );
}
