# Kullanıcı Tercihleri, Zevk ve Ürün Mantığı

> **Amaç:** Bu dosya, kullanıcının yalnızca teknik isteklerini değil; tasarım zevkini, kalite çıtasını, pedagojik bakış açısını ve iletişim beklentisini kalıcı olarak tanımlar.

---

## 1. Ürün Vizyonu ve Kalite Çıtası

- **Demo Değil, Gerçek Uzun Ömürlü Ürün:** Kullanıcı bu uygulamayı yalnızca denemek için değil, kendi sitesinde (`https://muhendislik-site.vercel.app/ingilizce`) yayınlayıp telefon ve bilgisayarda uzun yıllar gerçekten İngilizce öğrenmek için geliştiriyor.
- **Amaca Odaklı Öğrenme:** Öncelik kullanıcıyı ekranda tutmak veya yapay oyunlaştırma puanları dağıtmak değil, **gerçekten İngilizce öğretmektir** (kelime, dinleme, bağlam, gramer sezgi ve konuşma).
- **%100 Çevrimdışı Özgürlük:** İnternet kesildiğinde, uçakta veya mobilde tüm temel öğrenme ve ses özellikleri sıfır API maliyeti ve sıfır kota engeliyle çalışmalıdır.
- **Mobil Öncelikli Akıcılık:** Telefon performansı ikincil bir konu değildir. Masaüstünde hızlı olup telefonda kasan bir arayüz kabul edilemez; ancak akıcılık kazanmak için animasyonlardan ve görsel işçilikten de ödün verilmez.

---

## 2. Tasarım, Sadelik ve Hareket Zevki

- **Tasarımcı Gözüyle Sade & Premium:**
  - Her ekranda net bir ana odak noktası, ferah boşluklar ve temiz okuma hiyerarşisi.
  - Açık temada **Mimari Porselen & Mürekkep** (`#f7f7f5`, `#ffffff`, `#111315`), koyu temada **Obsidyen Stüdyo & Platin** (`#09090b`, `#121215`, `#f4f4f6`), sakin zümrüt-teal ilerleme (`#0f766e`) ve gül-kızıl tekrar (`#be123c`).
  - Gereksiz çerçeve, rozet/pil yığını, neon parıltı ve ekranı boğan uzun açıklamalar kesinlikle sevilmez.
- **Akıcı, Fiziksel ve Amaca Yönelik Hareket:**
  - Gerçek motion referansları kalitesinde işçilik beklenir: `Plasma Platinum` (`60fps.design`) düzeyinde 3D fırçalanmış metalik kart yelpazesi, `Shopify Editions` (`recent.design`) tarzı parmağın tam bastığı noktadan yırtılarak açılan organik portal geçişi, ışınlanmayan 3 katmanlı opak fiziksel kart destesi ve yönlü push/pop alt sayfa geçişleri uygulamanın imzasıdır.
  - Animasyonlar 60–120 Hz hissi vermeli, hızlı art arda tıklamalarda dağılmamalı, GPU üzerinde akmalıdır.
- **Akıllı Kontrol Yerleşimi ve Mikro Ergonomi:**
  - İkincil/seyrek ayarlar tek bir uzun sayfaya yığılmaz; `Ayarlar` içinde Türkçe aramalı kategorili alt sayfalarda ve bölüm bazlı bağımsız ilerleme sıfırlamayla (Kartlar / Gramer / Duy ve Seç & Dinle ve Anla / Tümü) sunulur.
  - Çalışma anında gerçekten ihtiyaç duyulan pratik yardımcılar elin altında ama kalabalık yaratmadan sunulur: her hoparlör tuşu ardışık basışta `normal (1×) ↔ yavaş (0.68×)` geçişi yapar; örnek cümlede sürükle-seç aralık çevirisi bırakır bırakmaz seçilen parçayı otomatik seslendirir; `Dinle ve Anla`'da tek tıkla tam metin, cümle bazlı tek tek dinleme ve hızlı ses değiştirici bulunur.
  - Çift yönlü EN↔TR vurgulamada her iki dilde eşleşen kelimeler birebir aynı renkte görünür; hover efektleri seçili rengi asla ezmez.

---

## 3. Pedagoji ve İçerik Kalitesi Beklentisi

- **Bir Öğretmen ve Eğitimci Özeni:**
  - Örnek cümleler, gramer açıklamaları, Türkçe-İngilizce tuzak avları ve dinleme soruları yüzeysel/basmakalıp değil; gerçek hayatta kullanılan, incelikli ve öğretici olmalıdır.
  - Çoktan seçmeli sorularda şıklar birbirine yakın kurulmalı; dikkati, nüansı, fikir değişimini ve asıl mesajı gerçekten kavrayıp kavramadığını ölçmelidir.
  - Akademik terimlerle yeni öğreneni boğmak yerine sezgisel Türkçe sorular ve somut bağlam tercih edilir (ör. Blok Röntgeni'nde `Kim / Ne?`, `Ne oldu?` yaklaşımı).
- **Doğal ve Net Telaffuz:**
  - Kelimeler yutulmadan, robotikleşmeden, bir İngilizce öğretmeni netliğinde okunur; kullanıcı TTS kalitesinden dolayı anlamazsa tek tıkla yavaşlatabilmeli veya başka bir sese geçebilmelidir.

---

## 4. İletişim ve Çalışma Tarzı Tercihleri

- **Dil:** Doğal, net, doğrudan **Türkçe**.
- **Dürüstlük ve Öz-Eleştiri:** Kullanıcı, ajanın kendi yaptığı işi acımasızca kontrol etmesini, hataları kendi görüp düzeltmesini ve içine sinene kadar cilalamasını bekler.
- **Sıfır Laf Kalabalığı:** Gereksiz uzun teknik özetler, abartılı övgüler veya gereksiz "devam edeyim mi?" soruları istenmez. Kısa, dürüst, net ve icraat odaklı yanıt verilir.
- **Aşamalı ve Kontrollü Geliştirme + Derin Araştırma:** Büyük özellikler mantıklı adımlara bölünür; zorlu performans/ses/mimari konularda tahmin yürütmek yerine resmî dokümantasyonlar, kaliteli açık kaynak repolar (lisans uyumlu) ve çok turlu gerçek korpus/tarayıcı testleriyle kök çözüm üretilir. Kullanıcı `"Devam"` dediğinde ajan hafızadan kaldığı yeri bilip kesintisiz ilerler.
