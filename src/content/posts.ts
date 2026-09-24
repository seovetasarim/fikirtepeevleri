export type PostKind = "Yazılı Basın" | "Görsel Basın" | "Dijital Basın";

export type Post = {
  slug: string;
  kind: PostKind;
  title: string;
  description: string;
  excerpt: string;
  date: string;
  photo: string;
  body: string;
};

const ortak =
  "Rakamlar Emlak Konut’un proje kimliği ve kamuya açık duyurulara dayanır. Etap, stok ve teslim tarihi değişebilir; güncel durum [satış ofisinden](/iletisim) sorulmalıdır.";

export const posts: Post[] = [
  {
    slug: "kadikoy-fikirtepe-evleri-rehberi",
    kind: "Yazılı Basın",
    title: "Kadıköy Fikirtepe Evleri Rehberi",
    description:
      "Kadıköy Fikirtepe evlerine bakarken konum, daire tipi, plan ve satış ofisi nasıl birlikte okunur.",
    excerpt:
      "Fikirtepe’de konut ararken önce konum, sonra oda tipi ve plan birlikte okunmalı.",
    date: "24.09.2026",
    photo: "center 40%",
    body: `## Fikirtepe’ye nereden bakmalı

**Kadıköy Fikirtepe Evleri**, eski yapı stoğunun kalktığı yerde kurulan yeni konut düzeninin adıdır. Bu rehber bir ilan listesi değildir. Amacı, bölgeye ilk kez bakan birinin aynı soruları aynı sırayla sormasını sağlamaktır: nerede, hangi oda tipi, plan ne söylüyor, ofisten ne teyit edilmeli.

Fikirtepe, Anadolu Yakası’nda ve **Kadıköy** sınırındadır. Ana yolların kesişiminde durur. Metro bağlantısı, Kadıköy, Üsküdar ve Tarihi Yarımada yönüne gider. Bu üç isim, “merkeze yakın” cümlesini somutlaştırır. Yakınlık hissi yetmez; hangi hattın gün içinde işe yaradığı [konum bölümünde](/#konum) ayrıca anlatılır.

Konut sayısı da tek başına karar değildir. Emlak Konut verisinde **11.295 konut**, **813 ticari ünite** ve toplam **12.108 bağımsız bölüm** yer alır. Mayıs 2026’da 11.729 bağımsız bölümün tamamlandığı ve teslimatların başladığı duyurulmuştur. Bu cümle “her daire bugün boş ve hazır” anlamına gelmez. Etaplar aynı hızda ilerlemez.

## Önce yaşam, sonra metrekare

Arayan kişi oturacaksa oda sayısı ve gün ışığı öne çıkar. Yatırıma bakıyorsa aynı binada küçük tip ile büyük tipin kira ve satış derinliği ayrışır. Bu yüzden ilk durak [daire tipleri](/#daireler) olmalıdır. Sitede esas stok **1+1, 2+1, 3+1 ve 4+1** olarak ayrılır. Bazı etaplarda 5+1 de bulunur. Genel metrekare aralığı yaklaşık **62–210 m²** bandındadır. Bu bir sözleşme ölçüsü değildir. Net ve brüt, blok planında değişir.

Plan okumadan “geniş” demek yanıltır. Salonun odaya oranı, banyonun yatak odasına uzaklığı ve mutfağın kapalı ya da açık oluşu, metrekareden daha çok yaşanır. Sitedeki çizimler **şematiktir**. Resmi kat planı Emlak Konut sayfasında, blok bazında durur. Şemayı yön bulmak, resmi planı ölçü almak için kullanın.

## Donatı ve sokak aynı projede

Yeni Fikirtepe yalnızca kule sırası değildir. Anlatıda **1,6 km kesintisiz yeşil koridor**, park, yürüyüş ve sosyal donatı birlikte geçer. Bakanlık duyurusunda eğitim, sağlık, spor alanları ve yaklaşık 120 bin metrekarelik millet bahçesi de anılır. Bu alanlar konutun fiyatını tek başına açıklamaz. Günlük yürüyüş, çocuk ve akşam saati için zemin katın nasıl çalıştığını gösterir.

Ticari üniteler caddeyi ayakta tutar. 813 ticari birim, her köşede aynı yoğunluk demek değildir. Gürültü, koku ve vitrin ışığı zemin kata yakın dairede daha çok hissedilir. Üst katta manzara ve rüzgar öne çıkar. Kat seçimi bu yüzden tip seçiminden ayrı bir sorudur.

## Ofiste sorulacak çerçeve

Satış ofisi **Mandıra Cad. Dumlıpınar Mah. Çeşme Sok., Emlak Konut Evleri, Fikirtepe, Kadıköy / İstanbul** adresindedir. Telefon **0535 971 39 27**. Gitmeden önce üç başlık yeterlidir: bakılan etapın teslim durumu, seçilen tipin net planı, o bloktaki stok. Kampanya koşulları dönemseldir. Yüzde ve vade bu sayfada sabitlenmez; ofis güncel tabloyu okur.

${ortak}

Yazının devamı için [sık sorulan sorular](/#sss) ve [bölge özeti](/#bolge) aynı sitede durur. Karar, tek cümlelik bir sonuçla değil, bu dört başlığın birlikte tutmasıyla verilir.`,
  },
  {
    slug: "fikirtepe-daire-tipleri",
    kind: "Yazılı Basın",
    title: "Fikirtepe Daire Tipleri ve Oda Seçimi",
    description:
      "Fikirtepe’de 1+1, 2+1, 3+1 ve 4+1 daire tipleri nasıl ayrılır, hangi kullanımda öne çıkar.",
    excerpt: "Oda sayısı metrekareden önce gelir. Tip, kimin yaşayacağına göre seçilir.",
    date: "22.09.2026",
    photo: "center 55%",
    body: `## Dört tip, dört kullanım

**Fikirtepe daire tipleri** tek katalogda toplanır ama aynı hayatı taşımaz. **1+1** tek yaşam ve yatırım için sade bir plandır. **2+1** çift ve küçük aile için oda ile salonu dengeler. **3+1** oturmak için en çok bakılan tiptir. **4+1** geniş aile ve ayrı çalışma odası isteyenler içindir. Bazı etaplarda **5+1** de vardır. Bu liste, her blokta her tipin bulunduğu anlamına gelmez.

[Daire kartları](/#daireler) bu ayrımı kısa tutar. Bu yazı, kartın altına inen soruları toplar. Metrekare yaklaşık **62–210 m²** aralığındadır. Aralık geniştir çünkü 1+1 ile 4+1 aynı cetvelde durmaz. Bir tipin “küçük” sayılması, başka bir bloktaki aynı tipin dar olduğu anlamına gelmez. Plan değişir.

## 1+1 ve 2+1

**1+1** planda salon, mutfak, banyo ve bir yatak odası yeterlidir. Yaşayan kişi tekse oda kapısı ve depolama öne çıkar. Yatırım bakışında bu tip, daha çok alıcının baktığı bir stok olabilir. Bu bir getiri sözü değildir. Küçük dairenin aidatı, site içi konumu ve gürültüsü ayrıca sorulur.

**2+1** ikinci odayı çocuk, misafir ya da çalışma için ayırır. Çift için salonun küçülmemesi gerekir. İkinci oda karanlık bir niş ise tip kâğıt üzerinde 2+1 görünür, kullanımda 1+1 gibi yaşanır. Kapı yönü ve pencere bu yüzden ilan metninden önce planla kontrol edilir.

## 3+1 ve 4+1

**3+1**, Fikirtepe’de oturum arayanların en çok durduğu tiptir. Üç oda, ebeveyn, çocuk ve esnek bir oda demektir. Salonun bu üç odayı taşıyacak kadar toplanabilir olması gerekir. İki banyo varsa sabah kullanımı rahatlar. Tek banyo, metrekare büyük olsa bile günlük sürtünme yaratır.

**4+1** geniş ailenin ve iki kuşağın planıdır. Koridor uzarsa metre boşa gider. Odaların birbirine eşit dağılımı, bir odayı depoya çevirmek zorunda bırakmaz. Büyük tipte otopark, asansör ve site girişi daha çok sorulur çünkü taşınma ve misafir trafiği artar.

## Tipi kilitlemeden önce

Aynı tip, farklı etapta farklı cepheye bakar. Güneş, rüzgar ve cadde gürültüsü oda sayısını değiştirmez, evi değiştirir. Resmi plan bloktadır. Sitedeki şema yalnızca odaların birbirine göre duruşunu anlatır. Ölçü için [iletişim](/iletisim) üzerinden ofisten plan istenir.

${ortak}

Konum bu seçimi tamamlar. Oda doğru, yol her gün zor ise tip tek başına yetmez. [Ulaşım yazısı](/blog/fikirtepe-konum-ve-ulasim) o soruyu ayrı ele alır.`,
  },
  {
    slug: "fikirtepe-konum-ve-ulasim",
    kind: "Yazılı Basın",
    title: "Fikirtepe Konumu ve Günlük Ulaşım",
    description:
      "Fikirtepe’nin Kadıköy’deki yeri, metro bağlantısı ve satış ofisine giden adres.",
    excerpt: "Kadıköy kavşağında metro, hastane ve okul aynı cümlede durur. Günlük hat ayrıca bakılır.",
    date: "20.09.2026",
    photo: "center 30%",
    body: `## Kadıköy’ün neresi

**Fikirtepe konumu** Kadıköy ilçesindedir. Proje, ana yolların kesişiminde anlatılır. Bu cümle haritada bir nokta değil, bir geçiş yeridir. Sabah çıkış ve akşam dönüş, “merkez” kelimesinden daha çok bu kesişimin nasıl çalıştığına bağlıdır.

Metro bağlantısı üç yöne bağlanır: **Kadıköy**, **Üsküdar** ve **Tarihi Yarımada**. İş yeri bu üçünden birindeyse yürüyüş artı aktarma süresi sorulur. Harita üzerindeki kuş uçuşu, istasyon çıkışının hangi sokağa açıldığını söylemez. [Konum bölümündeki harita](/#konum) satış ofisini gösterir. Ev ile istasyon arasındaki yokuş ayrı yürüyüşle ölçülür.

## Gün içinde ne yakın

Çevrede hastane, okul ve AVM anılır. Göztepe tarafındaki şehir hastanesi, metro, metrobüs ve Marmaray hatları proje anlatılarında birlikte geçer. Yakınlık, her daire için aynı dakika değildir. Alt etap ile üst etap, aynı duraktan farklı yürür. Bu farkı ilan fotoğrafı kapatmaz.

**1,6 km yeşil koridor** ulaşım değildir ama günlük yürüyüşü değiştirir. Akşam turu, çocuk parkı ve market aynı hatta düşüyorsa araç zorunluluğu azalır. Koridorun hangi kapıdan girildiği, zemin kat ticaretiyle birlikte okunur.

## Ofis adresi

Satış ofisi **Mandıra Cad. Dumlıpınar Mah. Çeşme Sok., Emlak Konut Evleri, Fikirtepe, Kadıköy / İstanbul** adresindedir. Telefon **0535 971 39 27**. Ofise giderken bakılacak daireyi ve etapı yazmak, genel broşür turunu kısaltır. Yol tarifi haritadan açılır. Adres, konutun kendi kapı numarası değildir. Satış noktası ile blok kapısı karıştırılmamalıdır.

${ortak}

Oda tipi hâlâ ayrı bir karardır. Ulaşım uygunsa [daire tiplerine](/#daireler) dönülür. Sorular [sık sorulanlar](/#sss) içinde kısa yanıtlanır. Ayrıntı için [bilgi formu](/iletisim) ofise not düşer.`,
  },
  {
    slug: "fikirtepe-yesil-alan-ve-sosyal-donati",
    kind: "Yazılı Basın",
    title: "Fikirtepe’de Yeşil Alan ve Sosyal Donatı",
    description:
      "Fikirtepe’de yeşil koridor, park, eğitim ve sağlık alanları konut seçimine nasıl etki eder.",
    excerpt: "Yeşil koridor ve sosyal alan, dairenin metrekaresinden ayrı bir yaşam katmanıdır.",
    date: "18.09.2026",
    photo: "center 70%",
    body: `## Kule ile zemin birlikte okunur

**Fikirtepe yeşil alan** başlığı, peyzaj fotoğrafı için değildir. Yeni düzende konut, cadde ve donatı aynı arazide durur. Proje anlatısında **1,6 km kesintisiz yeşil koridor** geçer. Ayrıca park, yürüyüş yolu, çocuk oyun alanı ve spor yüzeyleri sayılır. Mayıs 2026 duyurusunda eğitim, sağlık, spor tesisleri, camiler ve yaklaşık **120 bin metrekare millet bahçesi** de anılır.

Bu liste, her kapının önünde aynı bahçenin olduğu anlamına gelmez. Koridor süreklidir. Girişler etaplara dağılır. Bir blok bahçeye bakar, komşu blok cadde vitrinine bakar. Seçim yapılırken “sitede yeşil var” cümlesi yetmez. **Hangi cephe** sorulur.

## Sosyal donatı ne işe yarar

Eğitim ve sağlık alanları, ailenin gün içi halkasını kısaltırsa değerlidir. Spor ve kültür alanı, akşam saatini site içinde tutar. Ticari zemin ise ekmek, kafe ve küçük hizmeti yaklaştırır. **813 ticari ünite** bu zeminin ölçeğini gösterir. Ünite çokluğu, her dükkânın dolu ve sakin olacağı anlamına gelmez. Gürültü, koku ve servis kapısı alt katlarda daha yakındır.

Çocuklu aile için oyun alanı ile yatak odası penceresinin ilişkisi önemlidir. Oyun alanı değerli olabilir ve aynı saatte gürültü de olabilir. Bu çelişki kötülenmez, plana yazılır. Üst katta rüzgar ve asansör beklemesi, alt katta cadde sesi ile yer değiştirir.

## Sayılar yaşamı tek başına anlatmaz

**11.295 konut** ve **12.108 bağımsız bölüm** kalabalık bir dokudur. Yeşil alan bu kalabalığı dağıtmak için planlanmıştır. Dağılım, her sakinin aynı parkı aynı saatte kullanacağı varsayımına dayanmaz. Sabah yürüyüşü ile akşam çıkışı farklı kapılardan akar.

${ortak}

Donatıyı gördükten sonra oda tipine dönmek gerekir. [Daire tipleri](/#daireler) bu katmanı tamamlar. Adres ve hat için [konum](/#konum) durur. Kısa yanıtlar [sık sorulan sorularda](/#sss) toplanır.`,
  },
  {
    slug: "fikirtepe-kat-plani-nasil-okunur",
    kind: "Yazılı Basın",
    title: "Fikirtepe Kat Planı Nasıl Okunur",
    description:
      "Fikirtepe’de şematik plan ile resmi kat planı nasıl ayrılır, ölçüler neden blokta değişir.",
    excerpt: "Şema yön gösterir. Ölçü, bloktaki resmi plandan okunur.",
    date: "16.09.2026",
    photo: "center 20%",
    body: `## Şema ile resmi plan ayrıdır

**Fikirtepe kat planı** aramasında iki çizim karışır. Bu sitedeki oda çizimleri **şematiktir**. Salon, yatak odası, mutfak ve banyonun birbirine göre durduğunu anlatır. Duvar kalınlığı, net metrekare ve baca yeri yoktur. Resmi plan, Emlak Konut’un blok sayfasındadır. Ölçü oradan, yön buradan alınır.

[Daire tipleri](/#daireler) üzerindeki şema, 1+1 ile 4+1 arasındaki oda sayısını hızlı göstermek içindir. Aynı tipin A bloktaki planı ile G bloktaki planı örtüşmeyebilir. Bu yüzden “3+1 gördüm” demek, belirli bir bağımsız bölümü seçmek değildir.

## Planda bakılacak beş yer

İlk bakış **salonun pencereye** açılıp açılmadığıdır. İkinci bakış yatak odasının salondan kapıyla ayrılmasıdır. Üçüncü bakış mutfağın kapalı, yarı açık ya da tamamen salonun içinde olmasıdır. Dördüncü bakış banyonun sayısı ve ebeveyn odasına yakınlığıdır. Beşinci bakış antre ve depodur. Küçük antre, ayakkabı ve bebek arabasında her gün sürtünür.

Net ve brüt ayrımı burada başlar. İlanlarda brüt, yaşamda net hissedilir. Genel bant yaklaşık **62–210 m²**dir. Seçilen dairenin kendi net ölçüsü bu bandın içinde bir yerdedir, bandın kendisi değildir. Şaft, balkon ve duvar payı tipi değiştirmeden metre düşürür.

## Blok adı neden şart

Planlar blok koduyla anılır. A, E, G, H gibi kodlar farklı oda kurguları taşır. Kodu bilmeden “Fikirtepe 3+1 planı” aramak, onlarca çizimden birini tesadüfen açmaktır. Ofisten istenen şey bellidir: etap, blok, kat ve bağımsız bölüm. Bu dörtlü olmadan fiyat da plan da havada kalır.

${ortak}

Planı konumla birlikte okuyun. Cephe, [ulaşım ve cadde](/blog/fikirtepe-konum-ve-ulasim) yazısındaki gürültü sorusuyla birleşir. Takıldığınız ölçü için [bilgi alın](/iletisim).`,
  },
  {
    slug: "fikirtepe-satis-ofisinden-bilgi-alma",
    kind: "Dijital Basın",
    title: "Fikirtepe Satış Ofisinden Bilgi Alma",
    description:
      "Fikirtepe satış ofisinde etap, stok ve plan sorulurken hangi bilgilerin hazır olması gerekir.",
    excerpt: "Ofise gitmeden etap, tip ve sorunuz yazılırsa görüşme dağılmaz.",
    date: "14.09.2026",
    photo: "left center",
    body: `## Ofis neyin kaynağıdır

**Fikirtepe satış ofisi**, stok ve teslim cümlesinin güncellendiği yerdir. Web sayfası çerçeve verir. Ofis, o günkü bağımsız bölümü söyler. Adres **Mandıra Cad. Dumlıpınar Mah. Çeşme Sok., Emlak Konut Evleri, Fikirtepe, Kadıköy / İstanbul**. Telefon **0535 971 39 27**. Harita [konum bölümünde](/#konum) durur.

Görüşmeye üç not yeter. Birincisi bakılan **etap**. İkincisi **1+1, 2+1, 3+1 veya 4+1** içinden tip. Üçüncüsü oturum mu, yatırım bakışı mı. Bu üçlü olmadan broşür turu uzar ve yanlış plan açılır.

## Sorulacak liste

Teslim durumu etap bazında sorulur. “Proje bitti” cümlesi, her blokun anahtar verdiği anlamına gelmez. Mayıs 2026’da tamamlandığı duyurulan **11.729 bağımsız bölüm** bir çerçevedir. Sizin baktığınız bölüm bu çerçevenin içinde veya sonraki takvimde olabilir.

Plan sorulurken net metrekare, balkon, cephe ve kat istenir. Fiyat ve ödeme koşulları dönemseldir. Kampanya afişi, sözleşme metni değildir. Yüzde peşinat ve vade, ofisteki güncel tabloyla yazılır. Bu sitede o tablo sabitlenmez.

Aidat, otopark ve site yönetimi de ofis dışında kulaktan dolma dolaşır. Varsa yazılı döküm istenir. Yoksa “sonra netleşir” notu, kararın eksik kaldığını gösterir.

## Form ne işe yarar

[Bilgi alma formu](/iletisim) randevu yerine geçmez. Ofise düşülecek notu kısaltır. Telefonda etap ve tip söylenirse dönüş daha hızlı olur. [Sık sorulan sorular](/#sss) aynı soruların kısa halini tutar. Uzun çerçeve bu yazıdadır.

${ortak}

Ofisten çıkınca tip hâlâ [daire sayfasında](/#daireler) duran şemayla karşılaştırılır. Şema uyuyor, resmi plan uymuyorsa resmi plan esas alınır.`,
  },
  {
    slug: "fikirtepede-oturmak-icin-daire",
    kind: "Dijital Basın",
    title: "Fikirtepe’de Oturmak İçin Daire Seçmek",
    description:
      "Fikirtepe’de oturulacak konutta oda, cephe, kat ve günlük yürüyüş nasıl birlikte seçilir.",
    excerpt: "Oturulacak evde metrekare, sabah ritmi ve cephe birlikte tartılır.",
    date: "12.09.2026",
    photo: "right center",
    body: `## Oturum bir vitrin kararı değildir

**Fikirtepe’de oturmak**, anahtarın teslim tarihinden önce günlük ritmin yazılmasıdır. Kim kalkacak, kaç kişi banyo kullanacak, çocuk okula hangi kapıdan çıkacak, akşam yemek hangi odada yenir. Bu sorular **3+1** ve **4+1** tiplerinde daha çok birikir. Tek kişi için **1+1** sade kalabilir. Çift için **2+1** ikinci odayı korur.

[Daire tipleri](/#daireler) kullanım cümlesini kısa söyler. Oturumda bir adım daha vardır: aynı tipin içindeki cephe. Sabah güneşi yatak odasına vuruyorsa uyanmak kolay, yazın sıcak olabilir. Akşam güneşi salonda uzun sürer. Cadde cephesi vitrin ve servis görür. Bahçe cephesi [yeşil koridor](/blog/fikirtepe-yesil-alan-ve-sosyal-donati) yazısındaki kullanıma yaklaşır.

## Kat ve gürültü

Alt katlar zemine, market ve çocuk sesine yakındır. Üst katlar rüzgar, asansör ve taşımaya yakındır. İkisi de yanlış değildir. Aile hangisini her gün taşıyacağına bakar. **12.108 bağımsız bölüm** ölçeğinde asansör beklemesi, tek blokta bile saatine göre değişir. Bunu broşür ölçmez. Mümkünse aynı saatte lobide durmak ölçer.

Okul, hastane ve market yürüyüşü [konum yazısında](/blog/fikirtepe-konum-ve-ulasim) çerçevesi çizilen hatlarla birleşir. Oturulacak ev, haftada bir gidilen manzara noktasından çok, her gün inilen merdivenle anlaşılır.

## Teslim ve yerleşme

Teslimatların başladığı duyurusu, eşyanın yarın gireceği anlamına gelmez. Etap takvimi ofisten yazılır. İskan, aidat ve otopark yerleşmeden önce sorulur. Eksik bir başlık, güzel bir salonu erteler.

${ortak}

Kararsız kalan başlık [iletişim](/iletisim) notuna tek cümle olarak yazılır. Ofis o cümleyi plana bağlar. Kısa kontrol listesi [sık sorulan sorularda](/#sss) durur.`,
  },
  {
    slug: "fikirtepede-yatirim-bakisi",
    kind: "Görsel Basın",
    title: "Fikirtepe’de Konutu Yatırım Bakışıyla Okumak",
    description:
      "Fikirtepe’de yatırım bakışıyla daire tipi, likidite ve konum nasıl ayrılır. Getiri sözü verilmez.",
    excerpt: "Yatırım bakışı tip ve konumu ayırır. Getiri, ilan metninden okunmaz.",
    date: "10.09.2026",
    photo: "center 48%",
    body: `## Bu sayfa getiri tablosu değildir

**Fikirtepe’de yatırım** kelimesi sık aranır. Bu yazı oran, kira veya “kazanç” vermez. Veremeyeceği şey, bakışın hangi sorularda dağılmaması gerektiğidir. Fiyat dönemseldir. Kampanya koşulu sözleşme değildir. Güncel stok [satış ofisindedir](/iletisim).

Yatırım bakışı önce **likidite** sorar. Küçük tip olan **1+1**, daha geniş bir alıcı kitlesine konuşabilir. **4+1** daha az ilanla, daha seçici bir alıcıya konuşur. Bu gözlem, birinin diğerinden iyi olduğu anlamına gelmez. Satış süresi ve alıcı derinliği farklıdır. Oturum yazısındaki aile rahatlığı, burada ikinci planda kalabilir. İki amaç karıştırılırsa yanlış tip seçilir.

## Konum neden fiyatın yanında durur

**Kadıköy** ve metro bağlantısı, Fikirtepe’yi Anadolu Yakası içinde tarif eder. Kadıköy, Üsküdar ve Tarihi Yarımada yönü, çalışanın her gün kullandığı hattı gösterir. Hat kullanılmıyorsa “merkez” kelimesi alıcı sunumunda zayıf kalır. [Konum rehberi](/blog/fikirtepe-konum-ve-ulasim) bu hattı ayrı yazar.

Yeşil koridor ve ticari cadde, kira ilanında fotoğraf olur. Fotoğraf, gürültüyü ve aidatı söylemez. **813 ticari ünite** canlı bir zemin vadeder. Zemin canlıysa alt kat kiralanırken hızlanabilir ve sakin kiracı için elenmesi gerekebilir. Bu ayrım yatırımın “kötü” olduğu anlamına gelmez. Kiracının kim olacağını baştan yazar.

## Sayılar çerçevedir

**11.295 konut** ve **12.108 bağımsız bölüm** arzın ölçeğini gösterir. Geniş arz, her dairenin aynı fiyattan gideceği anlamına gelmez. Etap, kat, cephe ve teslim durumu aynı tipin içinde bile ayrışır. Mayıs 2026’da tamamlandığı duyurulan bölüm ile sonraki takvim aynı sepete konmaz.

Tip karşılaştırması [daire sayfasında](/#daireler) başlar. Plan ölçüsü [kat planı yazısında](/blog/fikirtepe-kat-plani-nasil-okunur) anlatılan resmi çizimden alınır. Şema yetmez.

${ortak}

Karar cümlesi burada kurulmaz. Kurulacak yer, ofisteki stok ve sizin kullanım amacınızdır. Oturum ile yatırım aynı dairede birleşebilir. Birleşmesi için iki listenin de eksiksiz olması gerekir. Eksik liste [sık sorulan sorular](/#sss) ile tamamlanır, ofiste kapanır.`,
  },
];

export function getPost(slug: string) {
  const post = posts.find((item) => item.slug === slug);
  if (!post) return undefined;
  return { ...post, body: `${post.body}\n\n${devam[slug] ?? ""}` };
}

const devam: Record<string, string> = {
  "kadikoy-fikirtepe-evleri-rehberi": `## Aynı soruyu üç kez sormamak

Fikirtepe’ye bakan kişi genellikle aynı turu üç kez atar. Önce haritayı açar, sonra oda sayısına bakar, en son “bu daire hazır mı” diye sorar. Rehberin işi bu turu tek geçişe indirmektir. **Konum** günlük süreyi, **tip** evin içindeki hayatı, **plan** ölçüyü, **ofis** o günkü stoğu söyler. Biri eksikse diğer üçü karar üretmez.

Kadıköy içinde Fikirtepe’nin yeri, sahil bandından farklı bir ritimdir. Sahil yürüyüşü ile işe gidiş aynı sokak değildir. Metro, Kadıköy, Üsküdar ve Tarihi Yarımada yönüne bağlandığı için çalışan kişi hattı seçer, mahalle adını ezberlemez. İstasyon çıkışı ile blok kapısı arasındaki yokuş, ilan metninde “yürüme mesafesi” diye geçer ve ancak yerinde ölçülür. [Konum sayfası](/#konum) ofisi gösterir. Evin kapısı ayrıca yürüyüş ister.

Oda tarafında acele etmek pahalıya patlar. **1+1** sade durur, depolama zayıfsa yaşam dağınık olur. **2+1** ikinci oda karanlıksa fiilen tek odadır. **3+1** oturumun en sık durduğu tiptir ama salon üç odayı taşımıyorsa ev dar hissedilir. **4+1** koridoru uzunsa metre kaybeder. Bu ayrımlar [daire tiplerinde](/#daireler) başlar, [plan yazısında](/blog/fikirtepe-kat-plani-nasil-okunur) derinleşir.

Sayılar çerçevenin kenarıdır. **11.295 konut**, **813 ticari ünite**, **12.108 bağımsız bölüm**. Mayıs 2026’da 11.729 bağımsız bölümün tamamlandığı duyurulmuştur. Duyuru, baktığınız katın anahtarını vermez. Etap farkı ofiste kapanır. Yeşil koridorun **1,6 km** olması, her pencerenin bahçeye baktığı anlamına gelmez. Cephe sorusu donatı sorusundan ayrıdır.

Satış ofisi **Mandıra Cad. Dumlıpınar Mah. Çeşme Sok., Emlak Konut Evleri, Fikirtepe, Kadıköy** adresindedir. Telefon **0535 971 39 27**. Görüşmeye etap, tip ve amaç yazılır. Kampanya yüzdesi bu rehbere konmaz. Koşul dönemseldir. Net metre, cephe ve kat yazılı istenir. Kulaktan aidat, karar sayılmaz.

Bu sayfa bir sonuç ilanı değildir. Fikirtepe Evleri adıyla arayan kişiye, Kadıköy’de yeni konut düzenini parça parça okuma sırası verir. Sıra bozulursa güzel fotoğraf, yanlış katta pahalı bir sürpriz olur. Sıra tutulursa ofisteki yarım saat, haftalar süren dağınık aramayı kısaltır. Kısa yanıtlar [sık sorulan sorularda](/#sss), not bırakmak [iletişimde](/iletisim) durur.`,
  "fikirtepe-daire-tipleri": `## Tip seçmek ev seçmek değildir

Oda sayısı kapıdaki tabeladır. İçeride salonun derinliği, mutfağın dumanı, banyonun sabah kuyruğu vardır. **Fikirtepe’de daire tipi** seçilirken bu üçü yazılır. Yazılmazsa 3+1 ile 2+1 arasındaki fark yalnızca bir oda gibi görünür. Oda, günün hangi saatinde kapandığı belli olmayan bir yüzeydir.

**1+1** tek kişi ve kısa konaklama için sakin bir plandır. Yatırım bakışı bu tipi daha sık karşılaştırır. Karşılaştırma getiri sözü değildir. Küçük dairenin aidatı, büyük daireyle aynı site kalemlerini daha dar bir alana bölebilir. Depo yoksa eşya salona taşar. Antre yoksa kapı açılınca ev görünür. Bu iki eksik, metrekare küçük olduğu için daha çok hissedilir.

**2+1** ikinci odayı çalışma ya da çocuk için ayırır. Odanın penceresi avluya bakıyor ve gün boyu loş kalıyorsa kullanım düşer. Kapı salonun ortasına açılıyorsa oturma düzeni bozulur. Çift için salonun küçülmemesi, ikinci odanın varlığından daha değerlidir. Plan buna göre okunur, ilan cümlesine göre değil.

**3+1** oturumda en çok durulan tiptir. Ebeveyn, çocuk ve esnek oda ayrımı yapılır. İki banyo sabahı rahatlatır. Tek banyo, metre büyük olsa bile sürtünme üretir. Salonun yemek masasını ve oturmayı aynı anda taşıması gerekir. Taşımıyorsa aile salonu koridora çevirir.

**4+1** ve bazı etaplardaki **5+1**, ayrı oda isteyen ailenin planıdır. Uzun koridor metre yer. Eşit dağılmış odalar, bir odayı depoya mahkum etmez. Büyük tipte asansör, otopark ve taşınma sorusu erken sorulur. Misafir trafiği artar.

Genel bant yaklaşık **62–210 m²**dir. Bant, seçilen dairenin ölçüsü değildir. Net ve brüt blok planında ayrılır. Sitedeki çizim şemadır. Resmi plan ofisten, blok koduyla istenir. Kod yoksa “Fikirtepe 3+1” araması onlarca çizimden birine denk gelir.

Cephe tipi değiştirmez, evi değiştirir. Cadde cephesi vitrin ve servis görür. Bahçe cephesi yürüyüşe yaklaşır. Güneş yatak odasına sabah vuruyorsa uyanmak kolay, yazın sıcak olabilir. Bu not [oturum yazısında](/blog/fikirtepede-oturmak-icin-daire) uzar. Ulaşım uygun değilse tip doğru olsa da her gün yorulur. [Konum](/#konum) o yüzden tipe eşlik eder.

Ofiste soru kısadır: bu etapta bu tipin net planı var mı, hangi cephe boş. [Bilgi formu](/iletisim) bu cümleyi taşır. Kısa kartlar [daire bölümünde](/#daireler), kısa yanıtlar [sık sorulan sorularda](/#sss) durur.`,
  "fikirtepe-konum-ve-ulasim": `## Hattı evin kapısından saymak

Fikirtepe’de ulaşım, haritadaki çizginin adı değildir. **Kadıköy**, **Üsküdar** ve **Tarihi Yarımada** metroyla anılır. Asıl süre, blok kapısından istasyon turnikesine kadar olan yürüyüştür. Yokuş, sinyal ve akşam kalabalığı bu süreyi uzatır. Kuş uçuşu “on dakika” yazısı, yağmurlu bir salı akşamını ölçmez.

Ana yolların kesişimi avantajdır ve aynı anda gürültüdür. Caddeye bakan alt kat, markete yakındır ve fren sesine de yakındır. İç bahçeye bakan kat, [yeşil koridora](/blog/fikirtepe-yesil-alan-ve-sosyal-donati) yaklaşır ve markete bir sokak ekler. Oturacak kişi bu ikisinden birini seçer. Yatırım bakışı da kiracının aynı seçimi yapacağını hesaba katar.

Hastane, okul ve AVM çevrede anılır. Göztepe tarafındaki şehir hastanesi, metro, metrobüs ve Marmaray proje anlatılarında birlikte geçer. Her etap aynı duraktan aynı dakikada yürümez. Üst kot ile alt kot ayrı yorulur. Bunu sormadan “merkeze yakın” demek, adresi süslemektir.

Satış ofisi **Mandıra Cad. Dumlıpınar Mah. Çeşme Sok., Emlak Konut Evleri, Fikirtepe, Kadıköy** adresindedir. Bu adres evin kapısı değildir. [Harita](/#konum) ofisi gösterir. Eve gidecekseniz blok kodunu ayrıca yürüyün. Telefon **0535 971 39 27**. Ofiste etap ve tip söylenirse tur kısalır. [Bilgi notu](/iletisim) aynı cümleyi taşır.

Günlük hat kurulunca oda tipine dönülür. Yol her gün zorsa **4+1** salon bunu telafi etmez. Yol rahatsa dar bir **1+1** bile yaşanabilir. [Daire tipleri](/#daireler) o ikinci kararı tutar. Kısa yanıt [sık sorulan sorularda](/#sss) durur.`,
  "fikirtepe-yesil-alan-ve-sosyal-donati": `## Bahçenin hangi kapıdan girildiği

**1,6 km yeşil koridor** bir slogan olarak ezberlenir. Yaşamda koridor, belirli kapılardan girilen bir yürüyüştür. Kapı sizin bloktaysa akşam turu kısadır. Kapı iki sokak ötedeyse “sitede park var” cümlesi çocuk arabasıyla uzar. Cephe bu yüzden donatı listesinden önce gelir.

Park, oyun alanı ve spor yüzeyi aynı saatte aynı kişiyi çağırır. Sabah yürüyüşü sakindir. Akşam oyun saati seslidir. Yatak odası bu saate bakıyorsa aile hem ister hem yorulur. Üst kat sesi azaltır, rüzgarı artırır. Alt kat bahçeye iner, caddeyi de alır. Seçim budur.

Eğitim ve sağlık alanları günü kısaltırsa değerlidir. Okul kapısı ile ev kapısı aynı yönde değilse çocuk her gün karşıya geçer. Hastane yakınlığı acil için rahattır, ambulans hattı da aynı yakınlıktır. İkisi birlikte yazılır.

**813 ticari ünite** zemini canlı tutar. Fırın ve kafe yaklaşır. Servis kamyonu da yaklaşır. **120 bin metrekare** millet bahçesi duyurusu, her dairenin balkonundan görünen bir çim değildir. Bahçenin proje içindeki payıdır. Hangi blok onu görür, plandan ve yerinden bakılır.

**11.295 konut** bu alanları paylaşır. Paylaşım, herkesin aynı bankta oturacağı varsayımına dayanmaz. Saatler dağılır. Yine de ölçek büyüktür. Asansör, otopark ve yaya akışı etapta sorulur. [Konum](/#konum) hattı, [daire tipi](/#daireler) içeriyi tamamlar. Not için [iletişim](/iletisim), kısa liste için [sık sorulan sorular](/#sss).`,
  "fikirtepe-kat-plani-nasil-okunur": `## Ölçüyü şemadan beklememek

Sitedeki çizim odaların birbirine göre durduğunu gösterir. Duvar payı, kolon, şaft ve net alan yoktur. **Resmi kat planı** blok koduyla istenir. A, E, G, H gibi kodlar aynı “3+1” yazısının altında farklı kapı yönü taşır. Kodu bilmeden aramak, yanlış evi doğru sanmaktır.

Beş kontrol yetmezse altıncı kontrol balkondur. Balkon derinliği yazın masayı taşır ya da yalnızca çamaşır asar. Yedinci kontrol giriş holüdür. Hol dar ise kapı açılınca salon görünür ve ayakkabı yatak odasına yürür. Sekizinci kontrol mutfak tesisatıdır. Açık mutfak salonun kokusunu paylaşır. Kapalı mutfak bir kapı daha ister.

Net ve brüt ayrımı burada para eder. İlan brüt yazar, halı net alana serilir. Genel bant **62–210 m²** yalnızca çerçevedir. Seçilen dairenin kendi neti bu bandın içindedir. Bant, sözleşme ölçüsü yapılmaz.

Cephe planın üzerine biner. Aynı plan kuzeye bakınca loş, güneye bakınca sıcak olabilir. Cadde cephesi vitrin görür. Bahçe cephesi yürüyüşe yaklaşır. Planı [konum yazısı](/blog/fikirtepe-konum-ve-ulasim) ile birlikte okuyun. Tip kartı [dairelerde](/#daireler) durur. Blok kodunu [ofise](/iletisim) yazın. Emin olmadığınız ölçü [sık sorulan sorularda](/#sss) kısaca hatırlatılır, ayrıntı bu sayfadadır.`,
  "fikirtepe-satis-ofisinden-bilgi-alma": `## Görüşmeyi dağıtmadan kapatmak

Ofise “Fikirtepe hakkında bilgi” diye girilirse broşür turu uzar. **Etap, tip, amaç** yazılırsa plan açılır. Amaç oturumsa cephe ve banyo sorulur. Amaç yatırım bakışıysa aynı tipin hangi katta kaldığı sorulur. İkisi aynı cümlede karışırsa yanlış daire öne çıkar.

Teslim sorusu etap bazındadır. Mayıs 2026’da **11.729 bağımsız bölüm** için tamamlanma duyurusu bir çerçevedir. Sizin bölümünüz bu çerçevenin içinde olabilir ya da sonraki takvimde olabilir. “Proje bitti” cümlesi her anahtarı vermez. Yazılı tarih istenir.

Fiyat ve vade dönemseldir. Kampanya afişi sözleşme değildir. Yüzde peşinat bu sayfada sabitlenmez. Ofisteki tablo o gün okunur. Aidat ve otopark da yazılı istenir. “Sonra netleşir” notu, kararın açık kaldığını gösterir.

Adres **Mandıra Cad. Dumlıpınar Mah. Çeşme Sok., Emlak Konut Evleri, Fikirtepe, Kadıköy**, telefon **0535 971 39 27**. Harita [konumda](/#konum) ofisi gösterir, evin kapısını değil. [Form](/iletisim) randevunun yerine geçmez, notu kısaltır. Şema [dairelerde](/#daireler), ölçü bu yazının anlattığı resmi plandadır. Kısa sorular [sık sorulanlarda](/#sss) durur.`,
  "fikirtepede-oturmak-icin-daire": `## Her gün inilen merdiven

Oturulacak ev, haftada bir bakılan manzradan çok her gün inilen merdivenle anlaşılır. **3+1** ve **4+1** ailede oda kapılarını ayırır. **2+1** çifte ikinci odayı korur. **1+1** tek yaşamda sade kalır, depo yoksa dağılır. Tip [daire kartında](/#daireler) kısa, bu sayfada günlük ritmiyle uzundur.

Sabah güneşi yatak odasına vuruyorsa uyanmak kolay, yazın sıcak olabilir. Akşam güneşi salonu uzatır. Cadde cephesi market ve fren sesini birlikte alır. Bahçe cephesi [yeşil koridora](/blog/fikirtepe-yesil-alan-ve-sosyal-donati) yaklaşır. İkisi de doğrudur. Aile hangisini her gün taşıyacağına bakar.

Alt kat zemine yakındır. Üst kat rüzgar ve asansöre yakındır. **12.108 bağımsız bölüm** ölçeğinde asansör, saate göre bekletir. Bunu broşür ölçmez. Mümkünse aynı saatte lobide durmak ölçer. Okul ve market yürüyüşü [konum yazısındaki](/blog/fikirtepe-konum-ve-ulasim) hatla birleşir.

Teslim duyurusu eşyanın yarın gireceği anlamına gelmez. Etap takvimi ofisten yazılır. İskan, aidat ve otopark yerleşmeden önce sorulur. Eksik başlık, geniş salonu erteler. Notu [iletişime](/iletisim) tek cümle yazın. Kısa liste [sık sorulan sorularda](/#sss) durur. Telefon **0535 971 39 27**.`,
  "fikirtepede-yatirim-bakisi": `## Amaç karışınca tip karışır

Bu sayfa kira çarpanı vermez. **Fikirtepe’de yatırım bakışı**, hangi sorunun atlanmaması gerektiğini yazar. **1+1** daha geniş bir alıcı kitlesine konuşabilir. **4+1** daha seçici bir alıcıya konuşur. Bu, birinin diğerinden kazançlı olduğu anlamına gelmez. Satış süresi ve alıcı derinliği farklıdır. Oturumun aradığı salon rahatlığı burada ikinci planda kalabilir. İki amaç aynı dairede birleşebilir. Birleşmesi için iki listenin de dolu olması gerekir.

**Kadıköy** ve metro, sunumda güçlüdür. Hat kullanılmıyorsa “merkez” kelimesi zayıf kalır. [Ulaşım rehberi](/blog/fikirtepe-konum-ve-ulasim) hattı ayrı yazar. Ticari zemin fotoğrafta canlıdır. **813 ticari ünite** kirayı hızlandırabilir ve sakin kiracıyı eleyebilir. Aidat fotoğrafta yoktur. Ofisten yazılı istenir.

**11.295 konut** geniş bir arzdır. Geniş arz, her dairenin aynı fiyattan gideceği anlamına gelmez. Etap, kat, cephe ve teslim aynı tipin içinde ayrışır. Mayıs 2026 çerçevesi ile sonraki takvim aynı sepete konmaz. Plan ölçüsü şemadan değil, [kat planı yazısında](/blog/fikirtepe-kat-plani-nasil-okunur) anlatılan resmi çizimden alınır.

Fiyat bu metne yazılmaz. Kampanya koşulu sözleşme değildir. Güncel stok [satış ofisindedir](/iletisim). Karşılaştırma [daire tiplerinden](/#daireler) başlar. Eksik soru [sık sorulan sorularda](/#sss) tamamlanır. Karar cümlesi burada kurulmaz. Ofiste, sizin kullanım amacınızla kapanır.`,
};
