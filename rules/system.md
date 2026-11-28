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
- **Var olan Türkçe adlara kendiliğinden dokunulmaz.** Yeniden adlandırma istenirse ayrı iş. Kod yorumları dosyanın mevcut
  diline uyar.
- **Dışarıya açılan ad İngilizce, içerisi Türkçe olsa bile.** Başka uygulamaların ya da paketlerin kullandığı her ad (SDK
  girişindeki dışa aktarımlar, paketlerin dışa aktarımları, döndürülen nesnelerin alanları) İngilizce olur. İçerideki eski
  Türkçe ad dışarıya olduğu gibi açılmaz; İngilizce adlı ince bir sarmalayıcı verilir, içerisi yerinde kalır. Dışa açılan
  ad bir sözleşmedir: sonradan değiştirmek onu kullanan her uygulamayı kırar.
  *(28 Kasım 2026, Speys SDK: engelleme `useEngelleme` / `engelle` / `engeliKaldir` olarak dışarı açılmıştı, düzeltildi:
  `useBlocking` → `block` / `unblock`.)*
