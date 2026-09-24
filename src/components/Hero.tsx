import Image from "next/image";
import Stats from "@/components/Stats";

export default function Hero() {
  return (
    <section className="hero" aria-label="Fikirtepe Evleri">
      <div className="hero-banner">
        <Image
          src="/hero/fikirtepe-hero.png"
          alt="Kadıköy Fikirtepe’de teslimi başlamış yeni rezidanslar, geniş bulvar ve yeşil koridor"
          fill
          priority
          sizes="100vw"
          className="hero-photo"
        />
        <div className="hero-shade" />
        <div className="banner-copy">
          <p className="banner-kicker">Kadıköy · Yeni Fikirtepe</p>
          <h1>Fikirtepe Evleri</h1>
          <p className="banner-lead">
            Depreme dayanıklı rezidanslar. Teslimatlar başladı.
          </p>
        </div>
      </div>
      <Stats />
    </section>
  );
}
