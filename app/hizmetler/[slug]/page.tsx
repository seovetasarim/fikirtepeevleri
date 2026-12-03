import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServiceDetail from "@/components/ServiceDetail";
import { SERVICES, findService, serviceHref, serviceName } from "@/data/services";
import { SITE_URL } from "@/lib/slug";
import { KIRALAMA_FAQ } from "@/data/serviceLayouts";
import ServiceSeoBlock from "@/components/ServiceSeoBlock";
import { SERVICE_SEO } from "@/data/serviceSeo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = findService((await params).slug);
  if (!s) return { title: "Hizmet bulunamadı | Fikirtepe Evleri", robots: { index: false } };
  return {
    title: `${s.seoTitle} | Fikirtepe Evleri`,
    description: s.short + " " + s.intro.slice(0, 90).replace(/\s\S*$/, "") + "…",
    keywords: SERVICE_SEO[s.slug]?.keywords,
    alternates: { canonical: serviceHref(s) },
    openGraph: { type: "website", locale: "tr_TR", siteName: "Fikirtepe Evleri", url: serviceHref(s), title: s.seoTitle, images: [s.photo] },
  };
}

export default async function Page({ params }: Props) {
  const s = findService((await params).slug);
  if (!s) notFound();
  const ld: object[] = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: serviceName(s),
      serviceType: s.seoTitle,
      description: s.intro,
      areaServed: [{ "@type": "Place", name: "Fikirtepe, Kadıköy" }, { "@type": "City", name: "İstanbul" }],
      provider: { "@type": "RealEstateAgent", name: "Fikirtepe Evleri", url: SITE_URL },
      url: SITE_URL + serviceHref(s),
    },
  ];
  // yalnızca sayfada görünen SSS için yapılandırılmış veri
  const faqs = [...(s.slug === "kiralama-hizmetleri" ? KIRALAMA_FAQ : []), ...(SERVICE_SEO[s.slug]?.faq ?? [])];
  if (faqs.length)
    ld.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    } as never);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
      <ServiceDetail slug={s.slug} />
      <ServiceSeoBlock slug={s.slug} />
    </>
  );
}
