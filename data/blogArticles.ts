import { LONG_1 } from "./blogLong1";
import { LONG_2 } from "./blogLong2";
import { LONG_3 } from "./blogLong3";
import { EXTRA_SECTIONS } from "./blogExtra";
import { EXTRA_SECTIONS_2 } from "./blogExtra2";
import { EXTRA_SECTIONS_3 } from "./blogExtra3";
import { EXTRA_FAQ } from "./blogFaqExtra";

export type ArticleSection = { title: string; text: string; image?: string };
export type Article = {
  cover?: string;
  intro: string;
  sections: ArticleSection[];
  outro?: string;
  /** uzun SEO yazısı: içindekiler, h2 bölümler, biçimli metin ([link](/adres), **kalın**, listeler) */
  long?: boolean;
  /** Sıkça sorulan sorular (FAQPage yapılandırılmış verisi) */
  faq?: { q: string; a: string }[];
};

// Yazı içerikleri (blog yönetimi gelene kadar örnek metinler)
const BASE_ARTICLES: Record<number, Article> = {
  1: {
    cover: "/blog/detay/kapak.jpg",
    intro:
      "Fikirtepe, son yıllarda İstanbul’un en çok konuşulan ve en hızlı değer kazanan bölgelerinden biri haline geldi. Kentsel dönüşüm projeleri, modern yaşam alanları ve merkezi konumuyla hem oturum hem de yatırım için büyük fırsatlar sunuyor. İşte Fikirtepe’de gayrimenkul yatırımının öne çıkan 5 nedeni:",
    sections: [
      {
        title: "Merkezi Konum ve Ulaşım Avantajı",
        text: "Fikirtepe, Kadıköy’ün kalbinde yer almasıyla İstanbul’un her noktasına kolay erişim sağlar. Metro, Marmaray, metrobüs ve ana arterlere yakınlığı sayesinde hem yaşam hem de yatırım için yüksek bir avantaj sunar.",
        image: "/blog/detay/ulasim.jpg",
      },
      {
        title: "Kentsel Dönüşüm ile Modern Yaşam",
        text: "Bölgedeki kentsel dönüşüm projeleri sayesinde, depreme dayanıklı, modern ve sosyal donatıları zengin konut projeleri hızla yükseliyor. Bu da Fikirtepe’yi uzun vadede daha da değerli hale getiriyor.",
        image: "/blog/detay/donusum.jpg",
      },
      {
        title: "Yüksek Değer Artışı Potansiyeli",
        text: "Devam eden projeler ve artan talep, bölgedeki gayrimenkullerin değerini her geçen gün yükseltiyor. Uzmanlar, Fikirtepe’nin önümüzdeki yıllarda da yatırımcılarına güçlü bir kazanç potansiyeli sunacağını belirtiyor.",
        image: "/blog/detay/deger.jpg",
      },
      {
        title: "Sosyal Donatılar ve Yaşam Kalitesi",
        text: "Yeni projelerle birlikte parklar, yürüyüş yolları, alışveriş alanları ve okullar bölgeye hızla kazandırılıyor. Site içi havuz, spor salonu ve çocuk oyun alanları aileler için yaşam kalitesini artırıyor.",
        image: "/blog/detay/yasam.jpg",
      },
      {
        title: "Güçlü Kira Getirisi",
        text: "Kadıköy merkeze, iş bölgelerine ve üniversitelere yakınlık, Fikirtepe’deki kiralık konutlara olan talebi canlı tutuyor. Yeni ve bakımlı daireler kısa sürede kiracı bularak yatırımcısına düzenli gelir sağlıyor.",
        image: "/blog/anahtar.jpg",
      },
    ],
    outro:
      "Kısacası Fikirtepe; konumu, dönüşümle yenilenen konut stoku ve güçlü talebiyle hem oturmak hem de yatırım yapmak isteyenler için öne çıkan bir bölge. Karar vermeden önce projenin teslim durumu, tapu bilgileri ve bölgedeki güncel fiyatları mutlaka karşılaştırın.",
  },
  2: {
    intro: "Konut kredisi kullanmadan önce faiz oranı kadar vade, masraflar ve toplam geri ödeme tutarını da karşılaştırmak gerekir. Bu yazıda başvuru öncesi bakmanız gereken temel noktaları özetledik.",
    sections: [
      { title: "Faiz Oranını Doğru Okuyun", text: "Bankaların ilan ettiği oran çoğu zaman en iyi koşullar içindir. Gelirinize, kredi notunuza ve peşinat oranınıza göre size sunulan oranı mutlaka ayrıca sorun." },
      { title: "Toplam Maliyeti Hesaplayın", text: "Dosya masrafı, ekspertiz, sigorta ve ipotek giderleri toplam maliyeti değiştirir. Teklifleri aylık taksite değil toplam geri ödemeye göre karşılaştırın." },
      { title: "Vade ve Taksit Dengesi", text: "Uzun vade taksiti düşürür ama toplam faizi artırır. Aylık gelirinizin rahatça karşılayabileceği en kısa vadeyi seçmek genellikle en sağlıklı yoldur." },
    ],
  },
  3: {
    intro: "Kira sözleşmesi, kiracı ile ev sahibi arasındaki ilişkinin temelidir. İmzadan önce birkaç maddeyi netleştirmek ileride yaşanabilecek anlaşmazlıkların önüne geçer.",
    sections: [
      { title: "Depozito ve İade Koşulları", text: "Depozito tutarını, hangi durumlarda kesinti yapılabileceğini ve iade süresini sözleşmeye açıkça yazdırın. Teslim anında evin durumunu fotoğraflarla kayıt altına alın." },
      { title: "Kira Artış Oranı", text: "Yıllık artışın nasıl hesaplanacağı sözleşmede belirtilmelidir. Yasal sınırların üzerinde bir artış maddesi geçerli olmayabilir." },
      { title: "Tahliye ve Fesih Maddeleri", text: "Sözleşme süresi, erken çıkış koşulları ve bildirim süreleri iki taraf için de net olmalıdır. Belirsiz maddeler yerine somut tarihler kullanın." },
    ],
  },
  4: {
    intro: "Tapu devri, alım satım sürecinin en kritik aşamasıdır. Küçük bir eksiklik işlemin gecikmesine ya da ek masrafa yol açabilir.",
    sections: [
      { title: "Eksik Evrak", text: "Kimlik, fotoğraf, DASK poliçesi ve belediyeden alınacak rayiç değer belgesini önceden hazırlayın. Randevu gününden önce listeyi bir kez daha kontrol edin." },
      { title: "Beyan Edilen Değer", text: "Tapuda gerçek satış bedelinden düşük değer beyan etmek ileride vergi cezasına neden olabilir. Beyanın rayiç değerin altında olmamasına dikkat edin." },
      { title: "Takyidat Kontrolü", text: "Satın almadan önce taşınmaz üzerinde ipotek, haciz veya şerh olup olmadığını tapu kaydından mutlaka sorgulayın." },
    ],
  },
  5: {
    intro: "Küçük bir evi ferah göstermek için büyük bütçelere gerek yok. Doğru mobilya ve birkaç akıllı düzenleme ile her metrekareden en iyi şekilde yararlanabilirsiniz.",
    sections: [
      { title: "Çok Amaçlı Mobilyalar", text: "Yatak olabilen kanepeler, açılır masalar ve altı depolamalı bazalar alan kazandırır." },
      { title: "Açık Renkler ve Aynalar", text: "Açık tonlu duvarlar ve doğru konumlandırılmış aynalar ışığı yayar, odayı olduğundan büyük gösterir." },
      { title: "Dikey Depolama", text: "Duvar rafları ve tavana kadar uzanan dolaplar zemini boşaltarak daha düzenli bir görünüm sağlar." },
    ],
  },
  6: {
    intro: "Kentsel dönüşüm bölgelerinde değer artışı; projenin ilerleme durumu, ulaşım yatırımları ve bölgedeki arz-talep dengesiyle doğrudan ilişkilidir.",
    sections: [
      { title: "Metrekare Fiyatlarını Takip Edin", text: "Aynı bölgedeki benzer projelerin satış ve kira fiyatlarını düzenli olarak karşılaştırmak değer artışını ölçmenin en pratik yoludur." },
      { title: "Projenin İlerleme Durumu", text: "Ruhsat, inşaat seviyesi ve teslim tarihi değer artışını doğrudan etkiler. Teslime yaklaşan projelerde fiyatlar genellikle hızlanır." },
      { title: "Getiri Hesabı", text: "Alış fiyatı, beklenen satış değeri, kira geliri ve masrafları birlikte değerlendirerek yıllık getiri oranınızı hesaplayın." },
    ],
  },
  7: {
    intro: "Fikirtepe, raylı sistemler ve ana yollara yakınlığıyla İstanbul’un en kolay ulaşılabilen bölgelerinden biri.",
    sections: [
      { title: "Metro Bağlantısı", text: "Kadıköy–Tavşantepe metro hattı bölgeyi Anadolu yakasının iş ve alışveriş merkezlerine bağlar." },
      { title: "Marmaray ve Metrobüs", text: "Söğütlüçeşme aktarma noktası sayesinde Marmaray ve metrobüse birkaç dakikada ulaşılabilir." },
      { title: "Karayolu Bağlantıları", text: "D-100 ve E-5’e yakınlık, köprüler ve Avrupa yakasına geçişte zaman kazandırır." },
    ],
  },
  8: {
    intro: "Kadıköy ve Fikirtepe’de kira bedelleri oda sayısı, binanın yaşı ve ulaşıma yakınlığa göre önemli farklılıklar gösteriyor.",
    sections: [
      { title: "Oda Sayısına Göre Fiyatlar", text: "1+1 ve 2+1 daireler en yüksek talebi görürken, geniş daireler daha uzun sürede kiralanıyor." },
      { title: "Yeni Projelerin Etkisi", text: "Dönüşümle tamamlanan sitelerdeki daireler, sosyal donatıları sayesinde bölge ortalamasının üzerinde kira getiriyor." },
      { title: "Kiracılar İçin İpucu", text: "Taşınma sezonu dışında yapılan aramalarda pazarlık payı genellikle daha yüksek oluyor." },
    ],
  },
  9: {
    intro: "İlk evini alacaklar için kredi süreci karmaşık görünebilir. Adımları önceden bilmek hem zaman hem de para kazandırır.",
    sections: [
      { title: "Peşinatı Hazırlayın", text: "Bankalar konut değerinin belirli bir oranına kadar kredi verir. Kalan tutarı ve ek masrafları önceden biriktirin." },
      { title: "Kredi Notunuzu Kontrol Edin", text: "Başvurudan önce kredi notunuzu öğrenin, gecikmiş ödemeleriniz varsa kapatın." },
      { title: "Belgeleri Eksiksiz Sunun", text: "Gelir belgesi, kimlik ve tapu bilgileriyle eksiksiz başvuru, onay sürecini hızlandırır." },
    ],
  },
  10: {
    intro: "Amortisman süresi, bir konutun kira geliriyle kendini kaç yılda ödeyeceğini gösterir ve yatırım kararında önemli bir ölçüttür.",
    sections: [
      { title: "Temel Hesap", text: "Satın alma fiyatını yıllık net kira gelirine bölerek yaklaşık amortisman süresini bulabilirsiniz." },
      { title: "Giderleri Unutmayın", text: "Aidat, vergi, bakım ve boş kalınan aylar net geliri düşürür; hesaba mutlaka ekleyin." },
      { title: "Değer Artışını Da Düşünün", text: "Kira getirisi kadar konutun zaman içindeki değer artışı da toplam kazancın önemli bir parçasıdır." },
    ],
  },
  11: {
    intro: "Kiracıysanız evinizi kalıcı değişiklik yapmadan da kendinize ait hissettirebilirsiniz.",
    sections: [
      { title: "Sökülebilir Duvar Kağıtları", text: "Yapışkanlı ve iz bırakmayan duvar kağıtları tek bir duvarı bile tamamen değiştirebilir." },
      { title: "Tekstil ile Renk Katın", text: "Halı, perde, kırlent ve örtülerle odalara kolayca yeni bir hava verin." },
      { title: "Bağımsız Aydınlatma", text: "Lambader ve masa lambaları, tavan tesisatına dokunmadan sıcak bir atmosfer yaratır." },
    ],
  },
  12: {
    intro: "Fikirtepe’de çok sayıda yeni site bulunuyor. Doğru seçimi yapmak için bazı özellikleri mutlaka karşılaştırın.",
    sections: [
      { title: "Güvenlik ve Otopark", text: "7/24 güvenlik, kamera sistemi ve daire başına ayrılan otopark alanı günlük yaşamı doğrudan etkiler." },
      { title: "Sosyal Alanlar", text: "Havuz, spor salonu ve çocuk oyun alanları yaşam kalitesini artırırken aidatı da belirler." },
      { title: "Aidat ve Yönetim", text: "Aidat tutarını ve neleri kapsadığını, site yönetiminin şeffaflığını önceden öğrenin." },
    ],
  },
  13: {
    intro: "Kira ilişkisinde iki tarafın da yasal haklarını bilmesi, anlaşmazlıkların hızlı ve adil çözülmesini sağlar.",
    sections: [
      { title: "Kira Artışı", text: "Yıllık kira artışı sözleşmede belirtilen ve yasal sınırları aşmayan oranda yapılabilir." },
      { title: "Tahliye", text: "Ev sahibi ancak kanunda sayılan sebeplerle ve belirli süreler içinde tahliye talep edebilir." },
      { title: "Depozito", text: "Kiracı, evi teslim ettiğinde hasar yoksa depozitosunu geri alma hakkına sahiptir." },
    ],
  },
};

const LONG: Record<number, Article> = { ...LONG_1, ...LONG_2, ...LONG_3 };
// ek bölümleri yerine yerleştir (varsayılan: son bölümden önce)
for (const [id, ex] of Object.entries(EXTRA_SECTIONS)) {
  const a = LONG[Number(id)];
  if (!a) continue;
  const at = ex.before < 0 ? a.sections.length + ex.before + 1 : ex.before;
  a.sections = [...a.sections.slice(0, at), ...ex.sections, ...a.sections.slice(at)];
}
for (const [id, extra] of [...Object.entries(EXTRA_SECTIONS_2), ...Object.entries(EXTRA_SECTIONS_3)]) {
  const a = LONG[Number(id)];
  if (!a) continue;
  const at = a.sections.length - 1;
  a.sections = [...a.sections.slice(0, at), ...extra, ...a.sections.slice(at)];
}

for (const [id, faq] of Object.entries(EXTRA_FAQ)) {
  const a = LONG[Number(id)];
  if (a) a.faq = [...(a.faq ?? []), ...faq];
}

export const ARTICLES: Record<number, Article> = { ...BASE_ARTICLES, ...LONG };

export const AUTHOR = {
  name: "Cihat Demir",
  title: "Emlak Uzmanı",
  avatar: "/blog/detay/yazar.jpg",
  bio: "İstanbul gayrimenkul piyasası, kentsel dönüşüm ve yatırım danışmanlığı konularında 10+ yıllık tecrübeye sahiptir.",
};

export function readMinutes(a: Article) {
  return Math.max(3, Math.round(wordCount(a) / (a.long ? 200 : 40)));
}

export function wordCount(a: Article) {
  return [a.intro, a.outro ?? "", ...a.sections.flatMap((s) => [s.title, s.text]), ...(a.faq ?? []).flatMap((f) => [f.q, f.a])]
    .join(" ")
    .replace(/\]\([^)]*\)/g, " ")
    .split(/\s+/)
    .filter((w) => /[\p{L}\d]/u.test(w)).length;
}
