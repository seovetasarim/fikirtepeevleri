import type { Metadata } from "next";
import { notFound } from "next/navigation";
import KeywordPageView, { kwFaq } from "@/components/KeywordPageView";
import { KEYWORD_PAGES, findKeywordPage, kwListings } from "@/data/keywordPages";
import { marketHref } from "@/data/market";
import { SITE_URL } from "@/lib/slug";
import { loadStore } from "@/lib/serverData";

type Props = { params: Promise<{ kw: string }> };

export const dynamicParams = false;
export const revalidate = 60;

export function generateStaticParams() {
  return KEYWORD_PAGES.map((p) => ({ kw: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = findKeywordPage((await params).kw);
  if (!p) return {};
  await loadStore();
  const items = kwListings(p);
  const path = `/${p.slug}`;
  return {
    title: `${p.title} | Fikirtepe Evleri`,
    description: p.description,
    keywords: [p.keyword, p.keyword.replace("Fikirtepe", "Kadıköy Fikirtepe"), "Yeni Fikirtepe", "Emlak Konut Fikirtepe"],
    alternates: { canonical: path },
    openGraph: { type: "website", locale: "tr_TR", siteName: "Fikirtepe Evleri", url: path, title: p.title, description: p.description, images: items[0] ? [items[0].image] : undefined },
    twitter: { card: "summary_large_image", title: p.title, description: p.description },
  };
}

export default async function Page({ params }: Props) {
  const p = findKeywordPage((await params).kw);
  if (!p) notFound();
  await loadStore();
  const items = kwListings(p);
  const url = SITE_URL + "/" + p.slug;
  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Ana Sayfa", item: SITE_URL + "/" },
        { "@type": "ListItem", position: 2, name: p.kind === "kiralik" ? "Kiralık" : "Satılık", item: SITE_URL + (p.kind === "kiralik" ? "/kiralik" : "/satilik") },
        { "@type": "ListItem", position: 3, name: p.short, item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: p.h1,
      description: p.description,
      url,
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: items.length,
        itemListElement: items.slice(0, 12).map((l, i) => ({ "@type": "ListItem", position: i + 1, url: SITE_URL + marketHref(l), name: l.title })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: kwFaq(p).map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ];
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
      <KeywordPageView p={p} />
    </>
  );
}
