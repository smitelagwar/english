# Değişiklik Kaydı ve Sistem Hafızası

> **Amaç:** Bu dosya, projede yapılan her ekleme, çıkarma ve düzenlemenin kronolojik kaydıdır.
> Projede çalışan her yapay zekâ, işe başlamadan önce bu dosyayı okumalı ve yaptığı her değişiklikten sonra en üste tarih-saat ile yeni kayıt eklemelidir.

---

## Kullanıcının Temel Tercihleri (Kırmızı Çizgiler)

- **%100 Çevrimdışı ve Kotasız Çalışma:** Uygulama internet kesilse bile eğitim ve seslendirme dahil eksiksiz çalışmalı. API anahtarı, kota veya internete bağlı TTS motorları **asla** eklenmemeli.
- **Doğal ve Öğretmen Gibi Telaffuz:** Kelimeler yutulmuş/robotik/hızlı okunmamalı; özellikle kısa kelimeler (*ow, at, of, the, go* vb.) bir İngilizce öğretmeni gibi baskılı, net ve anlaşılır okunmalı.
- **Sade ve Kalabalıksız Arayüz:** Gereksiz butonlar, tekrarlayan etiketler veya ekranı boğan kontrol çubukları konulmamalı; ikincil ayarlar `Ayarlar` panelinde tutulmalı.
- **Dürüst Doğrulama:** Hiçbir değişiklik gerçek test/derleme/canlı kontrol yapılmadan "yapıldı" diye işaretlenmemeli.

---

## Mevcut Aktif Özellikler (Özet Harita)

- **Sözlük & Kartlar:** 9.452 kayıtlık CEFR A1–C2, Phrasal Verbs (PV), Gündelik Kalıplar (GK) ve Eşdizimler (ED) desteleri (`/public/data/ingilizce-lexicon.v1.json`, `vite-plugin-pwa` ile çevrimdışı önbellekli).
- **Yalnızca Çevrimdışı Ses Motorları (`src/lib/ingilizce/tts-catalog.ts`):**
  - `local-neural` (**Nöral Çevrimdışı**): Tarayıcı içi Piper VITS ONNX/WASM, OPFS depolamalı, 6 İngilizce + 3 Türkçe ses.
  - `browser` (**Cihaz Sesi**): Tarayıcı/cihaz yerleşik `speechSynthesis` yedeği.
- **Ses Yönetimi Paneli (`src/components/ingilizce/voice-manager.tsx`):**
  - `İngilizce (6)` / `Türkçe (3)` sekmeli yapı.
  - **İndirmeden Anında Önizleme:** Tüm 9 Piper sesinin gerçek yerel MP3 örnekleri (`/public/voice-samples/*.mp3`, çevrimdışı önbellekli) ▶ düğmesiyle 63 MB indirme yapmadan dinlenir.
  - Tek tıkla indirme (ilerleme çubuklu), aktif ses seçme ve cihazdan silme + indirilen ses sayısı/boyut özeti.
- **Öğretmen Telaffuzu & Ses Mastering Motoru (`src/lib/ingilizce/speech-pronunciation.ts`, `src/lib/ingilizce/local-neural-tts.ts`):**
  - Piper VITS ONNX doğrudan kontrol edilir (`length_scale`, `noise_w`, `phoneme_id_map`).
  - Ham metne nokta eklenmez (kısaltma açılım hataları — ör. `apt.` → *"apartment"*, `fig.`, `no.`, `sun.`, `min.`, `sec.` — kökünden engellenir); düşen öğretmen entonasyonu (`.`) yalnızca fonemleştirme sonrasında fonem dizisine eklenir.
  - 9.452 kelimelik tam sözlük normalizasyonu: 227 eğik çizgili kayıt (`a.m./A.M.`, `Mr./Mr`, `Ms./Ms`, `OK/okay`, US/UK aksan çiftleri vb.) ve 50 dilbilgisi/özel kalıp (`+ -ing`, `+ fiil`, `(...)`, `...`, `vs`) her iki motorda doğal konuşma metnine çevrilir.
  - Kelime türüne (`partOfSpeech`) duyarlı eşyazımlı telaffuz kuralları (`live`, `use`, `close`, `record`, `permit`, `console`, `construct`, `exploit`, `increase`, `transfer`, `graduate`, `estimate`, `alternate`, `convict`, `duplicate`, `digest`, `refund` vb.) + kısa kelime düzeltmeleri (`apt`, `ow`, `the`, `than`, `gonna`, `'m`, `'re`, `'s`, `Ms.`).
  - Dinleme modunda Türkçe anlamlar (`src/lib/ingilizce/listening.ts`) parantez içi notlardan, kısaltmalardan (`vb.`, `vs.`, `ör.`, `örn.`, `İng.`) ve sembollerden temizlenerek doğal Türkçe ile okunur.
  - Yavaş modda tarayıcı zaman-germe bozulması yerine doğrudan VITS `length_scale` ile doğal yavaş sentez; stüdyo PCM mastering (RMS dengeleme, yumuşak sınırlayıcı, 95 ms baş + 175 ms son sessizlik yastığı).
- **Normal ↔ Yavaş Hoparlör Geçişi (`src/components/ingilizce/speak-button.tsx`, `src/components/ingilizce/study-screen.tsx`):**
  - Karttaki hoparlör simgesi ve `A` / `E` kısayolları her basışta sırayla **normal (1×)** → **yavaş (0.68×)** → **normal (1×)** arasında geçiş yapar; yeni kelimeye geçilince normale döner.
- **Dinleme Modu (`src/lib/ingilizce/listening.ts`, `src/components/ingilizce/study-screen.tsx`):**
  - EN→TR akışı: **İngilizce kelime → Türkçe anlamı (çevrimdışı doğal Türkçe sesle) → İngilizce örnek cümle → sonraki kart**.
  - EN + TR için eşzamanlı 2 sıcak ONNX oturumu (LRU önbellek).
- **Çalışma Ekranı Düzeni:**
  - `Sıralı / Karışık` geçişi üst başlık çubuğunda (`B2 · 3 / 2.406` yanında).
  - `EN → TR / TR → EN` yön seçimi `Ayarlar` panelinde.
- **Ana Sayfa Mod Seçici (`src/components/ingilizce/deck-list.tsx`):**
  - Ana sayfa üstünde `Kartlar` | `Duy ve Seç` sekmeli çalışma modu seçici (yeni modlar eklemeye hazır yapı).
  - Seçili moda göre sol/üst panel (`MasteryDial` ↔ `Duy ve Seç` kurulum kartı) ve deste tıklama davranışı otomatik değişir.
- **Duy ve Seç — Sesli Kelime Tanıma Modu (`src/lib/ingilizce/audio-quiz.ts`, `src/components/ingilizce/audio-quiz-screen.tsx`):**
  - Kelimeyi ekranda göstermeden yalnızca çevrimdışı sesle okur (normal `1×` ↔ yavaş `0.68×` geçişli merkezi hoparlör).
  - Kulağa ve yazıma yakın 4 benzersiz seçenek üretir (*table → cable/stable/label*, *prince → since/province/price*, *water → crater/matter/later*); eşsesli İngilizce kelimeleri (*sea/see*, *write/right*, *hear/here*, *wear/where* vb.) aynı soruda bir araya getirmez.
  - Seçenek zorluğu (`Benzer sesli` / `Karışık`), tur uzunluğu (`10` / `20` / `Süresiz`), `Hızlı başla (A1–B2)` veya herhangi bir deste (`A1–C2`, `PV`, `GK`, `ED`, `Bilmediklerim`) desteği.
  - Cevap sonrası doğru/yanlış vurgusu, Türkçe anlamlar, örnek cümle, şıklar arası telaffuz karşılaştırma hoparlörleri, tek dokunuşla `Bilmediklerime ekle`, masaüstü klavye kısayolları (`1–4`, `R`/`A`, `Space`/`Enter`) ve tur sonu özeti.
- **Fiziksel Kart Destesi ve Uygulama Geneli Animasyon Sistemi (`src/lib/ingilizce/motion-presets.ts`, `src/components/ingilizce/swipe-card.tsx`, `src/index.css`):**
  - Kalıcı 3 katmanlı opak fiziksel kart destesi (`.study-deck-card` / `.study-deck-card-back`, alttan taşan derinlik katmanları, sıfır şeffaf metin sızması).
  - `✓` / `✕` ve klavye oklarında ağırlıklı parabolik yaylı çıkış (`computeCardExitTrajectory`, 380 ms, zümrüt/gül-kırmızı kenar ışıması, `✓ Biliyorum` / `✕ Bilmiyorum` damgası, kırpılmasız sahne ve art arda 5 eşzamanlı hızlı tıklama desteği).
  - `Geri Al (Z)` işleminde kartın tam ayrıldığı yönden ters yayla desteye oturması (`computeCardUndoEntry`), dinleme modunda sakin kayma, `Sıralı / Karışık` değişiminde deste oturma ritmi, dikey sayaç (odometre) ve dokunsal alt düğme halesi.
  - Yönlü ekran geçişleri (`computeScreenTransitionVariants`), `Duy ve Seç` soru kayışı / yanlış şık mikro titreşimi / doğru şık yay vurgusu, `Ayarlar` kayan `layoutId` seçicileri ve `Kelime Listesi` mobil sürükleyerek kapatma paneli (`prefers-reduced-motion` uyumlu, yalnızca GPU `transform`/`opacity`).

---

## Kaldırılan / İstenmeyen Özellikler (Tekrar Ekleme!)

- **İnternete ve API Anahtarına Bağlı Ses Motorları (Kaldırıldı):** `Google Doğal` (`google-neural`), `Gemini HD` (`gemini-hd`), `Gemini Stüdyo` (`gemini-studio`), sunucu `/api/tts` & `/api/tts/status` uç noktaları ve `src/server/tts-service.ts`. Tekrar ekleme.
- **Ayarlar'daki "Yedek" Bölümü (Kaldırıldı):** `JSON indir`, `JSON yükle (birleştir)` ve `Bilmediklerimi kopyala` butonları kullanıcı talebiyle arayüzden kaldırıldı.
- **Çalışma Ekranındaki Ayrı `EN → TR` / `Sıralı` Alt Çubuğu (Kaldırıldı):** Yer kapladığı için kaldırıldı; yön ayarı `Ayarlar`'a, `Sıralı / Karışık` üst başlığa taşındı.
- **Amatör `<select>` Ses Açılır Listesi (Kaldırıldı):** İndirmeden önizleme ve silme destekli `VoiceManager` ile değiştirildi.

---

## Kronolojik İşlem Kaydı

### 2026-12-09 · 09:59 — Fiziksel Kart Destesi ve Uygulama Geneli Animasyon Sistemi
- **Kullanıcı Talebi:** Çalışma ekranında `✕` veya `✓` düğmelerine basıldığında kartın sanki ışınlanıyormuş gibi atlaması bildirildi; hem bu geçişin hem de uygulamadaki diğer tüm animasyon senaryolarının profesyonel ve akıcı bir hareket sistemine kavuşturulması istendi.
- **Kök Nedenler Düzeltildi:**
  - Eski `SwipeCard` 200 ms `EASE_OUT_EXPO` eğrisiyle yolun ~%80'ini ilk birkaç karede atlayarak ışınlanma hissi veriyordu ve `StudyScreen` her kartta `<SwipeCard key="...:queueIndex">` anahtarını değiştirdiği için alttaki kart yeniden mount olup anlık göz kırpıyordu; orta sahnedeki `overflow-hidden` uçan kartın köşelerini kesiyordu.
  - İlk canlı tarayıcı videosunda yakalanan şeffaf `.glass-card` arka planının alttaki kart yazısını göstermesi sorunu da 100% opak `.study-deck-card` / `.study-deck-card-back` katmanları ve alt-orta (`50% 100%`) ölçekleme ekseniyle kökünden çözüldü.
- **Eklendi & Yenilendi:**
  - `src/lib/ingilizce/motion-presets.ts`: Ağırlıklı kart atış eğrisi (`EASE_CARD_THROW`), sakin dinleme kayması (`EASE_GENTLE_GLIDE`), deste yükselme (`SPRING_DECK_PROMOTE`) ve geri alma (`SPRING_CARD_UNDO`) yayları ile birim testli saf fizik hesaplayıcıları (`computeCardExitTrajectory`, `computeCardUndoEntry`, `computeStackSlotPose`, `computeScreenTransitionVariants`) eklendi.
  - `src/components/ingilizce/swipe-card.tsx`: Kalıcı 3 katmanlı fiziksel kart destesi (`depth 0 / 1 / 2`), bağımsız `ExitingCardLayer` (hızlı seri tıklamalarda 5 eşzamanlı uçan kart), parabolik çıkış yayı, yönlü `✓ Biliyorum` / `✕ Bilmiyorum` damgaları, gerçek zamanlı sürükleme derinlik bağlantısı, `Geri Al` ters yönlü dönüş yayı, `Dinleme` sakin geçişi ve `Karışık` deste oturma ritmi eklendi.
  - `src/components/ingilizce/study-screen.tsx`: Kırpılmasız `overflow-visible` kart sahnesi, yönlü dikey sayaç (odometre), karıştırma/geri al ikon dönüşü, her ardışık basışta tekrarlanan dokunsal alt düğme hale halkası ve bitiş kartı koreografisi eklendi.
  - `src/components/ingilizce/english-app.tsx`, `audio-quiz-screen.tsx`, `settings-sheet.tsx`, `word-list.tsx`, `src/index.css`: İleri/geri yönlü ekran geçişleri, `Duy ve Seç` yatay soru geçişi / yanlış şık mikro titreşimi / doğru şık yay vurgusu / seri pop animasyonu, `Ayarlar`'daki tüm seçicilerde kayan `layoutId` yay göstergesi ve `Kelime Listesi` detay panelinde mobil sürükleyerek kapatma eklendi.
- **Doğrulama:** 32/32 birim testi (`motion physics` testi dahil), `tsc --noEmit`, üretim derlemesi ve canlı Chromium video (`r2-card-motion.webm`) + masaüstü (`1440×900`) / mobil (`390×844`) ekran görüntü doğrulamaları sıfır konsol hatası ve sıfır görsel sızma ile geçti.

### 2026-12-09 · 08:34 — 9.452 Kelimelik Tam Sözlük Telaffuz Denetimi ve Köklü Düzeltme
- **Kullanıcı Talebi:** C1 kartındaki `apt` kelimesinin *"apartment"* diye okunması bildirildi; bu ve benzeri tüm telaffuz hatalarının tüm sözlükte ve her iki çevrimdışı ses motorunda eksiksiz biçimde tespit edilip kalıcı olarak çözülmesi istendi.
- **Kök Neden Düzeltildi (`apt` → *"apartment"* ve tüm kısaltma patlamaları):** `prepareTextForPhonemizer` ve `prepareBrowserSpeech` işlevlerinin tekil kelimelerin sonuna ham nokta (`.`) eklemesi, hem Cihaz Sesi (Web Speech API) hem eSpeak fonemleştiricisinin `"apt."` → *"apartment"*, `"fig."` → *"figure"*, `"no."` → *"number"*, `"sun."` → *"Sunday"* gibi kısaltma açılımları yapmasına yol açıyordu. Ham metne nokta ekleme tamamen kaldırıldı; düşen öğretmen entonasyonu yalnızca fonemleştirme sonrasında `refinePhonemesForTeaching` içinde fonem dizisine eklendi.
- **Eklendi (Tam Sözlük Normalizasyonu):** `prepareLexiconTextForSpeech` ve `EXACT_LEXICON_SPEECH_OVERRIDES` ile 9.452 kaydın tamamındaki 227 eğik çizgili başlık (`a.m./A.M./am/AM` → `A.M.`, `p.m./P.M./pm/PM` → `P.M.`, `Mr./Mr` → `Mister`, `Mrs./Mrs` → `Missus`, `Ms./Ms` → `Miz`, `doctor/Dr./Dr` → `doctor`, `OK/okay` → `okay`, 200+ US/UK aksan çifti seçimi) ve 50 dilbilgisi/özel kalıp (`+ -ing`, `+ fiil`, `+ yalın fiil`, `+ isim`, `(...)`, `...`, `vs` → `versus`) her iki motor için pürüzsüz konuşma metnine dönüştürüldü.
- **Eklendi (Kelime Türüne Duyarlı Eşyazımlı Telaffuz):** `POS_AWARE_ENGLISH_PHONEME_OVERRIDES` ve `resolvePrimaryPosCategory` eklendi; `partOfSpeech` bilgisi `SpeakButton`, `CardFace`, `StudyScreen`, `AudioQuizScreen`, `WordLookupPopover`, `speech.ts` ve `local-neural-tts.ts` üzerinden uçtan uca bağlandı. 17 doğrulanmış eşyazımlı sözlük kaydı (`live`, `use`, `close`, `record`, `permit`, `console`, `construct`, `exploit`, `increase`, `transfer`, `graduate`, `estimate`, `alternate`, `convict`, `duplicate`, `digest`, `refund`) ve ek savunma kayıtları karttaki dilbilgisi türüne (fiil / isim / sıfat) göre doğru okunur.
- **Düzeltildi:** Örnek cümlelerdeki `"Ms."` unvanı `Miz` olarak düzeltildi; `VOWEL_PHONEMES` eksik IPA ünlüleriyle (`ɐ`, `ᵻ`, `ɝ`) tamamlandı; `A.M.`/`P.M.` kısaltmalarının cümle sanılması engellendi; `apt`, `than`, `gonna`, `ms`, `'m` (`am`), `'re` (`are`), `'s` (`is`) tekil kelime telaffuzları güvence altına alındı.
- **İyileştirildi (Türkçe Anlam Okuması & Önbellek):** `formatTurkishMeaningForSpeech` (`src/lib/ingilizce/listening.ts`) tüm parantez içi açıklamaları, `vb.`/`vs.`/`ör.`/`örn.`/`İng.` kısaltmalarını, ok/eşittir/ek tirelerini ve ek notları temizleyecek şekilde güçlendirildi; eski hatalı ses kayıtlarının kalmaması için `CLIENT_CACHE_NAME` `ingilizce-tts-audio-v4` sürümüne yükseltildi (`v3` otomatik temizlenir).
- **Değişen Dosyalar:** `src/lib/ingilizce/speech-pronunciation.ts`, `src/lib/ingilizce/local-neural-tts.ts`, `src/lib/ingilizce/speech.ts`, `src/lib/ingilizce/listening.ts`, `src/components/ingilizce/speak-button.tsx`, `src/components/ingilizce/card-face.tsx`, `src/components/ingilizce/study-screen.tsx`, `src/components/ingilizce/audio-quiz-screen.tsx`, `src/components/ingilizce/word-lookup-popover.tsx`, `tests/ingilizce/engine.test.ts`.
- **Doğrulama:** Gerçek `piper_phonemize` WASM motoruyla 9.452 kelimenin tamamı × 2 aksan (`en-us` ve `en`, toplam 18.904 yol) tek tek denetlendi (`0` boş çıktı, `0` vurgusuz tekil kelime, tüm kritik kelimeler ve 17 eşyazımlı IPA doğrulandı); 31/31 birim testi (9.452 kelimenin tamamı + 9.452 Türkçe anlam testi dahil), `tsc --noEmit`, üretim derlemesi ve canlı Chromium doğrulaması sıfır hata/uyarı ile geçti.

### 2026-12-09 · 07:59 — "Duy ve Seç" Sesli Kelime Tanıma Modu + Ana Sayfa Mod Seçici
- **Kullanıcı Talebi:** Yalnızca kelimenin telaffuzunun okunduğu ve kulağa yakın 4 seçenek arasından doğru kelimenin bulunduğu sesli bir çalışma modu (*ör. "table" duyup benzer kelimeler arasından bulma*) ile ana sayfada farklı modlar arasında geçiş yapılabilecek bir tasarım istendi.
- **Eklendi:** Çevrimdışı fonetik + yazım benzerliği tabanlı 4 şıklı çeldirici motoru (`src/lib/ingilizce/audio-quiz.ts`) eklendi; eşsesli İngilizce kelimeler (*sea/see*, *write/right*, *owe/oh* vb.) otomatik elenir, çok kelimeli kalıplara çok kelimeli çeldiriciler üretilir ve doğruluk/seri istatistikleri yerel olarak saklanır.
- **Eklendi:** `Duy ve Seç` çalışma ekranı (`src/components/ingilizce/audio-quiz-screen.tsx`) eklendi: otomatik okuma + sonraki kelimeyi önbelleğe alma, normal/yavaş geçişli merkezi hoparlör, 4 şıklı ızgara, cevap sonrası anlam/örnek/şıklar arası telaffuz karşılaştırma hoparlörleri, `Bilmediklerime ekle`, klavye kısayolları (`1–4`, `R`/`A`, `Space`/`Enter`) ve tur sonu özeti.
- **Değiştirildi:** Ana sayfa (`src/components/ingilizce/deck-list.tsx`) ve uygulama kabuğu (`src/components/ingilizce/english-app.tsx`) güncellenerek üstte `Kartlar` | `Duy ve Seç` mod seçici eklendi; `Duy ve Seç` seçiliyken sol/üst panelde zorluk (`Benzer sesli` / `Karışık`), tur uzunluğu (`10` / `20` / `Süresiz`) ve `Hızlı başla (A1–B2)` kartı görünür, herhangi bir desteye dokunulduğunda o desteyle `Duy ve Seç` başlar (`?mode=audio-quiz` URL desteğiyle).
- **Değişen Dosyalar:** `src/lib/ingilizce/audio-quiz.ts`, `src/components/ingilizce/audio-quiz-screen.tsx`, `src/components/ingilizce/deck-list.tsx`, `src/components/ingilizce/english-app.tsx`, `tests/ingilizce/engine.test.ts`.
- **Doğrulama:** 30/30 birim testi (`table` çeldiricileri, eşsesli elemesi, çok kelimeli kalıplar, kuyruklar dahil), `tsc --noEmit`, üretim derlemesi ve masaüstü (`1440×900`) + mobil (`390×844`) canlı Chromium doğrulaması sıfır hata ve sıfır taşma ile geçti.

### 2026-12-09 · 07:38
- **Eklendi:** Proje köküne `DEGISIKLIK_KAYDI.md` otomatik işlem kaydı ve sistem hafızası dosyası oluşturuldu.

### 2026-12-09 · 07:36 — Kısa Kelimeler ve "ow" İçin Öğretmen Telaffuzu + Ses Mastering
- **Kullanıcı Talebi:** `ow` gibi çok kısa kelimelere tıklandığında milisaniyelik kesik bir ses çıkması yerine, o kelimeyi öğreten bir insan gibi bastırarak ve anlaşılır telaffuz etmesi istendi.
- **Eklendi:** Öğretmen telaffuzu, fonem iyileştirme, VITS süre planlama ve stüdyo PCM mastering modülü (`src/lib/ingilizce/speech-pronunciation.ts`) ile yerel çevrimdışı fonemleştirici (`public/piper-wasm/piper_phonemize.mjs`) eklendi.
- **Değiştirildi:** `src/lib/ingilizce/local-neural-tts.ts`, sabit hızlı `TtsSession.predict()` yerine doğrudan Piper VITS ONNX + `phoneme_id_map` + `length_scale` kontrolüne geçirildi (eski OPFS ses dosyalarıyla %100 uyumlu, ek indirme gerektirmez).
- **Düzeltildi:** `ow` kelimesinin eSpeak tarafından yanlışlıkla `/oʊ/` ("o") ve milisaniyelik kesik ses gibi okunması baskılı `/ˈaːʊ./` (*cow/now* ile uyaklı) öğretmen telaffuzuna düzeltildi; tek başına okunan kısa kelimelere (*ow, at, of, the, he, go, us* vb.) birincil vurgu (`ˈ`), düşen entonasyon (`.`), doğal VITS süre artışı, RMS ses seviyesi dengeleme ve başa 95 ms + sona 175 ms koruyucu sessizlik yastığı eklendi.
- **Değiştirildi:** `src/lib/ingilizce/speech.ts` ses önbelleği `ingilizce-tts-audio-v3` sürümüne yükseltildi (eski kesik `v2` kayıtları otomatik temizlenir); yerel nöral yavaş mod tarayıcı zaman-germe bozulması olmadan doğrudan VITS `length_scale` ile sentezlenip `1.0×` hızda çalınır; `Cihaz Sesi` için de kısa kelime öğretmen planlaması (`ow` → `Ow!`, dengeli hız) eklendi.
- **Değişen Dosyalar:** `src/lib/ingilizce/speech-pronunciation.ts`, `src/lib/ingilizce/local-neural-tts.ts`, `src/lib/ingilizce/speech.ts`, `public/piper-wasm/piper_phonemize.mjs`, `tests/ingilizce/engine.test.ts`.
- **Doğrulama:** 29/29 birim testi, `tsc --noEmit`, üretim derlemesi ve tarayıcı içi çevrimiçi/çevrimdışı ONNX ses süresi ölçümleri sıfır hata ve sıfır uyarı ile geçti (`ow` normal: 526 ms sesli / 796 ms toplam, yavaş: 718 ms sesli / 988 ms toplam).

### 2026-12-09 · 07:14
- **Kaldırıldı:** İnternete ve API anahtarına bağlı tüm TTS motorları (`Google Doğal`, `Gemini HD`, `Gemini Stüdyo`), `src/server/tts-service.ts` ve `/api/tts*` sunucu uç noktaları tamamen kaldırıldı.
- **Eklendi:** 9 Piper sesinin (6 İngilizce, 3 Türkçe) gerçek önizleme kayıtları `/public/voice-samples/*.mp3` altına yerel ve çevrimdışı önbellekli olarak eklendi.
- **Eklendi:** `Ayarlar` içine `İngilizce / Türkçe` sekmeli, indirmeden önizleme (▶), indirme, aktif seçme ve tek tıkla silme destekli `Ses yönetimi` (`src/components/ingilizce/voice-manager.tsx`) bileşeni eklendi.
- **Değiştirildi:** Tüm hoparlör düğmeleri (`speak-button.tsx`) ve `A` / `E` kısayolları her basışta `normal (1×) ↔ yavaş (0.68×)` sırayla geçiş yapacak şekilde güncellendi; yeni kelimede normale döner.

### 2026-12-09 · (Önceki Oturum Adımları)
- **Kaldırıldı:** `Ayarlar` panelindeki gereksiz `Yedek` bölümü (`JSON indir`, `JSON yükle`, `Bilmediklerimi kopyala`) kaldırıldı.
- **Değiştirildi:** `Dinleme modu` akışı **İngilizce kelime → Türkçe anlamı → İngilizce örnek cümle** sırasına geçirildi; 3 çevrimdışı Türkçe Piper sesi (`DFKI`, `Fahrettin`, `Fettah`) ve EN+TR çift sıcak ONNX oturumu eklendi.
- **Değiştirildi:** `EN → TR` yön seçimi `Ayarlar`'a taşındı; `Sıralı / Karışık` seçeneği üst başlık çubuğuna yerleştirildi.
- **Eklendi:** PWA çevrimdışı çalışma altyapısı (`vite-plugin-pwa`, sözlük + font + Piper WASM çalışma zamanı önbellekleme) ve ses indirme sonrası oturum ısındırma ile tam çevrimdışı oynatma güvence altına alındı.
