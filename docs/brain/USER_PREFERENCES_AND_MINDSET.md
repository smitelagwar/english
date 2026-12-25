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
  - **Sakin Editoryal Okuma & Yalnızca Hedef Vurgusu (`T-52`):** `Bağlam Yazıları` gibi uzun okuma yüzeylerinde tüm kelimeleri çok renge boyamak yerine kitap sakinliğinde nötr mürekkep kullanılır; **yalnızca bilmediğin hedef kelimeler** sıcak vurgulu renkle öne çıkar, bağlaç notları ve çeviri gibi yardımcılar varsayılan kapalı aşamalı açılımla (`Lute v3` / `LinguaReader` / `Read Frog` ergonomisi) sunulur.
- **Akıcı, Fiziksel ve Amaca Yönelik Hareket:**
  - Gerçek motion referansları kalitesinde işçilik beklenir: `Plasma Platinum` (`60fps.design`) düzeyinde 3D fırçalanmış metalik kart yelpazesi, `Shopify Editions` (`recent.design`) tarzı parmağın tam bastığı noktadan yırtılarak açılan organik portal geçişi, ışınlanmayan 3 katmanlı opak fiziksel kart destesi ve yönlü push/pop alt sayfa geçişleri uygulamanın imzasıdır.
  - Animasyonlar 60–120 Hz hissi vermeli, hızlı art arda tıklamalarda dağılmamalı, GPU üzerinde akmalıdır.
- **Akıllı Kontrol Yerleşimi, İlk Bakışta Sadelik ve Mikro Ergonomi:**
  - **İlk Kez Giren Kullanıcı Gözüyle Tasarım (Kafa Karıştırmayan İlk Ekran Kuralı):** Her ekran "geliştirici / uzman kokpiti" gibi değil, uygulamayı ilk kez açan sıradan bir kullanıcının saniyeler içinde ne yapacağını anlayacağı sadelikte tasarlanır. Özellikle telefonda açıldığı anda **asıl görev ve etkileşimli seçenekler kaydırma gerektirmeden doğrudan ilk ekranda görünür** olmalıdır.
  - **İkincil Ayrıntılar `⋯` (Üç Nokta) Menüsünde:** Üstte tekrarlayan uygulama başlığı/tema ikonu, mod değiştirici çubuklar, seviye filtre şeritleri, `0/20 kavrandı` gibi ilerleme istatistikleri ve ayrıntılı ses seçiciler çalışma ekranının tepesinde yer yiyip kafa karıştırmaz; temiz bir **`←` Geri + Başlık + `⋯` (Üç Nokta) Seçenekler** düzeniyle ikincil ayarlar `⋯` menüsünün arkasına saklanır. Bu ilke bundan sonra yapılacak tüm ekranlar ve özellikler için kalıcı standarttır.
  - İkincil/seyrek ayarlar tek bir uzun sayfaya yığılmaz; `Ayarlar` içinde Türkçe aramalı kategorili alt sayfalarda ve bölüm bazlı bağımsız ilerleme sıfırlamayla (Kartlar / Gramer / Duy ve Seç & Dinle ve Anla / Tümü) sunulur.
  - Çalışma anında gerçekten ihtiyaç duyulan pratik yardımcılar elin altında ama kalabalık yaratmadan sunulur: her hoparlör tuşu ardışık basışta `normal (1×) ↔ yavaş (0.68×)` geçişi yapar; örnek cümlede sürükle-seç aralık çevirisi bırakır bırakmaz seçilen parçayı otomatik seslendirir; `Dinle ve Anla`'da tek tuşlu hız döngüsü (`Normal 1.0×` → `Yavaş 0.78×` → `Tane tane` → `Normal 1.0×`), tek tıkla tam metin (`Metni gör`), cümle bazlı tek tek dinleme ve `⋯` menüsünde seviye/ses/mod/tema kontrolleri bulunur.
  - Çift yönlü EN↔TR vurgulamada her iki dilde eşleşen kelimeler birebir aynı renkte görünür; hover efektleri seçili rengi asla ezmez.

---

## 3. Pedagoji ve İçerik Kalitesi Beklentisi

- **Bir Öğretmen ve Eğitimci Özeni:**
  - Örnek cümleler, gramer açıklamaları, Türkçe-İngilizce tuzak avları ve dinleme soruları yüzeysel/basmakalıp değil; gerçek hayatta kullanılan, incelikli ve öğretici olmalıdır.
  - Çoktan seçmeli sorularda şıklar birbirine yakın kurulmalı; dikkati, nüansı, fikir değişimini ve asıl mesajı gerçekten kavrayıp kavramadığını ölçmelidir.
  - Akademik terimlerle yeni öğreneni boğmak yerine sezgisel Türkçe sorular ve somut bağlam tercih edilir (ör. Blok Röntgeni'nde `Kim / Ne?`, `Ne oldu?` yaklaşımı).
- **%100 Amerikan İngilizcesi (US English) İçerik Standardı (`T-11`):**
  - Uygulamadaki tüm kelimeler, örnek cümleler, gramer üniteleri, atölye/laboratuvar alıştırmaları ve `Dinle ve Anla` parçaları Amerika'da günlük yaşamda konuşulan doğal **Amerikan İngilizcesine (US English)** göre hazırlanır.
  - Yalnızca İngiltere'de kullanılan gereksiz kelimeler, İngiliz yazımları (`colour`/`centre`/`realise`/`travelled`), BK kalıpları (`at the weekend`/`in hospital`/`have a shower`/`have got`), Londra/sterlin varsayılanları ve Türkçe notlarda BK–ABD kıyaslama kalabalığı alınmaz. Bundan sonra eklenecek her yeni kelime, cümle ve dinleme parçası doğrudan bu US standardına göre seçilip yazılır.
- **Doğal ve Net Telaffuz + Anlam Öbekleri (`Thought Groups`):**
  - Kelimeler yutulmadan, robotikleşmeden, bir İngilizce öğretmeni netliğinde okunur; kullanıcı TTS kalitesinden dolayı anlamazsa tek tıkla yavaşlatabilmeli veya başka bir sese geçebilmelidir.
  - `Dinle ve Anla` modundaki **`Tane tane`** (`articulated`) okuma kelime kelime yapay duraksama değil; ana dili İngilizce konuşmacıların tane tane ve anlaşılır konuşurken kullandığı **Thought Groups (Anlam ve Nefes Öbekleri)** standardıyla çalışır: öbek içindeki tamlama, phrasal verb ve edat grupları doğal akışında birleşir, öbek sınırlarında hafif ve doğal devam nefesi verilir. **İleride eklenecek her yeni `Dinle ve Anla` parçasında (`lc-21+`) her cümle için `breathGroups` dizisi bu ilkeye göre tek tek elle hazırlanmak zorundadır.**

---

## 4. İletişim ve Çalışma Tarzı Tercihleri

- **Dil:** Doğal, net, doğrudan **Türkçe**.
- **Dürüstlük, Sıfır Kısayol ve Zorunlu Öz-Denetim:** Kullanıcının token veya efor kısıtı yoktur; "token bitmesin / hızlı bitsin" diyerek yüzeysel çözüm, eksik korpus kapsama veya yarım kontrol asla kabul edilmez. Ajan her görevde en temiz ve en doğru kök çözümü üretir, işini teslim etmeden önce kendi yaptığı işi acımasızca tekrar kontrol edip hataları kendi görüp düzeltir.
- **Sıfır Laf Kalabalığı:** Gereksiz uzun teknik özetler, abartılı övgüler veya gereksiz "devam edeyim mi?" soruları istenmez. Kısa, dürüst, net ve icraat odaklı yanıt verilir.
- **Aşamalı ve Kontrollü Geliştirme + Derin Araştırma:** Büyük özellikler mantıklı adımlara bölünür; zorlu performans/ses/mimari konularda tahmin yürütmek yerine resmî dokümantasyonlar, kaliteli açık kaynak repolar (lisans uyumlu) ve çok turlu gerçek korpus/tarayıcı testleriyle kök çözüm üretilir. Kullanıcı `"Devam"` dediğinde ajan hafızadan kaldığı yeri bilip kesintisiz ilerler.
