import { SERVICE_SEO } from "@/data/serviceSeo";
import { KEYWORD_PAGES } from "@/data/keywordPages";

/** Hizmet sayfalarının altındaki sade, Fikirtepe odaklı metin + SSS */
export default function ServiceSeoBlock({ slug }: { slug: string }) {
  const s = SERVICE_SEO[slug];
  if (!s) return null;
  const pop = KEYWORD_PAGES.filter((p) => p.services.includes(slug)).slice(0, 6);
  return (
    <section className="svseo" aria-labelledby="svseo-h">
      <div className="container">
        <h2 id="svseo-h">{s.h}</h2>
        {s.p.map((t, i) => (
          <p key={i}>{t}</p>
        ))}
        <div className="kw-faq">
          {s.faq.map((f, i) => (
            <details key={i}>
              <summary>
                {f.q}
                <b aria-hidden="true">+</b>
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
        {pop.length > 0 && (
          <nav className="kw-chips" aria-label="İlgili aramalar">
            {pop.map((p) => (
              <a key={p.slug} href={`/${p.slug}`}>
                {p.keyword}
              </a>
            ))}
          </nav>
        )}
      </div>
    </section>
  );
}
