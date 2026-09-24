"use client";

import { useState } from "react";

const faqs = [
  {
    question: "Teslimatlar başladı mı?",
    answer:
      "Mayıs 2026’da 11.729 bağımsız bölümün tamamlandığı ve teslimatların başladığı duyuruldu. Etap takvimi satış ofisinden teyit edilmelidir.",
  },
  {
    question: "Hangi daire tipleri var?",
    answer:
      "Esas stok 1+1, 2+1, 3+1 ve 4+1. Bazı etaplarda 5+1 de bulunur. Plan bloka göre değişir.",
  },
  {
    question: "Metrekareler ne kadar?",
    answer:
      "Genel aralık yaklaşık 62–210 m². Net ve brüt ölçü kat planında, blok ve daire tipine göre değişir.",
  },
  {
    question: "Resmi kat planını nereden görebilirim?",
    answer:
      "Sitedeki çizimler şemadır. Blok bazındaki resmi planlar Emlak Konut’un Yeni Fikirtepe sayfasında yayınlanır.",
  },
  {
    question: "Proje nerede?",
    answer:
      "Kadıköy Fikirtepe, ana yolların kesişiminde. Metroyla Kadıköy, Üsküdar ve Tarihi Yarımada’ya bağlanır.",
  },
  {
    question: "Adres ve telefon nedir?",
    answer:
      "Mandıra Cad. Dumlıpınar Mah. Çeşme Sok., Emlak Konut Evleri, Fikirtepe, Kadıköy / İstanbul. Telefon ve WhatsApp: 0535 971 39 27.",
  },
  {
    question: "Kaç konut var?",
    answer:
      "Emlak Konut verisine göre 11.295 konut, 813 ticari ünite ve toplam 12.108 bağımsız bölüm vardır.",
  },
  {
    question: "Yeşil alan ne kadar?",
    answer:
      "Projede yaklaşık 1,6 km kesintisiz yeşil koridor ve geniş park alanları bulunuyor.",
  },
];

export default function Faq() {
  const [open, setOpen] = useState(0);
  const columns = [faqs.slice(0, 4), faqs.slice(4, 8)];

  return (
    <section className="faq" id="sss" aria-labelledby="faq-title">
      <div className="faq-wrap">
        <h2 id="faq-title">
          Sık <span>Sorulan Sorular</span>
        </h2>
        <div className="faq-grid">
          {columns.map((column, columnIndex) => (
            <div key={columnIndex}>
              {column.map((item, index) => {
                const id = columnIndex * 4 + index;
                const isOpen = open === id;
                return (
                  <article key={item.question} className={isOpen ? "is-open" : undefined}>
                    <h3>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpen(isOpen ? -1 : id)}
                      >
                        {item.question}
                      </button>
                    </h3>
                    {isOpen ? <p>{item.answer}</p> : null}
                  </article>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
