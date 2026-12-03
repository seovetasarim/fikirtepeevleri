import type { Metadata } from "next";
import BlogList from "@/components/BlogList";

export const metadata: Metadata = {
  title: "Fikirtepe Emlak Rehberi ve Blog | Fikirtepe Evleri",
  alternates: { canonical: "/blog" },
  description: "Fikirtepe kentsel dönüşüm, Emlak Konut parselleri, kira ve satış rehberleri: Fikirtepe'de ev kiralamak ve satın almak isteyenler için güncel yazılar.",
};

export default function BlogPage() {
  return <BlogList />;
}
