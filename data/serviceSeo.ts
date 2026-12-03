/** Hizmet sayfalarının altındaki Fikirtepe odaklı SEO bölümü */
export type ServiceSeo = { h: string; p: string[]; faq: { q: string; a: string }[]; keywords: string[] };

export const SERVICE_SEO: Record<string, ServiceSeo> = {
  "ev-temizligi": {
    h: "Fikirtepe ev temizliği",
    p: [
      "Fikirtepe'de yeni teslim edilen dairelerde en sık ihtiyaç duyulan hizmet inşaat sonrası temizlik. Boya, silikon ve alçı tozu, standart temizlik malzemeleriyle çıkmadığı için profesyonel ekipman ve doğru kimyasal gerekir. Ekiplerimiz Emlak Konut parsellerindeki site kurallarına ve çalışma saatlerine uygun şekilde planlama yapar.",
      "Taşınma öncesi ve sonrası temizlik, kiracı değişimlerinde detaylı hijyen ve düzenli ev temizliği için de talep oluşturabilirsiniz. Fiyat; dairenin metrekaresine, oda sayısına ve temizlik türüne göre ücretsiz keşif sonrası netleşir.",
    ],
    faq: [
      { q: "Fikirtepe'de inşaat sonrası temizlik ne kadar sürer?", a: "2+1 bir daire için genellikle tek gün yeterli olur; daha büyük dairelerde ve yoğun kirlilikte ekip sayısı artırılır." },
      { q: "Temizlik malzemelerini kim getiriyor?", a: "Ekipman ve temizlik malzemeleri ekibimiz tarafından getirilir; özel bir ürün tercihiniz varsa talep formunda belirtebilirsiniz." },
      { q: "Hafta sonu temizlik yapılıyor mu?", a: "Site yönetiminin izin verdiği saatlerde hafta sonu da çalışılabilir; randevu talebinizde uygun gün ve saati yazmanız yeterli." },
    ],
    keywords: ["fikirtepe ev temizliği", "fikirtepe inşaat sonrası temizlik", "kadıköy ev temizliği", "taşınma temizliği"],
  },
  "evden-eve-nakliyat": {
    h: "Fikirtepe evden eve nakliyat",
    p: [
      "Fikirtepe'deki yüksek bloklarda taşınma; asansör rezervasyonu, yük asansörü kullanımı ve site giriş izinleri nedeniyle planlama ister. Nakliyat ekibimiz site yönetimiyle önceden iletişime geçer, eşyalarınızı ambalajlayıp sigortalı olarak taşır.",
      "Kadıköy içi, Anadolu yakası ve şehirler arası taşımalarda keşif sonrası sabit fiyat sunulur; mobilya söküm-kurulum ve ambalaj malzemesi teklife dahildir.",
    ],
    faq: [
      { q: "Fikirtepe'de taşınırken asansörlü nakliyat gerekli mi?", a: "Yük asansörü olmayan ya da kullanımı kısıtlı bloklarda dış cephe asansörü gerekebilir; keşifte bina koşullarına göre belirlenir." },
      { q: "Nakliyat sigortalı mı?", a: "Taşıma sırasında oluşabilecek hasarlara karşı sigortalı taşıma yapılır; kapsam teklif belgesinde yazılıdır." },
    ],
    keywords: ["fikirtepe evden eve nakliyat", "kadıköy nakliyat", "fikirtepe asansörlü nakliyat"],
  },
  "tadilat-dekorasyon": {
    h: "Fikirtepe tadilat ve dekorasyon",
    p: [
      "Yeni teslim alınan Fikirtepe dairelerinde en çok mutfak ve banyo yenileme, ankastre değişimi, alçıpan, aydınlatma ve boya-badana işleri yapılıyor. Site yönetim planındaki tadilat saatlerine ve cephe kurallarına uygun çalışıyoruz.",
      "Keşif sonrası kalem kalem fiyatlandırılmış teklif, iş takvimi ve malzeme listesi paylaşılır; iş bitiminde inşaat sonrası temizlik de planlanabilir.",
    ],
    faq: [
      { q: "Sitede tadilat için izin gerekiyor mu?", a: "Çoğu sitede tadilat öncesi yönetime bildirim ve belirli saatlerde çalışma zorunluluğu vardır; izin sürecinde yardımcı oluyoruz." },
      { q: "Tadilat süresi ne kadar?", a: "Boya-badana birkaç gün, mutfak veya banyo yenileme genellikle 1–3 hafta sürer; kesin süre keşifte belirlenir." },
    ],
    keywords: ["fikirtepe tadilat", "fikirtepe dekorasyon", "kadıköy mutfak banyo yenileme"],
  },
  "kira-sozlesmesi-hazirlama": {
    h: "Fikirtepe'de kira sözleşmesi hazırlama",
    p: [
      "Fikirtepe'de kiralık daire tutarken ya da kiraya verirken sözleşmede kira artış oranı, depozito, aidat sorumluluğu, eşya listesi ve tahliye şartlarının açıkça yazılması iki tarafı da korur. Sözleşmeyi güncel mevzuata uygun hazırlıyor, gerekirse tahliye taahhütnamesi ve demirbaş listesini ekliyoruz.",
    ],
    faq: [
      { q: "Kira sözleşmesi noterde mi yapılmalı?", a: "Yazılı sözleşme yeterlidir; noter onayı zorunlu değildir ancak ispat kolaylığı sağlar." },
      { q: "Depozito ne kadar olabilir?", a: "Konut kiralarında güvence bedeli üç aylık kira bedelini aşamaz." },
    ],
    keywords: ["fikirtepe kira sözleşmesi", "kira kontratı hazırlama", "kadıköy kira sözleşmesi"],
  },
  "dask-konut-sigortasi": {
    h: "Fikirtepe DASK ve konut sigortası",
    p: [
      "Fikirtepe'deki her konut için zorunlu deprem sigortası (DASK) tapu, abonelik ve satış işlemlerinde istenir. Yeni binalarda DASK primi yapı tarzı ve metrekareye göre hesaplanır; isteğe bağlı konut sigortasıyla eşya, su baskını ve hırsızlık risklerini de güvenceye alabilirsiniz.",
    ],
    faq: [
      { q: "DASK zorunlu mu?", a: "Evet, tapuya kayıtlı konutlar için zorunlu deprem sigortası yasal bir yükümlülüktür." },
      { q: "Kiracı DASK yaptırabilir mi?", a: "Poliçe konut için düzenlenir; kiracı da ev sahibi adına poliçe yaptırabilir." },
    ],
    keywords: ["fikirtepe dask", "fikirtepe konut sigortası", "kadıköy deprem sigortası"],
  },
  "hukuki-danismanlik": {
    h: "Fikirtepe gayrimenkul hukuku danışmanlığı",
    p: [
      "Fikirtepe'de kentsel dönüşüm, kat karşılığı sözleşmeleri, tapu devri, kira uyuşmazlıkları ve tahliye süreçleri hukuki destek gerektirebilir. Anlaşmalı avukatlarımızla sözleşme incelemesi, ihtarname ve dava süreçlerinde danışmanlık sağlıyoruz.",
    ],
    faq: [{ q: "Kat karşılığı sözleşmesini avukata inceletmeli miyim?", a: "Teslim tarihleri, cezai şartlar ve paylaşım oranları uzun vadeli sonuçlar doğurduğu için imzalamadan önce hukuki inceleme önerilir." }],
    keywords: ["fikirtepe gayrimenkul avukatı", "kentsel dönüşüm avukatı kadıköy", "kira avukatı"],
  },
  "gayrimenkul-degerleme": {
    h: "Fikirtepe gayrimenkul değerleme",
    p: [
      "Fikirtepe'de bir dairenin değeri; parseli, blok konumu, katı, cephesi, manzarası, metroya uzaklığı ve tapu durumuna göre ciddi farklılık gösterir. Değerleme raporumuz bölgedeki emsal ilanları ve güncel piyasa verilerini birlikte değerlendirir.",
    ],
    faq: [{ q: "Değerleme raporu banka kredisinde geçerli mi?", a: "Banka kredilerinde bankanın yetkilendirdiği SPK lisanslı ekspertiz firmasının raporu esas alınır; danışmanlık raporumuz karar sürecinizde ön bilgi sağlar." }],
    keywords: ["fikirtepe ekspertiz", "fikirtepe daire değeri", "kadıköy gayrimenkul değerleme"],
  },
  "alim-satim-danismanligi": {
    h: "Fikirtepe emlak danışmanlığı",
    p: [
      "Fikirtepe'de daire alırken ya da satarken doğru fiyatlama, emsal analizi, tapu ve kredi süreçleri tek elden yönetildiğinde işlem hem hızlanır hem güvenli hale gelir. Danışmanlarımız Emlak Konut parsellerini ve bölgedeki projeleri yakından takip eder.",
    ],
    faq: [{ q: "Danışmanlık hizmet bedeli ne kadar?", a: "Hizmet bedeli işlem türüne göre değişir ve hizmet başlamadan önce yazılı olarak bildirilir." }],
    keywords: ["fikirtepe emlakçı", "fikirtepe emlak danışmanı", "fikirtepe emlak ofisi"],
  },
  "kiralama-hizmetleri": {
    h: "Fikirtepe kiralama hizmetleri",
    p: [
      "Fikirtepe'de dairenizi kiraya vermek istiyorsanız kiracı bulma, referans kontrolü, sözleşme, kira takibi ve bakım süreçlerini sizin adınıza yönetiyoruz. Kiralık arayanlar için de ihtiyaca uygun daireleri listeleyip yerinde gösterim ayarlıyoruz.",
    ],
    faq: [{ q: "Dairemi ne kadar sürede kiraya verebilirim?", a: "Süre; kira bedelinin piyasaya uygunluğuna, dairenin durumuna ve sezona göre değişir. Doğru fiyatlanmış daireler genellikle birkaç hafta içinde kiralanır." }],
    keywords: ["fikirtepe kiraya verme", "fikirtepe kiralama yönetimi", "kiralık daire yönetimi kadıköy"],
  },
  "ilan-tanitim-hizmeti": {
    h: "Fikirtepe emlak ilanı tanıtımı",
    p: [
      "Fikirtepe'de çok sayıda benzer ilan olduğu için profesyonel fotoğraf, video ve doğru başlık ilanınızın öne çıkmasını sağlar. İlanınızı sitemizde öne çıkarır, sosyal medya ve arama reklamlarıyla hedef kitleye ulaştırırız.",
    ],
    faq: [{ q: "Profesyonel fotoğraf çekimi dahil mi?", a: "Seçtiğiniz pakete göre fotoğraf, video ve sanal tur çekimi hizmete dahil edilebilir." }],
    keywords: ["fikirtepe ilan tanıtımı", "emlak ilanı öne çıkarma", "emlak fotoğraf çekimi kadıköy"],
  },
  "kredi-finansman-rehberligi": {
    h: "Fikirtepe'de konut kredisi rehberliği",
    p: [
      "Fikirtepe'de satılık daire alırken kredi uygunluğu; dairenin iskân ve kat mülkiyeti durumuna, ekspertiz değerine ve gelirinize bağlıdır. Bankaların koşullarını karşılaştırmanız ve başvuru belgelerini hazırlamanız için rehberlik ediyoruz.",
    ],
    faq: [{ q: "Fikirtepe'deki her daire krediye uygun mu?", a: "Hayır; kat mülkiyetine geçmemiş ya da iskânı olmayan dairelerde kredi kullanımı kısıtlı olabilir. İlan detayında kredi uygunluğunu kontrol edin." }],
    keywords: ["fikirtepe konut kredisi", "konut kredisi danışmanlığı", "fikirtepe krediye uygun daire"],
  },
};
