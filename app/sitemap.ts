import type { MetadataRoute } from "next";
import { listings, listingHref } from "@/data/listings";
import { ALL_MARKET, marketHref } from "@/data/market";
import { BLOG_POSTS } from "@/data/blog";
import { OFFICES } from "@/data/offices";
import { LEGAL_PAGES } from "@/data/legal";
import { getDetail } from "@/lib/detail";
import { getMarketDetail } from "@/lib/marketDetail";
import { loadStore } from "@/lib/serverData";
import { SITE_URL } from "@/lib/slug";
import { SERVICES } from "@/data/services";
import { KEYWORD_PAGES } from "@/data/keywordPages";

const TODAY = new Date();
const ago = (n: number) => new Date(TODAY.getTime() - n * 86400000);

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await loadStore();
  const u = (p: string) => SITE_URL + p;
  const pages: MetadataRoute.Sitemap = [
    { url: u("/"), lastModified: TODAY, changeFrequency: "daily", priority: 1 },
    { url: u("/kiralik"), lastModified: TODAY, changeFrequency: "daily", priority: 0.9 },
    { url: u("/satilik"), lastModified: TODAY, changeFrequency: "daily", priority: 0.9 },
    { url: u("/emlak-ofisleri"), lastModified: TODAY, changeFrequency: "weekly", priority: 0.7 },
    { url: u("/blog"), lastModified: TODAY, changeFrequency: "weekly", priority: 0.6 },
    { url: u("/hakkimizda"), changeFrequency: "monthly", priority: 0.4 },
    { url: u("/iletisim"), changeFrequency: "monthly", priority: 0.4 },
    { url: u("/paketler"), changeFrequency: "monthly", priority: 0.4 },
    { url: u("/hizmetler"), changeFrequency: "monthly", priority: 0.6 },
    ...SERVICES.map((s) => ({ url: u(`/hizmetler/${s.slug}`), changeFrequency: "monthly" as const, priority: 0.5 })),
    ...KEYWORD_PAGES.map((p) => ({ url: u(`/${p.slug}`), lastModified: TODAY, changeFrequency: "daily" as const, priority: 0.85 })),
  ];
  // ilanlar: fotoğraflarıyla (Google Görseller)
  const market = ALL_MARKET.map((m) => ({
    url: u(marketHref(m)),
    lastModified: ago(m.daysAgo),
    changeFrequency: "weekly" as const,
    priority: m.status === "aktif" || !m.status ? 0.8 : 0.4,
    images: (getMarketDetail(m.id)?.gallery ?? [m.image]).slice(0, 6).map(u),
  }));
  const blog = BLOG_POSTS.map((p) => ({ url: u(p.href), changeFrequency: "monthly" as const, priority: 0.5 }));
  const offices = OFFICES.map((o) => ({ url: u(`/emlak-ofisleri/${o.slug}`), changeFrequency: "weekly" as const, priority: 0.5 }));
  const legal = LEGAL_PAGES.map((p) => ({ url: u(`/yasal/${p.slug}`), changeFrequency: "yearly" as const, priority: 0.2 }));
  return [...pages, ...market, ...blog, ...offices, ...legal];
}
