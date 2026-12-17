# Hedefler ve Yol Haritası (`GOALS_AND_ROADMAP.md`)

> **Güncelleme Tarihi:** 2026-12-17  
> **Genel Durum:** Çekirdek ürün, 9.528 kayıtlık %100 US English sözlük, 5 interaktif gramer laboratuvarı (12 duraklı hassas İnteraktif Zaman Çizelgesi `T-18` ve 6 eksenli 1.320 kombinasyonlu Canlı Cümle Mutasyon Makinesi `T-19` dâhil), Dinle ve Anla (120 parça / A1–C2 Kategori Merkezi), tüy hafifliğinde açılış kabuğu + 3 halkalı canlı CNC obsidyen spiral + yerel pointer sürüklemeli sıfır-sapmalı Revolut giriş deneyimi (`T-16`–`T-17`), Keep-Alive GPU geçiş mimarisi, mobil 60 FPS optimizasyonu ve İkinci Beyin işletim sistemi tamamlandı; uygulama üretim yayınına (`muhendislik-site.vercel.app/ingilizce`) hazır durumda.

---

## 1. Tamamlanan Kilometre Taşları

- [x] **9.528 Kayıtlık %100 Amerikan İngilizcesi Çevrimdışı Sözlük & Fiziksel Kart Destesi:** CEFR A1–C2, PV, GK, ED desteleri, 3 katmanlı sürüklenebilir kart destesi, canlı okuma takibi, çift yönlü EN↔TR kelime hizalama, 2B sürükle-seç aralık çevirisi + otomatik telaffuz.
- [x] **Çevrimdışı Ses & Konuşma Altyapısı:** Piper VITS ONNX/WASM (6 EN + 3 TR ses, indirmeden anında MP3 önizleme, doğal öğretmen telaffuzu ve VITS `length_scale` yavaşlatma), cihaz sesi yedeği ve çevrimdışı Whisper ONNX (Tiny/Base) kelime bazlı telaffuz analizi.
- [x] **Keşif ve Anlam Çözümleme Araçları:** Çok adımlı geri dönüşlü Kelime Ağı (dondurulmuş deste konumu), geniş pencere Blok Röntgeni (sade Türkçe soru etiketleri).
- [x] **Gramer Yol Haritası & Ustalık Atölyesi:** 30 ünite (A1–C2, 6 adımlı rehberli ders + `Tümü`), 30 modüllü Ustalık Atölyesi (696+ sesli örnek, Hata Defteri SRS, `GrammarExamplesModal`, `GrammarInsightCallout`).
- [x] **5 İnteraktif Gramer Laboratuvarı:** Sesli Gramer Refleksi, 12 Zaman Çizelgesi Simülatörü (`T-18` ile 12 duraklı hassas kronolojik scrubber, `Temel (A1–B1)` ↔ `İleri · Karmaşık (B2–C2)` 144 US örneği, gerçek canlı Olumlu/Olumsuz/Soru dönüşümü, `Nasıl Kurulur?` mimari blokları ve `Nasıl Olmalı?` doğru/yanlış karşılaştırması), Canlı Cümle Mutasyon Makinesi (`T-19` ile 6 zaman + `can/should/must` modal ekseni = 1.320 kombinasyon, Cümle Mimarisi blokları, delta açıklaması, duruma özel `Nasıl Olmalı?`, 4 hızlı tarif, `Önce → Şimdi` + 12 adımlı `Geri Al` ve sıfır-spoiler aktif yazmalı `Kendin Tahmin Et`), Cümle Röntgeni (B2–C2) ve Türkçe Beyin Tuzak Avcısı.
- [x] **Dinleme Modları:** `Duy ve Seç` (4 yakın sesli şık, 5 sn etkileşimle iptal olan akıllı sayaç, kelime detay modalı) + `Dinle ve Anla` (120 gerçek hayat US English parçası / 360 cümle · A1–C2 her seviyede 20 parça, sade A1–C2 Kategori Merkezi + akıllı devam, tek tıkla tam metin gösterme, cümle bazlı tek tek tekrar dinleme, tek tuşlu `Normal 1.0× → Yavaş 0.78× → Tane tane` Thought Groups v3 döngüsü ve `⋯` seçenekler menüsü).
- [x] **3 Aşamalı Mobil Uygulama Deneyimi & Mimari Tasarım Sistemi:** Dikey 3D fırçalanmış metalik açılış kart yelpazesi, parmak noktasından yırtılan portal geçişi, Mimari Porselen & Obsidyen renk sistemi, sabit 5 sekmeli mobil alt bar, 0 `<select>`, yatay filtre çipleri, satır kaydırma, kategorili Ayarlar + bölüm bazlı sıfırlama, açılışta mikrofon izni tamamen kaldırıldı.
- [x] **Mobil 60 FPS Performans Mimarisi:** `lexicon.worker.ts` (7,9 MB `JSON.parse` + 9.528 NFD arama + `WordNetworkCoreIndex`), mobilde 0 `backdrop-blur`, izole `VirtualizedWordRows`, sıfır `setState` dokunmatik sürükleme, optimize Canvas portal geçişi ve 109,1 KB açılış dokuları.
- [x] **İkinci Beyin Markdown İşletim Sistemi (`T-01`–`T-02`):** `AGENTS.md`, `MASTER.md`, `ISTEMEDIKLERIM.md`, `docs/brain/` (6 çekirdek dosya), `docs/STATUS.md`, `docs/DECISIONS.md` ve güncel `DEGISIKLIK_KAYDI.md`.
- [x] **Mimari `Anasayfa` Merkezi (`T-03`):** 3 bölgeli `HomeHubView` (`Kaldığın yerden devam et` + `MasteryDial`, tek dokunuşla doğrudan ilgili alt sekmeye giden 6 çalışma alanı ve birleşik kart anatomili tüm 10 deste) + `Anasayfa` üst/alt gezinme birleştirmesi.
- [x] **Cümle Sürükleme Hakemliği & Akıllı `Bilmediklerime ekle` (`T-04`):** `SentenceCarousel` `dragListener={false}` + `useDragControls()` ile kelime seçerken 0 px slayt kayması; sözlük pop-up'ında tek dokunuşla `Bilmediklerime ekle` / `Kaldır` (9.528 ana sözlük + sözlük dışı gerçek içerik kelimeleri için `custom:<lemma>` özel kartlar, özel isim/işlev kelimesi filtreli) + kalıcı sıfır kısayol / öz-denetim disiplini.
- [x] **`Dinle ve Anla` 3. Okuma Modu (`Tane tane` / Thought Groups) & İlk Bakışta Sade Odaklı Tasarım (`T-05`–`T-07`):** Tek döngü hız tuşu (`Normal 1.0×` → `Yavaş 0.78×` → `Tane tane`), odaklı `←` · `⋯` üst şerit ve kısa telefon ekranında bile oynatıcı + soru + A/B/C şıklarının kaydırmasız görünmesi.
- [x] **Keep-Alive 4 Sekme Sahnesi, Yön-Duyarlı GPU WAAPI Geçişleri & `muhendislik-site` Portal Hazırlığı (`T-08`–`T-10`):** Canlı üretim sitesi ve gerçek repo analizine dayanarak 4 ana sekme canlı `KeepAliveTabLayer` sahnesine, alt ekranlar remount'suz tek canlı `DrilldownOverlayLayer` katmanına, `SettingsSheet` hafif CSS GPU kabuğuna, kaynak kod strict React Compiler ESLint + `initialSearch` uyumuna geçirildi ve `/docs/SITE_AKTARIM_REHBERI.md` hazırlandı.
- [x] **%100 Amerikan İngilizcesi (US English) Tam Dönüşümü, CEFR Doğrulaması ve 3 Kör Yeniden Denetim (`T-11`–`T-12`):** 37 BK + 7 çöp/mükerrer kart temizlendi, 165 belirgin CEFR A1–C2 seviye kayması kart ID'leri korunarak düzeltildi, 120 temel günlük US kelimesi eklendi (`9.528` kart / `32.959` cümle, `LEXICON_DATA_REV = "2026-12-16-us-english-v2"`), 15 bayat A–Z `item.s` harfi ve 51 RP IPA notu Genel Amerikan IPA'sına çevrildi.
- [x] **`Dinle ve Anla` A1–C2 Kategori Merkezi, +100 Gerçek Hayat Parçası (120 Parça / 360 Cümle) ve `Tane tane` v3 (`T-13`):** 100 yeni US English parçası (`lc-21`–`lc-120`, A1–C2 her seviyede 20 parça), 360/360 Thought Groups (`breathGroups`), sade 6 kartlı A1–C2 Kategori Merkezi + akıllı devam ve yükseltilmiş `::darticulated-v3::` telaffuz motoru.
- [x] **Giriş Ekranı Dikey (Portre) Albenili 3D Metalik Kart Yelpazesi (`T-14`):** 5 açılış kartı responsive dikey oranlara (`computeWelcomeCardDimensions`), CNC üst/sol parlama kenarlı + lazer iç çerçeveli + US IPA + tam 2 satırlık örnek cümleli dikey lüks tasarıma yükseltildi.
- [x] **Revolut Card Ready İlhamlı Dikey Giriş Deneyimi, Kökten Hızlandırma & Kare Kare Hareket Cilası (`T-15`–`T-17`):** `english-app.tsx` / `english-workspace.tsx` başlangıç ayrımı (~2,5 MB JS giriş yolundan çıkarıldı), ertelenmiş Worker sözlük teslimi (`deferDeliveryUntilEnter`), 3 halkalı canlı ters-faz ön-boyalı CNC obsidyen `<canvas>` spiral (sıfır `<svg>`, sıfır `ctx.shadowBlur`, açısal ivme aktaran `spiralImpulse`), yerel Pointer Events sürükleme motoru + `computeWelcomePromotionStart` ile yeni kartta `0.00 px` yatay sapmalı merkezden yükselme, `0` `mix-blend-overlay` ve sıfır-takılmalı 3 geçişli Canvas2D organik portal yırtılması (`920 ms`) tamamlandı.

- [x] **İnteraktif Zaman Çizelgesi (`02`) Hassas 12 Duraklı Scrubber, B2–C2 Karmaşık Cümleler & Kurulum Rehberi (`T-18`):** Standart range çubuğu yerine 12 duraklı kronolojik scrubber (`TimelineDiagramSvg` + `ChronologicalScrubberBar`), 72 yeni çok cümlecikli B2–C2 US örneği (toplam 144 ana örnek / 432 canlı olumlu-olumsuz-soru varyantı), çift vurgulu canlı cümle dönüşümü, numaralı `"Nasıl Kurulur?"` cümle blokları ve `"Nasıl Olmalı?"` doğru-yanlış karşılaştırması tamamlandı.
- [x] **Canlı Cümle Mutasyon Makinesi (`03`) 6 Eksen × 1.320 Kombinasyon, Cümle Mimarisi & Aktif Tahmin (`T-19`):** 6 zaman (`Present/Past Continuous` dâhil) + 6. `Modal` ekseni (`can/should/must`), birebir `res.en` kuran Cümle Mimarisi (`slots`), gerçek delta açıklaması (`explainMutationDelta`), duruma özel `"Nasıl Olmalı?"`, 4 tek dokunuşlu `Hızlı tarif`, `Önce → Şimdi` + 12 adımlı `Geri Al`, sıfır-spoiler aktif yazmalı `"Kendin Tahmin Et"` (`evaluateMutatorPrediction`) ve masaüstünde kat üstünde 2 sütunlu / mobilde sahne-altı kontrol paneli mimarisi tamamlandı.

---

## 2. Aktif Çalışma Durumu

- **Aktif Görev:** `T-19` (Canlı Cümle Mutasyon Makinesi 6 eksen, 1.320 kombinasyon, Cümle Mimarisi ve aktif tahmin yenilemesi) tamamlandı. Şu an bekleyen kırık test, derleme hatası veya açık kritik hata yok.

---

## 3. Sıradaki Hedefler (Kullanıcı Talebi / `"Devam"` Havuzu)

1. **Canlı Site (`muhendislik-site.vercel.app/ingilizce`) Aktarım Sonrası Gerçek Cihaz Geri Bildirimi:**
   - Kullanıcı bu güncel sürümü canlı sitesine aktardığında gerçek telefonlarda performans/ses/arayüz geri bildirimi gelirse anında kök neden doğrulaması yapılacak.
2. **Sürekli Kalite & Regresyon Denetimi (`"Devam"` Planlı Görev Yoksa):**
   - Yeni büyük özellik uydurulmaz; yalnızca mevcut modüllerde performans, erişilebilirlik, koyu/açık tema tutarlılığı, çevrimdışı kenar durumları ve kod sadeliği denetlenir.
