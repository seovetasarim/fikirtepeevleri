import type { Metadata } from "next";
import Icon from "@/components/Icon";

export const metadata: Metadata = {
  title: "Sayfa Bulunamadı | Fikirtepe Evleri",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main className="nf">
      <img src="/404/bg.jpg" alt="" className="nf-bg" aria-hidden="true" />
      <div className="nf-shade" aria-hidden="true" />
      <section className="nf-box">
        <h1 className="nf-code">
          <img src="/404/404.png" alt="404" />
        </h1>
        <h2 className="nf-title">Sayfa Bulunamadı</h2>
        <img src="/detail/sim-swoosh.png" alt="" className="nf-swoosh" aria-hidden="true" />
        <p className="nf-text">
          Üzgünüz, aradığınız sayfa taşınmış,
          <br />
          silinmiş veya mevcut değil.
        </p>
        <div className="nf-actions">
          <a href="/" className="ck-btn gold nf-btn">
            <Icon name="homeFilled" size={22} />
            Ana Sayfaya Dön
          </a>
          <a href="/kiralik" className="ck-btn navy nf-btn">
            <Icon name="search" size={22} />
            İlan Ara
          </a>
        </div>
      </section>
    </main>
  );
}
