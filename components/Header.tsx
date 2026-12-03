import MainNav from "./MainNav";
import HeaderActions from "./HeaderActions";
import MobileMenu, { MobileQuick } from "./MobileMenu";
import { SERVICES, serviceHref, serviceName } from "@/data/services";
import { KEYWORD_PAGES } from "@/data/keywordPages";

const SVC = SERVICES.map((s) => ({ href: serviceHref(s), label: serviceName(s) }));


export default function Header() {
  const POP = KEYWORD_PAGES.map((p) => ({ href: `/${p.slug}`, label: p.keyword }));
  return (
    <header className="site-header">
      <div className="hdr-skyline" aria-hidden="true" />

      <div className="hdr-bar">
        <div className="hdr-inner">
          <a href="/" className="brand" aria-label="Fikirtepe Evleri ana sayfa">
            <img src="/header/logo-mark.png" alt="" className="brand-mark" />
            <span className="brand-text">
              <strong>
                Fikirtepe <span className="gold-text">Evleri</span>
              </strong>
              <small>fikirtepeevleri.com</small>
            </span>
          </a>

          <span className="hdr-divider" />

          <MainNav />

          <span className="hdr-divider" />

          <HeaderActions />

          <MobileQuick />

          <MobileMenu services={SVC} popular={POP} />
        </div>
      </div>
    </header>
  );
}
