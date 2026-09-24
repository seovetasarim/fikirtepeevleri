import type { Metadata } from "next";
import {
  addressLines,
  mapQuery,
  phoneDisplay,
  phoneHref,
  whatsappHref,
} from "@/content/contact";

export const metadata: Metadata = {
  title: "İletişim | Fikirtepe Evleri",
  description:
    "Fikirtepe Evleri iletişim adresi Fikirtepe, Kadıköy. Telefon ve WhatsApp: 0535 971 39 27.",
};

const rows = [
  {
    no: "01",
    label: "Adres",
    body: (
      <address>
        {addressLines.map((line) => (
          <span key={line}>
            {line}
            <br />
          </span>
        ))}
      </address>
    ),
  },
  {
    no: "02",
    label: "Telefon",
    body: (
      <a className="contact-line" href={phoneHref}>
        {phoneDisplay}
      </a>
    ),
  },
  {
    no: "03",
    label: "WhatsApp",
    body: (
      <a className="contact-line" href={whatsappHref} target="_blank" rel="noreferrer">
        {phoneDisplay}
      </a>
    ),
  },
];

export default function IletisimPage() {
  return (
    <main className="contact-page">
      <header className="plans-head">
        <div>
          <p className="plans-kicker">İletişim</p>
          <h1>Kadıköy’de, Fikirtepe</h1>
        </div>
        <p>
          Aynı hat telefonda açılır, WhatsApp’ta yazılır. Mesajda
          fikirtepeevleri.com sitesinden geldiğiniz görünür.
        </p>
      </header>

      <div className="contact-grid">
        <div>
          <ul className="contact-list">
            {rows.map((row) => (
              <li key={row.no}>
                <span>{row.no}</span>
                <div>
                  <small>{row.label}</small>
                  {row.body}
                </div>
              </li>
            ))}
          </ul>
          <div className="contact-actions">
            <a href={phoneHref}>Ara</a>
            <a href={whatsappHref} target="_blank" rel="noreferrer">
              WhatsApp
            </a>
          </div>
        </div>
        <div className="location-map">
          <iframe
            title="Fikirtepe Evleri konumu"
            src={`https://maps.google.com/maps?q=${mapQuery}&z=16&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </main>
  );
}
