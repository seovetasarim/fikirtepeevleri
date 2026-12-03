import type { Metadata } from "next";
import ServicesPage from "@/components/ServicesPage";
import { SERVICES, serviceHref, serviceName } from "@/data/services";
import { SITE_URL } from "@/lib/slug";

export const metadata: Metadata = {
  title: "Fikirtepe Emlak Hizmetleri: Kiralama, Değerleme, Nakliyat, Temizlik | Fikirtepe Evleri",
  description:
    "Alım-satım danışmanlığı, kiralama, gayrimenkul değerleme, kira sözleşmesi, DASK, nakliyat, tadilat, temizlik ve hukuki danışmanlık: emlak ihtiyaçlarınız için uçtan uca hizmetler.",
  alternates: { canonical: "/hizmetler" },
  openGraph: { type: "website", locale: "tr_TR", siteName: "Fikirtepe Evleri", url: "/hizmetler", images: ["/hizmetler/hero.jpg"] },
};

export default function Page() {
  const ld = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Fikirtepe Evleri Hizmetleri",
    itemListElement: SERVICES.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: serviceName(s), url: SITE_URL + serviceHref(s) })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <ServicesPage />
    </>
  );
}
