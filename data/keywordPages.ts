import { ALL_MARKET, type MarketKind, type MarketListing } from "./market";

/** Arama hacmi olan Fikirtepe anahtar kelimeleri için açılış sayfaları. URL: /{slug} */
export type KwGroup = "kiralik" | "satilik" | "ticari";

export type KeywordPage = {
  slug: string;
  /** sayfanın hedef anahtar kelimesi; H1 de bundan üretilir */
  keyword: string;
  h1: string;
  title: string;
  description: string;
  kind: MarketKind;
  group: KwGroup;
  /** kısa menü etiketi */
  short: string;
  match: (l: MarketListing) => boolean;
  /** sayfaya özel giriş metni (paragraflar) */
  intro: string[];
  /** sayfaya özel rehber bölümü */
  guide: { h: string; p: string[] };
  /** ek, sayfaya özel SSS */
  faq: { q: string; a: string }[];
  /** ilgili hizmet sayfaları */
  services: string[];
};

const fk = (l: MarketListing) => l.hood === "Fikirtepe";
const living = (l: MarketListing) => ["Daire", "Residans"].includes(l.type);

const ROOM_TEXT: Record<string, { who: string; m2: string }> = {
  "1+0": { who: "öğrenciler, tek yaşayanlar ve kısa dönem kiralama düşünen yatırımcılar", m2: "35–50 m²" },
  "1+1": { who: "tek yaşayanlar, yeni evli çiftler ve şehir merkezine yakın oturmak isteyen çalışanlar", m2: "50–70 m²" },
  "2+1": { who: "çekirdek aileler, evden çalışanlar ve bir odayı çalışma odası olarak kullanmak isteyenler", m2: "80–110 m²" },
  "3+1": { who: "kalabalık aileler ve ebeveyn banyosu, geniş salon arayanlar", m2: "115–150 m²" },
  "4+1": { who: "geniş aileler ve yüksek katta, ferah plan arayanlar", m2: "150 m² ve üzeri" },
};

const roomPage = (kind: MarketKind, rooms: string): KeywordPage => {
  const k = kind === "kiralik" ? "Kiralık" : "Satılık";
  const kl = k.toLowerCase();
  const r = ROOM_TEXT[rooms];
  const studio = rooms === "1+0";
  const label = studio ? "1+0 Stüdyo" : rooms;
  return {
    slug: `fikirtepe-${kl === "kiralık" ? "kiralik" : "satilik"}-${rooms.replace("+", "-")}-daire`,
    keyword: `Fikirtepe ${kl} ${rooms} daire`,
    h1: `Fikirtepe ${k} ${label} Daire İlanları`,
    title: `Fikirtepe ${k} ${label} Daire İlanları`,
    description: `Fikirtepe'de ${kl} ${rooms} daire mi arıyorsunuz? Emlak Konut parsellerindeki güncel ${rooms} ${kl} ilanları, fiyatlar, metrekareler ve kat bilgileri tek sayfada.`,
    kind,
    group: kind,
    short: `${k} ${label}`,
    match: (l) => fk(l) && l.kind === kind && living(l) && l.rooms === rooms,
    intro: [
      `Fikirtepe'de ${kl} ${rooms} daire arayanlar için bölgedeki güncel ilanları bu sayfada topladık. ${rooms} daireler genellikle ${r.m2} aralığında ve ${r.who} için tercih ediliyor.`,
      kind === "kiralik"
        ? `Yeni Fikirtepe'nin büyük kısmı son yıllarda teslim edilen sitelerden oluştuğu için ${rooms} kiralık dairelerin çoğu sıfır ya da az kullanılmış; kapalı otopark, 7/24 güvenlik ve asansör çoğu sitede standart. Kira bedelinin yanında aidatı, depozitoyu ve eşya durumunu da karşılaştırmanızı öneririz.`
        : `Kentsel dönüşümle yenilenen Fikirtepe, Kadıköy merkezine ve E-5'e yakınlığı nedeniyle hem oturum hem yatırım için ilgi görüyor. ${rooms} satılık dairelerde tapu durumu, iskân, aidat ve parselin metroya uzaklığı fiyatı en çok etkileyen başlıklar.`,
    ],
    guide: {
      h: `${rooms} ${kl} daire seçerken nelere bakılmalı?`,
      p: [
        studio
          ? `Stüdyo dairelerde mutfağın salona açık olması alanı büyük gösterir ama koku ve ses yalıtımı önem kazanır; havalandırma ve pencere cephesine dikkat edin. Eşyalı stüdyolarda envanter listesini sözleşmeye eklemek ileride anlaşmazlığı önler.`
          : `${rooms} dairelerde net metrekare ile brüt metrekare arasındaki fark %15–25 olabilir; ilanlarda iki değeri birlikte kontrol edin. Yatak odalarının cephesi, salonun manzarası ve balkonun kapalı olup olmadığı günlük yaşamı doğrudan etkiler.`,
        kind === "kiralik"
          ? `Fikirtepe'de kira sözleşmesi imzalamadan önce aidata nelerin dahil olduğunu (ısınma, sıcak su, havuz, spor salonu) yönetimden yazılı olarak öğrenin. Sözleşme ve DASK süreçleri için kira sözleşmesi hazırlama hizmetimizden destek alabilirsiniz.`
          : `Satın almadan önce tapu kaydını, ipotek ve şerh durumunu sorgulayın; Emlak Konut parsellerinde kat irtifakı mı kat mülkiyeti mi olduğunu kontrol edin. Ekspertiz için gayrimenkul değerleme hizmetimizden yararlanabilirsiniz.`,
      ],
    },
    faq: [
      {
        q: `Fikirtepe'de ${rooms} daireler kaç metrekare?`,
        a: `Bölgedeki ${rooms} daireler genellikle ${r.m2} brüt alana sahip. Aynı oda sayısında parsel ve blok tipine göre plan farklılık gösterebilir.`,
      },
    ],
    services: kind === "kiralik" ? ["kira-sozlesmesi-hazirlama", "evden-eve-nakliyat", "ev-temizligi"] : ["gayrimenkul-degerleme", "kredi-finansman-rehberligi", "alim-satim-danismanligi"],
  };
};

export const KEYWORD_PAGES: KeywordPage[] = [
  {
    slug: "fikirtepe-kiralik-daire",
    keyword: "Fikirtepe kiralık daire",
    h1: "Fikirtepe Kiralık Daire İlanları",
    title: "Fikirtepe Kiralık Daire İlanları – Güncel Kira Fiyatları",
    description: "Fikirtepe kiralık daire ilanları: 1+1, 2+1, 3+1 ve 4+1 seçenekler, eşyalı ve eşyasız daireler, Emlak Konut parsel ve blok bilgisiyle güncel kira fiyatları.",
    kind: "kiralik",
    group: "kiralik",
    short: "Kiralık Daire",
    match: (l) => fk(l) && l.kind === "kiralik" && l.type === "Daire",
    intro: [
      "Fikirtepe kiralık daire ilanlarının tamamını parsel, blok, oda sayısı ve kira bedeliyle birlikte burada listeliyoruz. Yeni Fikirtepe'deki Emlak Konut parsellerinde stüdyodan 4+1'e kadar her tipte kiralık daire bulmak mümkün.",
      "Fikirtepe; Kadıköy merkezine, Söğütlüçeşme'ye, Marmaray'a ve E-5'e birkaç dakika mesafede. Bu yüzden hem Avrupa yakasına hem Anadolu yakasının iş merkezlerine gidip gelenler için kiralık konutta öne çıkan bir bölge.",
    ],
    guide: {
      h: "Fikirtepe'de kiralık daire tutarken dikkat edilecekler",
      p: [
        "Sitelerin büyük çoğunluğu yeni olduğu için daire içindeki kusurları teslim sırasında fotoğraflayıp tutanağa geçirmeniz depozitonun iadesinde işinizi kolaylaştırır. Aidatın kapsamını, otopark hakkını ve misafir otoparkı kurallarını yönetimden yazılı olarak öğrenin.",
        "Kira sözleşmesinde artış oranı, depozito, eşya listesi ve tahliye şartlarının açıkça yazılması gerekir. Taşınma günü için nakliyat ve taşınma öncesi temizlik hizmetlerimizi tek talep formundan isteyebilirsiniz.",
      ],
    },
    faq: [
      { q: "Fikirtepe'de kiralık daire bulmak zor mu?", a: "Yeni teslim edilen parsellerle birlikte kiralık stok arttı; ancak metroya ve ana caddeye yakın bloklardaki daireler hızlı kiralanıyor. Arama kaydı oluşturup yeni ilanları takip etmenizi öneririz." },
      { q: "Fikirtepe'de hangi parseller kiralıkta daha çok tercih ediliyor?", a: "Ulaşıma yakınlık, sosyal tesis ve manzara tercihi belirleyici oluyor. Sayfadaki parsel dağılımı, şu an hangi parsellerde ilan olduğunu gösterir." },
    ],
    services: ["kiralama-hizmetleri", "kira-sozlesmesi-hazirlama", "evden-eve-nakliyat", "ev-temizligi"],
  },
  {
    slug: "fikirtepe-kiralik-rezidans",
    keyword: "Fikirtepe kiralık rezidans",
    h1: "Fikirtepe Kiralık Rezidans İlanları",
    title: "Fikirtepe Kiralık Rezidans – Eşyalı 1+0, 1+1, 2+1 Rezidanslar",
    description: "Fikirtepe kiralık rezidans ilanları: eşyalı stüdyo, 1+1 ve 2+1 rezidans daireler, havuzlu ve güvenlikli siteler, metroya yakın seçenekler ve güncel kira bedelleri.",
    kind: "kiralik",
    group: "kiralik",
    short: "Kiralık Rezidans",
    match: (l) => fk(l) && l.kind === "kiralik" && l.type === "Residans",
    intro: [
      "Fikirtepe kiralık rezidans ilanları; resepsiyon, havuz, spor salonu ve 7/24 güvenlik gibi hizmetleri aidat kapsamında sunan projelerdeki daireleri kapsar. Çoğu rezidans eşyalı olarak kiraya verildiği için taşınma maliyeti düşüktür.",
      "Kadıköy'e ve ulaşım akslarına yakınlığı nedeniyle Fikirtepe rezidansları tek yaşayan profesyoneller, öğrenciler ve şirket kiralamaları için öne çıkıyor.",
    ],
    guide: {
      h: "Rezidans kiralarken aidat ve hizmetleri karşılaştırın",
      p: [
        "Rezidanslarda aidat normal sitelere göre yüksektir; ısınma, internet, temizlik ya da resepsiyon hizmetinin aidata dahil olup olmadığını sorun. Aylık toplam maliyeti kira + aidat olarak hesaplamak doğru karşılaştırma sağlar.",
        "Eşyalı rezidanslarda beyaz eşya ve mobilya listesinin sözleşmeye eklenmesi, çıkışta depozito tartışmalarını önler.",
      ],
    },
    faq: [
      { q: "Fikirtepe'de rezidans ile daire arasındaki fark nedir?", a: "Rezidanslar genellikle resepsiyon, concierge ve ortak alan hizmetleri sunan, çoğunlukla eşyalı kiralanan yapılardır. Daireler ise standart site hizmetleriyle ve çoğunlukla eşyasız kiralanır." },
      { q: "Kiralık rezidanslar eşyalı mı?", a: "Fikirtepe'deki kiralık rezidansların önemli kısmı eşyalı ya da yarı eşyalı. İlan kartlarındaki eşya durumunu ve detay sayfasındaki listeyi kontrol edebilirsiniz." },
    ],
    services: ["kiralama-hizmetleri", "kira-sozlesmesi-hazirlama", "ev-temizligi"],
  },
  roomPage("kiralik", "1+0"),
  roomPage("kiralik", "1+1"),
  roomPage("kiralik", "2+1"),
  roomPage("kiralik", "3+1"),
  roomPage("kiralik", "4+1"),
  {
    slug: "fikirtepe-kiralik-esyali-daire",
    keyword: "Fikirtepe kiralık eşyalı daire",
    h1: "Fikirtepe Kiralık Eşyalı Daire İlanları",
    title: "Fikirtepe Kiralık Eşyalı Daire ve Rezidans İlanları",
    description: "Fikirtepe'de kiralık eşyalı daire ve rezidanslar: beyaz eşyalı, mobilyalı, hemen taşınmaya hazır 1+1, 2+1 ve 3+1 ilanlar ile güncel kira bedelleri.",
    kind: "kiralik",
    group: "kiralik",
    short: "Eşyalı Daire",
    match: (l) => fk(l) && l.kind === "kiralik" && living(l) && l.furnished,
    intro: [
      "Fikirtepe kiralık eşyalı daire ilanları; mobilyası ve beyaz eşyası hazır, bavulla taşınılabilecek konutları kapsar. Kısa süreli iş görevleri, şehir değiştirenler ve öğrenciler için en pratik seçenek.",
      "Eşyalı dairelerde kira bedeli eşyasız benzerlerine göre bir miktar yüksek olur; buna karşılık mobilya ve nakliye masrafı ortadan kalkar.",
    ],
    guide: {
      h: "Eşyalı daire teslim alırken",
      p: [
        "Teslim günü tüm eşyaları çalışır durumda olup olmadıklarına göre kontrol edin, fotoğraflayın ve envanter listesini iki taraf imzalasın. Eşyaların sigorta kapsamında olup olmadığını ev sahibiyle konuşun.",
        "Taşınmadan önce derinlemesine temizlik yaptırmak eşyalı dairelerde özellikle önemlidir; ev temizliği hizmetimizden randevu alabilirsiniz.",
      ],
    },
    faq: [{ q: "Eşyalı dairelerde depozito daha mı yüksek?", a: "Eşyalı dairelerde depozito genellikle 2–3 kira bedeli arasında belirlenir; tutar ev sahibiyle yapılan sözleşmeye bağlıdır." }],
    services: ["kira-sozlesmesi-hazirlama", "ev-temizligi", "dask-konut-sigortasi"],
  },
  {
    slug: "fikirtepe-kiralik-dukkan",
    keyword: "Fikirtepe kiralık dükkan",
    h1: "Fikirtepe Kiralık Dükkan ve İş Yeri İlanları",
    title: "Fikirtepe Kiralık Dükkan – Cadde Üzeri ve Site Altı İş Yerleri",
    description: "Fikirtepe kiralık dükkan ilanları: cadde üzeri, site altı ve metro çıkışına yakın iş yerleri, metrekare ve kira bilgileriyle güncel ticari ilanlar.",
    kind: "kiralik",
    group: "ticari",
    short: "Kiralık Dükkan",
    match: (l) => fk(l) && l.kind === "kiralik" && l.type === "İş Yeri",
    intro: [
      "Fikirtepe kiralık dükkan ilanları; yeni sitelerin zemin katlarındaki ticari alanları ve ana cadde üzerindeki iş yerlerini kapsar. Bölgede on binlerce yeni konutun teslim edilmesiyle market, kafe, eczane, kuaför ve hizmet işletmelerine olan talep artıyor.",
      "Site altı dükkanlar sakinlerin günlük ihtiyaçlarına, cadde üzeri dükkanlar ise geçiş trafiğine hitap eder. Hedef müşterinize göre konum seçmek cironuzu doğrudan etkiler.",
    ],
    guide: {
      h: "Kiralık dükkan seçerken kontrol listesi",
      p: [
        "Dükkanın iş yeri açma ve çalışma ruhsatına uygunluğunu, tapudaki niteliğini (dükkan, mağaza, ofis) ve site yönetim planındaki faaliyet kısıtlarını kontrol edin. Gıda işletmeleri için baca ve havalandırma izni ayrıca önemlidir.",
        "Ticari kira sözleşmelerinde stopaj, KDV, tadilat izni ve tabela hakkı mutlaka yazılmalıdır. Hukuki danışmanlık hizmetimiz sözleşme incelemesinde destek verir.",
      ],
    },
    faq: [
      { q: "Fikirtepe'de hangi işler için dükkan aranıyor?", a: "Yeni yerleşime bağlı olarak market, fırın, kafe, eczane, kuaför, kuru temizleme ve emlak ofisi gibi günlük hizmet işletmelerine talep yüksek." },
      { q: "Kiralık dükkanda stopaj kim öder?", a: "Kiracı şirket ya da şahıs işletmesiyse brüt kira üzerinden stopajı kiracı keser ve vergi dairesine yatırır. Ayrıntı için mali müşavirinize danışmanızı öneririz." },
    ],
    services: ["hukuki-danismanlik", "tadilat-dekorasyon", "kiralama-hizmetleri"],
  },
  {
    slug: "fikirtepe-kiralik-ofis",
    keyword: "Fikirtepe kiralık ofis",
    h1: "Fikirtepe Kiralık Ofis İlanları",
    title: "Fikirtepe Kiralık Ofis – Ulaşıma Yakın Ofis Katları",
    description: "Fikirtepe kiralık ofis ilanları: rezidans içi ofisler ve ofis katları, metrekare, kat ve kira bilgileriyle Kadıköy'e yakın ticari alanlar.",
    kind: "kiralik",
    group: "ticari",
    short: "Kiralık Ofis",
    match: (l) => fk(l) && l.kind === "kiralik" && l.type === "Ofis",
    intro: [
      "Fikirtepe kiralık ofis ilanları; karma projelerdeki ofis katlarını ve rezidans içindeki küçük ölçekli ofisleri kapsar. Kadıköy'e, Ataşehir finans merkezine ve E-5'e yakınlık bölgeyi küçük ve orta ölçekli şirketler için cazip kılıyor.",
    ],
    guide: {
      h: "Ofis kiralarken",
      p: ["Ofisin vergi levhası ve ticaret sicil adresi olarak kullanılabilmesi için tapudaki niteliğin uygun olması gerekir. Rezidans içi ofislerde yönetim planının ticari kullanıma izin verip vermediğini mutlaka sorun."],
    },
    faq: [{ q: "Rezidans dairesi ofis olarak kullanılabilir mi?", a: "Tapuda konut olarak geçen bağımsız bölümlerin ofis olarak kullanımı yönetim planına ve kat maliklerinin kararına bağlıdır. Sözleşme öncesi kontrol edilmelidir." }],
    services: ["hukuki-danismanlik", "tadilat-dekorasyon"],
  },
  {
    slug: "fikirtepe-satilik-daire",
    keyword: "Fikirtepe satılık daire",
    h1: "Fikirtepe Satılık Daire İlanları",
    title: "Fikirtepe Satılık Daire İlanları – Güncel Fiyatlar",
    description: "Fikirtepe satılık daire ilanları: Emlak Konut parsellerinde 1+1'den 4+1'e satılık daireler, sıfır ve az kullanılmış seçenekler, metrekare ve fiyat bilgileri.",
    kind: "satilik",
    group: "satilik",
    short: "Satılık Daire",
    match: (l) => fk(l) && l.kind === "satilik" && l.type === "Daire",
    intro: [
      "Fikirtepe satılık daire ilanlarını oda sayısı, metrekare, kat ve fiyatıyla bu sayfada bulabilirsiniz. Kentsel dönüşümle baştan yapılanan Fikirtepe, Kadıköy'ün en yeni yapı stoğuna sahip mahallesi.",
      "Oturmak için alacaklar ulaşım ve sosyal donatıya, yatırım için alacaklar ise kira getirisine ve parselin gelecekteki değerine odaklanıyor.",
    ],
    guide: {
      h: "Fikirtepe'de satılık daire alırken",
      p: [
        "Tapu kaydını, iskân durumunu, varsa ipotek ve şerhleri e-Devlet ya da tapu müdürlüğü üzerinden kontrol edin. Devren satışlarda sözleşmenin devredilebilirliğini ve kalan taksitleri yazılı olarak teyit edin.",
        "Konut kredisi kullanacaksanız ekspertiz değeri kredi tutarını belirler. Değerleme ve kredi rehberliği hizmetlerimizle süreci tek noktadan yönetebilirsiniz.",
      ],
    },
    faq: [
      { q: "Fikirtepe'de satılık daireler krediye uygun mu?", a: "İskânı alınmış ve kat mülkiyetine geçmiş daireler genellikle krediye uygundur. Her ilanın kredi uygunluğu detay sayfasında ayrıca belirtilir." },
      { q: "Fikirtepe'de daire almak yatırım için mantıklı mı?", a: "Karar kişisel hedeflerinize ve bütçenize bağlıdır; bu sayfadaki bilgiler yatırım tavsiyesi değildir. Bölgedeki kira seviyesini kiralık ilan sayfalarımızdan karşılaştırabilirsiniz." },
    ],
    services: ["gayrimenkul-degerleme", "kredi-finansman-rehberligi", "alim-satim-danismanligi"],
  },
  roomPage("satilik", "1+1"),
  roomPage("satilik", "2+1"),
  roomPage("satilik", "3+1"),
  roomPage("satilik", "4+1"),
  {
    slug: "fikirtepe-satilik-rezidans",
    keyword: "Fikirtepe satılık rezidans",
    h1: "Fikirtepe Satılık Rezidans İlanları",
    title: "Fikirtepe Satılık Rezidans – Stüdyo ve 2+1 Rezidans Daireler",
    description: "Fikirtepe satılık rezidans ilanları: stüdyo ve 2+1 rezidans daireler, havuzlu ve hizmetli projeler, metrekare ve fiyat bilgileriyle.",
    kind: "satilik",
    group: "satilik",
    short: "Satılık Rezidans",
    match: (l) => fk(l) && l.kind === "satilik" && l.type === "Residans",
    intro: [
      "Fikirtepe satılık rezidans ilanları; hizmetli projelerdeki stüdyo ve küçük metrekareli daireleri kapsar. Kiraya verme kolaylığı nedeniyle rezidanslar yatırımcıların sık baktığı segmentler arasında.",
    ],
    guide: {
      h: "Rezidans alırken aidatı hesaba katın",
      p: ["Rezidanslarda aidat, kira getirisinden düşülmesi gereken kalıcı bir giderdir. Satın almadan önce son 12 ayın aidat tutarlarını ve yönetimin bütçesini isteyin."],
    },
    faq: [{ q: "Rezidans daire kiraya vermek kolay mı?", a: "Ulaşıma yakın, eşyalı ve hizmetli rezidanslar genellikle hızlı kiralanır; kiralama yönetimi hizmetimizle kiracı bulma ve tahsilat süreçlerini devredebilirsiniz." }],
    services: ["kiralama-hizmetleri", "gayrimenkul-degerleme", "ilan-tanitim-hizmeti"],
  },
  {
    slug: "fikirtepe-satilik-dukkan",
    keyword: "Fikirtepe satılık dükkan",
    h1: "Fikirtepe Satılık Dükkan İlanları",
    title: "Fikirtepe Satılık Dükkan – Kiracılı ve Boş Ticari Alanlar",
    description: "Fikirtepe satılık dükkan ilanları: cadde üzeri ve site altı, kiracılı ya da boş ticari alanlar, metrekare ve fiyat bilgileriyle.",
    kind: "satilik",
    group: "ticari",
    short: "Satılık Dükkan",
    match: (l) => fk(l) && l.kind === "satilik" && l.type === "İş Yeri",
    intro: [
      "Fikirtepe satılık dükkan ilanları, yeni yerleşimin ticari ihtiyacına hizmet eden zemin kat iş yerlerini kapsar. Kiracılı dükkanlar alımdan itibaren gelir sağlarken boş dükkanlar kendi işletmesini açmak isteyenler için uygundur.",
    ],
    guide: {
      h: "Kiracılı dükkan alırken",
      p: ["Mevcut kira sözleşmesinin süresini, kira artış şartlarını ve kiracının ödeme geçmişini mutlaka inceleyin. Sözleşme kontrolü için hukuki danışmanlık hizmetimizden destek alabilirsiniz."],
    },
    faq: [{ q: "Ticari alan alırken KDV ödenir mi?", a: "Satıcının durumuna göre ticari gayrimenkul satışlarında KDV doğabilir. Kesin bilgi için mali müşavirinize danışın." }],
    services: ["hukuki-danismanlik", "gayrimenkul-degerleme", "alim-satim-danismanligi"],
  },
];

export const findKeywordPage = (slug: string) => KEYWORD_PAGES.find((p) => p.slug === slug);

export type KwStats = { count: number; avg: number; min: number; max: number; avgArea: number; minArea: number; maxArea: number; perM2: number };

export function kwListings(p: KeywordPage): MarketListing[] {
  return ALL_MARKET.filter(p.match).sort((a, b) => a.daysAgo - b.daysAgo || a.price - b.price);
}

export function kwStats(items: MarketListing[]): KwStats | null {
  if (!items.length) return null;
  const prices = items.map((l) => l.price);
  const areas = items.map((l) => l.area);
  const sum = (a: number[]) => a.reduce((x, y) => x + y, 0);
  const round = (n: number, step: number) => Math.round(n / step) * step;
  return {
    count: items.length,
    avg: round(sum(prices) / items.length, items[0].kind === "kiralik" ? 500 : 50000),
    min: Math.min(...prices),
    max: Math.max(...prices),
    avgArea: Math.round(sum(areas) / items.length),
    minArea: Math.min(...areas),
    maxArea: Math.max(...areas),
    perM2: round(sum(prices) / sum(areas), items[0].kind === "kiralik" ? 10 : 1000),
  };
}

export const KW_GROUP_LABEL: Record<KwGroup, string> = { kiralik: "Kiralık Konut", satilik: "Satılık Konut", ticari: "Ticari" };
