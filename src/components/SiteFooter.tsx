import Image from "next/image";
import Link from "next/link";
import { addressLines, phoneDisplay, phoneHref, whatsappHref } from "@/content/contact";
import { landings } from "@/content/landings";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <Link href="/" className="footer-logo">
            <Image src="/logo/fikirtepe-lockup.png" alt="Fikirtepe Evleri" width={180} height={52} />
          </Link>
          <ul className="footer-info">
            {addressLines.map((line) => (
              <li key={line}>{line}</li>
            ))}
            <li>
              <a href={phoneHref}>{phoneDisplay}</a>
            </li>
            <li>
              <a href={whatsappHref} target="_blank" rel="noreferrer">
                WhatsApp
              </a>
            </li>
          </ul>
        </div>
        <div className="footer-menus">
        <div>
          <h2>Kurumsal</h2>
          <ul>
            <li><Link href="/">Ana Sayfa</Link></li>
            <li><Link href="/#daireler">Daireler</Link></li>
            <li><Link href="/#konum">Konum</Link></li>
            <li><Link href="/#medya">Haberler</Link></li>
            <li><Link href="/iletisim">İletişim</Link></li>
          </ul>
        </div>
        <div>
          <h2>Hızlı bağlantılar</h2>
          <ul>
            <li><Link href="/#sss">Sık sorulan sorular</Link></li>
            <li><Link href="/#bolge">Bölge</Link></li>
            <li>
              <a href="https://fikirtepe.emlakkonut.com.tr/tr/parcels/3" target="_blank" rel="noreferrer">
                Resmi kat planı
              </a>
            </li>
            <li><Link href="/iletisim">Bilgi al</Link></li>
            {landings.map((item) => (
              <li key={item.slug}>
                <Link href={`/${item.slug}`}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        </div>
        <div className="footer-aside">
          <h2>Bilgi alın</h2>
          <p>Telefon ve WhatsApp aynı hat: {phoneDisplay}.</p>
          <a href={whatsappHref} className="footer-cta" target="_blank" rel="noreferrer">
            WhatsApp
          </a>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Fikirtepe Evleri. Tüm hakları saklıdır.</p>
        <a
          className="footer-credit"
          href="https://www.dijitalwebsite.com"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="dijitalwebsite Kurumsal Web Sistemleriyle Hazırlanmıştır"
        >
          <span className="footer-credit__text">
            <span className="footer-credit__brand">dijitalwebsite</span>
            Kurumsal Web Sistemleriyle Hazırlanmıştır
          </span>
        </a>
      </div>
    </footer>
  );
}
