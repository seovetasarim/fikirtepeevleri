import Link from "next/link";
import { addressLines, mapQuery, phoneDisplay, phoneHref, whatsappHref } from "@/content/contact";

const points = [
  {
    no: "01",
    label: "İlçe",
    value: "Kadıköy",
    note: "Ana yolların kesişiminde",
  },
  {
    no: "02",
    label: "Ulaşım",
    value: "Metro",
    note: "Kadıköy, Üsküdar, Tarihi Yarımada",
  },
  {
    no: "03",
    label: "Çevre",
    value: "Merkez",
    note: "Hastane, okul ve AVM’ye yakın",
  },
];

export default function Location() {
  return (
    <section className="location" id="konum" aria-labelledby="location-title">
      <header className="plans-head">
        <div>
          <p className="plans-kicker">Konum</p>
          <h2 id="location-title">Kadıköy’de, Fikirtepe</h2>
        </div>
        <p>
          <a href={phoneHref}>{phoneDisplay}</a>
          {" · "}
          <a href={whatsappHref} target="_blank" rel="noreferrer">
            WhatsApp
          </a>
        </p>
      </header>

      <div className="location-grid">
        <div className="location-facts">
          <ul>
            {points.map((point) => (
              <li key={point.no}>
                <span>{point.no}</span>
                <div>
                  <small>{point.label}</small>
                  <strong>{point.value}</strong>
                  <p>{point.note}</p>
                </div>
              </li>
            ))}
          </ul>
          <address>
            {addressLines.map((line) => (
              <span key={line}>
                {line}
                <br />
              </span>
            ))}
          </address>
        </div>
        <div className="location-map">
          <iframe
            title="Fikirtepe Evleri konumu"
            src={`https://maps.google.com/maps?q=${mapQuery}&z=15&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>

      <div className="location-cta">
        <p>Arayın ya da WhatsApp’tan yazın. Mesajda siteden geldiğiniz görünür.</p>
        <div>
          <Link href="/iletisim">Bilgi al</Link>
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
            target="_blank"
            rel="noreferrer"
          >
            Yol tarifi
          </a>
        </div>
      </div>
    </section>
  );
}
