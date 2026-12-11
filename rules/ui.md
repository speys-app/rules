# Arayüz kuralları

Speys'in, müşteri sitelerinin ve Speys'te çalışan herkesin arayüz işlerinde uyduğu genel kurallar. Uygulama, panel, landing,
müşteri sitesi, video ve mağaza görseli için geçerli. Projeye özel ayrıntı (renk adları, bileşen yolları) projenin kendi
kurallarında durur; çelişirse buradaki genel kural geçerlidir, ama ayrıntıyı proje verir.

Her kural sahibinin bir kararından çıktı; tarihi ve olayı yanında. Yeni kural eklerken aynı biçimde: kural, kısa gerekçe, tarih.

Bu dosya kaynaktır: [rules.speys.site/ui](https://rules.speys.site/ui) bundan üretilir, kuralların altına canlı "olmaz / olur" örnekleri
koyar (`<!-- example: … -->` satırları). Claude'a vermek için: "Arayüz işinden önce https://rules.speys.site/ui.md
adresindeki kuralları oku ve uy."

---

## 1. Her şeyin bir yeri var

- **Gösteren sayfa anlatır, form olmaz.** Bir şeyi gösteren sayfa onu okunur hâlde verir (ad, durum, sayılar, özet).
  Düzenlemek ayrı iş: **Düzenle** düğmesi; açtığı yer büyüklüğüne göre pencere ya da ayrı sayfa. Değer açılışta giriş
  kutusu olarak durmaz, kendi kendine (odak kaybında) kaydedilmez; **Kaydet / Vazgeç** ile önizlemeye dönülür.
  *(16 Ekim 2026, TutorPlace Ayarlar: "hiçbir zaman kendi kendine düzenlenebilir alanlar olmayacak"; 26 Kasım 2026, Business Projeler.)*

<!-- example: edit -->

- **Kısa iş pencerede.** Düğmeyle açılan kısa iş (davet et, yeni ad, onay, bir kaydın küçük düzenlemesi) sayfanın içine
  satır ya da kutu olarak gömülmez; pencere (popup, telefonda bottom sheet) açılır. Soru da sonuç da (ör. davet
  bağlantısı) pencerede. Sayfada yalnızca düğme durur. *(26 Kasım 2026: "ekranın içine gömülen şeyleri hiç sevmiyorum".)*
  Tek seferlik iş (davet oluştur, onayla) ortada pencerede açılır, yan pencerede değil; yan pencere bir kaydın kendisi
  içindir (ayrıntısı, yetkisi). *(1 Aralık 2026: "onay popup'ları sağ panelde açılmasın, tek seferlik şey popup olsun".)*

<!-- example: popup -->

- **Büyük iş kendi sayfasında.** Yeni kayıt formu, ayarlar, akışın bir sonraki adımı (form → sonuç, liste → ayrıntı,
  giriş → takip) ayrı adreste açılır. Aynı adreste state ile tam ekran değiştirilmez: geri tuşu, paylaşılan bağlantı,
  yenileme ve ölçüm ancak böyle doğru çalışır. Pencere, panel, sekme gibi sayfa içi katmanlar bunun dışında.
  *(24 Kasım 2026, Speys Launch: "iki sayfayı tek URL'ye koymayı sevmiyorum hiç".)*
- **Kişinin hesabı sağ üstte, işin ayarları altta.** Sağ üstteki düğme kişinin kendisidir (fotoğrafı; Hesabım açılır).
  İşletmenin ya da çalışma alanının ayarları "İşletme Profili" gibi kendi adıyla alt çubukta (telefon) ya da kenar
  çubuğunda durur; sağ üstte dişli olarak durmaz. *(2 Aralık 2026, Business: "sağ üstteki ayarlar mekânın ayarları, garip
  oluyor; benim profilim sağ üstte olsun".)*
- **Telefonda gezinme alt çubukta, soldan açılan menü yok.** Telefonda uygulamanın bölümleri alttaki çubukta sekme olur;
  başlıkta hamburger düğmesi ve soldan kayan menü (drawer) olmaz. Geniş ekrandaki kenar çubuğunun içeriği telefonda kendi
  sekmesinin sayfasına taşınır. Sekme sayfasında geri oku yoktur, alt sayfada vardır. Tablette kenar çubuğu çekmece
  olarak kalabilir. *(11 Aralık 2026, Takvim: "appbar yapmak istiyorum, mobilde sol panel menüsü hiç sevmem".)*
- **Hesabı silmek göze batmaz.** Hesap sayfasının en altında küçük gri bağlantı; açılan pencerede kelime yazarak onay.
  Çıkışın yanında kırmızı satır ya da kart olmaz. *(2 Aralık 2026: "hesabımı sil neden bu kadar kolayda".)*
- **Giriş tek ekran, girişliyken onun hâli.** Başka bir uygulamanın "X ile giriş"i, kişi zaten girişliyse ayrı bir onay
  sayfası açmaz: aynı giriş ekranı "Hesabını seç" hâline geçer (hesabın satırı, "Başka hesapla gir"), Google'ın hesap
  seçicisi gibi. *(2 Aralık 2026: "normal giriş ekranından farklı olmasın, zaten girişliyse bir state gibi olsun".)*
  Cihazda birden çok hesap açık kalır: seçicide hepsi alt alta (fotoğraf, ad, e-posta), dokununca yeniden giriş
  istemeden o hesaba geçilir; "Başka hesapla gir" yeni hesabı listeye ekler, öncekini kapatmaz. Çıkış yapılan hesap
  listeden düşmez: son görüldüğü haliyle (fotoğraf, ad) kalır, yanında sönük "Oturum kapatıldı" yazar, dokununca
  yeniden giriş istenir, e-posta hazır yazılı gelir. Hesabı listeden tamamen kaldırmak seçicinin altındaki küçük
  bağlantıyla. Uygulamanın içinde de profilden "Hesap değiştir" aynı seçiciyi açar. *(11 Aralık 2026: aynı cihazda iki
  ayrı kişinin hesabı; "iki girişi de tutalım, Google gibi gösterelim"; "Google'da çıkış yapılan da kalıyor, oturum
  sonlandırıldı yazıyor ama son durumu görünüyor".)*
  Giriş isteyen uygulama başka bir şirketinse hesap seçiminden sonra izin ekranı gelir, Google'ınki gibi: aynı giriş
  ekranının dilinde, üstte "X × uygulama", hangi hesapla, uygulamanın neleri göreceği satır satır, gizlilik politikası,
  İptal / İzin ver. İzin bir kez sorulur; verilen izin hesabın bağlantılar listesinde "X ile girdiğin uygulamalar"
  olarak durur, kaldırılınca bir sonraki girişte yeniden sorulur. Kendi uygulamalarımızda izin ekranı olmaz, o listede
  de görünmezler: onlar ürünün kendisi. *(10 Aralık 2026: "hesap seçme, yukarıda X × uygulama;
  sonrasında Google gibi bir ekran çıksın, bunlara erişecek ok mu".)*
- **Arama ayrı sayfada.** Uygulamanın genel araması liste sayfasının üstünde yazılan kutu değil, arama sayfasını açan
  düğmedir. Düğme arama kutusu gibi görünür (büyüteç + "Film ya da dizi ara"); dokununca kendi adresi olan sayfa açılır
  (`/search?q=`), kutu orada otomatik odaklanır, sonuçlar orada çıkar, arananlar adreste durur. Bir tablonun içinde yerinde
  süzen kutu bunun dışında. *(26 Kasım 2026, Kolodyon Keşfet.)*
  Kişi seçerken (kimler gelir, kime gönder) "Hepsini seç" konmaz; liste uzunsa (6 kişiden fazla) üstünde yerinde süzen
  arama kutusu olur, seçilenler başta kalır. Kişiler paylaş penceresi gibi görünür: satırda üç yuvarlak profil, adı
  altında, seçilende işaret; hepsi birden sayfaya dökülmez, liste sabit yükseklikte kendi içinde kayar. *(8 Aralık 2026,
  Semt Ne Yapsak: "hepsini seç çok gereksiz, arama butonu koyalım onun yerine"; çiplerle dökülen bütün arkadaşlar yerine
  "Instagram'ın paylaşım ekranı gibi, yan yana 3 yuvarlak profil".)*

<!-- example: search -->

- **Aynı öğe aynı ekranda iki kez gösterilmez.** Listede ya da panoda duran bir kaydı "öne çıkar" diye üstte ayrı bir
  kartta tekrarlamak yok; öne çıkarmak gerekiyorsa listenin kendisinde (etiket, sıra, filtre). *(30 Kasım 2026, panodaki
  işlerin üstte "Senden beklenen" kartında da gösterilmesi.)*
- **Ekranda tek ana düğme.** Yarım kalmış bir iş varken (oyun turu, form, akış) ana düğme "Devam et"tir, nerede
  kalındığı üstünde yazar; "yeni başlat" yanında sakin düğme olur ve silmeden önce sorar. Yarım iş kartı ile ayrı bir
  başlat düğmesi aynı ekranda iki ana düğme olarak durmaz. *(6 Aralık 2026, bir oyunun giriş ekranı: "hem devam et var
  hem maceraya başla var".)*
- **Bir kaydın ayrıntısı listeyi bozmaz.** Ayrıntı yan pencerede, sağdan panelde ya da kendi sayfasında açılır; liste
  yerinde kalır. Listenin içine gömülmez. Yan panel açıkken listede o kaydın satırı belli olur: hafif bir gri ve
  solda ince bir vurgu çizgisi, seçili satırla aynı. Gri hafif olur: koyu temada tam gri blok siyah zeminde ağır durur;
  zemin vurgu rengine de boyanmaz. Seçili satırın zemini hafif yuvarlak köşelidir (8px) ve bloğun kenarına ayırıcı çizgi değmez (üstünde de altında da);
  art arda seçili satırlar tek blok olur:
  aradaki köşeler kalkar ama satırları ayıran çizgi kalır, yalnız en üstün üst ve en altın alt köşeleri yuvarlak kalır, soldaki çizgi kesintisiz
  uzar. Panelin
  kapatma çarpısı kendi boş üst satırında değil, panelin başlık satırında, menünün (⋯) sağında durur. *(26 Kasım 2026,
  Business; 9 Aralık 2026, Ajanda: "açık ya şu an, listede satır belli olsun"; "üstte bir boşluk var, çarpı üç noktanın
  sağında olsa daha iyi"; gri zemin için "bu rengi beğenmedim pek", turuncu ton için "turuncu olmasın, gri olsun ama daha hafif"; "tekli seçimde yuvarlak olsun, birden fazla olunca
  birlikte olanların üstü ve altındakiler yuvarlak olur ama birleşirler"; "daha az border radius, şu çizgileri görmek
  istemiyorum"; birleşik blok için "aradaki çizgiler gözüksün".)*
  Yan panel açılınca sayfa sıkışmaz: liste yalnız panelin kapattığı kadar daralır, panelin kenarına değmez (arada boşluk
  kalır); ekran ikisine yetmiyorsa panel yan sütunun (etiketler, filtreler) üstüne açılır: sütun genişliğini ve yerini
  korur, panelin altında solar; daralıp incelerek ya da bir anda kaybolarak gitmez (ikisi de liste satırlarını bir an
  oynatır). Panelin üst
  kısmı (başlık, alanlar) panelin tepesine yapışmaz, gövdeyle aynı zeminde ince bir çizgiyle ayrılır; ayrı
  bir zemin rengi almaz (gri, listedeki seçili satırın grisiyle karışır; serin arduvaz tonu da beğenilmedi); alanlar başlığın altında yan
  yana kutular olur, boş olan kesik kenarlı. *(10 Aralık 2026, Ajanda: "sadece liste sıkışmasın görevler de sıkışsın",
  "çok sıkışık duruyor", "bu sefer de sıkışık oldu", "yukarıdan biraz boşluk verelim", "rengi farklı olsun, bu gri
  zaten soldaki liste seçiminin grisi"; arduvaz tonu için "kötü oldu bu renkte"; sütunun çekilmesi için "anlık flick",
  "çok ince uzun bir şey olup gidiyor gibi, oranın üzerine açılsın".)*
- **Takvimdeki öğe önce takvimde açılır.** Takvimde (ızgara, ay, liste) bir öğeye dokunmak kişiyi başka bir uygulamaya ya
  da sayfaya atmaz: önce takvimin içinde küçük bir pencere açılır (geniş ekranda ortada, telefonda bottom sheet): ne olduğu,
  nereden geldiği, günü ve saati. Öğenin kendi sayfası o penceredeki tek düğmeyle açılır. Başka uygulamadan gelen öğe
  (plan, görev, ders, namaz vakti) de, kişinin kendi etkinliği de aynı. *(10 Aralık 2026, Takvim: "Cuma'ya basınca önce bu
  açılsın, kaçta olduğunu göreyim"; "takvimdeki her şey önce takvimde görünmeli, sonra detayını açmalı".)*
- **Düzenleme yerinde açılmaz.** Listedeki bir kaydı düzenlemek (ürün, şube, sipariş, ayar) satırı forma çevirmez,
  listenin üstünde ya da kartın içinde form kutusu açmaz. Masaüstünde sağdan panel, telefonda bottom sheet ya da tam
  ekran. Panel önce kaydı okur; **Düzenle** aynı panelde forma döner, **Kaydet / Vazgeç** okumaya geri getirir. Yeni kayıt
  da aynı panelde. Var olan bir ekranda yerinde açılan düzenleme görülürse genişletilmez, panele çevrilir.
  *(1 Aralık 2026, Business Kurumsal Satış: ürün formu listenin içinde büyütüldü; "inline açılan düzenleme istemiyorum
  demiştim".)*
- **Geri tuşu uygulamanın içinde bir yığındır.** Alt uygulamada geri, gelinen sayfaya adım adım döner; uygulamanın kendi
  ana sayfasına varmadan uygulamadan çıkmaz. Sayfaya doğrudan gelindiyse geri önce uygulamanın ana sayfasına, ana
  sayfadayken üst uygulamaya (Speys) gider. Başka bir sekmeden ana sayfaya uğramadan dışarı atmak yok.
  *(1 Aralık 2026, Bütçe: "ana sayfasına dönmeden bir anda o geçmişe gitmemeliyiz".)*
  Ekrandaki geri tuşu tarayıcı geçmişine bırakılmaz (`router.back()`, `history.back()` yok); uygulama kendi yığınını
  tutar. Her sayfa geçişi tek yerde (kök düzende) yazılır; geri basınca yığından alınır ve düşer, yani geri çıkılan sayfaya
  bir daha girilmez. Gelip geçilen sayfalar (oyun turu, sonuç ekranı, form, düzenleme) yığına hiç yazılmaz. Geri, bulunulan
  sayfanın altındaki bir sayfaya gitmez, yukarı çıkar. Yığın boşsa (sayfa doğrudan açıldıysa) sayfanın kendi üst sayfasına
  gider. *(7 Aralık 2026, bir oyun uygulaması: sonuçtan dönülen lobide geri, bitmiş tura geri sokuyordu; "geri tuşu sadece
  navigate back yapmasın, ne neyden sonra geldi biz takip edelim".)*
  Telefonun kendi geri tuşu (Android) da aynı yığına bağlanır, WebView geçmişine bırakılmaz. Önce ekranda en üstte olan
  cevap verir: açık pencere ya da alttan açılan panel kapanır, süren bir oyun duraklar; yoksa sayfanın kendi geri
  düğmesinin yaptığını yapar. Uygulamanın ana sayfasında uygulamayı arka plana alır. *(7 Aralık 2026, aynı uygulama.)*
- **Uygulama seçici yok.** Alt uygulamanın başlığında uygulamalar arası geçiş menüsü olmaz; başlıkta yalnızca logo ve ad.
  Uygulamalar arası geçiş ana uygulamanın ana sayfasından. *(1 Aralık 2026: "uygulama seçtirme şeyine hiçbir yerde gerek yok".)*
- **Tarayıcının kendi kutuları yok:** `alert()`, `confirm()`, `prompt()` kullanılmaz; projenin onay penceresi kullanılır.
- **Tarayıcının kendi seçim kutusu da yok.** Ham `<select>` her işletim sisteminde başka ve ürüne yabancı görünür; projenin
  kendi seçim bileşeni kullanılır: kutu ve açılan liste ürünün renklerinde, seçili seçenek işaretli, klavyeyle gezilir.
  *(28 Kasım 2026, Business menü tablosu: "çok çirkin", "bize özgü bir şey".)*
- **Uzun listeden seçim combobox'la.** Kaydırarak aranacak kadar uzun liste (ay, il, ilçe, ülke, saat dilimi) yazılarak
  süzülen bir kutuyla seçilir: kutuya yazınca liste başı tutanlara, sonra içinde geçenlere daralır; Enter ya da Tab
  işaretliyi alır, Escape eski seçimi geri koyar. Türkçe harfler ve büyük-küçük fark etmez ("aralik" Aralık'ı bulur);
  ayın numarası gibi başka sözcükler de bulur ("12" Aralık). Seçim kutusu yalnızca birkaç sabit seçenek için (rol,
  görünürlük). *(10 Aralık 2026, Takvim doğum günü penceresi: "bu tarz şeylerde combobox kullanalım ki Aralık'ı falan
  aramak zorunda olmayayım".)*

<!-- example: combobox -->

## 2. Görünüm: yapay zekâ işi gibi durmasın

Aşağıdakiler "AI slop" görünümünün tipik işaretleri; kullanılmaz *(6-14 Kasım 2026, müşteri siteleri ve Semt)*:

- Süs olarak **parıltı / yıldız ikonu** (✨, ✦, Phosphor `Sparkle`, Lucide `Sparkles`). Yerine anlamlı bir ikon ya da hiç ikon.
- **El yazısı + sans** ikilisi (Caveat + Figtree gibi), kalın başlıkta renkli el yazısı vurgu. El yazısı yalnızca gerçekten
  elle yazılan bir yüzeyde.
- **Hap düğme**, **büyük harfli aralıklı küçük etiket** (`UPPERCASE tracking-widest`).
- **Kelimeyi bölüp yarısını vurgu rengine boyamak** (KA**SA**, Speys**Plan**): başlık ya da ad tek renk yazılır; vurgu rengi
  ikonda ya da düğmede kalır. *(30 Kasım 2026, Kasa başlığı.)*
- "Teknik görünsün" diye **daktilo yazısı** (IBM Plex Mono vb.) telefon numarasında, özellik satırında. Rakam hizası
  gerekiyorsa aynı ailenin tablo rakamı.
- **Koyu tema + tek büyük fotoğraf + degrade**; her bölümü "başlık + alt yazı + madde + telefon" kalıbına dökmek; renk blokları.
- **İki yol sunan ekranı (giriş ya da başvuru gibi) düz zemine bırakmak:** düz koyu zeminde silik çerçeveli iki kutu,
  her birinde "başlık + açıklama + tam genişlik düğme", üstünde logo, ikon sırası ve seçimle ilgisiz büyük başlık; ya da
  ekranı iki düz yarıma bölüp iki büyük başlığı yarıştırmak. İkisinde de ürünü gösteren hiçbir şey yok, ekran boş ve
  form gibi. Yollar ürünün kendi malzemesinin (gerçek ekranlar, marka rengi) üstünde, net kartlar olarak durur.
  *(2 Aralık 2026, bir panelin girişsiz karşılama ekranı: önce "baya çirkin", yarımlar "çok kötü yine"; "kart kart olsun".)*
- **Stok fotoğraf.** Konunun kendi nesneleri (tabela, bilet, kaşe, mesaj balonu, adisyon) ve gerçek ekranlar kullanılır.
- Sert gölgeli çıkartma düğmeler, kalın beyaz çerçeveler, eğik pastel kareler, abartılı cam / parıltı efekti.

Bunların yerine:

- **Yazı tipi konunun malzemesinden seçilir** (sözlük için Literata, tahtadaki el yazısı için Square Peg). Adaylar Türkçe
  harflerle yan yana basılıp bakılarak seçilir.
- **Tek vurgu rengi**, düz dolu düğme. Yüzey sakin, renk az ve anlamlı.

<!-- example: slop -->

- **Kart ızgarası varsayılan değildir.** Fikri anlatan sayfada her fikre kendi çizimi (katman, zaman çizgisi, döngü, yol).
- Markanın kendi logosu ve malzemesi (Speys'in, müşterinin) bu kuralların dışında: olduğu gibi kullanılır, dokunulmaz, sorulmaz.

## 3. Ayrıntılar

- **Sayfa üst çubuğun başlığını tekrarlamaz.** Üst çubukta geri düğmesi ve bir ad varken sayfa ikinci bir genel başlık
  ("Plan Detayı", "Ayrıntılar") koymaz; ayrıntı sayfasının başlığı nesnenin kendi adıdır. Nesneye ait işlemler (düzenle,
  sil, çık) sağ üstteki üç noktada durur, ayrı bir başlık satırı açmadan nesnenin kartının köşesinde; menü pencere olarak
  açılır (telefonda bottom sheet), sil ve çık kırmızı. Bottom sheet içinde açılmayan popover kullanılmaz.
  *(8 Aralık 2026, Semt plan sayfası: üstte "Planlar", altında "Plan Detayı"; köşedeki popover menü bottom sheet içinde
  açılmadı; işlemler sayfa sonuna alındı, kullanıcı "üç nokta yine sağ üstte olsun" dedi.)*
- **Açılır menü sığdığı yöne açılır.** Bir düğmenin altına açılan menü (kişi seç, gönder, ipucu) ekranın altına yakınsa
  yukarı açılır; açmadan önce altta ne kadar yer kaldığı ölçülür, ekranın dışına taşan ya da kesilen menü olmaz. Yer
  ekrana göre değil, menüyü içine alan kaydırılan alana göre ölçülür (yan panel, pencere, kart): panelin altında kesilen
  menü de taşmış sayılır. Yazarken açılan menüler (`/` komutları, @ kişi seçimi) de buna dahildir. Uygulama bunu her
  menüde ayrı ayrı yazmaz, ortak bir menü bileşeninde ölçer. Kenara yakın düğmede menü sağa ya da sola hizalanır. Her
  açılır menüde, özellikle listenin son satırlarında, denenir. *(9 Aralık 2026, Ajanda görev satırı: listenin en
  altındaki kişi menüsü ekranın dışına açıldı; "en alttayken bunun üstte çıkması lazım, bu tarz şeylerde hep dikkat
  etmemiz lazım". 10 Aralık 2026, Ajanda yan paneli: son satırdaki `/` menüsü panelin altında kesildi; "aşağıda yer
  yokken yukarıda açılmalı, bunu genel Speys rules'a yaz".)*
- **Pencerenin içindeki açılır liste pencereye sıkışmaz.** Popup ya da bottom sheet içindeki seçim listesi, öneri listesi
  ya da menü sayfanın en üst katmanında (portal) çizilir, pencerenin üstünde durur; pencerenin kaydırılan gövdesi onu
  kesmez, liste yer yoksa pencerenin dışına doğru açılır. Listeye tıklamak pencereyi kapatmaz, Escape önce yalnızca
  listeyi kapatır. *(10 Aralık 2026, Takvim doğum günü penceresi: ay listesi pencerenin içinde yarısı kesik açıldı;
  "popup'ın üstünde açılsın".)*
- **Kararı verilmiş şey oylama gibi çizilmez.** Her alanı belli olan kayıt (filmi, saati, yeri seçilmiş plan) "kararlaşan
  seçenek", "önerilere dön" kutularıyla değil, kendisi olarak görünür: görseli, büyük adı, günü, yeri. Oylama yalnızca açık
  alan varken. *(8 Aralık 2026: "baya kötü, zaten karar vermişiz".)*
- **Hover renk değiştirmez.** Üzerine gelince en fazla hafif zemin tonu ya da çok az açılma; çerçeveli açık düğme dolu koyu
  düğmeye dönmez, yazı rengi ve karakter aynı kalır. Kart ve satırın kenarlık rengi hover'da değişmez. *(14 Kasım 2026.)*

<!-- example: hover -->

- **Vurgu rengi kenarlıkta kullanılmaz.** Kart, düğme, rozet kenarlığı nötr. Bir kartı öne çıkarmanın sırası: dolu ikon
  karosu, dolu eylem düğmesi, en son soluk dolgu. İstisna: seçili hücre gibi durum göstergesi. *(25 Eylül 2026.)*

<!-- example: accent -->

- **Yazı kutusu yazarken renk almaz.** Yukarıdakinin odak hâli: kutunun çerçevesi içine yazılırken vurgu rengine (ya da
  başka bir renge) dönmez, gri tonlarında bir tık belirginleşir, o kadar; imleç ve klavye zaten yazıldığını söylüyor. *(6 Aralık 2026, Ajanda'da görevi düzenleme
  kutusu: "primary renkte border'ı hiç sevmiyorum, hiç güzel durmuyor".)*

<!-- example: inputfocus -->

- **Örnek metin genel olur, konuşmadaki örnek değil.** Yer tutucu, ipucu ve boş durum yazısı, istek yazılırken verilen
  örneği (bir uygulamanın, müşterinin, kişinin adı) olduğu gibi kullanmaz; o örnek bir kişinin verisidir, herkes görür.
  Yerine alanın ne aldığını söyleyen genel ifade yazılır ("Uygulama, müşteri ya da konu"). Kişinin yazdığına bağlı ipucu
  onun yazdığını gösterir (`#{id}`); boşken genel cümle. *(10 Aralık 2026, Ajanda'nın etiket penceresi: istekteki örnek ad
  ve etiket yer tutucuya ve ipucuna yazılmıştı: "verdiğim örneği yazma, daha genel bir şey bul".)*

- **Olanı söyleyen toast yok.** Yapılan işin sonucu ekranda görünüyorsa (satır listeden gitti, etiket satıra geldi,
  sayı arttı) "eklendi", "taşındı" diye toast çıkmaz; sonuç yerinde görünür. Toast yalnızca olmayanı söyler: hata, ya da
  sonucu ekranda görünmeyen bir şey. *(10 Aralık 2026, Ajanda'da göreve sürükle-bırakla etiket eklenince "… etiketi
  eklendi" toast'u çıktı: "böyle bir toast kullanmıyoruz hiçbir yerde".)*

- **Blok yazısında satırın yanında tutamaç olur, "+" olmaz.** Satırlardan oluşan bir yazı alanında (açıklama, not; alt
  görev, madde, başlık satırları) türler `/` menüsünden ve satır başı kısayollarından (`[] `, `- `, `# `) seçilir. Ayrı
  bir "+ Alt görev" düğmesi konmaz. Satırın üzerine gelince solunda tek bir tutamaç (⋮⋮) çıkar: sürükleyince satır yer
  değiştirir, tıklayınca o satırın türünü değiştiren menü açılır; altına yeni satır eklemez. Tutamaç yazının hemen
  yanında durur, panelin kenarına yapışmaz. *(9 Aralık 2026, Ajanda görev ayrıntısı: "+ alt görev yazmayan, Notion block
  editor gibi olsun"; "+ değil tutamaç yapalım, basınca menü açılsın ve satırı değiştirsin, altına eklemesin, tutamaç
  olarak da çalışsın"; "çok sola yakın".)*

- **Bottom sheet her yerinden sürüklenir.** Telefonda alttan açılan katman (adı bottom sheet; "çekmece", "modal" denmez)
  yalnızca üstteki tutamaktan değil, içeriğin her yerinden çekilir. Tam açık değilken yukarı ya da aşağı kaydırmak içeriği
  değil sheet'i taşır, en üste kadar; tam açıkken aynı hareket içeriği kaydırır; içerik en baştayken aşağı çekmek sheet'i
  indirir. Sheet tam açık değilken içeriği aşağı kaydırılmışsa, aşağı çekmek önce içeriği en başa kaydırır, sheet
  ondan sonra iner (aynı hareketin içinde). Yana kaydırılan şeritler (fotoğraf, çip satırı) bozulmaz; bırakınca hızına
  göre en yakın duruşa oturur. *(28 Kasım 2026, Semt mekan sheet'i: "sadece üstteki kulakçıktan kaydırabiliyorum";
  "önce içerik üste doğru kaymalı, sonra sheet oynamalı"; Google Maps'teki gibi.)*
  Bottom sheet telefona özeldir: geniş ekranda aynı seçici ortada geniş bir pencere olur (seçenek ızgarası 3-4 sütun,
  hepsi görünür, "daha fazla" yok; Esc, × ya da yanına tıklamak kapatır); kısa form (kimler gelir, tek bir ayrıntı) dar
  pencere. *(8 Aralık 2026, Semt'te "Aktivite Seç" webde ekranın altından telefon sheet'i gibi çıkıyordu: "daha geniş
  modal şeklinde açılsın ama geniş olsun", "daha grid yapsak".)*

<!-- example: sheet -->

- **Bottom sheet'in arkası bulanıklaşmaz, yalnız kararır.** Açılan bottom sheet ya da pencerenin arkasındaki katman düz
  yarı saydam siyahtır (`bg-black/50` gibi); `backdrop-blur` ya da `backdrop-filter: blur` konmaz. Yazdıkça uzayan
  metin sheet'i yukarı doğru büyütür, altındaki düğmeleri klavyenin arkasına itmez. Sheet'i açan yüzen düğme (FAB)
  sheet açıkken gizlenir. *(10 Aralık 2026, Ajanda: "arkayı bulanıklaştırmayalım, hiçbir zaman güzel durmuyor, sadece
  karartalım"; yazı uzayınca çipler klavyenin altında kaldı, "bottom sheet uzasın"; "+'ya basınca FAB'ın gizlenmesi
  daha iyi olur".)*

- **Yana kaydırılan şerit dikeyde oynamaz.** Yatay kaydırılan satır (kart, fotoğraf, çip şeridi) yalnız yana kayar.
  `overflow-x: auto` tek başına yazılmaz: CSS'te bir eksen `auto` olunca öteki `visible` kalamaz, o da `auto`'ya döner;
  kartın kenarlığı, gölgesi ya da alt boşluğu bir piksel taşsa şerit yukarı aşağı da kıpırdar. Yanına `overflow-y: hidden`,
  dikey parmak hareketi sayfaya geçer (`overscroll-behavior-x: contain`), kaydırma çubuğu gizlenir; kartların gölgesine
  yer şeridin iç boşluğuyla açılır, kırpılmaz. Şerit ekranın kenarına kadar uzanır ama ilk kart sayfanın yazı hizasından
  başlar, son kart da aynı boşlukla biter: şerit sayfanın yan boşluğu kadar dışarı taşırılır, aynı kadar iç boşluk
  alır; kartlar yerine oturuyorsa (`scroll-snap`) aynı değer `scroll-padding` olur, yoksa ilk oturuş kartı kenara yapıştırır
  ve baştaki boşluk kaybolur. Projede bunların hepsi tek ortak sınıfta olur (ör. `.strip`), şerit şerit yazılmaz.
  *(7 Aralık 2026, çocuk uygulamasının yolculuk kartları: "yatay scroll alanları dikeyde de hafif kaydırılıyor"; "soldan
  start boşluğu lazım, o gelmemiş".)*

<!-- example: strip -->

- **Hiçbir şey bir anda kaybolmaz.** Kullanıcının eylemiyle listeden çıkan şey (başka yere taşındı, ertelendi, silindi,
  işaretlendi) o an yok olmaz: yerinde, soluk durur, nereye gittiğini söyler ("Yarına taşındı", "Taslaklara taşındı ·
  ideas") ve yanında Geri al olur; on saniye kadar sonra katlanarak çıkar, alttaki satırlar yavaşça yukarı kayar
  (imleç üstündeyken beklenir, Geri al elden kaçmaz). Geri al onu eski hâline getirir. Tiklenen iş de
  olduğu yerde kalır, aşağı kaymaz; sıralama bir sonraki açılışta. Aynı ekranda başka bir bölüme geçen şey (odağa
  alınan iş, üstteki kutuya çıkan satır) oraya ışınlanmaz, kayarak gider; çevresindeki satırlar da yavaşça yer açar.
  Gittiği bölümde en üste girer; bölüm kapalıysa başlığının yanındaki sayı artar ve açılana kadar kalır. Sayı artarken
  sayaç gibi döner (yeni rakam aşağıdan yukarı gelir); başlığın yanına gelen şeyin adı ya da ayrı bir etiket düşmez. Aynı ekranda kalan taşımada eski yerinde "taşındı" satırı bırakılmaz: iş
  ekranda zaten görünüyor, iki kez durur; geri götürmek gittiği yerden yapılır.
  *(6 Aralık 2026, Ajanda: "odağa giden de bir anda gidiyor, animasyonla oradan çıksın"; "bir madde bir yere taşınınca
  kaybolmasın, Kolodyon'da yaptığımız gibi şuraya taşındı diye görünsün, bir sonraki yenilemeye kadar geri al da olsun";
  "bir görevi yapınca aşağı akmasın, yerinde kalsın"; 8 Aralık 2026: taşındı satırı "10 saniye sonra falan gitsin,
  animasyonla"; 9 Aralık 2026: "aşağı atınca en üste gelsin", kapalıyken "yukarıdan buraya bir şey geldiğini gösteren
  bir micro interaction"; aynı gün, Diğer'den gündeme alınınca kalan satır için: "aynı sayfadalar ve duplicate
  duruyor"; aynı gün, düşen ad için: "sağda bir şey çıkıyor, o çıkmasın, sadece animasyonla 1 2'ye dönüşsün, aşağıdan
  yukarı, sayı artış animasyonu".)*
- **Tiklenen iş çizilmez, soluklaşır.** Bitmiş görevin yazısının üstü çizilmez; tik ve soluk renk yeter. Çizgi uzun
  satırlarda okumayı bozar, bitmiş işler listesini karalanmış kâğıda çevirir. Soluklaşma bir anda olmaz: yazı soldan
  sağa kısa bir geçişle söner, tikin kısa bir sesi olur (hareket azaltma açıksa geçiş yok). *(9 Aralık 2026, Ajanda'nın
  geçmiş günleri: "tikli olan görevlerde çizgi olmasın, rengi soluk yeter"; aynı gün: "siyah oluyor ya, animasyonla
  olsun, yazı soldan sağa kararabilir", "tiklemenin bir sesi olsun".)*
- **Toplu iş sürerken ne yaptığını söyler.** Birden çok şeye birden uygulanan işlem (taşı, sil, tamamla) bitene kadar
  ekranda ne olduğunu ve ne kadarının bittiğini gösterir ("Taşınıyor · İş 3/8"); yalnızca soluklaşan çubuk ya da hiçbir
  şey olmaz. Sonuç ekranda görünmüyorsa (başka bir yere taşındıysa) bitince kısa bir onay çıkar. *(9 Aralık 2026,
  Ajanda'da toplu seçimle board'a taşıma: "ekran bana bir şey vermiyor, tamamen taşınıncaya kadar o şey gözüksün".)*

<!-- example: vanish -->

- **Uzun sayfada üst çubuk aşağı kaydırınca gizlenir, yukarı kaydırınca döner.** Sekme şeridi (Bugün, Planlar gibi)
  yerinde, tepeye yapışık kalır; gizlenen yalnız onun üstündeki satırdır. Yan sütun (etiketler, listeler) sayfayla
  kaymaz, başlığın hemen altına yapışır; uzun olursa ilk birkaç satırdan sonra "n daha" ile açılır. Telefonda sekmeler
  alttaysa üstte tek satır kalır; o satır gizlenmez, yerinde durur. *(10 Aralık 2026,
  Ajanda: "aşağı kaydırırken header gitsin, tekrar yukarı kaydırırken görünsün"; "Bugün Planlar olan şey kalsın
  yukarıda ama o sticky olsun"; "sağ taraf sabit mi kalsa, bir daha fazla butonu koyarız"; telefonda: "üstteki header
  sabit kalsın, zaten bir tane".)*

- **Alta yapışık çubukta yalnız ana düğme durur.** Satın al, Başlat gibi düğme ekranın altına yapışabilir; altındaki
  küçük yazılar (koşullar, geri yükle, gizlilik bağlantısı) çubuğa girmez, sayfanın akışında düğmeden önce durur. Yapışık
  çubuk sayfanın son öğesidir: zemini sayfanın bittiği tonla buluşur, altında başka tonda bir bant kalmaz. *(10 Aralık
  2026, bir uygulamanın satın alma sayfası: "bu detay hep açık olursa ekranı çok kaplıyor"; bağlantılar düğmenin altına
  alınınca "arka planı çirkin duruyor".)*

- **Alttaki işlem çubuğu araç çubuğudur, sekme şeridi değil.** Bir nesnenin sayfasında (görev, kayıt) telefonda alta
  yapışan işlem çubuğunda düğmeler eşit aralıklı "ikon üstte, ad altta" dizilmez: öyle alttaki sekme şeridine benzer.
  Sakin işlemler (geçmiş, taşı, sil) solda yalnız ikon; sayfanın en çok açıldığı iş adıyla, sakin zeminli tek düğme
  olarak en sağda. Bu çubukta sil kırmızı değil, öteki ikonlarla aynı gri. Sayfada ayrı satırı olan işlem (Geçmiş gibi)
  çubuğa alınınca sayfadaki satırı kalkar. *(11 Aralık 2026, Ajanda görev sayfası: "baya çirkin, action bar gibi
  görünmedi"; "geçmiş de alttaki buton olsun, Diğer'e taşı en sağda olsun, silme kırmızı olmasın".)*

- **Telefon uygulamasında hiçbir şey saatin ve ana ekran çizgisinin altına girmez.** Ekranın en üstündeki öğe (başlık,
  geri oku, sekme şeridi) durum çubuğunun altından başlar (`env(safe-area-inset-top)`); kaydırınca içerik saatin
  arkasında görünmesin diye o şeridin zemini sabit kalır. Alttaki sabit çubuk, yüzen düğme ve bottom sheet ana ekran
  çizgisinin üstünde durur (`env(safe-area-inset-bottom)`); sayfanın alt boşluğu alt çubuk + bu pay kadardır, son satır
  çubuğun arkasında kalmaz. Ayar sayfa sayfa yapılmaz, uygulamaların ortak başlık ve alt çubuk bileşeninde yapılır;
  webde değer sıfırdır, görünüm değişmez. *(3 Aralık 2026, Business'ta uygulama başlığı saatin üstüne biniyordu; Semt'te
  ve Speys'te de aynısı.)*

- **Telefon uygulaması dikeye kilitlenir.** Yatay gerekmiyorsa uygulama telefon yan çevrilince dönmez; dönen ekranda
  düzen bozulur, alt çubuk ve sheet'ler yanlış yere düşer. Android'de etkinlikte `android:screenOrientation="portrait"`,
  iOS'ta yalnız Portrait. Yatay yalnızca gerçekten gereken ekranda açılır (tam ekran video, yatay oynanan oyun), bütün
  uygulamada değil. *(6 Aralık 2026: "yatay olması gerekmiyorsa dikeye kilitlenmeli ki deneyim bozulmasın".)*

- **Düzenleyicide otomatik işlem de bir araçtır.** "Arka planı kaldır" gibi tek dokunuşla çalışan iş, elle düzeltme
  araçlarının (Sil, Geri getir, Kement) başında, onlarla aynı boyda durur; ayrı, dev bir düğme olmaz. Araç adı ne
  yapacağını söyler; "Tut / At" gibi açıklama isteyen ad yok. Panel açılınca hiçbir araç seçili gelmez, araç seçmeden
  tuvale dokunmak bir şey yapmaz. Telefonda tuvaldeki nesne iki parmakla taşınır, büyütülür, döndürülür. *(6 Aralık
  2026, sticker editörü: "devasa bir şey değil, o araçların başında bir araç olsun"; "Tut ne demek At ne demek
  anlamadım, ne zaman siliyor ne zaman dokunmam gerekiyor".)*

- **Giriş formu şifre yöneticisine açık ve sade.** E-posta ve şifre alanında `name`, `id` ve doğru `autocomplete`
  (girişte `username` / `current-password`, kayıtta `email` / `new-password`), alanlar gerçek bir `<form>` içinde, gönderme
  düğmesi `type="submit"`: tarayıcı kayıtlı şifreyi doldurur, kayıtta güçlü şifre önerir. Formun üstüne düğmenin söylediğini
  tekrarlayan başlık konmaz. Giriş mi kayıt mı ilk bakışta belli olur: formun üstünde iki seçenekli geçiş (Giriş yap |
  Hesap oluştur), altta küçük "Kayıt ol" bağlantısı değil. "Şifremi unuttum" şifrenin altında küçük satır, öteki giriş
  yolları üstte geri okuyla. *(2 Aralık 2026, ortak giriş sayfası: Google şifre önermiyordu, altta alt alta üç bağlantı
  "çok fazla", "giriş yaptığım çok belli değil, kayıt ol çok belirsiz".)*

- **Tıklanan her şeyde el imleci.** Tıklanan öğe `<button>` (ya da bağlantı) olur; `onClick` alan `div` yazılmaz, yazıldıysa
  `cursor-pointer`. Pasif düğme `disabled`. *(29 Eylül 2026.)*
- **Sekme şeridi tam genişlik olmaz**, içeriği kadar.
- **Kutular sınırlı genişlikte ve ortalı:** geniş ekranda seçenekler, kartlar, pencereler uzamaz.
- **Seçili sekme belli olur.** Koyu zeminde yalnızca ışık yetmez: işaret çizgisi + belirgin yazı, ötekiler sönük. *(21 Kasım 2026.)*
  Soldaki dikey sekme sütununda (ikon üstte, ad altta) seçili sekme zemin kutusu ve yanındaki çizgiyle gösterilmez: dolu
  ikon + kalın, parlak yazı yeter, ötekiler ince ikon ve sönük yazı. *(26 Kasım 2026, web kenar sütunu: kutu + çizgi beğenilmedi.)*
- **Seçili filtre düğmesi bağırmaz.** Seçili çip beyaza dönmez, kendi rengiyle dolmaz, renkli çerçeve de almaz: zeminin
  bir ton açığı + gri tonlarında, zor fark edilen ince (1 px) çerçeve + parlak yazı, ötekiler sönük; ikonun rengi aynı
  kalır. *(26 Kasım 2026, harita tür düğmeleri: beyaz dolu, renk dolu, renkli çerçeve sırayla beğenilmedi; yandaki iki
  seçenekli geçişin seçili tarafı gibi olması istendi.)*
- **Arayüz kendini anlatır.** Ekrana nasıl kullanılacağını anlatan cümle yazılmaz ("bir gün seç, sonra…", "aklında bir
  şey yoksa şuna bak"): durum birkaç kelimeyle söylenir, ne yapılacağını düğme ve yerleşim gösterir. *(8 Aralık 2026:
  "bu kadar açıklamaya gerek yok, bunu hep yapıyorsun; basitçe durumu söylesen yeter, UI kendini anlatsın".)* Sayfanın
  başına slogan kartı da konmaz ("Bütün macera açılsın" gibi büyük başlık, ikon, degrade kutu): sayfa doğrudan içerikle
  başlar, durum gerekiyorsa tek satır ("Premium açık"). *(10 Aralık 2026, satın alma sayfası: "gerek olmayabilir;
  basitçe koyalım, üstte açıklama olmasın".)*
- **Boş liste boş kalmaz; boş durum düz yazı değildir.** Boş bir liste yalnız başlığı ve çizgisiyle bırakılmaz, her listede
  boş durum tasarlanır (kullanıcı ilk kez açtığında, filtre ya da board değiştirince, son kaydı silince). Boş durum yalnız
  yükleme bittikten sonra, gerçekten kayıt yoksa görünür; yüklenirken listenin yerinde sönük iskelet satırlar durur, "boş"
  bir an görünüp sonra kayıtlarla yer değiştirmez (9 Aralık 2026: "loading olurken empty state görünmemeli"). Tek satır
  gri yazı da konmaz: ortada o ekrana özel küçük bir çizim (o şeyin
  kendi nesnesi: plan için takvim yaprağı, liste için boş raf; temanın renkleriyle, süs parıltı yok), altında yalnızca
  durumu söyleyen kısa yazı ("Henüz planın yok"), açıklama cümlesi yok; bu yazı sönük ve bölüm başlığından küçük, başlıkla
  aynı yazı ağırlığında olmaz (yan yana iki başlık göz yorar, 8 Aralık 2026); boş alana dokunmak ilk kaydı başlatır. Hazır
  stok çizim ya da herkese aynı ikon değil. *(8 Aralık 2026, plan listesi: "Henüz planın yok…" yazısı beğenilmedi, "bir
  çizim falan olması lazım"; çizimin altındaki iki cümlelik açıklama da fazla bulundu. 9 Aralık 2026, Ajanda'da boş
  board: "Gündem" başlığı ve altında yalnız çizgi; "boşsa empty state göstermemiz lazım".)*
- **Çerçeve ve dolgu seçimdir; öne çıkarmak başka yolla.** Takvimde öne çıkan bir gün ya da öğe, hücresi çerçeveyle ya da
  vurgu renginde dolguyla işaretlenmez, seçili sanılır; öne çıkan şey kendi içeriğiyle (büyük afiş, ikiye bölünmüş kutu,
  biraz büyük ve gölgeli); aynı şey için altında ayrı bir kart açılmaz, fazla. *(8 Aralık 2026, vizyon takvimi: iki büyük
  filmin gününün kırmızı çerçevesi "seçili gibi oldu".)* Bugün, günlerin tek başına durduğu yerde (hafta başlığı) yazı
  rengiyle yeter; ay ızgarası gibi kalabalık yerde renk belli olmuyor, orada rakam vurgu renginde dolu bir yuvarlağın içinde,
  beyaz (hücre değil, yalnız rakam). İçi boş ince halka neon gibi duruyor, kullanılmaz. Çerçeve
  yalnız henüz belli olmayana: yeni etkinliğin yerini gösteren taslak kutu çerçeveli ve soluk, kaydedilmiş her şey dolu. *(11 Aralık 2026, takvimin ay
  görünümü: önce "belli etsin", halka denendi, "filled olsun, borderlı neon tarzı şeyleri sevmedim"; "haftalıkta gerek
  yoktu, aylıkta istedim"; taslak için "bu daha belli değil, outline olsun, belli olan şeylerde gerek yok".)*
- **Logo bir kez.** Sitede logo yalnızca üst çubukta; alt bilgide ad düz yazıyla. *(11 Kasım 2026.)*
- **Kişi kullanıcı adıyla görünür**, gerçek adıyla değil; gerçek ad yalnızca kullanıcı adı boşsa yedek. *(29 Eylül 2026.)*
- **Ekrandaki metin koda yazılmaz**, çeviri dosyasına; tarih, sayı, para kullanıcının diline göre biçimlenir.

## 4. Tema

- **Koyu tema baştan düşünülür**, sonraya bırakılmaz; her yeni ekran iki temada da bakılarak bitirilir. Panellerde koyu iyi
  bir varsayılan. "Göz yoruyor" denince ilk öneri koyu tema. *(15 ve 19 Kasım 2026.)*
- Renkler sabit yazılmaz (`bg-white`, `text-gray-900`); projenin tema değişkenleri kullanılır, koyu tema kendiliğinden gelir.
- **Koyu temada beyaz vurgu yok.** Seçili seçenek beyaz çerçeveyle, ana düğme beyaz dolguyla gösterilmez (metin
  renginin tersine çevrilmiş hali koyuda beyaz parlar). Seçili hal hafif ton + projenin vurgu rengi (işaret, nokta), ana
  düğme vurgu renginde. *(1 Aralık 2026: "beyaz light şeyi sevmem".)*
- **Hazır form öğesi temaya giydirilir.** Kaydırıcı (`input type="range"`), onay kutusu, seçim kutusu, ilerleme çubuğu
  tarayıcının varsayılanıyla bırakılmaz: `accent-color` yalnız dolu kısmı boyar, iz tarayıcının grisinde kalır ve koyu
  zeminde yama gibi durur. İz, dolu kısım ve tutamaç projenin renkleriyle çizilir (WebKit `::-webkit-slider-runnable-track`
  ve `-thumb`, Firefox `::-moz-range-track` ve `-progress`); iki temada da bakılır. *(6 Aralık 2026, ses seviyesi kaydırıcısı:
  "arka planını unutabiliyorsun".)*
- **Telefon uygulamasında sistem çubukları uygulamanın zemin rengindedir.** Üstteki durum çubuğu (saat, pil) ve
  Android'in alttaki gezinme çubuğu sayfanın arka plan rengini alır, ikonları o zeminde okunan tonda olur; açık ve koyu
  temada ayrı ayrı, tema değişince yeniden. Renk ikinci kez elle yazılmaz, sayfanın tema değişkeninden okunur. Açılış
  ekranında da çubuklar açılış zemininin rengindedir; üstte ya da altta başka renkte şerit kalmaz. Telefona çıkan her
  ayrı uygulamada baştan yapılır. **Durum çubuğunun payı tek yerden bırakılır:** ya başlık kendi üst boşluğunu verir
  (`env(safe-area-inset-top)`) ya da sayfa çubuğun altından başlatılır; ikisi birden yapılırsa başlığın üstünde boş bir
  şerit kalır. Durum çubuğu eklentisini kurmak bile sayfanın yerini değiştirebilir (Capacitor'ınki varsayılan olarak
  sayfayı çubuğun arkasına çeker): sayfanın yeri uygulamanın yerel ayarında açıkça yazılır (`overlaysWebView`), kardeş
  uygulamayla aynı. Çubukların rengi değiştirilirken sayfanın yeri değiştirilmez; değişiklikten sonra telefonda en üste bakılır. *(10 Aralık 2026, Ajanda'nın telefon uygulamasında çubuklar sistemin renginde
  kalmıştı: "uygulamanın arka plan rengini status bar'a falan uygulayalım, bunu Speys'te yapmıştık"; aynı gün çubuğu
  boyarken sayfa da aşağı itilince üstte boşluk çıktı: "yukarıdan böyle boşluk geldi".)*

## 5. Seçiciler, ikonlar, profil

- **Sırayla gidilen şey seçici gibi çizilmez.** Bölümler, dünyalar, aşamalar sırayla açılıyorsa seçilebilir kutular
  (çerçeveli kart ızgarası) olarak durmaz; bir çizgi üstünde duraklar: bitenler işaretli, şu anki belirgin, ilerdekiler
  soluk. Kutu ve çerçeve dokunulur şeye ayrılır. *(6 Aralık 2026: "seçilebilir bir şey gibi duruyor ama aslında sırayla
  gidilen şeyler".)*

- **Avatar tek çerçevede.** Profil resmi ya da karakter bir yuvarlağın içinde durur, en fazla bir halkayla; kartın
  çemberi, sahnenin kenarı, karakterin arka plan dairesi gibi iç içe halkalar dizilmez. Durumu (seçili, kilitli) o tek
  halkanın rengi ve küçük bir rozet söyler. *(6 Aralık 2026, çocuk uygulamasının avatar mağazası: üç iç içe halka, "çok
  kötü".)*
- **Önemli seçicide stok ikon yok.** Kategori / tür / mod seçicisinde her seçenek kendi nesnesinin şeklinde (film şeridi,
  televizyon, oynatıcı) ve içinde canlı veriden gerçek görsel; seçenekler birbirinden şekilce ayrılır, seçili olan kendi
  renginde, ötekiler sönük. *(Kolodyon Tümü/Film/Dizi/Video seçicisi, 14 Kasım 2026: "güzel markalaştı".)*
- **Harita katmanları küçük resimle seçilir.** Katman paneli radyo düğmesi ve onay kutusu listesi değil, Google
  Haritalar'daki gibi küçük kareler: her karede o katman açıkken haritanın nasıl göründüğü (haritanın kendi renkleriyle,
  temaya göre), altında adı. Açık olan canlı, kapalı olan sönük; dolgu ya da renkli çerçeve yok. Aç/kapa katmanın
  karesinin köşesinde onay kutusu durur; birbirini dışlayan iki seçenek tek kızakta, seçilinin arkasında kayan parçayla
  anahtar gibi durur, ikisinden birinin seçildiği belli olur. Uzun açıklama ipucuna gider. Ayrımı az kişinin aradığı
  seçenek (ör. "hepsi / yalnız bakılanlar") panele hiç konmaz.
  Paneli açan düğme de çıplak ikon değil: haritanın şimdiki halinden alınmış gerçek küçük görüntü (elle çizilmiş
  minyatür oyuncak gibi duruyor), ortasında katman işareti; ad sığmıyorsa üstüne sıkıştırılmaz, ipucuna gider; köşede
  tek başına durur, öteki harita düğmelerinin sırasına karışmaz.
  *(8 Aralık 2026, harita katmanları: radyo + onay kutusu paneli "çok çirkin", Google'ın kareleri istendi; düz ikon
  düğme "sevmedim, katmanların olduğu belli olsun"; çizilmiş minyatür de beğenilmedi, gerçek görüntü seçildi; üstüne sıkışan "Katmanlar" yazısı "kötü"; "switch gibi", "checkbox gibi", "hepsi bakılanlar olayına gerek yok".)*
- **Seçici her ekranda büyük durmaz.** Görselli seçici yalnızca seçerken görünür: başlıkta seçili olanın adı kendi
  renginde ve açılır işaretiyle durur, dokununca görselli seçenekler pencerede (telefonda bottom sheet) açılır. Sürekli
  üstte duran büyük şerit ilk ekranın üçte birini yer, aynı görselleri her gün yeniden gösterir. Birbirinden ayrı işler
  (film, dizi, video) "Tümü" altında karıştırılmaz; "Tümü" yalnızca işe yaradığı ekranda (ör. "sırada ne var") olur,
  ötekiler son seçilen türü gösterir; adı düz "Tümü"dür, türlerin adları renkli yan yana dizilmez (2 Aralık 2026:
  "baya kötü oldu"). Seçim adreste durur (`?type=`). *(2 Aralık 2026, Kolodyon: "sürekli
  bunu görmek ne kadar iyi bilemedim", "film dizi video arasında bambaşka şeyler"; "Tümü ana sayfada iş görür".)*
  Ayar ve profil sayfasında da öyle: bir değerin seçenekleri (sınıf, seviye, dil) sayfaya büyük kutu ızgarası olarak
  dizilmez; tek satırda adı ve şimdiki değeri durur, dokununca seçenekler pencerede açılır.
  *(6 Aralık 2026, çocuk matematik uygulamasının profili: sekiz büyük sınıf kutusu, "sınıf seçme UI'ını sevmedim".)*
- **Bir yere götüren seçenek görselli karttır.** Açan, ekleyen ya da başka akışa geçiren seçenek (arkadaş ekle, plana
  dahil et, öneri al) kenarlıklı, yüzey renginde yuvarlak bir kart olur: solda konunun gerçek görselleri yelpaze gibi
  üst üste (afişler, profil resimleri, mekan fotoğrafları; gerçek görsel yoksa konunun çıkartması), ortada kalın başlık,
  altında sönük tek satır (ne olacağı ya da kimler; paragraf değil), sağda ok (yerinde açılıyorsa aşağı ok). İkon +
  yazıdan oluşan düz satır (editörün komut menüsü gibi) ve renkli zeminli kart-düğme olmaz. Aynı ekranda bu türden
  birden çok kart aynı biçimde durur. Kişiler yan yana sıra değil, birlikte duran bir grup gibi gevşek bir küme olur
  (farklı boylarda, üst üste binen en çok 3 yuvarlak): dar kalır, başlığa yer bırakır. *(8 Aralık 2026, çizimle: yan yana
  dizilen yüzler başlığı kesti.)*
  *(8 Aralık 2026, Semt yeni plan: ikon + yazı satırları ve renkli "Arkadaşlarını bu plana ekle" kartı "çok çirkin";
  örnek gösterilen afiş yelpazeli "Yeni neler izlesem?" kartı: "görselli div her zaman şu tarz olmalı".)*
- **Kart içeriktir, sayfanın kendi bilgisi değil.** Bir kaydın sayfasında kaydın kendisine ait olanlar (ad, gün,
  kimler var, paylaş bağlantısı, menü) kart olmaz: sayfanın üstünde kendi alanında, kenarlıksız, birkaç satırda durur;
  altında ince bir çizgi. Kart yalnızca o kaydın içindekiler içindir (bir akşam planındaki film, yemek). Listenin
  sonundaki "ekle" de dolu kart gibi durmaz: kesik kenarlı, zemin renginde boş bir yer, sıradaki kartın geleceği yer.
  Her şey aynı kart olunca hiçbiri öne çıkmaz. *(10 Aralık 2026, Semt grup planı: içerik, "Bu plana ekle", Kimler
  geliyor ve paylaş alt alta aynı kartlar: "her şey aynı kart olduğu için belli olmuyor; yukarının kendi alanı olması
  lazım".)*
- **Dosya ve klasör nesne gibi görünür.** Büyük ızgarada belge, stok çizgi ikon (gri `FileText`) değil: köşesi kıvrık
  açık renk kağıt, birkaç satır, türü küçük etikette (`MD`, `PDF`). Bilinen adlı klasör (fikirler, araştırma, video…)
  VS Code'daki Material ikonları gibi kendi rengini ve klasörün önünde kendi işaretini alır; bilinmeyen klasör düz kalır.
  *(5 Aralık 2026, belge gezgini: düz dosya ikonu "çirkin geldi"; klasörlere "ideas'a ampul" istendi.)*
- **Yeni uygulama kendi ikonuyla gelir**, hazır kütüphane ikonuyla değil; mevcut ikonların diliyle çizilir.
- **Ayrı ürünün logosu ürün logosudur, uygulama ikonu değil.** Renkli zeminde düz çizilmiş genel nesne (cüzdan, takvim,
  ev) yetmez: koyu karo üstünde konunun gerçek malzemesinden bir nesne (deri, cam, kâğıt; ışığı ve dokusu olan) ve
  mümkünse adın kendi hikâyesi. Küçük boyutta (sekme ikonu) da okunmalı. *(1 Aralık 2026, Bütçe: indigo zeminde cüzdan
  ikonu "uygulamalar gibi değil, ürün gibi olsun" denerek değişti; Hane, Kolodyon, Fosfor örnek.)*
- **Tarif edilen logo tarif edildiği gibi çizilir.** Kullanıcı logoyu anlattıysa ("yeşil bir şeyin üstünde sticker")
  anlatılan düz çizilir; araya hikâye için nesne eklenmez, yukarıdaki "gerçek malzeme" kuralı tarifin önüne geçmez.
  *(5 Aralık 2026, sticker uygulaması: yeşil mataraya yapıştırılmış sticker "şişe ne alaka" diye reddedildi.)*
- **Profil ve kişisel pano cümle ve istatistik dizmez.** Gerçek nesneler (afiş, kapak, bilet, fotoğraf) ve ikon + sayı;
  ayrıntı tıklayınca. Övünme gibi duran "en iyi setler", "2 yıldır…" cümleleri yok. *(6 Kasım 2026.)*

## 6. Gerçek ekran, gerçek malzeme

- **Landing ve ürün sayfası gerçek ekranla beslenir**, çizimle ya da elle kurulmuş "mock" ekranla değil. Görsel dil ürünün
  kendi nesnesinden kurulur (menüde adisyon, özel derste kareli kâğıt). Kardeş sayfanın kalıbı kopyalanmaz; ortak olan dil
  (renk, yazı, logo), düzen ekranın kendi işinden. *(2 ve 13 Kasım 2026.)*
- **Uygulamanın landing'i uygulamanın kendisine benzer.** Renkleri, yazısı, kartları, ikonları uygulamanınki; sayfaya özel
  bir "tanıtım kişiliği" (uygulamada olmayan renkler, süs nesneleri, çıkartmalar) uydurulmaz. Marka işareti logo ve ad.
  Anlatılan, uygulamada bugün olan özellikler; uydurma senaryo ya da kişi değil, gelecek olan "yakında" diye ayrılır.
  *(27 Kasım 2026, Semt: tabela, kaşe, bilet ve sohbet balonlu sayfa "tasarım dilini tamamen unut", "çok gereksiz".)*
- **Telefon gerçek oranında** (~19.5:9), üstünde durum çubuğu, içinde uygulamanın gerçek ekranı, üst ve alt çubuğuyla.
  Ekran kırpılıp oran bozulmaz. Video, site ve mağaza görselinde aynı. *(7 ve 14 Kasım 2026: "telefon ölçeğini bozma
  hiçbir zaman".)* Ekran hep Speys landing'inin iPhone çerçevesinde durur: ince siyah kasa, Dynamic Island, 9:41 durum
  çubuğu (ekranın kendi üst rengi üstünde), ev çizgisi; alt sekme çubuğu ya da alt düğme ekranın altına sabitlenir.
  Çerçevesiz kesik ekran kartı kullanılmaz. Her ürün kendi çerçevesini uydurmaz, aynı çerçeve taşınır. *(7 Aralık 2026,
  çocuk uygulamasının mağaza görselleri: "Speys'teki iPhone wrapper'a koyalım, landingdekine".)* Telefonun tamamı
  gösterilmek zorunda değil: yazının hemen altından başlar, büyük durur, altı karenin alt kenarından taşar (beşte biri
  kadar). Üst çubuk ve ekranın asıl içeriği görünür kalır; ekranın yalnızca yarısını gösteren telefon olmaz. *(7 Aralık
  2026: "iPhone'un tamamını göstermeye gerek yok, biraz aşağıda olsun".)* Bütün karelerde telefon aynı hizadan başlar
  (en uzun yazının altından), yazı kısa diye yukarı kaymaz. Ekranın önemli parçası (oyundaki karakter, ana düğme)
  kenarın altında kalıyorsa ekran o kısa yükseklikte yeniden çekilir, kadraja girer. *(7 Aralık 2026: "her telefon aynı
  hizada olsun", "roketi kadraja alman lazım".)*

<!-- example: phone -->

  - **Tanıtım ve mağaza görseli dolu olur.** Boş ya da sönük ekran yok; veri yoksa uygulamanın kendi bileşenleri uydurma
  veriyle doldurulur. Her kare tek bir şeyi dolu gösterir; ekranın ancak yarısını gösteren telefonlar, aynı içeriği büyütüp
  tekrar eden kartlar yok.
  *(5 Kasım 2026.)* Önizleme de dolu gösterilir: ekran henüz çekilmediyse "buraya ekran gelecek" kutulu çerçeve
  gösterilmez; önce ekran çekilir, sonra çerçeve kurulur. *(2 Aralık 2026, mağaza görselleri "hiç beğenmedim".)*
  Karenin zemini ekranların rengiyle aynı olmaz: uygulamanın kendi zemini üstünde ekran erir, nerede bittiği görünmez.
  Telefon yazının hemen altından başlar, arada boş şerit kalmaz. *(7 Aralık 2026, çocuk uygulamasının mağaza görselleri:
  "arka planı ve tasarımın arka plan rengi aynı olduğu için kötü olmuş".)* Zemin her karede ayrı, canlı bir renk,
  uygulamanın ikonunun ve kendi paletinin renklerinden, ekranlardan ayrışan; tek bir sakin krem ya da beyaz zemin sönük
  kalır. Zemin düz boya da değil: üstten hafif ışık, altta gölge, arkada uygulamanın kendi malzemesinden soluk bir doku
  (matematik uygulamasında dört işlem işaretleri; 7 Aralık 2026: "arka plan çok düz"). Başlık 2-4 kelime, alt satır ya
  yok ya kısa. Başlık düz beyaz yazı değil, uygulamanın kendi logosundaki yazı gibi dizilir (çocuk oyununda kalın yuvarlak
  harf, tek renk, koyu kenar ve alttan derinlik; yazı tipi Türkçe harflerle basılıp seçilir). Dolgu her zeminde okunan
  renktir: logonun rengi (ör. sarı) turuncu, pembe ya da sarı zeminde kaybolur, orada beyaz. *(7 Aralık 2026: "yazılar
  beyaz düz güzel olmadı", sonra "sarı yazı çok anlaşılmıyor".)* Uygulamanın kendi karakterleri varsa büyük, telefonun önünde, karenin
  alt kenarında durur; ilk göze çarpan ekran değil onlardır. Play'in öne çıkan görselinde (1024×500) telefon yok (Google
  Play cihaz görseli önermiyor): ad ve kısa söz ortada, iki yanda uygulamanın çizimleri, canlı zemin. *(7 Aralık 2026:
  krem zeminli kareler "beğenmedim"; iyi çocuk uygulamalarının mağaza görsellerine bakılıp böyle yapıldı.)*
- **Ekranı gösteren karenin başlığı o ekranın somut işini söyler.** "İşin hepsi tek hesapta" gibi her ürüne uyan cümle
  yazılmaz; ekranda görülen işin kendisi, ürünün diliyle ("fiyatı değiştir, masadaki menü o an değişir"). Markanın kendi
  sloganı bunun dışında, marka malzemesidir. *(2 Aralık 2026.)*
- **Demo veri yalnızca test ortamına**, gerçek müşteri ya da kişi verisi görsele girmez.
- **Var olan tasarım taşınırken aynen alınır.** Bir ekran başka bir ürüne taşınıyorsa oradaki yerleşim, kart, renk, metin
  alınır; yeni bir görünüm uydurulmaz. *(11 Kasım 2026.)* Baştan yazım ve "düzeltme" de taşımadır: düzeltmek
  kalabalığı atmaktır (paragraflar, büyük harf, emoji, fazla kutu); renkler, görseller, sahneler ve kimlik kalır. Kendi
  zevkine göre yeni bir dünya kurmak (ör. oyunlu bir uygulamayı defter / kara tahta temasına çevirmek) düzeltme sayılmaz.
  *(6 Aralık 2026, bir arkadaşın uygulamasının yeniden yazımı: "bu kadar alakasız bir şey yapma, kendi görünümünü al".)*

## 7. Müşteri siteleri

- **Teklif sayfasında sitenin üst çubuğu yok** (telefondaki alt hızlı erişim çubuğu da); alt bilgi kalır. Teklif kendi
  başına bir belge. *(23 Kasım 2026.)*
- Alt bilginin altında standart Speys şeridi; rozet ya da ürün reklamı yok.
