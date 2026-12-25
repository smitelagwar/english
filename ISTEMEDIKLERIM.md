# ISTEMEDIKLERIM.md — Kesin Veto ve Kırmızı Çizgiler Listesi

> **KESİN KURAL:** Bu dosyadaki her madde kullanıcının açık vetosudur. Hiçbir yapay zekâ ajanı bu listedeki bir öğeyi, davranışı veya yaklaşımı "kolaylık", "hız" veya "varsayılan şablon" gerekçesiyle projeye ekleyemez ya da geri getiremez. Kullanıcı yeni bir "bunu istemiyorum" dediğinde anında buraya eklenir.

---

## 1. Arayüz ve Görsel Tasarım Yasakları

- **Çalışmayan, boş veya yalnızca dekoratif buton, menü, sekme ya da ayar öğesi** kesinlikle yasaktır.
- **Sıradan yapay zekâ (AI slop) görünümü yasaktır:** Gereksiz gradient, gürültülü neon parıltılar, aşırı büyük kartlar, anlamsız gölgeler, dekoratif rozet/pil yığınları, emoji kalabalığı ve ekranı boğan açıklamalar eklenmez.
- **Mobilde `backdrop-filter` / `backdrop-blur` kesinlikle yasaktır:** Mobil görünümde (`< md`) hiçbir kart, çekmece, modal, alt bar veya toast üzerinde `backdrop-blur` kullanılmaz (`blurredVisibleCount === 0`). Masaüstünde yalnızca gerekçeli yerlerde `md:backdrop-blur-*` kullanılır.
- **Doğal tarayıcı `<select>` elemanları yasaktır (0 `<select>` kuralı):** Tüm seçimler yatay dokunmatik filtre çipleri, temalı `SectionPickerSheet` veya `VoiceManager` ile yapılır.
- **Arama kutularında `type="search"` yasaktır:** Tarayıcı çift `×` temizleme ikonu ürettiği için daima `type="text" role="searchbox"` kullanılır.
- **Kaldırılmış ve bir daha geri getirilmeyecek arayüz öğeleri:**
  - `Dinle ve Anla` ekranındaki **"Dinleme odağı"** düğmesi (yerine tek tıkla tam metin gösterme, cümle bazlı tek tek dinleme ve hızlı ses değiştirici kullanılır).
  - `Ayarlar` içindeki **"Yedek"** bölümü (`JSON indir`, `JSON yükle`, `Bilmediklerimi kopyala`).
  - Çalışma ekranındaki ayrı **`EN → TR / Sıralı` alt çubuğu** (`Sıralı / Karışık` üst başlıkta, yön seçimi `Ayarlar`'dadır).
  - Eski **çamurlu sarı-bej (`#f3f2ec`) zemin, kehribar sis ve turuncu vurgu** renkleri (yeni **Mimari Porselen & Mürekkep** + **Obsidyen Stüdyo & Platin** sistemi bozulmaz).
  - `Blok Röntgeni` içinde dar kart sıkıştırması ve akademik gramer jargonu (`Özne + Eylem`, `EN 1·2 → TR 2·1` formülleri yerine geniş modal + sade Türkçe sorular).
  - **Tek sayfaya yığılmış dağınık Ayarlar paneli** ve **tüm gramer bilgisi + örnekleri tek ekrana yığan duvar düzeni** (Ayarlar kategorili alt sayfalarda, Gramer dersleri varsayılan `Adım adım` + opsiyonel `Tümü` düzeninde ve düz gri metin yerine sade `GrammarInsightCallout` kutularıyla sunulur).
  - **Seçili EN↔TR kelime renginin hover arka planıyla ezilmesi** ve **şeffaf kart arkasından alttaki kart yazısının sızması** (kartlar 100% opak `.study-deck-card` yüzeyinde, seçili renk her iki dilde birebir aynı kalır).
  - **Üst üste yığılmış sekme/filtre/istatistik çubuklarıyla ana içeriği ekran dışına iten karmaşık "geliştirici kokpiti" ekranları** (özellikle telefonda ilk açılışta asıl görev — ör. ses oynatıcı + soru + seçenekler — kaydırma gerektirmeden doğrudan görünür olmalıdır; seviye filtresi, `X/Y kavrandı` özeti, mod geçişi, ses/tema seçimi gibi ikincil ayrıntılar ana akışta yer kaplamak yerine temiz bir `⋯` (üç nokta) seçenekler menüsüne alınır; `Dinle ve Anla` içinde 3 hız modunu yan yana dizen çubuk yerine tek tuşlu döngü `Normal 1.0× → Yavaş 0.78× → Tane tane` kullanılır).
  - **`Gerçek Medya` oynatıcı ekranında video üzerinde herhangi bir YouTube kontrolü/simgesi/paylaş/oynat-duraklat tuşu ve sayfanın aşağı kayması (`T-34`):** Video yüzeyi tamamen temiz olmalıdır (hiçbir YouTube çubuğu, logosu, başlığı, paylaş tuşu veya üstte oynat/duraklat ikonu bulunmaz; videoya tek tık yalnızca oynat↔duraklat yapar ve yalnızca video bitince `Tekrar İzle` tuşu çıkar); ayrıca oynatıcı ekranı telefon, tablet ve masaüstünde tek sayfa (`overflow-hidden`, `0` dikey kaydırma) olarak video ve aktif altyazıyı aynı anda ekranda tutar.
  - **`Bağlam Yazıları` metninde gereksiz gökkuşağı kelime renklendirmesi (`T-52`):** Bağlam yazılarında normal/bilinen kelimelerin mavi/yeşil/mor/kırmızı çok renkli `color-sync` tonlarıyla boyanması ve bağlaç notlarının metnin altında sürekli açık durarak kartı boğması yasaktır; metin sakin nötr mürekkep tonunda kalır, **yalnızca kullanıcının bilmediği hedef kelimeler** sıcak amber vurguyla renklendirilir ve bağlaç notları varsayılan kapalı açılır çekmece olarak sunulur.

---

## 2. UX, Etkileşim ve Performans Yasakları

- **Açılışta veya pasif gezinmede mikrofon izni istemek kesinlikle yasaktır:** `metadata.json` içinde `requestFramePermissions: []` korunur; `getUserMedia` / `SpeechRecognition` yalnızca kullanıcı açıkça kayıt düğmesine dokunduğunda tetiklenir.
- **Mobilde kasma ve donma kesinlikle yasaktır; ancak kasmayı çözmek uğruna animasyonları veya görsel kaliteyi bozmak da yasaktır.** Hem animasyonlu ve kaliteli hem de akıcı olunur.
- **`Duy ve Seç` modunda yanlış cevapta otomatik geçiş yasaktır:** Doğru cevap sonrası 5 saniyelik sayaç ise kullanıcı ekrana, kelimeye, şıkka veya hoparlöre dokunduğu anda kalıcı olarak iptal olur.
- **`Kelime Ağı` keşfine çıkıldığında aktif deste konumunu bozmak yasaktır:** Keşif sırasında kart işaretlemek deste sırasını ilerletemez veya `Geri Al (Z)` yığınını bozamaz.
- **Işınlanan / kesik kart geçişleri yasaktır:** `✓` / `✕` tıklamalarında ve kaydırmalarda kart aniden atlamaz; ağırlıklı parabolik çıkış yayı ve kalıcı 3 katmanlı fiziksel deste korunur.
- **Kullanıcıyı oyalayan gereksiz oyunlaştırma yasaktır:** Sanal para, yapay başarı rozetleri, sahte puanlar ve anlamsız liderlik tabloları eklenmez.

---

## 3. Veri, Ses ve Sistem Yasakları

- **İnternete, API anahtarına veya kotaya bağlı TTS/STT/LLM servisleri kesinlikle yasaktır:** Kaldırılmış `google-neural`, `gemini-hd`, `gemini-studio`, `/api/tts` gibi çevrimiçi ses motorları veya kullanıcı onaysız ücretli/bulut servisler asla geri getirilmez.
- **Sahte veri, uydurma içerik ve sahte puan yasaktır:** Mock istatistikler, gerçek olmayan telaffuz skorları, sözlükte olmayan sahte kart bağlantıları veya kelimesi kelimesine mekanik Türkçe çeviriler kabul edilmez.
- **Ana iş parçacığını kilitleyen ağır senkron döngüler yasaktır:** 7,9 MB sözlük `JSON.parse`, 9.415 kayıtlık NFD arama dizini veya `WordNetworkCoreIndex` derlemesi ana iş parçacığında çalıştırılmaz (`lexicon.worker.ts` zorunludur); `touchmove`/`scroll`/`rAF` içinde React `setState` ve dış `<AnimatePresence mode="popLayout">` kullanılmaz.
- **Birleşik Krallık (UK) İngilizcesine özgü kelimeler, yazımlar, deyimler ve gereksiz BK–ABD karşılaştırma notları kesinlikle yasaktır (`T-11`):** Uygulamanın tamamı (sözlük, örnek cümleler, gramer, atölye, laboratuvarlar, `Dinle ve Anla`, kalıplar ve gelecekte eklenecek tüm içerikler) **%100 Amerikan İngilizcesi (US English)** standardıyla yazılır. Yalnızca Birleşik Krallık'ta kullanılan kelimeler (`lorry`, `petrol`, `flat`, `bookshop`, `motorway`, `fortnight`, `rubbish`, `trousers`, `biscuit`, `cinema`, `mobile phone`, `car park`, `dustbin`, `courgette`, `aubergine`, `whilst`, `amongst` vb.), `GK`/`ED` dışındaki `UK/US` eğik çizgili çift başlıklar (`color/colour`, `truck/lorry`), İngiliz yazımları (`colour`, `centre`, `realise`, `travelled`, `theatre`, `programme`, `grey`, `cheque`, `tyre`, `towards`, `learnt` vb.), BK kalıpları (`at the weekend`, `in hospital`, `at university`, `have a shower`, `have got`, `on holiday` vb.), varsayılan Londra/£/€ bağlamları ve Türkçe notlarda `BK'de ... / İngiltere'de ...` karşılaştırma kalabalığı eklenmez. *(Yalnızca Ses Yönetimi'ndeki isteğe bağlı UK TTS sesleri ve arama/hizalama motorlarındaki pasif arka plan destekleri korunur.)*
- **Çalışan mevcut altyapıyı veya kullanıcı ilerlemesini gerekçesiz bozmak yasaktır:** Yeni özellikler mevcut kart, gramer, atölye ve dinleme ilerlemesini silemez.
- **Kısa kelimelerin kesik/robotik okunması (`ow` gibi) ve ham metne nokta eklenip kısaltma patlatılması (`apt.` → *"apartment"*) yasaktır:** Öğretmen telaffuzu kuralları, fonemleştirme sonrası entonasyon ve kelime türüne duyarlı eşyazımlı okuma korunur.
- **EN↔TR hizalamada sahte eşleşme üretmek yasaktır:** Doğrudan tekil karşılığı olmayan saf Türkçe akış kelimelerinde uydurma eşleşme yerine kısa, dürüst bilgi notu gösterilir.
- **İkili WASM/ses yollarını SPA HTML düşüşüne bırakmak yasaktır:** `/piper-wasm/*` ve `/voice-samples/*` eksik olduğunda `index.html` dönülmez (önbellek zehirlenmesi yasağı).

---

## 4. Ajan Çalışma Disiplini Yasakları

- **Test edilmemiş veya derlenmemiş bir iş için "kusursuz çalışıyor" demek kesinlikle yasaktır.**
- **Aceleci, yüzeysel ve kök nedeni çözmeyen yarım yamalak yamalar yasaktır.**
- **Kullanıcının daha önce reddettiği bir görsel öğeyi, davranışı veya çözülmüş bir hatayı unutarak geri getirmek yasaktır.**
- **Gereksiz onay soruları ("devam edeyim mi?", "bunu da yapayım mı?") ve laf kalabalığı yasaktır:** Net, dürüst, kısa ve sonuç odaklı iletişim kurulur.
- **Kullanıcının istemediği özellikleri kendiliğinden eklemek veya onaylı aşamanın dışına çıkmak yasaktır.**
- **Sadece plan anlatıp gerçek işi yapmamak veya dosya/test sonuçlarını tahmin ederek raporlamak yasaktır.**
