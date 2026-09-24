import type { MetadataRoute } from "next";
import { landings } from "@/content/landings";
import { posts } from "@/content/posts";

const site = "https://fikirtepeevleri.com";

function parseTr(date: string) {
  const [day, month, year] = date.split(".").map(Number);
  return new Date(Date.UTC(year, month - 1, day));
}

export default function sitemap(): MetadataRoute.Sitemap {
  const latest = new Date(
    Math.max(...posts.map((post) => parseTr(post.date).getTime())),
  );

  return [
    {
      url: site,
      lastModified: latest,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${site}/iletisim`,
      lastModified: latest,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...landings.map((page) => ({
      url: `${site}/${page.slug}`,
      lastModified: latest,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
    ...posts.map((post) => ({
      url: `${site}/blog/${post.slug}`,
      lastModified: parseTr(post.date),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
