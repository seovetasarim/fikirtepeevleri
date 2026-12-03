import Icon from "./Icon";
import { LEGAL_PAGES, type LegalPage } from "@/data/legal";

export default function Legal({ page }: { page: LegalPage }) {
  return (
    <div className="lg-page">
      <section className="bd-hero">
        <h1 className="bd-hero-title">Yasal Bilgilendirme</h1>
        <p>
          Platform kullanımına ilişkin tüm yasal metinler,
          <br />
          hak ve sorumluluklar bu bölümde yer almaktadır.
        </p>
        <img src="/detail/sim-swoosh.png" alt="" className="bd-swoosh" />
      </section>

      <div className="container bd-wrap">
        <nav className="bd-crumbs" aria-label="Sayfa yolu">
          <a href="/">
            <Icon name="homeFilled" size={17} className="gold-icon" />
            <span className="bl-home">Ana Sayfa</span>
          </a>
          <span aria-hidden="true">›</span>
          <a href="/yasal/gizlilik-politikasi">Yasal Bilgilendirme</a>
          <span aria-hidden="true">›</span>
          <span className="cur">{page.title}</span>
        </nav>

        <div className="lg-grid">
          <aside className="lg-side">
            <nav className="lg-menu" aria-label="Yasal metinler">
              <div className="lg-menu-head">
                <Icon name="scales" size={34} className="gold-icon" />
                <span>Yasal Bilgilendirme</span>
              </div>
              <ul>
                {LEGAL_PAGES.map((p) => (
                  <li key={p.slug}>
                    <a href={`/yasal/${p.slug}`} className={p.slug === page.slug ? "on" : ""} aria-current={p.slug === page.slug ? "page" : undefined}>
                      <Icon name={p.icon} size={26} className="gold-icon" />
                      <span>{p.menu}</span>
                      <Icon name="chevronThin" size={16} rotate={-90} className="lg-chev" />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="lg-promo">
              <img src="/yasal/promo.jpg" alt="" />
              <div className="lg-promo-card">
                <div className="lg-promo-head">
                  <Icon name="shieldCheck" size={44} className="gold-icon" />
                  <strong>Güvenli ve Şeffaf Platform</strong>
                </div>
                <p>Kişisel verileriniz, yürürlükteki mevzuata uygun olarak korunur ve yalnızca belirtilen amaçlarla kullanılır.</p>
              </div>
            </div>
          </aside>

          <article className="lg-main">
            <header className="lg-head">
              <Icon name={page.icon} size={62} className="gold-icon lg-head-ic" />
              <div className="lg-head-text">
                <h2>{page.title}</h2>
                <p>{page.intro}</p>
              </div>
              <div className="lg-date">
                <Icon name="calendar" size={30} className="gold-icon" />
                <span>
                  Son Güncelleme
                  <strong>{page.updated}</strong>
                </span>
              </div>
            </header>

            <ol className="lg-sections">
              {page.sections.map((s, i) => (
                <li key={s.title} className={s.art ? "has-art" : ""}>
                  <Icon name={s.icon} size={42} className="gold-icon lg-sec-ic" />
                  <div className="lg-sec-body">
                    <h3>
                      {i + 1}. {s.title}
                    </h3>
                    {s.text && <p>{s.text}</p>}
                    {s.items && (
                      <ul>
                        {s.items.map((it) => (
                          <li key={it}>{it}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                  {s.art && <img src={s.art} alt="" className="lg-art" />}
                </li>
              ))}
            </ol>

            <div className="lg-note">
              <span className="lg-note-ic" aria-hidden="true">
                i
              </span>
              <p>
                {page.note} Sorularınız için <a href="/iletisim">iletişim sayfamızı</a> kullanabilirsiniz.
              </p>
            </div>
          </article>
        </div>
      </div>
    </div>
  );
}
