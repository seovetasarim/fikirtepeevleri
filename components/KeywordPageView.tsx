import Icon from "./Icon";
import KwGrid from "./KwGrid";
import { KEYWORD_PAGES, KW_GROUP_LABEL, kwListings, kwStats, type KeywordPage } from "@/data/keywordPages";
import { findService, serviceHref, serviceName } from "@/data/services";
import { listings } from "@/data/listings";
import { parcelLabel } from "@/data/parcels";
import { formatTL } from "@/data/listings";

const SHOW = 12;

export function kwFaq(p: KeywordPage) {
  const items = kwListings(p);
  const st = kwStats(items);
  const unit = p.kind === "kiralik" ? "aylık" : "";
  const out = [...p.faq];
  if (st) {
    out.unshift({
      q: `${p.keyword.replace(/^Fikirtepe/, "Fikirtepe'de")} fiyatları ne kadar?`,
      a: `Sitemizdeki ${st.count} güncel ilana göre ${p.short.toLowerCase()} için ${unit} fiyatlar ₺${formatTL(st.min)} ile ₺${formatTL(st.max)} arasında, ortalama ₺${formatTL(st.avg)}. Fiyatlar ilanlar güncellendikçe değişir.`,
    });
  }
  out.push({
    q: "İlan sahibiyle nasıl iletişim kurarım?",
    a: "İlan detay sayfasındaki arama ve mesaj butonlarını kullanabilirsiniz. Telefon numaraları gizliliğiniz için maskelenir ve butona tıklayınca görünür.",
  });
  return out;
}

export default function KeywordPageView({ p }: { p: KeywordPage }) {
  const items = kwListings(p);
  const st = kwStats(items);
  const unit = p.kind === "kiralik" ? " / ay" : "";
  const listPath = p.kind === "kiralik" ? "/kiralik" : "/satilik";
  const faq = kwFaq(p);

  // Emlak Konut parsel dağılımı (projedeki ilanlar)
  const parcels = new Map<number, number>();
  for (const l of items) {
    const own = l.id < 1000 ? listings.find((x) => x.id === l.id) : undefined;
    if (own) parcels.set(own.etap, (parcels.get(own.etap) ?? 0) + 1);
  }
  const parcelList = [...parcels.entries()].sort((a, b) => b[1] - a[1]).slice(0, 6);

  const siblings = KEYWORD_PAGES.filter((x) => x.slug !== p.slug);
  const groups = (["kiralik", "satilik", "ticari"] as const).map((g) => ({ g, pages: KEYWORD_PAGES.filter((x) => x.group === g) }));

  return (
    <div className="kw">
      <div className="container">
        <nav className="kw-crumb" aria-label="Sayfa yolu">
          <a href="/">Ana Sayfa</a>
          <span aria-hidden="true">›</span>
          <a href={listPath}>{p.kind === "kiralik" ? "Kiralık" : "Satılık"}</a>
          <span aria-hidden="true">›</span>
          <span aria-current="page">{p.short}</span>
        </nav>

        <header className="kw-head">
          <h1>{p.h1}</h1>
          <p className="kw-lead">{p.intro[0]}</p>
          {st && (
            <ul className="kw-stats" aria-label="Özet">
              <li>
                <b>{st.count}</b>
                <span>güncel ilan</span>
              </li>
              <li>
                <b>₺{formatTL(st.avg)}</b>
                <span>ortalama{unit}</span>
              </li>
              <li>
                <b>
                  {st.minArea}–{st.maxArea} m²
                </b>
                <span>alan aralığı</span>
              </li>
              <li>
                <b>₺{formatTL(st.perM2)}</b>
                <span>m² başına{unit}</span>
              </li>
            </ul>
          )}
        </header>

        <nav className="kw-chips" aria-label="Benzer aramalar">
          {siblings.map((x) => (
            <a key={x.slug} href={`/${x.slug}`}>
              {x.short}
            </a>
          ))}
        </nav>

        <section aria-labelledby="kw-ilanlar">
          <div className="kw-sec-head">
            <h2 id="kw-ilanlar">{p.keyword.replace(/^Fikirtepe/, "Fikirtepe")} ilanları</h2>
            <a href={listPath} className="kw-more">
              Tüm {p.kind === "kiralik" ? "kiralık" : "satılık"} ilanlar <Icon name="arrowRight" size={16} />
            </a>
          </div>
          {items.length ? (
            <KwGrid items={items.slice(0, SHOW)} kind={p.kind} />
          ) : (
            <p className="kw-empty">
              Şu an bu aramaya uygun yayında ilan yok. <a href="/ilan-ver">Ücretsiz ilan verin</a> ya da <a href={listPath}>tüm ilanlara</a> göz atın.
            </p>
          )}
          {items.length > SHOW && (
            <a href={listPath} className="kw-all ck-btn gold">
              {items.length - SHOW} ilan daha gör <Icon name="arrowRight" size={18} />
            </a>
          )}
        </section>

        <div className="kw-body">
          <article className="kw-text">
            <h2>{p.keyword.replace(/^Fikirtepe/, "Fikirtepe'de")} hakkında</h2>
            {p.intro.slice(1).map((t, i) => (
              <p key={i}>{t}</p>
            ))}
            {st && (
              <p>
                Sitemizde şu an {st.count} {p.short.toLowerCase()} ilanı yayında. {p.kind === "kiralik" ? "Aylık kira" : "Satış fiyatı"} ₺{formatTL(st.min)} ile ₺
                {formatTL(st.max)} arasında değişiyor; ilanların ortalama alanı {st.avgArea} m².
                {parcelList.length > 0 && (
                  <> En çok ilan bulunan bölümler: {parcelList.map(([no, n]) => `${parcelLabel(no)} (${n})`).join(", ")}.</>
                )}
              </p>
            )}
            <h2>{p.guide.h}</h2>
            {p.guide.p.map((t, i) => (
              <p key={i}>{t}</p>
            ))}

            <h2>Sıkça sorulan sorular</h2>
            <div className="kw-faq">
              {faq.map((f, i) => (
                <details key={i} open={i === 0}>
                  <summary>
                    {f.q}
                    <b aria-hidden="true">+</b>
                  </summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </article>

          <aside className="kw-side">
            <h2>İlgili hizmetler</h2>
            <ul className="kw-svc">
              {p.services.map((slug) => {
                const s = findService(slug);
                if (!s) return null;
                return (
                  <li key={slug}>
                    <a href={serviceHref(s)}>
                      <img src={s.photo} alt="" loading="lazy" />
                      <span>{serviceName(s)}</span>
                      <Icon name="arrowRight" size={16} />
                    </a>
                  </li>
                );
              })}
            </ul>
          </aside>
        </div>

        <section className="kw-links" aria-labelledby="kw-pop">
          <h2 id="kw-pop">Fikirtepe'de popüler aramalar</h2>
          <div className="kw-link-cols">
            {groups.map(({ g, pages }) => (
              <div key={g}>
                <h3>{KW_GROUP_LABEL[g]}</h3>
                <ul>
                  {pages.map((x) => (
                    <li key={x.slug}>
                      {x.slug === p.slug ? <span aria-current="page">{x.keyword}</span> : <a href={`/${x.slug}`}>{x.keyword}</a>}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
