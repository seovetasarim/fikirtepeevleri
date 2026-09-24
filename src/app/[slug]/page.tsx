import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Home from "@/app/page";
import { getLanding, landings } from "@/content/landings";

export const dynamicParams = false;

export function generateStaticParams() {
  return landings.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = getLanding(slug);
  if (!page) return {};
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: `/${page.slug}` },
  };
}

export default async function LandingRoute({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = getLanding(slug);
  if (!page) notFound();
  return <Home />;
}
