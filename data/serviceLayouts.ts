import type { IconName } from "@/components/Icon";

/** Hizmet detay sayfalarının tasarım içerikleri (her hizmetin kendi şablonu) */

export type Step = { icon: IconName; title: string; text: string };
export type Feature = { icon: IconName; label: string };

/** Ortak şablon (özel tasarımı olmayan hizmetler) */
export type GenericPage = {
  layout: "genel";
  heroTitle: [string, string?];
  heroText: string;
  primary: string;
  aboutImage: string;
  aboutText: string;
  badges: Feature[];
  steps: Step[];
  ctaTitle: [string, string];
  ctaText: string;
  ctaButton: string;
};

export const GENERIC: Record<string, GenericPage> = {
  "kira-sozlesmesi-hazirlama": {
    layout: "genel",
    heroTitle: ["Kira Sözleşmesi", "Hazırlama"],
    heroText: "Tarafları koruyan, güncel mevzuata uygun ve eksiksiz kira sözleşmeleriyle içiniz rahat etsin.",
    primary: "Sözleşme Talep Et",
    aboutImage: "/hizmetler/sv/icerik-6.jpg",
    aboutText:
      "Kira bedeli, artış oranı, depozito, aidat, demirbaş listesi ve kullanım kuralları gibi tüm maddeleri sizin ihtiyacınıza göre açık ve eksiksiz yazıyoruz. Hem ev sahibini hem kiracıyı koruyan, imza öncesinde birlikte gözden geçirdiğimiz bir sözleşmeyle olası anlaşmazlıkların önüne geçiyoruz.",
    badges: [
      { icon: "scales", label: "Mevzuata Uygun" },
      { icon: "shieldOk", label: "Tarafları Korur" },
      { icon: "clipboard", label: "Demirbaş Listesi" },
      { icon: "bolt", label: "Hızlı Teslim" },
      { icon: "lock", label: "Gizlilik" },
    ],
    steps: [
      { icon: "calendarPlus", title: "Talep Oluşturun", text: "Formu doldurarak sözleşme talebinizi iletin." },
      { icon: "headset", title: "Bilgileri Alalım", text: "Taraf ve taşınmaz bilgilerini sizinle netleştirelim." },
      { icon: "svcContract", title: "Taslağı Hazırlayalım", text: "İhtiyacınıza özel sözleşme taslağını hazırlayalım." },
      { icon: "check", title: "İmza ve Teslim", text: "Sözleşme ve teslim tutanağıyla süreci tamamlayalım." },
    ],
    ctaTitle: ["Sözleşmenizi", "Güvenle Hazırlayalım!"],
    ctaText: "Hemen talep oluşturun, uzmanlarımız sizin için doğru sözleşmeyi hazırlasın.",
    ctaButton: "Sözleşme Talebi Oluştur",
  },
  "dask-konut-sigortasi": {
    layout: "genel",
    heroTitle: ["DASK & Konut", "Sigortası"],
    heroText: "Evinizi ve sevdiklerinizi olası risklere karşı güvence altına alın, doğru poliçeyi birlikte seçelim.",
    primary: "Sigorta Teklifi Al",
    aboutImage: "/hizmetler/sigorta.jpg",
    aboutText:
      "Zorunlu Deprem Sigortası (DASK) binayı belirli limitler dahilinde güvence altına alır; eşyalarınız ve limit üzeri hasarlar için konut sigortası gerekir. Anlaşmalı sigorta kuruluşlarıyla mülkünüze uygun teminatları karşılaştırıyor, poliçe ve yenileme süreçlerinizi takip ediyoruz.",
    badges: [
      { icon: "shieldOk", label: "DASK Poliçesi" },
      { icon: "home", label: "Konut Sigortası" },
      { icon: "sofa", label: "Eşya Güvencesi" },
      { icon: "calendarCheck", label: "Yenileme Takibi" },
      { icon: "headset", label: "Hasar Desteği" },
    ],
    steps: [
      { icon: "calendarPlus", title: "Talep Oluşturun", text: "Mülk ve mevcut poliçe bilgilerinizi iletin." },
      { icon: "search", title: "Karşılaştıralım", text: "Uygun teminat ve fiyat seçeneklerini sunalım." },
      { icon: "document", title: "Poliçe Düzenleyelim", text: "Seçtiğiniz poliçenin düzenlenmesini sağlayalım." },
      { icon: "bell", title: "Takipte Kalalım", text: "Yenileme tarihlerini sizin için hatırlatalım." },
    ],
    ctaTitle: ["Evinizi", "Güvenceye Alın!"],
    ctaText: "Hemen teklif isteyin, size en uygun poliçeyi birlikte belirleyelim.",
    ctaButton: "Sigorta Teklifi Oluştur",
  },
  "evden-eve-nakliyat": {
    layout: "genel",
    heroTitle: ["Evden Eve", "Nakliyat"],
    heroText: "Güvenilir iş ortaklarımızla sigortalı, planlı ve site kurallarına uygun taşınma hizmeti.",
    primary: "Nakliyat Teklifi Al",
    aboutImage: "/hizmetler/nakliyat.jpg",
    aboutText:
      "Paketlemeden montaja, asansörlü taşımadan sigortaya kadar taşınmanın her adımını planlıyoruz. Yeni sitenizin taşınma saatlerine ve yük asansörü kurallarına uygun bir program hazırlayarak eşyalarınızın güvenle ve zamanında yeni evinize ulaşmasını sağlıyoruz.",
    badges: [
      { icon: "svcTruck", label: "Sigortalı Taşıma" },
      { icon: "layers", label: "Profesyonel Paketleme" },
      { icon: "tools", label: "Söküm & Montaj" },
      { icon: "calendarCheck", label: "Planlı Program" },
      { icon: "shieldOk", label: "Güvenilir Ekip" },
    ],
    steps: [
      { icon: "calendarPlus", title: "Talep Oluşturun", text: "Taşınma tarihinizi ve adreslerinizi iletin." },
      { icon: "search", title: "Keşif Yapalım", text: "Eşya miktarını ve özel ihtiyaçları belirleyelim." },
      { icon: "document", title: "Teklif Sunalım", text: "Kalem kalem yazılı teklifimizi paylaşalım." },
      { icon: "svcTruck", title: "Taşıyalım", text: "Paketleme, taşıma ve montajı tamamlayalım." },
    ],
    ctaTitle: ["Taşınmanızı", "Birlikte Planlayalım!"],
    ctaText: "Hemen teklif alın, taşınma gününüzü sorunsuz geçirin.",
    ctaButton: "Nakliyat Talebi Oluştur",
  },
  "tadilat-dekorasyon": {
    layout: "genel",
    heroTitle: ["Tadilat &", "Dekorasyon"],
    heroText: "Boya, mutfak, banyo ve iç mekân yenileme projelerinizde anahtar teslim çözümler.",
    primary: "Keşif Talep Et",
    aboutImage: "/hizmetler/tadilat.jpg",
    aboutText:
      "Yeni teslim aldığınız dairede eksik imalatların tamamlanmasından kiraya hazırlık boyasına, mutfak ve banyo yenilemesinden iç mimari düzenlemeye kadar projelerinizi uçtan uca yönetiyoruz. Taşıyıcı sisteme kesinlikle müdahale etmeden, site kurallarına ve çalışma saatlerine uygun şekilde çalışıyoruz.",
    badges: [
      { icon: "svcRoller", label: "Boya & Badana" },
      { icon: "tools", label: "Mutfak & Banyo" },
      { icon: "layers", label: "Zemin Uygulamaları" },
      { icon: "bulb", label: "İç Mimari" },
      { icon: "check", label: "Anahtar Teslim" },
    ],
    steps: [
      { icon: "calendarPlus", title: "Talep Oluşturun", text: "Yapmak istediğiniz işleri kısaca anlatın." },
      { icon: "home", title: "Keşif Yapalım", text: "İhtiyaçları yerinde belirleyip ölçü alalım." },
      { icon: "document", title: "Plan ve Teklif", text: "Malzeme, süre ve maliyeti yazılı sunalım." },
      { icon: "check", title: "Teslim Edelim", text: "İşi tamamlayıp kontrol listesiyle teslim edelim." },
    ],
    ctaTitle: ["Evinizi", "Yeniden Tasarlayalım!"],
    ctaText: "Hemen keşif talep edin, projenizi birlikte planlayalım.",
    ctaButton: "Keşif Talebi Oluştur",
  },
  "ev-temizligi": {
    layout: "genel",
    heroTitle: ["Ev", "Temizliği"],
    heroText: "Taşınma öncesi ve sonrası, inşaat sonrası ve düzenli temizlikte profesyonel ekipler.",
    primary: "Temizlik Talep Et",
    aboutImage: "/hizmetler/temizlik.jpg",
    aboutText:
      "Yeni teslim edilen dairelerde inşaat tozundan, kiracı değişimlerinde detaylı hijyen ihtiyacına kadar yaşam alanlarınızı kullanıma hazırlıyoruz. Profesyonel malzeme ve ekipmanlarla, site çalışma saatlerine uygun şekilde planlı temizlik hizmeti sunuyoruz.",
    badges: [
      { icon: "svcBroom", label: "İnşaat Sonrası" },
      { icon: "home", label: "Taşınma Temizliği" },
      { icon: "sofa", label: "Detaylı Hijyen" },
      { icon: "clock", label: "Planlı Program" },
      { icon: "shieldOk", label: "Güvenilir Ekip" },
    ],
    steps: [
      { icon: "calendarPlus", title: "Talep Oluşturun", text: "Dairenin büyüklüğünü ve ihtiyacınızı iletin." },
      { icon: "document", title: "Teklif Alın", text: "Kapsam ve fiyatı sizinle netleştirelim." },
      { icon: "svcBroom", title: "Temizleyelim", text: "Ekibimiz belirlenen gün ve saatte çalışsın." },
      { icon: "check", title: "Kontrol Edin", text: "Birlikte kontrol edip teslim edelim." },
    ],
    ctaTitle: ["Yaşam Alanınızı", "Pırıl Pırıl Yapalım!"],
    ctaText: "Hemen talep oluşturun, ekibimiz size uygun günü planlasın.",
    ctaButton: "Temizlik Talebi Oluştur",
  },
  "hukuki-danismanlik": {
    layout: "genel",
    heroTitle: ["Hukuki", "Danışmanlık"],
    heroText: "Kira, tapu, miras ve kentsel dönüşüm süreçlerinizde anlaşmalı avukatlarımızla yanınızdayız.",
    primary: "Görüşme Talep Et",
    aboutImage: "/hizmetler/hukuk.jpg",
    aboutText:
      "Kira uyuşmazlıkları, tahliye, tapu ve miras işlemleri, kentsel dönüşüm ve hak sahipliği sözleşmeleri gibi konularda doğru hukuki adımı atmanız için anlaşmalı avukatlarımızla görüşme planlıyoruz. Hukuki görüş ve temsil avukatlar tarafından verilir.",
    badges: [
      { icon: "svcScales", label: "Kira Hukuku" },
      { icon: "document", label: "Tapu İşlemleri" },
      { icon: "users", label: "Miras & Veraset" },
      { icon: "buildingCheck", label: "Kentsel Dönüşüm" },
      { icon: "lock", label: "Gizlilik" },
    ],
    steps: [
      { icon: "calendarPlus", title: "Talep Oluşturun", text: "Konunuzu ve belgelerinizi kısaca iletin." },
      { icon: "headset", title: "Ön Görüşme", text: "Talebinizi dinleyip doğru uzmana yönlendirelim." },
      { icon: "svcScales", title: "Avukat Görüşmesi", text: "Anlaşmalı avukatımızla görüşmenizi planlayalım." },
      { icon: "check", title: "Yol Haritası", text: "Hukuki seçenekleri ve süreleri netleştirelim." },
    ],
    ctaTitle: ["Haklarınızı", "Güvenceye Alın!"],
    ctaText: "Hemen görüşme talep edin, uzmanlarımız size en kısa sürede dönsün.",
    ctaButton: "Görüşme Talebi Oluştur",
  },
};

/** Kiralama Yönetimi sayfasındaki sık sorulan sorular */
export const KIRALAMA_FAQ: { q: string; a: string }[] = [
    { q: "Kiralama yönetimi hizmeti tam olarak nedir?", a: "Dairenizin kiraya verilmesinden kira dönemi boyunca takibine kadar tüm süreci sizin adınıza planladığımız ve yürüttüğümüz hizmettir: fiyatlandırma, ilan, kiracı seçimi, sözleşme, tahsilat takibi ve bakım koordinasyonu." },
    { q: "Hizmet bedeli nasıl belirleniyor?", a: "Kiracı bulma aşamasında hizmet bedeli, yönetmelik gereği KDV hariç bir aylık kira bedelini geçemez. Sürekli yönetim hizmeti için bedel, mülkün ve hizmetin kapsamına göre yazılı olarak belirlenir." },
    { q: "Kiracıyı nasıl seçiyorsunuz?", a: "Adaylarla görüşüyor, hane bilgisi, kalış süresi ve ödeme gücü gibi konularda ön değerlendirme yapıyor, uygun adayları onayınıza sunuyoruz. Kişisel veriler yalnızca kira ilişkisi için gerekli ölçüde işlenir." },
    { q: "Kira tahsilatları nasıl yapılıyor?", a: "Kira, sözleşmede belirtilen banka hesabına yatırılır. Ödeme günlerini takip ediyor, gecikme durumunda kiracıyla iletişime geçiyoruz." },
    { q: "Mülkte oluşabilecek arızalarla kim ilgileniyor?", a: "Kiracıdan gelen arıza bildirimlerini alıyor, sizin onayınızla anlaşmalı ustalarımızla onarımı organize ediyoruz." },
    { q: "Sözleşme süresi ve yenileme süreci nasıl işliyor?", a: "Sözleşme bitiminden önce sizi bilgilendiriyor, yenileme döneminde artışı 12 aylık TÜFE ortalamasına uygun şekilde yazılı olarak kiracıya bildiriyoruz." },
    { q: "Hizmeti yalnızca Fikirtepe’de mi veriyorsunuz?", a: "Fikirtepe uzmanlık alanımız olmakla birlikte İstanbul Anadolu Yakası’ndaki konutlar için de hizmet veriyoruz." },
    { q: "Eşyalı daireler için de hizmet veriyor musunuz?", a: "Evet. Eşyalı dairelerde fotoğraflı demirbaş listesi hazırlıyor ve teslim tutanağıyla kayıt altına alıyoruz." },
  ];
