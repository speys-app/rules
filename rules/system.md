# Sistem kuralları

Speys'in ve Speys'te çalışan herkesin kod, depo ve teknik yapı işlerinde uyduğu genel kurallar: adlandırma, uygulamalar
arası sözleşmeler. Arayüz kuralları ayrı sette: [rules.speys.site/ui](https://rules.speys.site/ui). Projeye özel ayrıntı
(klasör yolları, komutlar) projenin kendi kurallarında durur; çelişirse buradaki genel kural geçerlidir.

Her kural sahibinin bir kararından çıktı; tarihi ve olayı yanında. Yeni kural eklerken aynı biçimde: kural, kısa gerekçe, tarih.

Claude'a vermek için: "Kod işinden önce https://rules.speys.site/system.md adresindeki kuralları oku ve uy."

---

## 1. Adlandırma

- **Teknik adlar İngilizce (sektör standardı).** Yeni yazılan her teknik ad İngilizce olur: klasör, dosya, bileşen,
  fonksiyon, değişken, tip, CSS sınıfı ve değişkeni, sorgu parametresi, adres yolu, ortam değişkeni. `sayfa/`, `gorsel/`,
  `OyundasSayfa.tsx`, `.giris`, `--mavi` değil; `page/`, `images/`, `LandingPage.tsx`, `.hero`, `--blue`.
  *(13 Kasım 2026: "teknik şeyleri Türkçe isimlendirmeyelim"; 14 Kasım 2026, klasör ve dosya adları için yinelendi:
  "sektör standardı İngilizce isimler", bir landing'de `sayfa/gorsel/yazi` yazılmıştı.)*
- **Ekranda görünen metin dile göre kalır.** Türkçe arayüz metni Türkçe yazılır; projenin çeviri kuralı varsa ona uyulur.
  Marka ve ürün adları (Oyundaş, Semt) ve var olan ürün kimlikleri (oyun kimlikleri, `mayin-tarlasi` gibi rota adları)
  olduğu gibi kalır.
- **Ürünün adı depoda ve adreste de ürünün adıdır.** Türkçe bir ürün adı İngilizce teknik ad kuralına girmez: depo, klasör
  ve adres ürünün adıyla yazılır (`speys-semt` ve `/semt` gibi `speys-imsakiye` ve `/imsakiye`), İngilizce karşılık
  uydurulmaz (`speys-prayer-times`, `/prayer-times` değil). Ürünün içindeki kod, servis ve alan adları yine İngilizce.
  *(10 Aralık 2026, İmsakiye `prayer-times` adıyla açılmıştı: "adı direkt imsakiye olsun, hem repo olarak hem de
  kullanım açısından".)*
- **Var olan Türkçe adlara kendiliğinden dokunulmaz.** Yeniden adlandırma istenirse ayrı iş. Kod yorumları dosyanın mevcut
  diline uyar.
- **Dışarıya açılan ad İngilizce, içerisi Türkçe olsa bile.** Başka uygulamaların ya da paketlerin kullandığı her ad (SDK
  girişindeki dışa aktarımlar, paketlerin dışa aktarımları, döndürülen nesnelerin alanları) İngilizce olur. İçerideki eski
  Türkçe ad dışarıya olduğu gibi açılmaz; İngilizce adlı ince bir sarmalayıcı verilir, içerisi yerinde kalır. Dışa açılan
  ad bir sözleşmedir: sonradan değiştirmek onu kullanan her uygulamayı kırar.
  *(28 Kasım 2026, Speys SDK: engelleme `useEngelleme` / `engelle` / `engeliKaldir` olarak dışarı açılmıştı, düzeltildi:
  `useBlocking` → `block` / `unblock`.)*

## 2. Telefon uygulamaları

- **Android SDK sürümleri Play'in istediği yerde.** Her Capacitor uygulamasında `android/variables.gradle`:
  `minSdkVersion = 24` (ya da daha yüksek), `compileSdkVersion` ve `targetSdkVersion` = Play'in bugün istediği en düşük
  hedef (2 Aralık 2026'da **36**). Capacitor'ün yeni projede verdiği değerler (23 / 35) bırakılmaz: Play Console App
  Bundle'ı reddediyor. Yeni uygulama açılınca ilk iş bu satırlar. Play hedefi her yıl yükseltir: bir uygulamada
  yükseltilince hepsinde aynı turda yükseltilir, bu satır da güncellenir.
  *(2 Aralık 2026, Speys Business'ın ilk AAB'si Play Console'dan önce "minimum SDK 24 veya daha yüksek olmalı", sonra
  "hedef API düzeyi en az 36 olmalı" diye döndü.)*
- **Uygulamanın iç adresi bir kez seçilir, sonra değişmez.** Capacitor'de `server.hostname` ve `androidScheme`
  (`https://localhost`, `https://<ad>.speys.app`…) telefondaki her yerel verinin (IndexedDB, localStorage, giriş) sahibi
  olan adrestir. Değişirse uygulama boş açılır, eski veri telefonda görünmez kalır. Yeni uygulamada ilk APK'dan önce
  karar verilir; yayındaki uygulamada değiştirilmez, gerekirse önce eski adresten veriyi taşıyan bir geçiş yazılır.
  *(5 Aralık 2026, sticker uygulaması: R2 izin listesinde localhost olmasın diye adres değişti, telefondaki bütün
  sticker'lar, paketler ve çıkarılanlar listesi kayboldu.)*

## 3. Web siteleri

- **Açık sekme yeni sayfayı da bulur.** İstemci tarafında gezinen sitelerde (React Router, Next.js…) sayfa listesi açılışta
  tarayıcıya iner. Yeni bir sayfa yayına çıkmadan önce açılmış sekme o adresi bilmez, sunucuya sormadan "bulunamadı"
  gösterir. Bu yüzden bulunamadı sayfası sunucuya bir kez sorar (`HEAD`, `cache: "no-store"`). Sayfa oradaysa kendini
  yeniden yükler. Gerçekten olmayan adreste sunucu 404 döner ve bir şey olmaz. Aynı adreste ikinci kez yenilenmez
  (`sessionStorage` işareti), döngü olmaz. Bunun çalışması için sunucunun olmayan adrese 200 değil 404 dönmesi gerekir.
  *(2 Aralık 2026, bir müşteri sitesi: yeni sayfanın bağlantısı WhatsApp'tan açılınca yenilemeden "Bu sayfa burada değil."
  çıktı.)*

## 4. Bağımlılıklar

- **Yeni Next.js projesi, güvenlik uyarısı olmayan en son Next sürümüyle başlar.** Kardeş projenin `package.json`'u sürüm için
  şablon değildir; açarken `npm view next dist-tags` ile `latest` alınır, npm'in güvenlik uyarılarına bakılır
  (`registry.npmjs.org/-/npm/v1/security/advisories/bulk`) ve sürüm `package.json`'a tam yazılır (`"next": "16.5.0"`, `^`
  olmadan). Uyarısı olan sürümle başlanmaz; açık bir uyarı varsa önce yükseltilir. `next.config`'te
  `experimental.agentUpgrade: "security"`: `next dev` yeni bir uyarı çıkınca bunu kod yazan ajana `AGENTS.md`'den söyler.
  *(4 Aralık 2026: yeni bir uygulama kardeşinden kopyalanan, uyarısı olan 16.4.3'le açıldı; "hep yanlış sürümde başlıyorsun".)*

## 5. Yerel geliştirme

- **Yeni proje açılırken git deposu da açılır.** Yeni uygulama ya da paket klasörü kurulduğu işte `git init` edilir
  (dal `main`), `.gitignore` ile birlikte; depo olmadan dosya yazılmaya devam edilmez. Paket olarak ana uygulamaya
  giren proje (`git+ssh://…` bağımlılık) GitHub'daki deposu açılıp ilk push yapılmadan ana uygulamanın paket listesine
  yazılmaz: yayın betiği her paket klasörünü depo sanar, uzak depoyu bulamayan kurulum düşer.
  *(10 Aralık 2026: yeni bir uygulama klasörü depo olmadan paket listesine girdi, yayın betiği "not a git repository"
  ile yarıda kaldı; "yeni proje açarken her zaman git init yap".)*
- **Speys uygulamasının uzak deposu baştan `speys-app`'te.** Yeni bir Speys uygulaması ya da paketi `git init` edildiği
  işte `origin`'ini de alır: `git@github.com:speys-app/<klasör adı>.git`. Kişisel hesaba ya da başka bir organizasyona
  açılmaz; GitHub'daki depo henüz yoksa da adres yazılır. Push edilmez: ilk push ve deponun GitHub'da açılması sahibinin
  sözüyle. Başkasının ürünü (müşteri, ortak) kendi sahibinin hesabında kalır.
  *(10 Aralık 2026: beş uygulama klasörünün deposu vardı ama uzak deposu yoktu; "Speys app'leri bunlar, direkt speys-app'e
  origin olarak ekle ama pushlama".)*
- **Her uygulamanın kendi portu var.** Ayrı uygulamaların `dev` betiği sabit, uygulamaya ait bir portta açar (onar onar,
  5020'den başlayarak); hangi uygulamanın hangi portta olduğu tek bir kayıtta durur ve yeni uygulamanın portu önce oraya
  yazılır. Giriş (Firebase oturumu) tarayıcıda adrese, yani porta bağlıdır: ortak listeden "ilk boş port" alan iki uygulama
  sırayla açılınca yer değiştirir ve ikisi de çıkış yapmış görünür. Kendi portu doluysa betik birkaç yedek porttan ilk boşa
  düşer ve girişin orada ayrı olduğunu yazar; dolu porta takılıp kalmaz. Backend'in CORS listesinde bu aralığın her portu
  `localhost` ve `my.localhost` için vardır; listede olmayan porta düşülmez (orada her API isteği CORS'tan döner). Ana
  uygulamanın, panelin ve backend'in portları elle verilse de açılmaz. Portun boş olduğu dinlemeyi deneyerek değil,
  bağlanmayı deneyerek anlaşılır (Bun'da deneme amaçlı `listen` dolu portta da başarılı oldu, ikinci sunucu ana
  uygulamanın portunda açıldı). *(4 Aralık 2026: ortak dev portu doluyken yeni uygulama `EADDRINUSE` ile açılmadı;
  10 Aralık 2026: iki uygulama birlikte açılınca girişler sürekli düştü, "her uygulamaya kendi portu", 3000'li portlar yok.)*

## 6. İçe aktarmalar

- **Ana uygulamada `@/`, pakette göreli yol.** Kendi başına yayınlanan ana uygulama (Speys, Speys Business) kendi kökünü
  `@/` ile alır. Başka bir uygulamaya paket olarak giren kodda (Semt, Ajanda, Kolodyon, Hane, Bütçe, Oyundaş; `@speys/<ad>`)
  `@/` hiç yazılmaz, içe aktarmalar göreli olur (`../../lib/...`): paketi derleyen uygulamada `@/` o uygulamanın köküdür,
  paketin içindeki `@/` başka bir dosyayı bulur ya da hiçbirini bulamaz. Paketin dışarıdan aldığı tek şey kendi adıyla
  açılan girişlerdir (`@speys/sdk/<giriş>` gibi). Uzayan göreli yol (`../../../../../`) dosyanın yerini değiştirmek için
  sebep değildir.
  *(8 Aralık 2026, Semt: "burada `../../..` yerine `@` kullanmıyor muyuz"; Semt Speys'e `@speys/places` olarak girer,
  kuralı projenin CLAUDE.md'sinde yazılıydı, genel sete alındı.)*
