import type { IconName } from "@/components/Icon";

export type ServiceItem = {
  slug: string;
  /** kartta iki satır: [1. satır, 2. satır] */
  title: [string, string?];
  short: string;
  icon: IconName;
  photo: string;
  seoTitle: string;
  intro: string;
  includes: string[];
  steps: { title: string; text: string }[];
  faq: { q: string; a: string }[];
  /** ilgili blog yazısı */
  related?: { title: string; href: string };
};

export const SERVICES: ServiceItem[] = [
  {
    slug: "alim-satim-danismanligi",
    title: ["Alım - Satım", "Danışmanlığı"],
    short: "Konut, işyeri, arsa ve ticari mülklerde güvenli alım-satım süreçleri yönetiyoruz.",
    icon: "home",
    photo: "/hizmetler/alim-satim.jpg",
    seoTitle: "Fikirtepe Emlak Danışmanlığı – Alım Satım Danışmanı",
    intro:
      "Bir gayrimenkulü alırken ya da satarken doğru fiyat, eksiksiz belge kontrolü ve güvenli bir tapu süreci her şeyden önemlidir. Yetki belgeli danışmanlarımız; portföy araştırmasından pazarlığa, tapu kaydı ve iskân kontrolünden tapu devrine kadar sürecin her adımında yanınızda olur. Fikirtepe’nin parsel ve blok yapısını yakından tanıdığımız için bölgedeki alım-satımlarda size doğru ve belgeye dayalı bilgi sunarız.",
    includes: [
      "Bütçenize ve kriterlerinize uygun portföy araştırması",
      "Piyasa karşılaştırmasıyla gerçekçi fiyat analizi",
      "Tapu kaydı, şerh, ipotek ve iskân kontrolü",
      "Alıcı ve satıcı arasında pazarlık ve ön sözleşme desteği",
      "Kredi süreci ve banka ekspertizinde yönlendirme",
      "Tapu randevusu ve devir gününde eşlik",
    ],
    steps: [
      { title: "Ön Görüşme", text: "İhtiyacınızı, bütçenizi ve zaman planınızı dinliyoruz." },
      { title: "Araştırma ve Analiz", text: "Uygun seçenekleri belgeleriyle birlikte karşılaştırıyoruz." },
      { title: "Pazarlık ve Sözleşme", text: "Fiyat ve şartları netleştirip yazılı hale getiriyoruz." },
      { title: "Tapu ve Teslim", text: "Tapu devrinden anahtar teslimine kadar süreci tamamlıyoruz." },
    ],
    faq: [
      { q: "Hizmet bedeli ne kadar?", a: "Satışta hizmet bedeli, yönetmelik gereği satış bedelinin KDV hariç yüzde 4’ünü aşamaz ve aksi yazılı kararlaştırılmadıkça alıcı ile satıcı arasında eşit paylaşılır." },
      { q: "Yalnızca Fikirtepe’de mi hizmet veriyorsunuz?", a: "Fikirtepe uzmanlık alanımız olmakla birlikte İstanbul genelinde konut, işyeri ve arsa alım-satımında destek veriyoruz." },
      { q: "Kat irtifaklı daire alırken de destek oluyor musunuz?", a: "Evet. Kat irtifakı ve kat mülkiyeti durumunu, iskân sürecini ve olası masrafları satın almadan önce sizinle birlikte değerlendiriyoruz." },
    ],
    related: { title: "Fikirtepe’de Satılık Daire Kontrol Listesi", href: "/blog/fikirtepe-satilik-daire-alirken-kontrol-listesi" },
  },
  {
    slug: "kiralama-hizmetleri",
    title: ["Kiralama", "Hizmetleri"],
    short: "Konut ve ticari gayrimenkulleriniz için doğru kiracı, güvenli sözleşme ve kesintisiz takip.",
    icon: "svcSearch",
    photo: "/hizmetler/kiralama.jpg",
    seoTitle: "Fikirtepe Kiralama Hizmetleri – Kiralık Daire Yönetimi",
    intro:
      "İster dairenizi kiraya vermek isteyin ister kiralık ev arayın; doğru fiyat, doğru kişi ve sağlam bir sözleşme kiralama sürecinin temelidir. Ev sahipleri için ilan hazırlığından kiracı ön değerlendirmesine, kiracılar için uygun daire araştırmasından teslim tutanağına kadar süreci uçtan uca yönetiyoruz.",
    includes: [
      "Parsel, blok ve kata göre gerçekçi kira bedeli belirleme",
      "Profesyonel ilan metni ve fotoğraf yönlendirmesi",
      "Kiracı adaylarının ön değerlendirmesi",
      "Kira sözleşmesi, demirbaş listesi ve depozito düzeni",
      "Teslim tutanağı ve sayaç kayıtları",
      "Kira dönemi boyunca artış ve yenileme hatırlatmaları",
    ],
    steps: [
      { title: "Değerlendirme", text: "Dairenizi ya da aradığınız evi birlikte tanımlıyoruz." },
      { title: "İlan ve Arama", text: "İlanı yayınlıyor veya uygun daireleri listeliyoruz." },
      { title: "Gösterim ve Seçim", text: "Gösterimleri organize edip doğru eşleşmeyi buluyoruz." },
      { title: "Sözleşme ve Teslim", text: "Sözleşmeyi hazırlayıp anahtar teslimini tamamlıyoruz." },
    ],
    faq: [
      { q: "Kiralamada hizmet bedeli ne kadar?", a: "Yönetmeliğe göre kiralamada hizmet bedeli KDV hariç bir aylık kira bedelini geçemez; aksi yazılı kararlaştırılmadıkça taraflar arasında eşit paylaşılır." },
      { q: "Depozito en fazla ne kadar olabilir?", a: "Konut kiralarında depozito üç aylık kira bedelini aşamaz." },
      { q: "Daireyi göstermek için ücret alıyor musunuz?", a: "Hayır. Yalnızca daireyi göstermek için ücret talep edilmez." },
    ],
    related: { title: "Dairenizi Kiraya Verme Rehberi", href: "/blog/fikirtepe-dairenizi-kiraya-verme-rehberi" },
  },
  {
    slug: "gayrimenkul-degerleme",
    title: ["Gayrimenkul", "Değerleme"],
    short: "Uzman ekibimizle mülkünüzün gerçek piyasa değerini profesyonel raporlarla belirliyoruz.",
    icon: "barChart",
    photo: "/hizmetler/degerleme.jpg",
    seoTitle: "Fikirtepe Gayrimenkul Değerleme ve Ekspertiz",
    intro:
      "Bir mülkün doğru değerini bilmek; satış fiyatı belirlemek, kira bedelini konumlandırmak, miras paylaşımı ya da yatırım kararı vermek için temel adımdır. Bölgedeki güncel satış ve kiralık ilanları, mülkün konumu, katı, cephesi ve yapı özellikleriyle birlikte değerlendirerek size anlaşılır bir değer analizi sunuyoruz. Resmî işlemler için gereken durumlarda lisanslı değerleme uzmanlarıyla çalışıyoruz.",
    includes: [
      "Yerinde inceleme ve fotoğraflı kayıt",
      "Aynı parsel ve bölgedeki emsal karşılaştırması",
      "Satış ve kira değeri için ayrı tahmin",
      "Tapu, imar ve iskân durumunun değere etkisi",
      "Lisanslı değerleme raporu için yönlendirme",
      "Yatırım getirisi ve amortisman hesabı",
    ],
    steps: [
      { title: "Bilgi Toplama", text: "Mülkün tapu ve teknik bilgilerini alıyoruz." },
      { title: "Yerinde İnceleme", text: "Mülkü yerinde inceleyip özelliklerini kayda geçiriyoruz." },
      { title: "Emsal Analizi", text: "Benzer mülklerin güncel fiyatlarını karşılaştırıyoruz." },
      { title: "Raporlama", text: "Değer aralığını gerekçeleriyle size sunuyoruz." },
    ],
    faq: [
      { q: "Değer analizi resmî rapor yerine geçer mi?", a: "Banka kredisi veya mahkeme gibi resmî işlemler için lisanslı değerleme uzmanının raporu gerekir. Bu durumlarda sizi doğru kuruma yönlendiriyoruz." },
      { q: "Kira değeri de hesaplanıyor mu?", a: "Evet. Satış değerinin yanında dairenin piyasadaki kira değerini de ayrıca tahmin ediyoruz." },
      { q: "Değerleme ne kadar sürer?", a: "Yerinde incelemenin ardından emsal analizi genellikle birkaç iş günü içinde tamamlanır." },
    ],
    related: { title: "Kiralık Daire Yatırımında Amortisman Süresi", href: "/blog/kiralik-daire-yatiriminda-amortisman-suresi" },
  },
  {
    slug: "kira-sozlesmesi-hazirlama",
    title: ["Kira Sözleşmesi", "Hazırlama"],
    short: "Hukuki geçerliliğe sahip, tarafları koruyan profesyonel kira sözleşmeleri hazırlıyoruz.",
    icon: "svcContract",
    photo: "/hizmetler/sozlesme.jpg",
    seoTitle: "Fikirtepe Kira Sözleşmesi Hazırlama",
    intro:
      "Kira sözleşmesi, hem ev sahibini hem de kiracıyı koruyan en önemli belgedir. Kira bedeli, artış oranı, depozito, aidat, demirbaşlar ve kullanım kuralları gibi maddelerin açık ve eksiksiz yazılması, ileride doğabilecek anlaşmazlıkların büyük bölümünü önler. Taraflarla birlikte ihtiyaçlarınıza uygun, güncel mevzuatla uyumlu bir sözleşme hazırlıyoruz.",
    includes: [
      "Kira bedeli, ödeme günü ve ödeme şekli",
      "12 aylık TÜFE ortalamasına uygun artış maddesi",
      "Depozito tutarı ve iade koşulları",
      "Aidat, yakıt ve ortak gider paylaşımı",
      "Fotoğraflı demirbaş listesi",
      "Evcil hayvan, tadilat ve alt kiralama maddeleri",
    ],
    steps: [
      { title: "Bilgilerin Alınması", text: "Taraf ve taşınmaz bilgilerini topluyoruz." },
      { title: "Taslak", text: "İhtiyaca özel sözleşme taslağını hazırlıyoruz." },
      { title: "Gözden Geçirme", text: "Maddeleri taraflarla birlikte netleştiriyoruz." },
      { title: "İmza ve Teslim", text: "İmzalı sözleşme ve teslim tutanağını tamamlıyoruz." },
    ],
    faq: [
      { q: "Kira artışı nasıl belirlenir?", a: "Konut kiralarında yenilenen dönem için artış, önceki kira yılının 12 aylık TÜFE ortalamasını aşamaz." },
      { q: "Sözleşmeyi noterde yapmak zorunlu mu?", a: "Zorunlu değildir; yazılı ve imzalı bir sözleşme geçerlidir. Taraflar isterse noter onayı tercih edilebilir." },
      { q: "Demirbaş listesi neden önemli?", a: "Eşyalı dairelerde demirbaşların durumu, depozito iadesinde çıkabilecek anlaşmazlıkları önlemenin en etkili yoludur." },
    ],
    related: { title: "Kira Sözleşmesi Yaparken Dikkat Edilmesi Gerekenler", href: "/blog/kira-sozlesmesi-yaparken-dikkat-edilmesi-gerekenler" },
  },
  {
    slug: "dask-konut-sigortasi",
    title: ["DASK & Konut", "Sigortası"],
    short: "Evinizi ve sevdiklerinizi olası risklere karşı güvence altına alıyoruz.",
    icon: "svcShield",
    photo: "/hizmetler/sigorta.jpg",
    seoTitle: "Fikirtepe DASK ve Konut Sigortası",
    intro:
      "Zorunlu Deprem Sigortası (DASK), konutlar için yaptırılması zorunlu olan ve deprem sonrası binada oluşabilecek hasarı belirli limitler dahilinde karşılayan bir sigortadır. Eşyalarınız ve DASK limitini aşan hasarlar için ise konut sigortası gerekir. Anlaşmalı sigorta kuruluşlarıyla birlikte mülkünüze uygun poliçe seçeneklerini karşılaştırmanıza yardımcı oluyoruz.",
    includes: [
      "DASK poliçesi başvuru ve yenileme desteği",
      "Konut ve eşya sigortası seçeneklerinin karşılaştırılması",
      "Kiracılar için eşya sigortası yönlendirmesi",
      "Poliçe kapsamı ve teminatların açıklanması",
      "Yenileme tarihi hatırlatmaları",
      "Hasar durumunda başvuru sürecine yönlendirme",
    ],
    steps: [
      { title: "Bilgi Alma", text: "Mülk ve mevcut poliçe bilgilerini alıyoruz." },
      { title: "Karşılaştırma", text: "Uygun teminat ve fiyat seçeneklerini sunuyoruz." },
      { title: "Poliçe", text: "Seçtiğiniz poliçenin düzenlenmesini sağlıyoruz." },
      { title: "Takip", text: "Yenileme tarihlerini sizin için hatırlatıyoruz." },
    ],
    faq: [
      { q: "DASK zorunlu mu?", a: "Evet. Konutlar için Zorunlu Deprem Sigortası yaptırılması gerekir; tapu ve bazı abonelik işlemlerinde poliçe istenebilir." },
      { q: "DASK eşyaları kapsar mı?", a: "Hayır. DASK binayı kapsar; eşyalar için ayrıca konut veya eşya sigortası yaptırmanız gerekir." },
      { q: "Kiracı olarak sigorta yaptırabilir miyim?", a: "Binanın DASK’ı ev sahibinin sorumluluğundadır; kiracılar kendi eşyaları için eşya sigortası yaptırabilir." },
    ],
    related: { title: "Fikirtepe’de Deprem Güvenliği", href: "/blog/fikirtepe-deprem-guvenligi-yeni-konutlar" },
  },
  {
    slug: "evden-eve-nakliyat",
    title: ["Fikirtepe Evden Eve Nakliyat"],
    short: "Güvenilir iş ortaklarımızla sigortalı ve planlı taşınma hizmeti sağlıyoruz.",
    icon: "svcTruck",
    photo: "/hizmetler/nakliyat.jpg",
    seoTitle: "Evden Eve Nakliyat",
    intro:
      "Taşınma günü iyi planlanmadığında hem zaman hem de para kaybı yaşanabilir. Güvenilir nakliyat iş ortaklarımızla birlikte paketlemeden montaja, asansörlü taşımadan sigortaya kadar her adımı planlıyor; yeni sitenizin taşınma kurallarına uygun bir program hazırlıyoruz.",
    includes: [
      "Ücretsiz ekspertiz ve yazılı fiyat teklifi",
      "Profesyonel paketleme malzemesi",
      "Mobilya söküm ve montaj",
      "Gerektiğinde dış cephe asansörü",
      "Sigortalı taşıma",
      "Site yönetimiyle taşınma günü koordinasyonu",
    ],
    steps: [
      { title: "Keşif", text: "Eşya miktarını ve özel ihtiyaçları belirliyoruz." },
      { title: "Teklif", text: "Kalem kalem yazılı teklif sunuyoruz." },
      { title: "Planlama", text: "Tarih, saat ve site kurallarını netleştiriyoruz." },
      { title: "Taşıma", text: "Paketleme, taşıma ve montajı tamamlıyoruz." },
    ],
    faq: [
      { q: "Taşınma ne kadar önceden planlanmalı?", a: "Site yönetimi randevusu ve nakliyat planlaması için en az iki-üç hafta önceden başlamanızı öneririz." },
      { q: "Eşyalar sigortalı mı taşınıyor?", a: "Sigortalı taşıma seçeneği sunuyoruz; teklifte sigorta kapsamı ayrıca belirtilir." },
      { q: "Yüksek katlı binalarda taşıma nasıl yapılıyor?", a: "Yük asansörü kullanımı site yönetimiyle planlanır; gerekirse dış cephe asansörü kullanılır." },
    ],
    related: { title: "Fikirtepe’ye Taşınma Rehberi", href: "/blog/fikirtepeye-tasinma-rehberi" },
  },
  {
    slug: "tadilat-dekorasyon",
    title: ["Tadilat & Dekorasyon"],
    short: "Boya, mutfak, banyo ve iç mekân yenileme projelerinizde anahtar teslim çözümler sunuyoruz.",
    icon: "svcRoller",
    photo: "/hizmetler/tadilat.jpg",
    seoTitle: "Fikirtepe Tadilat ve Dekorasyon",
    intro:
      "Yeni teslim aldığınız dairede eksik imalatların tamamlanmasından kiraya vermeden önce boya-badanaya, mutfak ve banyo yenilemesinden iç mimari düzenlemeye kadar anahtar teslim çözümler sunuyoruz. Tüm çalışmalarda taşıyıcı sisteme kesinlikle müdahale edilmez; site yönetim kurallarına ve çalışma saatlerine uyulur.",
    includes: [
      "Boya, badana ve alçı işleri",
      "Mutfak ve banyo yenileme",
      "Parke, seramik ve zemin uygulamaları",
      "Aydınlatma, perde ve iç mimari düzenleme",
      "Teslim sonrası eksik imalat tamamlama",
      "Kiraya hazırlık paketi",
    ],
    steps: [
      { title: "Keşif", text: "İhtiyaçları yerinde belirleyip ölçü alıyoruz." },
      { title: "Teklif ve Plan", text: "Malzeme, süre ve maliyeti yazılı sunuyoruz." },
      { title: "Uygulama", text: "Site kurallarına uygun şekilde işi tamamlıyoruz." },
      { title: "Teslim", text: "Kontrol listesiyle birlikte teslim ediyoruz." },
    ],
    faq: [
      { q: "Duvar kaldırabilir miyiz?", a: "Taşıyıcı duvar, kolon ve kirişlere kesinlikle müdahale edilmez. Taşıyıcı olmayan bölmelerde de proje ve yönetim onayı gerekir." },
      { q: "Kiracı varken tadilat yapılabilir mi?", a: "Kiracının onayı ve uygun bir program ile küçük çaplı işler yapılabilir; büyük işler için daire boşken çalışmak daha sağlıklıdır." },
      { q: "Malzemeyi biz seçebilir miyiz?", a: "Evet. Malzeme seçeneklerini sizinle birlikte belirliyor, teklifte ayrı ayrı gösteriyoruz." },
    ],
    related: { title: "Küçük Metrekareli Evlerde Alanı Verimli Kullanma", href: "/blog/kucuk-metrekareli-evlerde-alani-verimli-kullanma-ipuclari" },
  },
  {
    slug: "ev-temizligi",
    title: ["Ev Temizliği"],
    short: "Taşınma öncesi ve sonrası profesyonel temizlik hizmeti ile yaşam alanlarınızı hazırlarız.",
    icon: "svcBroom",
    photo: "/hizmetler/temizlik.jpg",
    seoTitle: "Fikirtepe Ev Temizliği – İnşaat Sonrası Temizlik",
    intro:
      "Yeni teslim edilen dairelerde inşaat tozu, kiracı değişimlerinde ise detaylı temizlik ihtiyacı doğar. Deneyimli ekiplerimizle inşaat sonrası temizlik, taşınma öncesi ve sonrası temizlik ile düzenli ev temizliği hizmeti sunuyoruz.",
    includes: [
      "İnşaat sonrası detaylı temizlik",
      "Taşınma öncesi ve sonrası temizlik",
      "Cam, doğrama ve balkon temizliği",
      "Mutfak dolapları ve ankastre cihaz temizliği",
      "Banyo ve ıslak hacim hijyeni",
      "Kiraya hazırlık temizliği",
    ],
    steps: [
      { title: "Talep", text: "Dairenin büyüklüğünü ve ihtiyacı öğreniyoruz." },
      { title: "Teklif", text: "Kapsam ve fiyatı netleştiriyoruz." },
      { title: "Temizlik", text: "Ekip belirlenen gün ve saatte çalışmayı yapıyor." },
      { title: "Kontrol", text: "Birlikte kontrol edip teslim ediyoruz." },
    ],
    faq: [
      { q: "Temizlik malzemeleri dahil mi?", a: "Evet, profesyonel temizlik malzemeleri ve ekipmanları hizmete dahildir." },
      { q: "İnşaat sonrası temizlik ne kadar sürer?", a: "Dairenin büyüklüğüne göre değişmekle birlikte genellikle bir iş günü içinde tamamlanır." },
      { q: "Site içinde çalışma saatleri var mı?", a: "Site yönetiminin belirlediği çalışma saatlerine uygun şekilde planlama yapıyoruz." },
    ],
  },
  {
    slug: "hukuki-danismanlik",
    title: ["Hukuki Danışmanlık"],
    short: "Kira, tapu, miras ve mülkiyet süreçlerinizde uzman hukuk desteği sağlıyoruz.",
    icon: "svcScales",
    photo: "/hizmetler/hukuk.jpg",
    seoTitle: "Fikirtepe Gayrimenkul Avukatı ve Hukuki Danışmanlık",
    intro:
      "Kira uyuşmazlıkları, tapu ve miras işlemleri, kentsel dönüşüm sözleşmeleri ve hak sahipliği gibi konularda doğru hukuki adımı atmak hak kaybını önler. Anlaşmalı avukatlarımızla gayrimenkul hukukunda danışmanlık desteği sağlıyoruz. Bu hizmet kapsamındaki hukuki görüşler avukatlar tarafından verilir.",
    includes: [
      "Kira sözleşmesi ve kira uyuşmazlıkları",
      "Tahliye ve kira tespit süreçleri",
      "Tapu, şerh ve ipotek konuları",
      "Miras ve veraset işlemleri",
      "Kentsel dönüşüm ve hak sahipliği sözleşmeleri",
      "Satış ve ön sözleşme incelemesi",
    ],
    steps: [
      { title: "Ön Bilgi", text: "Konunuzu ve belgelerinizi kısaca alıyoruz." },
      { title: "Avukat Görüşmesi", text: "Anlaşmalı avukatımızla görüşme planlıyoruz." },
      { title: "Yol Haritası", text: "Hukuki seçenekleri ve süreleri netleştiriyoruz." },
      { title: "Takip", text: "Süreç boyunca iletişimde kalıyoruz." },
    ],
    faq: [
      { q: "Hukuki görüşü kim veriyor?", a: "Hukuki görüş ve temsil, anlaşmalı olduğumuz avukatlar tarafından verilir." },
      { q: "Kentsel dönüşüm sözleşmemi inceletebilir miyim?", a: "Evet. Hak sahipliği sözleşmeleri, fark ödemesi ve teslim maddeleri için avukat incelemesi planlayabiliriz." },
      { q: "Görüşme için hangi belgeler gerekiyor?", a: "Tapu, sözleşme, tebligat ve yazışmaların kopyaları ilk görüşme için yeterlidir." },
    ],
    related: { title: "Fikirtepe’de Hak Sahipliği Rehberi", href: "/blog/fikirtepe-hak-sahipligi-rehberi" },
  },

  {
    slug: "ilan-tanitim-hizmeti",
    title: ["İlan Tanıtım", "Hizmeti"],
    short: "Profesyonel fotoğraf, video ve çoklu kanal tanıtımıyla ilanınızı doğru kitleye ulaştırıyoruz.",
    icon: "rocket",
    photo: "/hizmetler/sv/tanitim-kart.jpg",
    seoTitle: "Fikirtepe Emlak İlan Tanıtım Hizmeti",
    intro:
      "Profesyonel fotoğraf ve video çekimi, 3D sanal tur, etkileyici ilan metni ve çoklu kanal tanıtımıyla gayrimenkul ilanınızı daha fazla kişiye ulaştırıyoruz. Sitemizde öne çıkan ilanların yanı sıra arama ve sosyal medya kanallarında hedefli tanıtım planı hazırlıyor, performansı sizinle düzenli olarak paylaşıyoruz.",
    includes: ["Profesyonel fotoğraf çekimi", "Tanıtım videosu ve drone çekimi", "3D sanal tur (360°)", "Etkileyici ilan metni", "Lokasyon ve çevre analizi", "Sosyal medya tanıtım paketleri"],
    steps: [
      { title: "Planlama", text: "Hedef kitle ve strateji belirlenir." },
      { title: "Hazırlık", text: "Fotoğraf, video ve içerikler oluşturulur." },
      { title: "Yayına Alma", text: "Tüm kanallarda tanıtım başlatılır." },
      { title: "Raporlama", text: "Performans sonuçları sizinle paylaşılır." },
    ],
    faq: [],
    related: { title: "Dairenizi Kiraya Verme Rehberi", href: "/blog/fikirtepe-dairenizi-kiraya-verme-rehberi" },
  },
  {
    slug: "kredi-finansman-rehberligi",
    title: ["Kredi ve Finansman", "Rehberliği"],
    short: "Konut kredisi ve ödeme planlarını karşılaştırarak size en uygun finansman yolunu birlikte buluyoruz.",
    icon: "housePercent",
    photo: "/hizmetler/sv/kredi-kart.jpg",
    seoTitle: "Fikirtepe Konut Kredisi ve Finansman Rehberliği",
    intro:
      "Konut sahibi olmak isteyenler için farklı bankaların kredi seçeneklerini, ödeme planlarını ve şartlarını karşılaştırıyor; gelir durumunuza ve satın almak istediğiniz konuta en uygun finansman modelini birlikte belirliyoruz. Kredi onayı ve faiz oranları bankaların kendi değerlendirmesine bağlıdır.",
    includes: ["Banka karşılaştırması", "Ödeme planı hesaplama", "Belge hazırlığında rehberlik", "Ekspertiz sürecinde destek", "Başvuru takibi", "Tapu sürecine kadar eşlik"],
    steps: [
      { title: "Başvuru Yapın", text: "Formu doldurarak finansman talebinizi iletin." },
      { title: "Uzman Analizi", text: "Size uygun seçenekleri belirleyelim." },
      { title: "Banka Teklifleri", text: "Teklifleri karşılaştıralım." },
      { title: "Sonuç ve Süreç", text: "Alım sürecini birlikte tamamlayalım." },
    ],
    faq: [],
    related: { title: "İlk Evini Alacaklar İçin Kredi Başvuru Rehberi", href: "/blog/ilk-evini-alacaklar-icin-kredi-basvuru-rehberi" },
  },
];

export const findService = (slug: string) => SERVICES.find((s) => s.slug === slug);
export const serviceHref = (s: Pick<ServiceItem, "slug">) => `/hizmetler/${s.slug}`;
export const serviceName = (s: ServiceItem) => s.title.filter(Boolean).join(" ");
