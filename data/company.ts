// Firma bilgileri: vergi levhasındaki resmi bilgiler buraya işlenir.
export const COMPANY = {
  intro:
    "Fikirtepe Evleri, İstanbul’un yükselen değeri Fikirtepe başta olmak üzere, şehir genelinde satılık ve kiralık gayrimenkulleri alıcı ve satıcılarla buluşturan, güvenilir ve modern bir emlak platformudur.",
  intro2:
    "Teknoloji, şeffaflık ve müşteri memnuniyetini merkeze alarak, bireysel kullanıcılar, emlak ofisleri ve kurumsal yatırımcılar için profesyonel çözümler sunuyoruz.",
  videoUrl: "",
  videoDuration: "",
  legal: [] as { label: string; value: string }[],
};


// İletişim bilgileri: gerçek bilgilerle güncellenecek (vergi levhası / ofis bilgileri)
export const CONTACT = {
  phone: "+90 216 606 17 46",
  phoneHours: "Hafta içi 09:00 - 18:00",
  email: "info@fikirtepeevleri.com",
  emailNote: "24 Saat İçinde Dönüş",
  whatsapp: "+90 532 166 76 97",
  whatsappNote: "Hızlı İletişim",
  addressShort: "Fikirtepe, Kadıköy\nİstanbul",
  address: "Fikirtepe Mah. Mandıra Cd.\nNo:25 Kadıköy / İstanbul",
  mapQuery: "Fikirtepe Mahallesi, Mandıra Caddesi No:25, Kadıköy, İstanbul",
  hours: [
    { day: "Pazartesi - Cuma", time: "09:00 - 18:00" },
    { day: "Cumartesi", time: "10:00 - 16:00" },
    { day: "Pazar", time: "Kapalı" },
  ],
};

export const telHref = (n: string) => `tel:${n.replace(/[^\d+]/g, "")}`;
export const waHref = (n: string) => `https://wa.me/${n.replace(/\D/g, "")}`;
export const mapsHref = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
export const directionsHref = (q: string) => `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(q)}`;
