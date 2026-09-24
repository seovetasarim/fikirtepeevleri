export const addressLines = [
  "Mandıra Cad. Dumlıpınar Mah. Çeşme Sok.",
  "Emlak Konut Evleri",
  "Fikirtepe, Kadıköy / İstanbul",
];

export const phoneDisplay = "0535 971 39 27";
export const phoneHref = "tel:+905359713927";

const whatsappNote = "Merhaba, fikirtepeevleri.com sitesinden yazıyorum.";

export const whatsappHref = `https://wa.me/905359713927?text=${encodeURIComponent(whatsappNote)}`;

export const mapQuery = encodeURIComponent(
  "Mandıra Caddesi Çeşme Sokak Fikirtepe Kadıköy İstanbul",
);

export const mapHref = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;
