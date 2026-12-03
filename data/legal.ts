import type { IconName } from "@/components/Icon";

export type LegalSection = {
  title: string;
  icon: IconName;
  text?: string;
  items?: string[];
  after?: string;
  art?: string; // sağdaki 3D görsel
};

export type LegalPage = {
  slug: string;
  title: string;
  menu: string;
  icon: IconName;
  updated: string;
  intro: string;
  sections: LegalSection[];
  note: string;
};

// Not: Bu metinler genel şablondur; yayına almadan önce bir hukukçuya kontrol ettirilmelidir.
export const LEGAL_PAGES: LegalPage[] = [
  {
    slug: "gizlilik-politikasi",
    title: "Gizlilik Politikası",
    menu: "Gizlilik Politikası",
    icon: "shieldCheck",
    updated: "25 Kasım 2026",
    intro:
      "Fikirtepe Evleri olarak, kullanıcılarımızın gizliliğini önemsiyoruz. Bu gizlilik politikası, platformumuzda toplanan, kullanılan ve korunan kişisel verilere ilişkin esasları açıklamaktadır.",
    sections: [
      {
        title: "Toplanan Veriler",
        icon: "users",
        text: "Platformu kullanırken size ait aşağıdaki veriler toplanabilir:",
        items: [
          "Ad, soyad, e-posta adresi, telefon numarası",
          "Hesap ve profil bilgileri",
          "İlan oluştururken paylaştığınız bilgiler (ilan içeriği, görseller vb.)",
          "IP adresi, cihaz ve tarayıcı bilgileri, çerez verileri",
        ],
        art: "/yasal/art-laptop.png",
      },
      {
        title: "Verilerin Kullanım Amaçları",
        icon: "database",
        text: "Toplanan veriler, aşağıdaki amaçlarla kullanılmaktadır:",
        items: [
          "Hizmetlerimizi sunmak, geliştirmek ve kişiselleştirmek",
          "İlan yayınlama ve yönetim süreçlerini yürütmek",
          "Kullanıcı desteği sağlamak ve iletişim kurmak",
          "Yasal yükümlülüklerimizi yerine getirmek",
        ],
      },
      {
        title: "Verilerin Paylaşılması",
        icon: "users",
        text: "Kişisel verileriniz, yalnızca aşağıdaki durumlarda üçüncü kişilerle paylaşılabilir:",
        items: [
          "Yasal zorunluluklar (mahkeme, resmi kurum talepleri vb.)",
          "Hizmet sağlayıcı iş ortaklarımız (barındırma, ödeme, analiz hizmetleri vb.)",
          "Açık rızanızın bulunduğu durumlar",
        ],
        art: "/yasal/art-cloud.png",
      },
      {
        title: "Veri Güvenliği",
        icon: "shieldCheck",
        text: "Kişisel verileriniz, yetkisiz erişim, kayıp veya kötüye kullanım riskine karşı modern güvenlik önlemleriyle korunmaktadır. Veriler, şifreli iletişim (SSL) ve güvenli sunucularda saklanır.",
      },
      {
        title: "Haklarınız",
        icon: "gear",
        text: "KVKK kapsamında, kişisel verilerinizle ilgili olarak bilgi talep etme, düzeltme, silme, işlenmesini sınırlandırma, veri taşınabilirliği ve itiraz etme haklarına sahipsiniz. Taleplerinizi bizimle iletişim sayfamız üzerinden iletebilirsiniz.",
      },
    ],
    note: "Bu politika, hizmetlerimizde yapılabilecek değişikliklere bağlı olarak güncellenebilir. Güncel metin her zaman bu sayfada paylaşılır.",
  },
  {
    slug: "kullanim-kosullari",
    title: "Kullanım Koşulları",
    menu: "Kullanım Koşulları",
    icon: "document",
    updated: "25 Kasım 2026",
    intro:
      "Bu kullanım koşulları, Fikirtepe Evleri platformunu kullanan tüm ziyaretçi ve üyeler için geçerlidir. Platformu kullanarak aşağıdaki koşulları kabul etmiş sayılırsınız.",
    sections: [
      {
        title: "Hizmetin Kapsamı",
        icon: "home",
        text: "Fikirtepe Evleri; satılık ve kiralık gayrimenkul ilanlarının yayınlandığı, alıcı, satıcı, kiracı ve emlak ofislerini bir araya getiren bir ilan platformudur.",
        items: [
          "Platform, ilan sahipleri ile kullanıcılar arasında aracı konumundadır",
          "Taraflar arasındaki alım-satım ve kira ilişkisine taraf değildir",
          "İlanların doğruluğundan ilan sahibi sorumludur",
        ],
        art: "/yasal/art-document.png",
      },
      {
        title: "Üyelik ve Hesap Güvenliği",
        icon: "user",
        items: [
          "Üyelik sırasında verilen bilgilerin doğru ve güncel olması gerekir",
          "Hesap şifresinin korunmasından kullanıcı sorumludur",
          "Hesabınızda şüpheli bir işlem fark ederseniz bize hemen bildirin",
          "18 yaşından küçükler üyelik oluşturamaz",
        ],
      },
      {
        title: "Kullanıcı Yükümlülükleri",
        icon: "shieldOk",
        text: "Platformu kullanırken aşağıdaki kurallara uyulmalıdır:",
        items: [
          "Yanıltıcı, sahte veya başkasına ait bilgi paylaşmamak",
          "Diğer kullanıcıları rahatsız edecek içerik ve mesaj göndermemek",
          "Platformun işleyişini bozacak teknik girişimlerde bulunmamak",
          "Yürürlükteki mevzuata ve bu koşullara uymak",
        ],
      },
      {
        title: "Ücretli Hizmetler",
        icon: "coins",
        text: "Tek ilan yayınlamak ücretsizdir. Öne çıkarma ve paket hizmetleri ücretlidir; ücretler ve süreler Paketler sayfasında açıkça belirtilir. Satın alınan hizmetler, belirtilen süre boyunca geçerlidir.",
      },
      {
        title: "Fikri Mülkiyet",
        icon: "shieldCheck",
        text: "Platformdaki tasarım, logo, yazılım ve içeriklerin tüm hakları Fikirtepe Evleri’ne aittir. İlan sahiplerinin yüklediği görsel ve metinlerin sorumluluğu ilan sahibine aittir.",
      },
      {
        title: "Sorumluluğun Sınırlandırılması",
        icon: "info",
        text: "Fikirtepe Evleri, ilan içeriklerindeki hata ve eksikliklerden, kullanıcılar arasındaki anlaşmazlıklardan ve platform dışında gerçekleşen işlemlerden doğrudan sorumlu tutulamaz. Koşullara aykırı içerikler önceden bildirim yapılmaksızın kaldırılabilir.",
      },
    ],
    note: "Bu koşullar gerektiğinde güncellenebilir. Güncellemeler bu sayfada yayımlandığı tarihten itibaren geçerli olur.",
  },
  {
    slug: "kvkk-aydinlatma-metni",
    title: "KVKK Aydınlatma Metni",
    menu: "KVKK Aydınlatma Metni",
    icon: "user",
    updated: "25 Kasım 2026",
    intro:
      "6698 sayılı Kişisel Verilerin Korunması Kanunu (“KVKK”) uyarınca, veri sorumlusu sıfatıyla Fikirtepe Evleri olarak kişisel verilerinizin işlenmesine ilişkin sizi bilgilendirmek isteriz.",
    sections: [
      {
        title: "Veri Sorumlusu",
        icon: "office",
        text: "Kişisel verileriniz, veri sorumlusu Fikirtepe Evleri tarafından aşağıda açıklanan kapsamda işlenmektedir. Bize iletişim sayfamızdaki kanallardan ulaşabilirsiniz.",
        art: "/yasal/art-id.png",
      },
      {
        title: "İşlenen Kişisel Veriler",
        icon: "database",
        items: [
          "Kimlik bilgileri: ad, soyad",
          "İletişim bilgileri: e-posta adresi, telefon numarası",
          "Müşteri işlem bilgileri: ilan, talep ve mesaj kayıtları",
          "İşlem güvenliği bilgileri: IP adresi, oturum ve log kayıtları",
        ],
      },
      {
        title: "İşleme Amaçları ve Hukuki Sebepler",
        icon: "target",
        text: "Kişisel verileriniz; üyelik ve ilan hizmetlerinin sunulması, iletişim faaliyetlerinin yürütülmesi, bilgi güvenliğinin sağlanması ve yasal yükümlülüklerin yerine getirilmesi amaçlarıyla, KVKK’nın 5. maddesinde belirtilen sözleşmenin ifası, hukuki yükümlülük, meşru menfaat ve gerektiğinde açık rıza hukuki sebeplerine dayanılarak işlenir.",
      },
      {
        title: "Verilerin Aktarılması",
        icon: "users",
        text: "Kişisel verileriniz; yetkili kamu kurum ve kuruluşlarına, hizmet aldığımız barındırma, ödeme ve altyapı sağlayıcılarına, KVKK’nın 8. ve 9. maddelerinde belirtilen şartlara uygun olarak aktarılabilir.",
      },
      {
        title: "Toplama Yöntemi",
        icon: "document",
        text: "Kişisel verileriniz; internet sitemiz, üyelik ve ilan formları, iletişim formu, e-posta ve telefon kanalları aracılığıyla elektronik ortamda toplanmaktadır.",
      },
      {
        title: "KVKK Kapsamındaki Haklarınız",
        icon: "gear",
        text: "KVKK’nın 11. maddesi uyarınca veri sorumlusuna başvurarak:",
        items: [
          "Kişisel verilerinizin işlenip işlenmediğini öğrenme ve bilgi talep etme",
          "İşlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme",
          "Eksik veya yanlış işlenmişse düzeltilmesini, silinmesini veya yok edilmesini isteme",
          "Aktarıldığı üçüncü kişileri bilme ve zarara uğramanız hâlinde giderilmesini talep etme",
        ],
      },
    ],
    note: "Başvurularınızı iletişim sayfamızdaki kanallar üzerinden iletebilirsiniz. Talepleriniz en geç 30 gün içinde ücretsiz olarak sonuçlandırılır.",
  },
  {
    slug: "ilan-yayinlama-kurallari",
    title: "İlan Yayınlama Kuralları",
    menu: "İlan Yayınlama Kuralları",
    icon: "megaphone",
    updated: "25 Kasım 2026",
    intro:
      "Fikirtepe Evleri’nde yayınlanan tüm ilanların güvenilir, doğru ve kullanıcılar için faydalı olması amacıyla aşağıdaki kurallar belirlenmiştir. İlan veren herkes bu kurallara uymakla yükümlüdür.",
    sections: [
      {
        title: "Genel Kurallar",
        icon: "shieldOk",
        items: [
          "Her ilan yalnızca tek bir gayrimenkule ait olmalıdır",
          "Aynı gayrimenkul için birden fazla ilan açılamaz",
          "İlan sahibi, gayrimenkulün sahibi veya yetkili temsilcisi olmalıdır",
          "Emlak ofisleri ilanlarını kurumsal hesap üzerinden yayınlamalıdır",
        ],
        art: "/yasal/art-megaphone.png",
      },
      {
        title: "İlan Bilgileri",
        icon: "document",
        items: [
          "Fiyat, metrekare, oda sayısı ve konum bilgileri doğru girilmelidir",
          "Başlık ve açıklamada yanıltıcı ifadeler kullanılmamalıdır",
          "İletişim bilgileri ilan açıklamasına yazılmamalı, ilgili alanlara girilmelidir",
        ],
      },
      {
        title: "Fotoğraflar",
        icon: "images",
        items: [
          "Fotoğraflar ilandaki gayrimenkule ait ve güncel olmalıdır",
          "Başka ilanlardan veya internetten alınmış görseller kullanılamaz",
          "Fotoğraflarda logo, telefon numarası veya filigran bulunmamalıdır",
        ],
      },
      {
        title: "Yasaklı İçerikler",
        icon: "warning",
        text: "Aşağıdaki içerikleri barındıran ilanlar onaylanmaz veya yayından kaldırılır:",
        items: [
          "Gerçek dışı, sahte veya kapora dolandırıcılığına yönelik ilanlar",
          "Ayrımcı, hakaret içeren veya genel ahlaka aykırı ifadeler",
          "Gayrimenkul dışı ürün ve hizmet tanıtımları",
        ],
      },
      {
        title: "İnceleme ve Yaptırımlar",
        icon: "shieldCheck",
        text: "Tüm ilanlar yayına alınmadan önce incelenir. Kurallara aykırı ilanlar düzeltilmek üzere geri gönderilebilir, yayından kaldırılabilir; tekrarlayan ihlallerde üyelik askıya alınabilir.",
      },
    ],
    note: "Şüpheli bir ilan fark ederseniz iletişim sayfamızdan ilan bağlantısıyla birlikte bize bildirebilirsiniz.",
  },
  {
    slug: "cerez-politikasi",
    title: "Çerez Politikası",
    menu: "Çerez Politikası",
    icon: "cookie",
    updated: "25 Kasım 2026",
    intro:
      "Fikirtepe Evleri olarak, size daha iyi bir deneyim sunmak için internet sitemizde çerezler kullanıyoruz. Bu politika, hangi çerezleri neden kullandığımızı ve bunları nasıl yönetebileceğinizi açıklar.",
    sections: [
      {
        title: "Çerez Nedir?",
        icon: "info",
        text: "Çerezler, ziyaret ettiğiniz internet siteleri tarafından tarayıcınıza kaydedilen küçük metin dosyalarıdır. Siteyi tekrar ziyaret ettiğinizde tercihlerinizin hatırlanmasını sağlar.",
        art: "/yasal/art-cookie.png",
      },
      {
        title: "Kullandığımız Çerez Türleri",
        icon: "database",
        items: [
          "Zorunlu çerezler: oturum açma ve güvenlik gibi temel işlevler için",
          "İşlevsel çerezler: favoriler, kayıtlı aramalar ve tercihlerinizi hatırlamak için",
          "Analitik çerezler: siteyi nasıl kullandığınızı anlayıp hizmetlerimizi geliştirmek için",
          "Pazarlama çerezleri: yalnızca onay vermeniz hâlinde, size uygun içerik göstermek için",
        ],
      },
      {
        title: "Çerezlerin Kullanım Amaçları",
        icon: "target",
        items: [
          "Sitenin düzgün ve güvenli çalışmasını sağlamak",
          "Oturumunuzu ve tercihlerinizi hatırlamak",
          "Ziyaret istatistiklerini ölçmek ve performansı iyileştirmek",
        ],
      },
      {
        title: "Çerezleri Nasıl Yönetebilirsiniz?",
        icon: "gear",
        text: "Tarayıcınızın ayarlarından çerezleri silebilir veya engelleyebilirsiniz. Zorunlu çerezlerin engellenmesi hâlinde sitenin bazı bölümleri düzgün çalışmayabilir.",
      },
    ],
    note: "Çerez politikamız, kullandığımız teknolojilerdeki değişikliklere göre güncellenebilir. Güncel metin her zaman bu sayfada yer alır.",
  },
];

export const findLegal = (slug: string) => LEGAL_PAGES.find((p) => p.slug === slug);
