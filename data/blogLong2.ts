import type { Article } from "./blogArticles";

/* Fikirtepe yazıları (2/3): satılık daire kontrolü, mahalle rehberi, hak sahipliği */

export const LONG_2: Record<number, Article> = {
  17: {
    long: true,
    cover: "/blog/yazilar/fikirtepe-satilik-daire-alirken-kontrol-listesi.jpg",
    intro: `Fikirtepe’de satılık daire almak, İstanbul’un merkezî konumlarından birinde yeni ve depreme dayanıklı bir konuta sahip olmak anlamına geliyor. Ancak kentsel dönüşüm bölgelerinde satın alma süreci, oturmuş bir mahallede eski bir daire almaktan farklıdır. Dairenin tapu türü, iskân durumu, hak sahipliği geçmişi ve parselin teslim aşaması doğrudan sizin hakkınızı ve ileride yaşayacağınız süreci belirler.

Bu yazıda Fikirtepe’de satılık daire alırken tapu randevusundan önce kontrol etmeniz gereken her şeyi bir kontrol listesi halinde topladık. Bu liste hukuki danışmanlığın yerini tutmaz; ancak hangi soruları sormanız gerektiğini bilmeniz, hem satıcıyla hem de danışmanınızla çok daha güçlü bir konumda görüşmenizi sağlar. Güncel seçenekleri görmek için [satılık konut ilanlarına](/satilik) göz atabilirsiniz.`,
    sections: [
      {
        title: "Kat İrtifakı mı, Kat Mülkiyeti mi?",
        text: `Bir dairenin tapusunda yazan mülkiyet türü, satın alacağınız şeyin hukuki niteliğini belirler.

### Kat irtifakı
Bina henüz tamamlanmadan ya da iskân alınmadan, proje üzerinden her bağımsız bölüm için kurulan haktır. Kat irtifaklı tapu, arsa payı üzerinde gelecekteki bağımsız bölüme ilişkin bir hak verir. Dönüşüm bölgelerinde yeni teslim edilen dairelerin bir kısmı, iskân süreci tamamlanana kadar bu aşamada kalabilir.

### Kat mülkiyeti
Bina tamamlanıp yapı kullanma izin belgesi (iskân) alındıktan sonra kat irtifakı kat mülkiyetine çevrilir. Kat mülkiyetli tapu, doğrudan bağımsız bölüm üzerinde mülkiyet hakkı verir ve en güvenli aşamadır.

Kat irtifaklı bir daire almak her zaman sakıncalı değildir; ancak bu durumda iskân ve kat mülkiyetine geçiş takvimini, bu süreçte doğabilecek masrafları ve kredi kullanımına etkisini önceden öğrenmeniz gerekir.`,
        image: "/blog/yazilar/ic-4.jpg",
      },
      {
        title: "İskân (Yapı Kullanma İzin Belgesi) Neden Önemli?",
        text: `İskân, binanın onaylı projesine uygun tamamlandığını ve kullanılabileceğini gösteren resmî belgedir. İskânı olmayan binalarda şu sorunlarla karşılaşabilirsiniz:

- Kalıcı elektrik, su ve doğalgaz aboneliği açmada güçlük
- Konut kredisi kullanımında bankaların ek şartlar istemesi ya da krediyi reddetmesi
- İleride satış yaparken alıcıların çekince koyması

Satıcıdan ya da danışmanınızdan binanın iskân durumunu yazılı olarak isteyin. Belediye kayıtlarından da teyit etmek mümkündür. Kredi kullanmayı düşünüyorsanız bankanızın dönüşüm bölgelerindeki konutlar için hangi belgeleri istediğini önceden sorun; kredi sürecini [İlk Evini Alacaklar İçin Kredi Başvuru Rehberi](/blog/ilk-evini-alacaklar-icin-kredi-basvuru-rehberi) yazımızda adım adım anlattık.`,
      },
      {
        title: "Tapu Kaydında Şerh, Haciz ve İpotek Kontrolü",
        text: `Tapu kaydının “beyanlar” ve “şerhler” bölümü, dairenin üzerindeki kısıtlamaları gösterir. Dönüşüm bölgelerinde özellikle şu kayıtlara dikkat edin:

1. **6306 sayılı Kanun kapsamında belirtme:** Taşınmazın kentsel dönüşüm uygulaması kapsamında olduğunu gösterebilir. Bu tek başına olumsuz değildir ama sürecin hangi aşamada olduğunu sormanız gerekir.
2. **İpotek:** Satıcının dairesi üzerinde banka kredisi varsa, satış öncesinde ipoteğin nasıl kaldırılacağı netleşmelidir.
3. **Haciz:** Satıcının borcu nedeniyle konulmuş hacizler satışı engelleyebilir.
4. **İhtiyati tedbir ve dava şerhleri:** Daire üzerinde süren bir dava varsa satın almadan önce mutlaka hukuki destek alın.

Tapu kaydını satıcının e-Devlet üzerinden alacağı belgeyle ya da tapu müdürlüğünden kontrol edebilirsiniz. Tapu sürecinde en sık yapılan hataları [Tapu İşlemlerinde Sık Yapılan Hatalar](/blog/tapu-islemlerinde-sik-yapilan-hatalar-ve-cozumleri) yazımızda topladık.`,
      },
      {
        title: "Satıcı Kim? Hak Sahibi, Yatırımcı ya da Müteahhit",
        text: `Fikirtepe’de satılık dairelerin satıcı profili üç ana gruba ayrılır ve her birinde dikkat edilecek noktalar farklıdır.

### Hak sahibi (eski mülk sahibi)
Dönüşüm öncesinde bölgede mülkü olan ve karşılığında yeni daire alan kişilerdir. Hak sahibinden alırken, dairenin kendisine kesin olarak tahsis edildiğini, tapunun adına çıktığını ve varsa borçlanma ya da fark ödemesi gibi yükümlülüklerin tamamlandığını teyit edin. Hak sahipliği sürecini [Fikirtepe’de Hak Sahipliği Rehberi](/blog/fikirtepe-hak-sahipligi-rehberi) yazımızda ayrıntılı ele aldık.

### Yatırımcı
Daireyi projeden ya da önceki bir sahibinden satın almış kişilerdir. Burada önemli olan, satıcının tapuda malik olarak görünmesi ve satış bedelinin tapuda gerçek değeriyle beyan edilmesidir.

### Müteahhit veya proje satış ofisi
Projeden satışlarda sözleşmenin noter onaylı olup olmadığını, teslim tarihini, gecikme halinde uygulanacak yaptırımları ve ödeme planını dikkatle inceleyin.`,
      },
      {
        title: "Parselin ve Bloğun Teslim Durumunu Öğrenin",
        text: `Fikirtepe’de teslimatlar parsel bazında ilerliyor. Satın almak istediğiniz dairenin bulunduğu parselde:

- Anahtar teslimleri yapıldı mı?
- Geçici kabul tamamlandı mı?
- Ortak alanlar, otopark ve sosyal tesisler kullanıma açık mı?
- Site yönetimi kurulmuş mu, aidat düzeni belli mi?

sorularının cevabını alın. Parsellerin konumları ve blok yapıları için [Fikirtepe Parselleri Rehberi](/blog/fikirtepe-parselleri-rehberi) yazımıza, ilgilendiğiniz parseldeki diğer ilanlar için ana sayfadaki [parsel filtresine](/) bakabilirsiniz. Aynı parselde satılık ve kiralık ilanları karşılaştırmak, hem fiyat hem de kira getirisi hakkında fikir verir.`,
      },
      {
        title: "Dairenin Kendisini Kontrol Edin",
        text: `Yeni bir dairede bile yerinde kontrol şarttır. Satın almadan önce:

- **Metrekare:** Tapudaki yüzölçümü ile satış sözleşmesinde ve ilanda belirtilen brüt/net alanı karşılaştırın.
- **Kat planı:** Dairenin onaylı projedeki planıyla uyumlu olup olmadığına bakın.
- **İmalat kalitesi:** Doğrama, seramik, parke ve boya işçiliği; ıslak hacimlerde su yalıtımı.
- **Tesisat:** Kombi ya da merkezi sistem, pay ölçerler, elektrik panosu.
- **Ortak alanlar:** Asansör, otopark, sığınak, çöp odası ve yangın merdiveni.

Deprem güvenliği tarafında yeni yapılarda nelere bakılabileceğini [Fikirtepe’de Deprem Güvenliği](/blog/fikirtepe-deprem-guvenligi-yeni-konutlar) yazımızda ayrıca anlattık.`,
      },
      {
        title: "Masraflar: Tapu Harcı, Döner Sermaye ve Hizmet Bedeli",
        text: `Satın alma bütçenizi yaparken daire bedeline ek olarak şu kalemleri hesaba katın:

- **Tapu harcı:** Satış bedeli üzerinden alıcı ve satıcı için ayrı ayrı hesaplanır; uygulamada genellikle her iki taraf yüzde 2 öder. Harcın gerçek satış bedeli üzerinden beyan edilmesi, ileride yaşanabilecek vergi sorunlarını önler.
- **Döner sermaye ücreti:** Tapu müdürlüğünde işlem başına alınır.
- **Emlak hizmet bedeli:** Taşınmaz Ticareti Hakkında Yönetmelik’e göre satışta hizmet bedeli, satış bedelinin KDV hariç yüzde 4’ünü aşamaz ve aksi yazılı olarak kararlaştırılmadıkça alıcı ile satıcı arasında eşit paylaşılır.
- **Ekspertiz ve kredi masrafları:** Kredi kullanacaksanız bankanın ekspertiz ücreti ve kredi tahsis masrafları.
- **DASK ve konut sigortası:** Zorunlu deprem sigortası olmadan tapu işlemi yapılamaz.

Güncel harç oranları ve döner sermaye ücretleri her yıl değişebileceği için işlem öncesinde tapu müdürlüğünden güncel tutarları teyit edin. Kredi faizleri ve koşulları için [Güncel Konut Kredisi Faiz Oranları](/blog/2026-guncel-konut-kredisi-faiz-oranlari-ve-kosullari) yazımıza göz atabilirsiniz.`,
      },
      {
        title: "Ödeme ve Tapu Günü: Güvenli Bir Süreç İçin",
        text: `Tapu günü yaşanan sorunların çoğu, ödeme şekliyle ilgilidir. Kendinizi korumak için:

1. Büyük tutarları elden ödemeyin; banka havalesi ya da bankaların sunduğu güvenli ödeme sistemlerini tercih edin.
2. Kaporayı yalnızca yazılı bir ön sözleşmeyle ve satıcının malik olduğunu teyit ettikten sonra verin.
3. Tapu randevusunu kendiniz ya da danışmanınızla birlikte e-Devlet üzerinden takip edin.
4. Tapuda imzadan önce taşınmaz bilgilerini (ada, parsel, bağımsız bölüm numarası, blok) son kez kontrol edin.

Güvenilir bir danışmanla çalışmak bu süreçte işinizi kolaylaştırır. Bölgedeki yetki belgeli ofisleri [Emlak Ofisleri](/emlak-ofisleri) sayfamızda inceleyebilir, ofis seçerken nelere dikkat etmeniz gerektiğini [Fikirtepe’de Emlak Ofisi Seçimi](/blog/fikirtepe-emlak-ofisi-secimi) yazımızda okuyabilirsiniz.`,
      },
      {
        title: "Yatırım Amaçlı Alıyorsanız",
        text: `Daireyi kiraya vermek amacıyla alıyorsanız, aynı parsel ve bloktaki kiralık ilanları incelemek size gerçekçi bir kira beklentisi sunar. Kira getirisi ile satın alma bedelini karşılaştırarak dairenin kendini kaç yılda amorti edeceğini [Kiralık Daire Yatırımında Amortisman Süresi](/blog/kiralik-daire-yatiriminda-amortisman-suresi) yazımızdaki yöntemle hesaplayabilirsiniz.

Satın aldıktan sonra daireyi kiraya vermeye karar verirseniz, fiyatlandırmadan kiracı seçimine kadar tüm adımları [Dairenizi Kiraya Verme Rehberi](/blog/fikirtepe-dairenizi-kiraya-verme-rehberi) yazımızda bulabilir, ilanınızı [ilan ver](/ilan-ver) sayfasından birkaç dakikada yayınlayabilirsiniz.`,
      },
    ],
    faq: [
      { q: "Kat irtifaklı daire almak riskli mi?", a: "Tek başına riskli değildir; ancak iskân ve kat mülkiyetine geçiş takvimini, olası masrafları ve kredi kullanımına etkisini satın almadan önce öğrenmeniz gerekir." },
      { q: "Satışta emlakçı ne kadar hizmet bedeli alabilir?", a: "Taşınmaz Ticareti Hakkında Yönetmelik’e göre satışta hizmet bedeli, satış bedelinin KDV hariç yüzde 4’ünü aşamaz; aksi yazılı kararlaştırılmadıkça alıcı ve satıcı arasında eşit paylaşılır." },
      { q: "Tapu kaydındaki 6306 belirtmesi ne anlama gelir?", a: "Taşınmazın 6306 sayılı Kanun kapsamındaki kentsel dönüşüm uygulamasına dahil olduğunu gösterebilir. Sürecin hangi aşamada olduğunu satıcıdan ve resmî kayıtlardan teyit etmeniz gerekir." },
      { q: "İskânı olmayan daireye kredi çıkar mı?", a: "Bankalar iskânı olmayan konutlarda ek şartlar isteyebilir ya da kredi vermeyebilir. Başvuru öncesinde bankanızdan dönüşüm bölgesi konutları için gereken belgeleri öğrenin." },
    ],
  },

  18: {
    long: true,
    cover: "/blog/yazilar/fikirtepe-mahallesi-yasam-rehberi.jpg",
    intro: `“Fikirtepe’de yaşamak nasıl?” sorusunun cevabı birkaç yıl içinde tamamen değişti. Uzun süre şantiyelerle anılan bölge, bugün tamamlanan konut blokları, millet bahçesi, yeni okullar ve site yaşamıyla Kadıköy’ün en yeni yaşam alanlarından birine dönüşüyor. Bu rehberde Fikirtepe’de günlük hayatı; ulaşımdan alışverişe, eğitimden yeşil alanlara, site yaşamından sosyal hayata kadar bütün yönleriyle ele alıyoruz.

Bölgeye taşınmayı düşünüyorsanız bu yazıyı [Fikirtepe’de Kiralık Daire Rehberi](/blog/fikirtepe-kiralik-daire-rehberi) ve [Fikirtepe Parselleri Rehberi](/blog/fikirtepe-parselleri-rehberi) yazılarımızla birlikte okumanızı öneririz.`,
    sections: [
      {
        title: "Fikirtepe Nerede, Sınırları Neresi?",
        text: `Fikirtepe, Kadıköy ilçesinin kuzeydoğusunda, D-100 karayolunun hemen kenarında yer alan bir mahalle. Kamuoyunda “Fikirtepe” olarak anılan kentsel dönüşüm alanı ise yalnızca Fikirtepe Mahallesi’ni değil, komşu Dumlupınar, Merdivenköy ve Eğitim mahallelerinin bir bölümünü de kapsıyor.

Bölgenin doğu kenarında Kurbağalıdere uzanıyor; batıda ve güneyde ise Kadıköy’ün yerleşik mahalleleriyle bütünleşiyor. Bu konum, Fikirtepe’ye hem Kadıköy merkezine hem de Ataşehir ve Üsküdar yönüne kolay erişim sağlıyor. Sitemizdeki ilanlarda konum bilgisini parsel ve blok düzeyinde verdiğimiz için, bir dairenin bölgenin hangi tarafında olduğunu ilan detayındaki harita ve parsel bilgisinden kolayca görebilirsiniz.`,
        image: "/blog/yazilar/ic-5.jpg",
      },
      {
        title: "Ulaşım: Metrobüs, Metro ve Marmaray",
        text: `Fikirtepe’nin en güçlü yanlarından biri ulaşım. Bölgenin hemen kenarındaki D-100 üzerinde **Fikirtepe metrobüs durağı** bulunuyor; metrobüs hattı Avrupa Yakası’na ve Söğütlüçeşme yönüne doğrudan bağlantı sağlıyor.

Raylı sistemde ise **M4 Kadıköy–Sabiha Gökçen metro hattı** ve **Marmaray**, Ayrılık Çeşmesi istasyonunda kesişiyor. Ayrılık Çeşmesi’nden Marmaray ile Boğaz’ın altından Avrupa Yakası’na geçmek, M4 ile Kadıköy merkeze ya da Kartal yönüne gitmek mümkün. Bulunduğunuz parsele göre bu istasyonlara yürüyerek ya da kısa bir otobüs yolculuğuyla ulaşabilirsiniz.

Ulaşım seçeneklerini, aktarma noktalarını ve yeni yol bağlantılarını [Fikirtepe’de Ulaşım: Metro, Marmaray ve Yeni Bağlantı Yolları](/blog/fikirtepe-de-ulasim-metro-marmaray-ve-yeni-baglanti-yollari) yazımızda ayrıntılı olarak anlattık.`,
        image: "/blog/yazilar/ic-11.jpg",
      },
      {
        title: "Millet Bahçesi ve Yeşil Alanlar",
        text: `Yeni Fikirtepe planlamasının en çok konuşulan yeniliği yeşil alanlar oldu. Resmî açıklamalara göre proje alanının yaklaşık yüzde 55’i sosyal donatı ve yeşil alanlara ayrıldı ve bölgeye yaklaşık **120 bin metrekarelik bir millet bahçesi** kazandırıldı.

Millet bahçesi; yürüyüş ve koşu yolları, çocuk oyun alanları ve dinlenme alanlarıyla bölgenin ortak buluşma noktası olmaya aday. Eski Fikirtepe’nin en büyük eksiklerinden biri olan nefes alınacak açık alan sorunu, bu planlamayla büyük ölçüde çözülmüş durumda.

Bunun yanında her parselin kendi site içi peyzajı, iç avluları ve yürüyüş yolları bulunuyor. Çocuklu aileler ve evcil hayvan sahipleri için millet bahçesine yürüme mesafesindeki parseller ayrıca tercih ediliyor; ana sayfadaki [parsel filtresiyle](/) bu parsellerdeki ilanlara hızlıca ulaşabilirsiniz.`,
      },
      {
        title: "Eğitim, Sağlık ve İbadet Alanları",
        text: `Açıklanan bilgilere göre Yeni Fikirtepe projesi kapsamında bölgeye **8 eğitim tesisi, 1 sağlık tesisi, 1 spor tesisi ve 11 cami** kazandırıldı. Bu donatılar, uzun yıllar boyunca komşu mahallelere bağımlı kalan Fikirtepe’nin gündelik ihtiyaçlarını kendi içinde karşılamasını sağlıyor.

### Okul seçimi
Okul kayıtları adrese dayalı yapıldığı için, taşınmadan önce dairenizin bağlı olduğu okulları öğrenmeniz önemli. Adres kaydınızı güncellemeden okul kaydı yapamayacağınızı da unutmayın; bu adımları [Fikirtepe’ye Taşınma Rehberi](/blog/fikirtepeye-tasinma-rehberi) yazımızda anlattık.

### Sağlık
Bölgedeki sağlık tesisinin yanı sıra Kadıköy ve Üsküdar’daki devlet ve özel hastanelere ulaşım kısa sürüyor. Aile hekiminizi adres değişikliğinden sonra yeni bölgenizdeki bir aile sağlığı merkezine aktarabilirsiniz.`,
      },
      {
        title: "Alışveriş ve Günlük İhtiyaçlar",
        text: `Yeni projelerin önemli bir kısmında zemin katlarda ticari üniteler bulunuyor. Teslimatlar ilerledikçe market, fırın, eczane, kafe ve kuaför gibi günlük ihtiyaç noktaları bu ünitelerde açılıyor. Geçiş döneminde bazı parsellerde ticari hayatın henüz tam canlanmamış olabileceğini, en yakın marketin birkaç dakikalık yürüme mesafesinde olabileceğini göz önünde bulundurun.

Daha büyük alışverişler için Kadıköy merkez, Bağdat Caddesi çevresi ve Ataşehir’deki alışveriş merkezleri kısa mesafede. Haftalık pazar alışverişi ise Kadıköy’ün geleneksel semt pazarlarında yapılabiliyor.

> Dairenizi seçerken “en yakın market ve eczane nerede?” sorusunu ilan sahibine sormayı unutmayın. Teslimatın yeni olduğu parsellerde bu bilgi haftadan haftaya değişebilir.`,
      },
      {
        title: "Site Yaşamı: Güvenlik, Aidat ve Komşuluk",
        text: `Fikirtepe’deki yeni konutların büyük çoğunluğu site içinde. Bu da günlük yaşamı eski mahalle düzeninden farklılaştırıyor.

- **Güvenlik:** Pek çok sitede giriş kontrolü, kamera sistemleri ve 7/24 güvenlik hizmeti bulunuyor.
- **Otopark:** Kapalı otoparklar, bölgenin eski park sorununu büyük ölçüde çözüyor. Daireye ait otopark yeri olup olmadığını mutlaka sorun.
- **Sosyal alanlar:** Havuz, fitness salonu, çocuk oyun alanları ve yürüyüş yolları site içi yaşamı zenginleştiriyor.
- **Aidat:** Olanaklar arttıkça aidat da artıyor. Kiralık ya da satılık ilanlarda aidat bilgisini mutlaka karşılaştırın.

Site seçerken hangi özelliklerin gerçekten işinize yarayacağını [Site Seçerken Bakmanız Gereken 7 Özellik](/blog/fikirtepe-de-site-secerken-bakmaniz-gereken-7-ozellik) yazımızda anlattık.`,
        
      },
      {
        title: "Fikirtepe Kimler İçin Uygun?",
        text: `Bölgenin sunduğu olanaklar farklı yaşam tarzlarına farklı biçimde hitap ediyor:

### Genç profesyoneller
Metrobüs ve raylı sisteme yakınlık, Avrupa Yakası’nda ya da Ataşehir’deki iş merkezlerinde çalışanlar için büyük avantaj. 1+1 ve 2+1 daireler bu grubun en çok tercih ettiği tipler.

### Çocuklu aileler
Yeni okullar, millet bahçesi ve site içi oyun alanları aileler için bölgeyi cazip kılıyor. 3+1 ve 4+1 daireler bu talebi karşılıyor.

### Emekliler ve sakin yaşam arayanlar
Az bloklu parseller, asansörlü ve engelsiz erişimli yeni binalar ile sağlık tesislerine yakınlık bu grup için öne çıkıyor.

### Yatırımcılar
Kadıköy adresi, yeni yapı stoku ve güçlü kira talebi bölgeyi yatırım için de gündemde tutuyor. Yatırım kararınızı vermeden önce [Fikirtepe’de Yatırım Yapmak İçin 5 Güçlü Neden](/blog/fikirtepe-de-yatirim-yapmak-icin-5-guclu-neden) yazımıza da göz atabilirsiniz.`,
      },
      {
        title: "Geçiş Döneminde Bilinmesi Gerekenler",
        text: `Fikirtepe hâlâ dönüşümünü tamamlamakta olan bir bölge. Bu nedenle bazı geçici durumlarla karşılaşabilirsiniz:

- Henüz tamamlanmamış parsellerin yakınında inşaat sesi ve toz.
- Bazı yollarda çevre düzenlemesi ve altyapı çalışmaları.
- Ticari ünitelerin bir kısmının henüz boş olması.

Bu durumlar, bölgenin uzun vadeli avantajlarıyla birlikte değerlendirilmeli. Taşınmadan önce daireyi farklı saatlerde ziyaret etmek, çevredeki şantiyelerin durumunu görmek size gerçekçi bir fikir verir.

Fikirtepe’de size uygun daireyi bulmak için [Fikirtepe Evleri ana sayfasındaki](/) ilanları parsel, blok, oda sayısı ve fiyata göre filtreleyebilir; İstanbul genelindeki seçenekleri ise [Kiralık](/kiralik) ve [Satılık](/satilik) sayfalarımızda inceleyebilirsiniz.`,
      },
    ],
    faq: [
      { q: "Fikirtepe’ye en yakın metro istasyonu hangisi?", a: "M4 metro hattı ile Marmaray’ın kesiştiği Ayrılık Çeşmesi istasyonu bölgeye en yakın raylı sistem aktarma noktalarından biri. Ayrıca D-100 üzerindeki Fikirtepe metrobüs durağı bölgenin hemen kenarında." },
      { q: "Yeni Fikirtepe’de hangi sosyal donatılar var?", a: "Açıklanan bilgilere göre 8 eğitim tesisi, 1 sağlık tesisi, 1 spor tesisi, 11 cami, sosyal ve kültürel tesis alanları ile yaklaşık 120 bin metrekarelik bir millet bahçesi bölgeye kazandırıldı." },
      { q: "Fikirtepe aileler için uygun mu?", a: "Yeni okullar, millet bahçesi, site içi oyun alanları ve güvenlik hizmetleri bölgeyi aileler için cazip kılıyor. Okul kayıtları adrese dayalı olduğu için taşınmadan önce bağlı olunan okulları öğrenmek önemli." },
      { q: "Fikirtepe’de inşaat hâlâ sürüyor mu?", a: "Teslimatlar başladı ancak her parsel aynı aşamada değil. Bazı parsellerde imalat, çevre düzenlemesi veya kabul süreçleri devam edebiliyor." },
    ],
  },

  19: {
    long: true,
    cover: "/blog/yazilar/fikirtepe-hak-sahipligi-rehberi.jpg",
    intro: `Fikirtepe’deki dönüşüm sürecinin merkezinde, bölgede yıllardır mülkü bulunan hak sahipleri var. Evini ya da arsasını dönüşüme veren, yıllarca kira yardımı ve teslim tarihlerini takip eden on binlerce kişi için en önemli soru şu: Haklarım neler ve süreç nasıl ilerliyor?

Bu rehberde Fikirtepe’de hak sahipliğini; yasal çerçeveden sözleşme maddelerine, teslim sürecinden tapu işlemlerine kadar adım adım ele alıyoruz. Yazı genel bilgilendirme amaçlıdır; kendi dosyanızla ilgili kesin bilgi için resmî kurumlara ve bir hukukçuya başvurmanızı öneririz. Sürecin tarihçesini merak ediyorsanız önce [Fikirtepe Kentsel Dönüşüm Süreci](/blog/fikirtepe-kentsel-donusum-sureci) yazımızı okuyabilirsiniz.`,
    sections: [
      {
        title: "Hak Sahibi Kimdir?",
        text: `Kentsel dönüşüm uygulamalarında hak sahibi, dönüşüm alanında tapulu bir taşınmazı (arsa, hisse ya da bağımsız bölüm) bulunan ve bu hakkı karşılığında yeni projeden konut, ticari ünite ya da bedel alma hakkı doğan kişidir. Uygulamada kiracılar ve bazı durumlarda sınırlı ayni hakkı bulunanlar da belirli haklardan yararlanabilir; ancak yeni bağımsız bölüm hakkı esas olarak malikler içindir.

Fikirtepe’de hak sahipliği çoğu zaman **hisse** üzerinden yürür. Eski yapılarda bir binanın ya da parselin onlarca hissedarı olabildiği için, her hak sahibinin yeni projedeki karşılığı hisse oranına göre hesaplanır. Bu nedenle tapu kayıtlarınızın güncel olması, mirasçılık işlemlerinizin tamamlanmış olması süreçte zaman kaybını önler.`,
        image: "/blog/yazilar/ic-6.jpg",
      },
      {
        title: "Yasal Çerçeve: 6306 Sayılı Kanun ve 2023 Değişiklikleri",
        text: `Fikirtepe’deki uygulamaların dayanağı, 2012 tarihli **6306 sayılı Afet Riski Altındaki Alanların Dönüştürülmesi Hakkında Kanun**. Kanun; riskli yapıların tespitini, tahliye ve yıkım süreçlerini ve yeniden yapım için maliklerin nasıl karar alacağını düzenliyor.

2023 yılında 7471 sayılı Kanun ile yapılan değişiklikler, hak sahiplerini doğrudan ilgilendiren yenilikler getirdi:

- **Salt çoğunluk:** Uygulama kararlarında daha önce aranan üçte iki çoğunluk yerine, hisseleri oranında paydaşların salt çoğunluğu yeterli hale geldi.
- **Katılmayan paydaşlar:** Salt çoğunlukla alınan karara katılmayan maliklere teklif bildirilir; anlaşma sağlanamazsa bu paydaşların hisseleri kanunda öngörülen usulle satılabilir.
- **Tebligat ve tahliye süreçleri:** Muhtarlıkta ilan yoluyla tebligat gibi süreci hızlandıran düzenlemeler getirildi.

Bu değişiklikler, kararsız kalan ya da ulaşılamayan hissedarlar nedeniyle yıllarca bekleyen parsellerin ilerlemesini kolaylaştırdı. Ancak her hak sahibinin, kendisine bildirilen teklifi ve süreleri dikkatle takip etmesi gerekiyor.`,
      },
      {
        title: "Sözleşmede Mutlaka Bulunması Gereken Maddeler",
        text: `Hak sahibi olarak imzaladığınız sözleşme, yeni dairenizle ilgili bütün hakların temelidir. Sözleşmede şu konuların açık olduğundan emin olun:

1. **Size verilecek bağımsız bölümün niteliği:** Daire tipi, yaklaşık brüt/net alan, kat ve blok aralığı, cephe.
2. **Hesaplama yöntemi:** Eski hissenizin yeni projede hangi oran ya da metrekare karşılığına denk geldiği.
3. **Fark ödemesi veya alacak:** Daha büyük bir daire almak isterseniz ödeyeceğiniz fark ya da hakkınızdan fazlası için size ödenecek bedel.
4. **Teslim tarihi ve gecikme yaptırımları:** Gecikme halinde uygulanacak kira yardımı ya da cezai şartlar.
5. **Kira yardımı:** Tutarı, süresi ve hangi koşullarda kesileceği.
6. **Kura ve tahsis usulü:** Dairelerin hak sahiplerine nasıl dağıtılacağı.
7. **Tapu ve masraflar:** Tapu devri, kat irtifakı ve kat mülkiyeti masraflarının kime ait olduğu.

Sözleşmeyi imzalamadan önce bir hukukçuya göstermek, ileride yaşanabilecek uyuşmazlıkların büyük kısmını önler.`,
      },
      {
        title: "Kura, Tahsis ve Anahtar Teslimi",
        text: `Yeni Fikirtepe’de dairelerin hak sahiplerine dağıtımı genellikle kura ile yapılıyor. Kura sonucunda size tahsis edilen daire; parsel, blok, kat ve daire numarasıyla belirlenir. Kuradan sonra:

- Tahsis belgenizi ve dairenin kat planını saklayın.
- Varsa fark ödemesi takvimini netleştirin.
- Anahtar teslim randevusu ve teslim için gerekli belgeleri öğrenin.

Mayıs 2026’da yapılan açıklamaya göre teslimat sürecinin başlamasıyla birlikte hak sahiplerinin gayrimenkul bilgilerine Kentsel Dönüşüm Başkanlığı’nın internet sitesi üzerinden erişilebileceği belirtildi. Kendi dosyanızla ilgili güncel bilgiyi bu resmî kanallardan takip etmeniz en sağlıklı yoldur.

### Anahtar teslimi sırasında
Daireyi teslim alırken bir kontrol listesiyle gezin; boya, doğrama, tesisat ve elektrik eksiklerini tutanağa yazdırın. Ortak alanların ve otoparkın kullanım düzenini öğrenin.`,
      },
      {
        title: "Tapu Süreci: Kat İrtifakından Kat Mülkiyetine",
        text: `Anahtarı almanız, tapu sürecinin bittiği anlamına gelmeyebilir. Yeni projelerde tapu genellikle iki aşamada ilerler:

### Kat irtifakı
Proje üzerinden her bağımsız bölüm için kurulan haktır. Daire size tahsis edildiğinde tapunuz bu aşamada olabilir.

### Kat mülkiyeti
Bina tamamlanıp iskân alındıktan sonra kat irtifakı kat mülkiyetine çevrilir. Bu, dairenizin tam anlamıyla “bitmiş” tapusudur.

Dairenizi satmayı ya da kredi teminatı olarak kullanmayı düşünüyorsanız tapunuzun hangi aşamada olduğunu bilmeniz önemli. Satış sürecinde alıcıların bakacağı kontrolleri [Fikirtepe’de Satılık Daire Kontrol Listesi](/blog/fikirtepe-satilik-daire-alirken-kontrol-listesi) yazımızda anlattık; bu listeyi satıcı olarak da kendi dosyanızı hazırlamak için kullanabilirsiniz.`,
      },
      {
        title: "Kira Yardımı ve Geçiş Dönemi",
        text: `Dönüşüm süresince evinden çıkan hak sahiplerine kira yardımı yapılması, Fikirtepe’nin en çok tartışılan konularından biri oldu. Kira yardımının tutarı, süresi ve koşulları imzaladığınız sözleşmeye ve uygulamayı yürüten kuruma göre değişir.

Geçiş döneminde kirada oturuyorsanız, yeni dairenize taşınma tarihinizi kesinleştirmeden mevcut kira sözleşmenizi feshetmeyin. Kiracı olarak haklarınızı ve fesih bildirim sürelerini [Kiracı ve Ev Sahibinin Yasal Hakları](/blog/kiraci-ve-ev-sahibinin-yasal-haklari) yazımızda bulabilirsiniz.`,
      },
      {
        title: "Dairenizi Teslim Aldıktan Sonra: Oturmak, Kiraya Vermek ya da Satmak",
        text: `Anahtarını teslim alan hak sahiplerinin önünde üç seçenek var:

### Taşınmak
Yeni dairenize taşınacaksanız abonelikleri, adres kaydını ve site yönetimi işlemlerini [Fikirtepe’ye Taşınma Rehberi](/blog/fikirtepeye-tasinma-rehberi) yazımızdaki sırayla tamamlayabilirsiniz.

### Kiraya vermek
Yeni teslim edilen daireler kiralık piyasasında yoğun ilgi görüyor. Doğru fiyatı belirlemek, güvenilir kiracı seçmek ve sağlam bir sözleşme hazırlamak için [Dairenizi Kiraya Verme Rehberi](/blog/fikirtepe-dairenizi-kiraya-verme-rehberi) yazımızı okuyun. İlanınızı [ilan ver](/ilan-ver) sayfasından, parsel ve blok bilginizi seçerek ücretsiz yayınlayabilirsiniz.

### Satmak
Satış düşünüyorsanız aynı parseldeki satılık ilanları ve güncel piyasa fiyatlarını karşılaştırın. Yetki belgeli bir emlak ofisiyle çalışmak, alıcı bulma ve tapu süreçlerinde işinizi kolaylaştırır; bölgedeki ofisleri [Emlak Ofisleri](/emlak-ofisleri) sayfamızda inceleyebilirsiniz.`,
      },
      {
        title: "Hak Sahiplerinin En Sık Yaptığı Hatalar",
        text: `Yıllar süren bir süreçte bazı hatalar sık tekrarlanıyor. Bunlardan kaçınmak hak kaybı riskini azaltır:

- **Tebligatları takip etmemek:** Muhtarlıkta ilan yoluyla yapılan tebligatlar da hukuken geçerli sayılabilir. Adres değişikliklerinizi güncel tutun.
- **Mirasçılık işlemlerini ertelemek:** Veraset işlemleri tamamlanmamış hisseler, tüm parselin sürecini geciktirebilir.
- **Sözlü vaatlere güvenmek:** Daire tipi, kat ya da fark ödemesiyle ilgili her şeyin yazılı olmasını isteyin.
- **Süreleri kaçırmak:** Teklif, itiraz ve kura gibi süreçlerde kanunda ve sözleşmede belirtilen süreleri takvime not edin.
- **Doğrulanmamış bilgiyle karar vermek:** Resmî açıklamaları ve kendi dosyanızın kayıtlarını esas alın.

Dönüşüm sürecinde sizi ilgilendiren gelişmeleri ve bölgedeki emlak piyasasını takip etmek için [blog sayfamızı](/blog) düzenli ziyaret edebilir, e-bültenimize abone olabilirsiniz.`,
      },
    ],
    faq: [
      { q: "Kentsel dönüşümde salt çoğunluk ne demek?", a: "2023 değişikliğinden sonra 6306 sayılı Kanun kapsamındaki uygulama kararları, hisseleri oranında paydaşların yarısından fazlasının onayıyla alınabiliyor. Daha önce üçte iki çoğunluk aranıyordu." },
      { q: "Hak sahipleri teslim süreciyle ilgili bilgiye nereden ulaşabilir?", a: "Mayıs 2026’daki açıklamaya göre hak sahipleri gayrimenkul bilgilerine Kentsel Dönüşüm Başkanlığı’nın internet sitesi üzerinden erişebiliyor. Kendi dosyanız için resmî kanalları esas alın." },
      { q: "Anahtarı aldım ama tapum kat irtifaklı, bu normal mi?", a: "Yeni projelerde iskân alınana kadar tapular kat irtifakı aşamasında olabilir. İskânın ardından kat mülkiyetine geçilir; takvimi ve masrafları uygulamayı yürüten kurumdan öğrenin." },
      { q: "Hak sahibi olarak dairemi hemen kiraya verebilir miyim?", a: "Daire size teslim edildiyse kiraya verebilirsiniz. Sözleşmenizde bu konuda bir kısıtlama olup olmadığını kontrol edin ve kira sözleşmesini yazılı yapın." },
    ],
  },
};
