import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Legal from "@/components/Legal";
import { LEGAL_PAGES, findLegal } from "@/data/legal";

export function generateStaticParams() {
  return LEGAL_PAGES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = findLegal((await params).slug);
  return p ? { title: `${p.title} | Fikirtepe Evleri`, description: p.intro.slice(0, 160), alternates: { canonical: `/yasal/${p.slug}` } } : { title: "Sayfa bulunamadı | Fikirtepe Evleri" };
}

export default async function YasalPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = findLegal((await params).slug);
  if (!p) notFound();
  return <Legal page={p} />;
}
