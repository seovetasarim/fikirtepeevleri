export type BlogCategory = { slug: string; name: string };

export const BLOG_CATEGORIES: BlogCategory[] = [
  { slug: "fikirtepe-rehberi", name: "Fikirtepe Rehberi" },
  { slug: "emlak-yatirimi", name: "Emlak Yatırımı" },
  { slug: "konut-kredisi", name: "Konut Kredisi" },
  { slug: "kira-piyasasi", name: "Kira Piyasası" },
  { slug: "tapu-hukuk", name: "Tapu ve Hukuk" },
  { slug: "dekorasyon", name: "Dekorasyon & Yaşam" },
];

export type BlogPost = {
  id: number;
  category: string; // slug
  title: string;
  excerpt: string;
  date: string;
  views: number;
  image: string;
  href: string;
  /** SEO için elle verilen adres (yoksa başlıktan üretilir) */
  slug?: string;
};

// Örnek yazılar (blog yönetimi gelene kadar)
const RAW_POSTS: BlogPost[] = [
  { id: 1, category: "fikirtepe-rehberi", title: "Fikirtepe’de Yatırım Yapmak İçin 5 Güçlü Neden", excerpt: "İstanbul’un dönüşümdeki en önemli bölgelerinden biri olan Fikirtepe, sunduğu konum, ulaşım ve değer artışı potansiyeliyle yatırımcıların gözdesi olmaya devam ediyor.", date: "25 Kasım 2026", views: 3742, image: "/blog/detay/kapak.jpg", href: "#" },
  { id: 2, category: "konut-kredisi", title: "2026 Güncel Konut Kredisi Faiz Oranları ve Koşulları", excerpt: "Bankaların güncel konut kredisi faiz oranlarını, vade seçeneklerini ve başvuru şartlarını karşılaştırdık.", date: "24 Kasım 2026", views: 2190, image: "/blog/kredi.jpg", href: "#" },
  { id: 3, category: "kira-piyasasi", title: "Kira Sözleşmesi Yaparken Dikkat Edilmesi Gerekenler", excerpt: "Depozito, kira artış oranı ve tahliye maddeleri: imzadan önce kontrol etmeniz gereken her şey.", date: "22 Kasım 2026", views: 1875, image: "/blog/anahtar.jpg", href: "#" },
  { id: 4, category: "tapu-hukuk", title: "Tapu İşlemlerinde Sık Yapılan Hatalar ve Çözümleri", excerpt: "Tapu devrinde en sık karşılaşılan hatalar, eksik evraklar ve masrafları azaltmanın yolları.", date: "20 Kasım 2026", views: 1642, image: "/blog/liste/tapu2.jpg", href: "#" },
  { id: 5, category: "dekorasyon", title: "Küçük Metrekareli Evlerde Alanı Verimli Kullanma İpuçları", excerpt: "Çok amaçlı mobilyalar, doğru renk seçimi ve depolama çözümleriyle küçük evleri ferahlatın.", date: "18 Kasım 2026", views: 1276, image: "/blog/liste/studyo.jpg", href: "#" },
  { id: 6, category: "emlak-yatirimi", title: "Kentsel Dönüşüm Bölgelerinde Değer Artışı Nasıl Hesaplanır?", excerpt: "Dönüşüm bölgelerinde metrekare fiyatlarını etkileyen faktörler ve getiri hesaplama yöntemleri.", date: "16 Kasım 2026", views: 1154, image: "/blog/liste/vinc.jpg", href: "#" },
  { id: 7, category: "fikirtepe-rehberi", title: "Fikirtepe’de Ulaşım: Metro, Marmaray ve Yeni Bağlantı Yolları", excerpt: "Bölgeden şehrin dört bir yanına en hızlı nasıl ulaşılır? Güncel raylı sistem ve yol bağlantıları.", date: "14 Kasım 2026", views: 2031, image: "/blog/detay/ulasim.jpg", href: "#" },
  { id: 8, category: "kira-piyasasi", title: "Kadıköy’de Kira Artış Oranları: 2026 Son Çeyrek", excerpt: "Kadıköy ve Fikirtepe’de oda sayısına göre ortalama kira bedelleri ve son çeyrekteki değişim.", date: "12 Kasım 2026", views: 1488, image: "/blog/liste/semt.jpg", href: "#" },
  { id: 9, category: "konut-kredisi", title: "İlk Evini Alacaklar İçin Kredi Başvuru Rehberi", excerpt: "Peşinat, gelir belgesi ve kredi notu: ilk kez ev alacaklar için adım adım başvuru süreci.", date: "10 Kasım 2026", views: 987, image: "/blog/detay/deger.jpg", href: "#" },
  { id: 10, category: "emlak-yatirimi", title: "Kiralık Daire Yatırımında Amortisman Süresi", excerpt: "Satın alma fiyatı, kira geliri ve giderlerle bir dairenin kendini kaç yılda ödeyeceğini hesaplayın.", date: "8 Kasım 2026", views: 1302, image: "/blog/gol.jpg", href: "#" },
  { id: 11, category: "dekorasyon", title: "Kiracılar İçin İz Bırakmayan Dekorasyon Fikirleri", excerpt: "Duvarı delmeden, boyamadan evinizi kişiselleştirmenin pratik ve şık yolları.", date: "6 Kasım 2026", views: 864, image: "/blog/liste/salon2.jpg", href: "#" },
  { id: 12, category: "fikirtepe-rehberi", title: "Fikirtepe’de Site Seçerken Bakmanız Gereken 7 Özellik", excerpt: "Güvenlik, otopark, sosyal alanlar ve aidat: site seçerken gözden kaçırmamanız gerekenler.", date: "4 Kasım 2026", views: 1719, image: "/blog/liste/proje.jpg", href: "#" },
  { id: 13, category: "tapu-hukuk", title: "Kiracı ve Ev Sahibinin Yasal Hakları", excerpt: "Kira artışı, tahliye ve depozito iadesinde kanunun taraflara tanıdığı haklar.", date: "2 Kasım 2026", views: 742, image: "/blog/tapu.jpg", href: "#" },
];

// Fikirtepe rehber yazıları (uzun içerik, SEO odaklı)
const FIKIRTEPE_POSTS: BlogPost[] = [
  { id: 14, slug: "fikirtepe-kentsel-donusum-sureci", category: "fikirtepe-rehberi", title: "Fikirtepe Kentsel Dönüşüm Süreci: 2012’den Yeni Fikirtepe’ye Adım Adım", excerpt: "Fikirtepe kentsel dönüşümü nasıl başladı, neden uzadı ve 2026’da teslimatların başlamasıyla ne değişti? Hak sahipleri, kiracılar ve yatırımcılar için kapsamlı rehber.", date: "2 Aralık 2026", views: 1284, image: "/blog/yazilar/fikirtepe-kentsel-donusum-sureci.jpg", href: "#" },
  { id: 15, slug: "fikirtepe-parselleri-rehberi", category: "fikirtepe-rehberi", title: "Fikirtepe Parselleri Rehberi: 2’den 19’a Parseller, Projeler ve Bloklar", excerpt: "Yeni Fikirtepe’deki 18 parselin yüklenici firmaları, blokları ve konumları; parsel bilgisiyle kiralık ve satılık ilan aramanın en kolay yolu.", date: "1 Aralık 2026", views: 1163, image: "/blog/yazilar/fikirtepe-parselleri-rehberi.jpg", href: "#" },
  { id: 16, slug: "fikirtepe-kiralik-daire-rehberi", category: "kira-piyasasi", title: "Fikirtepe’de Kiralık Daire Ararken Bilmeniz Gereken 12 Konu", excerpt: "Aidattan depozitoya, parsel seçiminden kira sözleşmesine: Fikirtepe’de kiralık daire ararken adım adım kontrol listesi.", date: "30 Kasım 2026", views: 1517, image: "/blog/yazilar/fikirtepe-kiralik-daire-rehberi.jpg", href: "#" },
  { id: 17, slug: "fikirtepe-satilik-daire-alirken-kontrol-listesi", category: "tapu-hukuk", title: "Fikirtepe’de Satılık Daire Alırken Tapu, İskân ve Kat Mülkiyeti Kontrol Listesi", excerpt: "Kat irtifakı mı kat mülkiyeti mi, iskân var mı, tapuda şerh bulunuyor mu? Fikirtepe’de daire satın almadan önce yapmanız gereken tüm kontroller.", date: "29 Kasım 2026", views: 1092, image: "/blog/yazilar/fikirtepe-satilik-daire-alirken-kontrol-listesi.jpg", href: "#" },
  { id: 18, slug: "fikirtepe-mahallesi-yasam-rehberi", category: "fikirtepe-rehberi", title: "Fikirtepe’de Yaşam: Mahalle Rehberi, Sosyal Donatılar ve Günlük Hayat", excerpt: "Ulaşım, millet bahçesi, okullar, alışveriş ve site yaşamı: Fikirtepe’de günlük hayatın bütün yönleriyle mahalle rehberi.", date: "28 Kasım 2026", views: 1348, image: "/blog/yazilar/fikirtepe-mahallesi-yasam-rehberi.jpg", href: "#" },
  { id: 19, slug: "fikirtepe-hak-sahipligi-rehberi", category: "tapu-hukuk", title: "Fikirtepe’de Hak Sahipliği: Haklar, Sözleşme ve Teslim Süreci Rehberi", excerpt: "6306 sayılı Kanun, salt çoğunluk kuralı, sözleşme maddeleri, kura ve tapu süreci: Fikirtepe hak sahiplerinin bilmesi gereken her şey.", date: "27 Kasım 2026", views: 986, image: "/blog/yazilar/fikirtepe-hak-sahipligi-rehberi.jpg", href: "#" },
  { id: 20, slug: "fikirtepe-dairenizi-kiraya-verme-rehberi", category: "kira-piyasasi", title: "Fikirtepe’de Dairenizi Kiraya Verme Rehberi: Doğru Fiyat, Doğru Kiracı, Güvenli Sözleşme", excerpt: "Yeni teslim aldığınız daireyi kiraya vermeden önce: hazırlık, fiyatlandırma, ilan, kiracı seçimi, sözleşme ve vergi adımları.", date: "26 Kasım 2026", views: 874, image: "/blog/yazilar/fikirtepe-dairenizi-kiraya-verme-rehberi.jpg", href: "#" },
  { id: 21, slug: "fikirtepe-emlak-ofisi-secimi", category: "emlak-yatirimi", title: "Fikirtepe’de Emlak Ofisi Seçimi: Yetki Belgesi, Hizmet Bedeli ve Güvenilir Danışman", excerpt: "Yetki belgesi, yasal hizmet bedeli sınırları, aracılık sözleşmesi ve uyarı işaretleri: Fikirtepe’de doğru emlak ofisini seçme rehberi.", date: "26 Kasım 2026", views: 812, image: "/blog/yazilar/fikirtepe-emlak-ofisi-secimi.jpg", href: "#" },
  { id: 22, slug: "fikirtepeye-tasinma-rehberi", category: "dekorasyon", title: "Fikirtepe’ye Taşınma Rehberi: Abonelikler, Nakliyat ve İlk 30 Gün Kontrol Listesi", excerpt: "Site yönetimi, nakliyat, elektrik-su-doğalgaz abonelikleri, adres değişikliği ve ilk 30 gün: Fikirtepe’ye sorunsuz taşınmanın yol haritası.", date: "25 Kasım 2026", views: 731, image: "/blog/yazilar/fikirtepeye-tasinma-rehberi.jpg", href: "#" },
  { id: 23, slug: "fikirtepe-deprem-guvenligi-yeni-konutlar", category: "emlak-yatirimi", title: "Fikirtepe’de Deprem Güvenliği: Yeni Konutlarda Nelere Bakmalısınız?", excerpt: "Türkiye Bina Deprem Yönetmeliği, yapı denetimi, iskân ve DASK: Fikirtepe’de yeni bir dairede deprem güvenliğini değerlendirme rehberi.", date: "25 Kasım 2026", views: 902, image: "/blog/yazilar/fikirtepe-deprem-guvenligi-yeni-konutlar.jpg", href: "#" },
];

const TR: Record<string, string> = { ç: "c", ğ: "g", ı: "i", ö: "o", ş: "s", ü: "u", â: "a", î: "i", û: "u" };

export const slugify = (t: string) =>
  t
    .toLocaleLowerCase("tr")
    .replace(/[çğıöşüâîû]/g, (c) => TR[c] ?? c)
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export const BLOG_POSTS: (BlogPost & { slug: string })[] = [...FIKIRTEPE_POSTS, ...RAW_POSTS].map((p) => {
  const slug = p.slug ?? slugify(p.title);
  return { ...p, slug, href: `/blog/${slug}` };
});

export const findPost = (slug: string) => BLOG_POSTS.find((p) => p.slug === slug);
