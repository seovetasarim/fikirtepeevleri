import Link from "next/link";
import { landings } from "@/content/landings";

export default function SearchLinks() {
  return (
    <section className="search-links" aria-labelledby="search-title">
      <header className="plans-head">
        <div>
          <p className="plans-kicker">Aramalar</p>
          <h2 id="search-title">Daire, rezidans, dükkan ve ofis</h2>
        </div>
        <p>
          Kiralık ve satılık ayrımı stokla birlikte netleşir. Güncel durum için
          arayın veya WhatsApp’tan yazın.
        </p>
      </header>
      <ul>
        {landings.map((item) => (
          <li key={item.slug}>
            <Link href={`/${item.slug}`}>
              <span>Fikirtepe</span>
              <strong>{item.label}</strong>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
