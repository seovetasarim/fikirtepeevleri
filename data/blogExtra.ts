import type { ArticleSection } from "./blogArticles";

/**
 * Uzun yazılara eklenen ek bölümler. `before`: bölümün eklendiği sıra (son bölümden önce = -1).
 */
export const EXTRA_SECTIONS: Record<number, { before: number; sections: ArticleSection[] }> = {
  14: {
    before: -1,
    sections: [
      {
        title: "Dönüşüm Sürecinden Çıkarılan Dersler",
        text: `Fikirtepe’nin on yılı aşan hikâyesi, İstanbul’daki diğer dönüşüm alanları için de önemli dersler barındırıyor. Bu dersleri bilmek, bölgede karar verecek herkes için yol gösterici:

- **Bütüncül plan, parça parça projeden daha hızlı ilerliyor.** Ada bazlı küçük projeler yol, otopark ve donatı gibi ortak ihtiyaçları çözmekte zorlandı; bütün bölgeyi kapsayan planla bu sorunlar tek seferde ele alındı.
- **Belge, sözlü vaatten daha değerli.** Süreçte en çok mağdur olanlar, sözleşmelerinde teslim tarihi, kira yardımı ve daire niteliği net yazılmayan hak sahipleri oldu.
- **Güncel tapu kaydı zaman kazandırıyor.** Mirasçılık işlemleri tamamlanmamış ya da adres kayıtları güncel olmayan hissedarlar, bütün parselin sürecini geciktirebildi.
- **Bilgi kaynağını doğru seçmek gerekiyor.** Teslim ve tapu konusundaki en doğru bilgi, uygulamayı yürüten kurumların resmî açıklamalarında ve kişinin kendi dosya kayıtlarında bulunuyor.

Bugün bölgede ev arayan ya da yatırım düşünen biri için bu dersler şu anlama geliyor: Karar vermeden önce dairenin parselini, tapu durumunu ve teslim aşamasını belgeleriyle birlikte sorgulayın.`,
      },
    ],
  },
  15: {
    before: -1,
    sections: [
      {
        title: "Parsellerin Çevresindeki Diğer Projeler",
        text: `Yeni Fikirtepe vaziyet planında numaralı parsellerin yanında, bölgede farklı firmalar tarafından geliştirilen bağımsız projeler de bulunuyor. Paftada adı geçen İstanbul 216, Nuhoğlu Yenitepe, Şua Elite Concept, Evim Kadıköy, Optimist Residence, Mina Towers, Teknik Yapı Uplife Kadıköy, Teknik Yapı Concord, Transform Fikirtepe, Business İstanbul ve Brooklyn Park gibi projeler, numaralı parsellerle birlikte bölgenin silüetini oluşturuyor.

Bu projeler ilan aramalarında genellikle proje adıyla anılıyor. Bir dairenin numaralı bir parselde mi yoksa bağımsız bir projede mi bulunduğunu bilmek önemli; çünkü teslim takvimi, site yönetimi, aidat düzeni ve tapu süreçleri iki model arasında farklılaşabiliyor.

Ayrıca paftada cami, eğitim, sağlık ve spor alanları ile millet bahçesi gibi donatı alanları da ayrı olarak işaretlenmiş durumda. Bu alanlara yakın parsellerin günlük yaşamda nasıl bir avantaj sunduğunu [Fikirtepe’de Yaşam Rehberi](/blog/fikirtepe-mahallesi-yasam-rehberi) yazımızda anlattık.`,
      },
      {
        title: "Ada/Parsel Numarası ile Tapu Kontrolü",
        text: `Vaziyet planındaki her parselin tapuda karşılık gelen bir ada/parsel numarası var. Paftada her parsel için hem eski hem de yeni ada/parsel numaraları gösteriliyor; örneğin 6. Parsel için yeni numara 3461/7, 13. Parsel için 3466/3, 19. Parsel için 3419/1.

Satın alma ya da kiralama öncesinde bu numarayı bilmek iki açıdan işinize yarar:

1. **Tapu kaydını doğru kontrol etmek:** Satıcının ya da ev sahibinin gösterdiği tapudaki ada/parsel numarasının, ilanda belirtilen parselle uyumlu olup olmadığını görebilirsiniz.
2. **Resmî duyuruları takip etmek:** İhale, sözleşme ve kabul duyuruları genellikle ada/parsel numarasıyla yapılır. Örneğin bir parselin geçici kabulünün yapıldığı bilgisi bu numara üzerinden duyurulur.

Tapu kontrolünün diğer adımlarını [Fikirtepe’de Satılık Daire Kontrol Listesi](/blog/fikirtepe-satilik-daire-alirken-kontrol-listesi) yazımızda ayrıntılı anlattık.`,
      },
    ],
  },
  16: {
    before: -1,
    sections: [
      {
        title: "Eşyalı, Eşyasız ya da Kısmen Eşyalı: Hangisi Size Uygun?",
        text: `Fikirtepe’deki kiralık ilanlarda üç farklı eşya durumuyla karşılaşırsınız. Doğru seçim, ne kadar süre kalmayı planladığınıza ve mevcut eşyalarınıza bağlıdır.

### Eşyalı daireler
Şehre yeni gelenler, öğrenciler ve kısa süreli kalmayı planlayanlar için pratiktir. Kira bedeli genellikle daha yüksektir; demirbaş listesinin sözleşmeye eklenmesi ve eşyaların durumunun fotoğraflanması şarttır.

### Eşyasız daireler
Uzun süre kalmayı planlayan ve kendi eşyaları olan aileler için en yaygın seçenektir. Yeni projelerde ankastre mutfak cihazları çoğu zaman eşyasız dairelerde de bulunur; bunların demirbaş olarak sözleşmeye yazılmasını isteyin.

### Kısmen eşyalı daireler
Beyaz eşya, gardırop ya da yatak gibi temel eşyaların bulunduğu ama dekorasyonun size bırakıldığı dairelerdir. Taşınma maliyetini azaltırken evi kendi zevkinize göre düzenleme imkânı verir.

Sitemizdeki ilan formunda ve filtrelerde bu üç seçeneği ayrı ayrı seçebilir, aradığınız eşya durumuna göre ilanları listeleyebilirsiniz.`,
      },
      {
        title: "Kiralık Ararken En Sık Yapılan 6 Hata",
        text: `Fikirtepe’de kiralık daire arayanların en sık yaptığı hatalar, çoğu zaman acele etmekten kaynaklanıyor:

1. **Yalnızca kira bedeline bakmak:** Aidat ve ısınma giderini hesaba katmamak.
2. **Daireyi tek seferde ve akşam görmek:** Gün ışığını, gürültüyü ve çevredeki şantiyeleri değerlendirememek.
3. **Ön ödeme göndermek:** Daireyi görmeden kapora vermek, dolandırıcılığın en yaygın yoludur.
4. **Sözleşmeyi okumadan imzalamak:** Özellikle aidat, depozito ve demirbaş maddelerini atlamak.
5. **Teslim tutanağı hazırlamamak:** Çıkışta depozito iadesinde anlaşmazlık yaşamak.
6. **Site kurallarını sormamak:** Evcil hayvan, otopark ya da misafir girişi gibi konularda taşındıktan sonra sürprizle karşılaşmak.

Bu hatalardan kaçınmak için yazıdaki 12 maddeyi bir kontrol listesi olarak kullanabilir, şüpheli bir ilanla karşılaştığınızda bize [iletişim sayfamızdan](/iletisim) bildirebilirsiniz.`,
      },
    ],
  },
  17: {
    before: -1,
    sections: [
      {
        title: "Projeden mi, Teslim Edilmiş Daire mi?",
        text: `Fikirtepe’de satılık daire ararken iki farklı seçenekle karşılaşırsınız: henüz tamamlanmamış bir projeden satın almak ya da teslim edilmiş bir daireyi satın almak.

### Projeden almak
Genellikle daha avantajlı fiyatlar ve uzun vadeli ödeme planları sunar; satış ofisleri zaman zaman kampanyalar düzenler. Ancak teslim tarihindeki olası gecikmeler, bitmiş dairenin projeden farklı çıkma ihtimali ve bu süre boyunca kira ödemeye devam etmeniz gibi riskleri de beraberinde getirir. Sözleşmede teslim tarihi, gecikme yaptırımları ve teknik şartnamenin net olması gerekir.

### Teslim edilmiş daire almak
Daireyi, manzarayı, site düzenini ve aidatı yerinde görerek karar verirsiniz; hemen taşınabilir ya da kiraya verebilirsiniz. Buna karşılık fiyat genellikle daha yüksektir ve tapu türü ile iskân durumunu ayrıca kontrol etmeniz gerekir.

Hangisi olursa olsun, satın almadan önce aynı parseldeki kiralık ilanlara bakmak, dairenin kira getirisi hakkında gerçekçi bir fikir verir.`,
      },
      {
        title: "Fiyat Pazarlığında Kullanabileceğiniz Veriler",
        text: `Satılık bir dairede pazarlık yaparken elinizde somut veriler olması, görüşmeyi duygusal olmaktan çıkarıp gerçekçi bir zemine taşır. Şu verileri toplamanızı öneririz:

- **Aynı parsel ve bloktaki satılık ilanlar:** Benzer metrekare, kat ve cephedeki dairelerin ilan fiyatları.
- **Aynı parseldeki kiralık ilanlar:** Dairenin potansiyel kira getirisi.
- **Dairenin eksikleri:** Yerinde gördüğünüz imalat eksikleri ya da tamamlanması gereken işler.
- **Masraflar:** Tapu harcı, hizmet bedeli ve varsa kat mülkiyetine geçiş masrafları.

Sitemizdeki [satılık ilanlarda](/satilik) her dairenin parsel, blok, kat ve metrekare bilgisini görebilir; ilan detay sayfalarındaki “Benzer İlanlar” bölümünden karşılaştırma yapabilirsiniz.`,
      },
    ],
  },
  18: {
    before: -1,
    sections: [
      {
        title: "Kadıköy’ün Diğer Semtleriyle Karşılaştırma",
        text: `Fikirtepe’yi değerlendirirken Kadıköy’ün yerleşik semtleriyle karşılaştırmak, bölgenin güçlü ve zayıf yönlerini görmenizi kolaylaştırır.

### Moda, Caferağa ve Kadıköy merkez
Tarihi doku, sahile yakınlık, kafe ve kültür hayatıyla öne çıkar. Ancak yapı stokunun önemli kısmı eski binalardan oluşur; site yaşamı, kapalı otopark ve yeni deprem yönetmeliğine göre inşa edilmiş konut seçeneği sınırlıdır.

### Göztepe, Erenköy ve Suadiye
Bağdat Caddesi çevresinin yerleşik ve prestijli semtleridir. Burada da kentsel dönüşümle yenilenen binalar artıyor; ancak çoğu dönüşüm tek bina ölçeğinde gerçekleşiyor.

### Fikirtepe
Kadıköy adresi ile yeni yapı stoku, site yaşamı ve geniş yeşil alanları bir arada sunan nadir bölgelerden biri. Buna karşılık bölge henüz dönüşümünü tamamlama aşamasında; ticari hayatın ve mahalle kültürünün yerleşmesi zaman alacak.

Yani Fikirtepe, “yeni ve güvenli bina” ile “Kadıköy’e yakınlık” arasında bir denge arayanlar için güçlü bir seçenek. Tarihi dokuyu ve yerleşik mahalle kültürünü önceliklendirenler için ise Kadıköy’ün diğer semtleri daha uygun olabilir.`,
      },
      {
        title: "Fikirtepe’de Bir Gün",
        text: `Bölgede yaşamanın nasıl bir şey olduğunu somutlaştırmak için sıradan bir hafta içi gününü düşünelim.

Sabah, siteden çıkıp birkaç dakikalık yürüyüşle metrobüs durağına ya da otobüs bağlantısıyla Ayrılık Çeşmesi’ne ulaşıyorsunuz. Avrupa Yakası’nda çalışıyorsanız Marmaray ile Boğaz’ın altından geçiyor, Ataşehir’de çalışıyorsanız kısa bir yolculukla iş merkezlerine varıyorsunuz. Çocuklar, yürüme mesafesindeki yeni okullara gidiyor.

Akşam eve dönüşte site içindeki marketten ya da zemin kattaki fırından alışveriş yapıyor, millet bahçesinde kısa bir yürüyüş yapıyor ya da site içindeki spor salonunu kullanıyorsunuz. Hafta sonu ise Kadıköy merkeze, Moda sahiline ya da Bağdat Caddesi’ne kısa bir yolculukla ulaşabiliyorsunuz.

Elbette bu tablo, bulunduğunuz parselin konumuna ve teslim aşamasına göre değişiyor. Bu yüzden ev ararken kendi günlük rotanızı mutlaka yerinde denemenizi öneriyoruz.`,
      },
    ],
  },
  19: {
    before: -1,
    sections: [
      {
        title: "Mirasçılık ve Hisseli Tapu İşlemleri",
        text: `Fikirtepe’deki eski mülklerin önemli bir kısmı, yıllar içinde miras yoluyla el değiştirdiği için çok hissedarlı hale geldi. Mirasçılık işlemleri tamamlanmamış bir hisse, hem o hissenin sahipleri hem de parseldeki diğer hak sahipleri için süreci yavaşlatabilir.

Hak sahibi bir yakınınızı kaybettiyseniz:

1. **Veraset ilamı (mirasçılık belgesi) alın:** Noterden ya da sulh hukuk mahkemesinden alınabilir.
2. **Tapuda intikal işlemini yapın:** Mirasçıların tapuya hisseleri oranında kaydedilmesi gerekir.
3. **Vergi yükümlülüklerini takip edin:** Veraset ve intikal vergisi beyanı yasal süresi içinde yapılmalıdır.
4. **Mirasçılar arasında karar verin:** Yeni dairenin kime ya da kimlere tahsis edileceği, satılıp bedelin paylaşılıp paylaşılmayacağı gibi konularda yazılı bir anlaşma yapmak ileride yaşanabilecek anlaşmazlıkları önler.

Bu işlemler zaman alabildiği için teslim süreci yaklaşmadan tamamlanması önemlidir.`,
      },
      {
        title: "Uyuşmazlık Durumunda Başvurulabilecek Yollar",
        text: `Hak sahipleri ile uygulamayı yürüten kurum ya da yüklenici arasında; teslim tarihi, daire niteliği, fark ödemesi veya kira yardımı gibi konularda uyuşmazlıklar yaşanabilir. Bu durumda izlenebilecek yollar genel olarak şunlardır:

- **Yazılı başvuru:** Talebinizi uygulamayı yürüten kuruma yazılı olarak iletin ve başvurunuzun kayıt numarasını saklayın.
- **Belgeleri derleyin:** Sözleşme, tahsis belgesi, tebligatlar, ödeme dekontları ve yazışmaların kopyalarını tek bir dosyada toplayın.
- **Hukuki destek alın:** İdari işlemlere karşı dava açma süreleri sınırlıdır. Bir işlemin hakkınızı ihlal ettiğini düşünüyorsanız vakit kaybetmeden bir avukata danışın.
- **Ortak hareket edin:** Aynı parseldeki hak sahipleriyle bilgi paylaşmak, ortak sorunların çözümünü hızlandırabilir.

Unutmayın, bu yazı genel bilgilendirme amaçlıdır; kendi durumunuza ilişkin hukuki değerlendirme için mutlaka bir uzmana başvurun.`,
      },
    ],
  },
  20: {
    before: -1,
    sections: [
      {
        title: "Kiracı Profiline Göre Daireyi Konumlandırmak",
        text: `Fikirtepe’de kiralık daire arayanlar farklı ihtiyaçlara sahip. Dairenizi doğru profile göre konumlandırmak, hem ilanınızın dikkat çekmesini hem de doğru kiracıyı bulmanızı kolaylaştırır.

### Genç profesyoneller ve çiftler
1+1 ve 2+1 dairelerde en geniş talep bu gruptan gelir. Metrobüse ve raylı sisteme yakınlık, internet altyapısı, eşyalı ya da kısmen eşyalı seçenekler ilanınızda öne çıkarılmalı.

### Çocuklu aileler
3+1 ve 4+1 dairelerde okul ve millet bahçesine yakınlık, site içi oyun alanları, güvenlik ve kapalı otopark belirleyici. Aileler genellikle uzun süreli kiralamayı tercih eder; bu da boş kalma riskini azaltır.

### Kurumsal kiracılar
Bölgede çalışan şirketler, çalışanları için daire kiralayabilir. Bu tür kiracılar düzenli ödeme ve uzun süreli sözleşme avantajı sunarken, fatura ve sözleşme süreçlerinde daha resmî bir yaklaşım bekler.

İlan başlığınızı ve açıklamanızı hedeflediğiniz profile göre yazın. Örneğin aile profiline yönelik bir ilanda okul ve park mesafesini, genç profesyonellere yönelik bir ilanda ulaşım süresini öne çıkarın.`,
      },
      {
        title: "Kira Döneminde İlişkiyi Sağlıklı Yürütmek",
        text: `Sözleşme imzalandıktan sonra da ev sahibi olarak yapabileceğiniz şeyler, kira ilişkisini uzun ve sorunsuz kılar:

- **Arızalara hızlı dönüş yapın:** Kombi, tesisat ya da cihaz arızalarında hızlı çözüm, kiracının dairede uzun süre kalma isteğini artırır.
- **Yazılı iletişimi tercih edin:** Kira artışı, onarım ve bakım gibi konuları mesajla ya da e-postayla yazılı olarak konuşun.
- **Kira artışını zamanında ve kanuna uygun yapın:** Artışı yenileme döneminde ve 12 aylık TÜFE ortalamasını aşmayacak şekilde yazılı olarak bildirin.
- **Daireyi habersiz ziyaret etmeyin:** Kontrol ya da bakım için ziyaretleri kiracıyla önceden planlayın.

İyi bir kiracıyı elde tutmak, yeni kiracı aramaktan neredeyse her zaman daha az maliyetlidir. Kira ilişkisinin yasal çerçevesini [Kiracı ve Ev Sahibinin Yasal Hakları](/blog/kiraci-ve-ev-sahibinin-yasal-haklari) yazımızda bulabilirsiniz.`,
      },
    ],
  },
  21: {
    before: -1,
    sections: [
      {
        title: "Danışmanla Çalışmanın Avantajları",
        text: `Fikirtepe gibi hızla değişen bir bölgede iyi bir emlak danışmanı yalnızca daire göstermekle kalmaz; süreci baştan sona yönetir. Doğru danışmanla çalışmanın sağladığı başlıca avantajlar şunlardır:

- **Zaman tasarrufu:** Kriterlerinize uyan daireleri önceden eleyerek size yalnızca gerçekten uygun seçenekleri gösterir.
- **Piyasa bilgisi:** Parsel bazında güncel kira ve satış fiyatlarını bildiği için gerçekçi bir fiyat aralığı sunar.
- **Belge kontrolü:** Tapu, iskân ve aidat gibi konularda doğru soruları sorar, eksik belgeleri fark eder.
- **Pazarlık desteği:** Alıcı ile satıcı ya da kiracı ile ev sahibi arasında makul bir orta yol bulunmasına yardımcı olur.
- **Süreç yönetimi:** Sözleşme hazırlığından tapu randevusuna kadar adımları takip eder.

Bu avantajlar, ancak yetki belgeli ve bölgeyi gerçekten tanıyan bir ofisle çalıştığınızda anlam kazanır.`,
      },
      {
        title: "Dikkat Edilmesi Gereken Uyarı İşaretleri",
        text: `Aşağıdaki durumlardan biriyle karşılaşırsanız çalışmaya devam etmeden önce iki kez düşünün:

1. **Daireyi görmeden kapora ya da “rezervasyon ücreti” istenmesi.**
2. **Yetki belgesi numarasının verilmemesi** ya da sorulduğunda konunun geçiştirilmesi.
3. **Yazılı sözleşme yapmaktan kaçınılması.**
4. **Yasal sınırın üzerinde hizmet bedeli talep edilmesi** ya da “gösterme ücreti” istenmesi.
5. **Tapu bilgilerinin paylaşılmaması** veya malik ile görüşmenizin engellenmesi.
6. **Aşırı acele ettirme:** “Bugün karar vermezseniz kaçar” baskısıyla belge kontrolü yapmanızın engellenmesi.

Bu işaretlerden birini sitemizdeki bir ilanda fark ederseniz, ilanı [iletişim sayfamızdan](/iletisim) bize bildirin. İlanları [ilan yayınlama kurallarımıza](/yasal/ilan-yayinlama-kurallari) göre inceliyor, kurallara aykırı içerikleri kaldırıyoruz.`,
      },
      {
        title: "Kiralık ve Satılıkta Farklı Beklentiler",
        text: `Emlak ofisinden beklentileriniz, kiralık mı satılık mı aradığınıza göre değişir.

### Kiralık ararken
Hız ve seçenek çeşitliliği öne çıkar. İyi bir ofis, bütçenize ve parsel tercihinize uygun daireleri kısa sürede listeler, ev sahibiyle randevuları organize eder ve kira sözleşmesinin hazırlanmasına destek olur.

### Satın alırken
Derinlik önemlidir. Ofisin tapu, iskân, kat irtifakı ve kat mülkiyeti konularında bilgili olması, satıcının malik olduğunu teyit etmesi ve tapu sürecini takip etmesi gerekir. Satın alma sürecinin tüm adımlarını [Satılık Daire Kontrol Listesi](/blog/fikirtepe-satilik-daire-alirken-kontrol-listesi) yazımızda bulabilirsiniz.

### Dairenizi kiraya verirken ya da satarken
Ofisin pazarlama gücü, ilan kalitesi ve alıcı/kiracı ağı belirleyicidir. Ev sahibi olarak süreci nasıl yöneteceğinizi [Dairenizi Kiraya Verme Rehberi](/blog/fikirtepe-dairenizi-kiraya-verme-rehberi) yazımızda anlattık.`,
      },
    ],
  },
  22: {
    before: -1,
    sections: [
      {
        title: "Taşınma Bütçesi Nasıl Hazırlanır?",
        text: `Taşınmanın maliyeti çoğu zaman tahmin edilenden yüksek çıkar. Sürpriz yaşamamak için bütçenizi şu kalemlere göre hazırlayın:

- **Nakliyat:** Eşya miktarı, kat sayısı, asansör durumu, paketleme ve sigorta hizmetine göre değişir.
- **Depozito ve ilk kira:** Kiracıysanız genellikle depozito ve ilk ay kirası taşınmadan önce ödenir.
- **Emlak hizmet bedeli:** Bir ofis aracılığıyla kiraladıysanız KDV hariç en fazla bir aylık kira tutarında.
- **Abonelik güvenceleri:** Elektrik, su ve doğalgaz aboneliklerinde güvence bedeli istenebilir.
- **Küçük ev ihtiyaçları:** Perde, aydınlatma, temizlik malzemeleri, küçük tamirat ve montaj işleri.
- **Aidat:** Taşındığınız ay için site aidatının hangi tarihten itibaren hesaplanacağını yönetime sorun.

Bütçenizin yüzde 10–15’i kadar bir pay ayırmak, beklenmedik masraflarda sizi rahatlatır.`,
      },
      {
        title: "Çocuklar ve Evcil Hayvanlarla Taşınma",
        text: `Ailece taşınırken çocuklar ve evcil hayvanlar için ayrıca hazırlık yapmak gerekir.

### Çocuklar
Taşınma öncesinde yeni okulu ve mahalleyi birlikte ziyaret etmek, çocukların değişime uyum sağlamasını kolaylaştırır. Taşınma gününde çocukların odasını önce kurmak, alıştıkları eşyaları hemen ortaya çıkarmak ilk geceyi daha rahat geçirmelerini sağlar. Okul kaydı için adres değişikliğinin tamamlanması gerektiğini unutmayın.

### Evcil hayvanlar
Taşınma günü kapıların sık açılıp kapanması evcil hayvanlar için hem stres hem de kaçma riski demektir. Mümkünse o gün onları bir yakınınıza bırakın ya da sakin bir odada tutun. Yeni sitenin evcil hayvan kurallarını (asansör kullanımı, ortak alanlar, tasma zorunluluğu) önceden öğrenin. Millet bahçesi ve site içi yürüyüş yolları, evcil hayvanınızla günlük yürüyüşler için iyi seçenekler sunar.`,
      },
      {
        title: "Yeni Sitede Komşuluk ve Ortak Yaşam",
        text: `Fikirtepe’deki yeni sitelerde komşularınızın büyük kısmı da sizin gibi yeni taşınmış olacak. Bu, sıfırdan bir komşuluk kültürü oluşturmak için iyi bir fırsat.

- **Site iletişim kanallarına katılın:** Pek çok sitede yönetim, duyurular için mesajlaşma grupları ya da mobil uygulamalar kullanıyor.
- **Ortak alan kurallarına uyun:** Otopark, çöp odası ve sosyal alan kullanım saatleri herkesin konforu için belirleniyor.
- **Kat malikleri kurulu toplantılarını takip edin:** Ev sahibiyseniz aidat, bütçe ve site işletmesiyle ilgili kararlar bu toplantılarda alınır.
- **Sorunları yönetim aracılığıyla çözün:** Gürültü ya da ortak alan sorunlarında doğrudan tartışmak yerine yönetime yazılı bildirimde bulunun.

İyi bir başlangıç, sitede geçireceğiniz yılların kalitesini belirler.`,
      },
    ],
  },
  23: {
    before: -1,
    sections: [
      {
        title: "Yüksek Katta Yaşamak Güvenli mi?",
        text: `Fikirtepe’deki yeni projelerin önemli bir kısmı yüksek bloklardan oluştuğu için “yüksek katta oturmak depremde daha mı riskli?” sorusu sık soruluyor.

Güncel yönetmeliklere göre tasarlanmış ve denetimli inşa edilmiş yüksek binalarda kat yüksekliği tek başına bir risk göstergesi değildir. Yüksek binalar, alçak binalardan farklı bir dinamik davranış gösterir ve bu davranış tasarım aşamasında hesaba katılır. Deprem sırasında üst katlarda sallantının daha belirgin hissedilmesi normaldir; bu, binanın tasarlandığı şekilde esnek davrandığını gösterebilir.

Yüksek katlarda özellikle dikkat edilmesi gerekenler şunlardır:

- Eşyaların sabitlenmesi, çünkü üst katlarda sallantı daha belirgin hissedilir.
- Deprem sonrasında asansörlerin kullanılmaması ve tahliyenin merdivenlerden yapılması.
- Yangın merdivenlerinin ve kaçış yollarının her zaman açık tutulması.

Kat seçimini yaparken deprem kadar günlük konfor, manzara ve asansör erişimini de birlikte değerlendirin. Kat ve cephe seçimine dair ipuçlarını [Fikirtepe Parselleri Rehberi](/blog/fikirtepe-parselleri-rehberi) yazımızda bulabilirsiniz.`,
      },
      {
        title: "Deprem Anında ve Sonrasında Yapılacaklar",
        text: `Bir binanın sağlam olması kadar, deprem anında doğru davranmak da hayat kurtarır. Temel kurallar şunlardır:

1. **Çök – Kapan – Tutun:** Sağlam bir masanın yanında ya da altında çökün, başınızı ve boynunuzu koruyun, sarsıntı bitene kadar tutunun.
2. **Pencerelerden ve devrilebilecek eşyalardan uzak durun.**
3. **Sarsıntı sırasında merdivene ya da asansöre koşmayın.**
4. **Sarsıntı bittikten sonra** doğalgaz ve elektriği kapatın, binayı merdivenlerden sakin bir şekilde tahliye edin.
5. **Toplanma alanına gidin:** Sitenizin ve mahallenizin toplanma alanlarını önceden öğrenin.

Aile içinde bir buluşma noktası ve iletişim planı belirlemek, deprem sonrasında birbirinize ulaşmanızı kolaylaştırır. AFAD’ın yayımladığı afet bilinci rehberlerini aileniz ile birlikte gözden geçirmeniz de faydalı olur.`,
      },
    ],
  },
};
