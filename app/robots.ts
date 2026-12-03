import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/slug";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/profil", "/giris", "/kayit", "/ilan-ver", "/yonetim"] }],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
