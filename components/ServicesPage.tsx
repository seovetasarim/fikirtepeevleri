import Icon from "./Icon";
import { SERVICES, serviceHref } from "@/data/services";

/** Hero altındaki altın kenarlı dalga */
export function GoldWave() {
  return (
    <svg className="hz-wave" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="hzGold" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#B87912" stopOpacity="0.2" />
          <stop offset="0.25" stopColor="#F6D27A" />
          <stop offset="0.6" stopColor="#E3A93A" />
          <stop offset="1" stopColor="#F6D27A" stopOpacity="0.4" />
        </linearGradient>
      </defs>
      <path d="M0 40 C 360 92, 900 92, 1440 28 L1440 90 L0 90 Z" fill="#F6F7F9" />
      <path d="M0 40 C 360 92, 900 92, 1440 28" fill="none" stroke="url(#hzGold)" strokeWidth="3" />
    </svg>
  );
}

export default function ServicesPage() {
  return (
    <div className="hz-page">
      <section className="hz-hero">
        <img src="/hizmetler/hero.jpg" alt="" className="hz-hero-bg" aria-hidden="true" />
        <div className="container hz-hero-in">
          <h1>Hizmetlerimiz</h1>
          <p>
            Emlak ihtiyaçlarınız için uçtan uca profesyonel,
            <br />
            güvenilir ve çözüm odaklı hizmetler sunuyoruz.
          </p>
          <span className="hz-line" aria-hidden="true" />
        </div>
        <GoldWave />
      </section>

      <div className="container">
        <ul className="hz-grid">
          {SERVICES.map((s) => (
            <li key={s.slug} className="hz-card">
              <img src={s.photo} alt="" className="hz-photo" loading="lazy" />
              <span className="hz-ring" aria-hidden="true">
                <Icon name={s.icon} className="gold-icon hz-icon" />
              </span>
              <div className="hz-body">
                <h2>
                  <a href={serviceHref(s)}>
                    {s.title[0]}
                    {s.title[1] && (
                      <>
                        <br />
                        {s.title[1]}
                      </>
                    )}
                  </a>
                </h2>
                <p>{s.short}</p>
                <a href={serviceHref(s)} className="hz-more" aria-label={`${s.title.join(" ")} – detayları incele`}>
                  Detayları İncele <Icon name="arrowRight" size={16} />
                </a>
              </div>
            </li>
          ))}
        </ul>

        <section className="hz-cta">
          <Icon name="headset" className="gold-icon hz-cta-icon" />
          <strong className="hz-cta-title">
            Size Özel Çözüm İçin
            <br />
            Hemen İletişime Geçin!
          </strong>
          <span className="hz-cta-sep" aria-hidden="true" />
          <p>
            Gayrimenkul süreçlerinizde profesyonel destek almak,
            <br />
            size en uygun çözümü birlikte planlamak için bizimle iletişime geçin.
          </p>
          <a href="/iletisim" className="ck-btn gold hz-cta-btn">
            <Icon name="envelope" size={24} />
            İletişime Geç
            <Icon name="arrowRight" size={20} />
          </a>
        </section>
      </div>
    </div>
  );
}
