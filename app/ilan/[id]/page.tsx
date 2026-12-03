import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import ListingDetailView from "@/components/ListingDetailView";
import SimilarListings from "@/components/SimilarListings";
import Icon from "@/components/Icon";
import { loadStore } from "@/lib/serverData";
import { idFromSlug } from "@/lib/slug";
import { ilanJsonLd, ilanSeo } from "@/lib/seo";

type Props = { params: Promise<{ id: string }> };

export const revalidate = 60;

export function generateStaticParams() {
  return [];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  await loadStore();
  const s = ilanSeo(idFromSlug(id));
  if (!s) return { title: "İlan bulunamadı | Fikirtepe Evleri", robots: { index: false } };
  const images = s.d.gallery.slice(0, 4).map((url, i) => ({ url, width: 1200, height: 750, alt: `${s.d.title} – fotoğraf ${i + 1}` }));
  return {
    title: `${s.metaTitle} | Fikirtepe Evleri`,
    description: s.metaDescription,
    keywords: s.keywords,
    alternates: { canonical: s.path },
    robots: { index: true, follow: true, "max-image-preview": "large" },
    openGraph: {
      type: "website",
      locale: "tr_TR",
      siteName: "Fikirtepe Evleri",
      url: s.path,
      title: `${s.d.title} – ${s.priceText}`,
      description: s.metaDescription,
      images,
    },
    twitter: { card: "summary_large_image", title: `${s.d.title} – ${s.priceText}`, description: s.metaDescription, images: images.map((x) => x.url) },
    other: {
      "product:price:amount": String(s.d.listing.price),
      "product:price:currency": "TRY",
      "geo.region": "TR-34",
      "geo.placename": `${s.parts.hood}, ${s.parts.district}, İstanbul`,
      "geo.position": `${s.d.map.lat};${s.d.map.lon}`,
    },
  };
}

export default async function IlanPage({ params }: Props) {
  const { id } = await params;
  await loadStore();
  const s = ilanSeo(idFromSlug(id));
  if (!s) notFound();
  // eski /ilan/12 ya da hatalı yazılmış adresler kalıcı olarak doğru adrese yönlenir (301/308)
  if (decodeURIComponent(id) !== s.path.slice(6)) permanentRedirect(s.path);

  const { d, parts } = s;
  const ld = ilanJsonLd(s);

  return (
    <div className="detail-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
      <main className="container layout detail-layout">
        <nav className="dcrumbs" aria-label="Sayfa yolu">
          <ol>
            <li>
              <a href="/" aria-label="Ana sayfa">
                <Icon name="homeFilled" size={17} className="gold-icon" />
              </a>
            </li>
            <li>
              <a href={s.listPath}>{s.listPath === "/satilik" ? "Satılık" : "Kiralık"}</a>
            </li>
            <li>
              <a href={`${s.listPath}?ilce=${encodeURIComponent(parts.district)}`}>{parts.district}</a>
            </li>
            <li>
              {s.parcel ? (
                <a href={`/?etaps=${s.parcel.no}`}>
                  {parts.hood} {s.parcel.no}. Parsel
                </a>
              ) : (
                <a href={`${s.listPath}?ilce=${encodeURIComponent(parts.district)}&mahalle=${encodeURIComponent(parts.hood)}`}>{parts.hood}</a>
              )}
            </li>
            <li aria-current="page">
              <span>{d.ilanNo}</span>
            </li>
          </ol>
        </nav>
        <ListingDetailView d={d} />
        {d.listing.id < 1000 && <SimilarListings id={d.listing.id} />}
      </main>
    </div>
  );
}
