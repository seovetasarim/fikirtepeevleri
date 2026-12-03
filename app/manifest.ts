import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Fikirtepe Evleri",
    short_name: "Fikirtepe Evleri",
    description: "Fikirtepe kiralık ve satılık daire, rezidans ve dükkân ilanları",
    start_url: "/",
    display: "standalone",
    background_color: "#0A1A33",
    theme_color: "#0A1A33",
    lang: "tr",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
