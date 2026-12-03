import type { Metadata } from "next";
import { notFound } from "next/navigation";
import OfficeDetail from "@/components/OfficeDetail";
import { findOffice } from "@/data/offices";
import { loadStore } from "@/lib/serverData";

export const revalidate = 60;

export function generateStaticParams() {
  return [];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  await loadStore();
  const o = findOffice((await params).slug);
  return o ? { title: `${o.name} – ${o.district} Emlak Ofisi | Fikirtepe Evleri`, description: o.about.slice(0, 160), alternates: { canonical: `/emlak-ofisleri/${o.slug}` } } : { title: "Ofis bulunamadı | Fikirtepe Evleri" };
}

export default async function OfficePage({ params }: { params: Promise<{ slug: string }> }) {
  await loadStore();
  const o = findOffice((await params).slug);
  if (!o) notFound();
  return <OfficeDetail slug={o.slug} />;
}
