# Yaşanmış Hatalar, Kök Nedenler ve Kalıcı Koruma Kuralları (`MISTAKES_AND_GUARDRAILS.md`)

> **AMAÇ:** Bu projede bir kez yaşanmış ve çözülmüş hiçbir hata ikinci kez tekrarlanmaz. Her görevden önce bu liste kontrol edilir; dokunulan alan buradaki bir tuzağa yakınsa ilgili regresyon ve doğrulama kuralı mutlaka çalıştırılır.

---

## 1. Mobil Performans ve Ana İş Parçacığı Tuzakları

### H-01: Ana İş Parçacığında 7,87 MB Sözlük `JSON.parse` ve 9.452 Kayıtlık NFD / Kelime Ağı Donması
- **Ne Oldu?** Canlı mobil sürümde (`muhendislik-site.vercel.app/ingilizce`, 4×–6× CPU) ana ekran **2 FPS** (`max 967 ms`), ilk kart açılışı **1.550 ms** ve Sözlük/Gramer ekranları **550–710 ms** uzun görevlerle donuyordu.
- **Kök Neden:** 7,87 MB `ingilizce-lexicon.v1.json` ana iş parçacığında `JSON.parse` ediliyor, `scheduleSearchIndexWarmup` 197 parçalık NFD döngüsüyle 20 saniye CPU'yu meşgul ediyor ve `word-network.ts` içindeki `buildCoreIndex` / `buildFamilyGraph` ilk kart açılışında veya `requestIdleCallback` içinde ana iş parçacığını 108–154 ms (mobilde ~650 ms) kilitliyordu.
- **Kalıcı Koruma Kuralı:** Sözlük yükleme, `JSON.parse`, 9.452 kayıtlık NFD arama dizini ve `serializeWordNetworkCoreIndex` **daima `src/lib/ingilizce/lexicon.worker.ts` içinde** çalışır; ana iş parçacığı yalnızca kompakt indeksleri `hydrateWordNetworkCoreIndex` / `hydrateSearchIndexFromWorker` ile (~14 ms) hidrate eder. Ana iş parçacığına toplu NFD ısıtma döngüsü geri eklenmez.
- **Regresyon & Doğrulama:** Canlı Chromium kaynak kontrolünde `worker: true` ve `mainLexicon: 0` doğrulanır; `tests/ingilizce/engine.test.ts` arama ve kelime ağı testleri geçmelidir.

### H-02: Mobilde `backdrop-blur` GPU Geri Okuma ve Dış `AnimatePresence mode="popLayout"` Layout Thrashing
- **Ne Oldu?** Mobilde kartlar, çekmeceler, alt çubuk ve toast'lardaki `backdrop-blur-*` her karede GPU framebuffer readback'i tetikledi; dış ekran geçişindeki `mode="popLayout"` her sekme geçişinde yüzlerce DOM düğümünde tam FLIP ölçümü yaptı; `WordList` kaydırırken `useVirtualizer` tüm üst bileşeni yeniden çizdi; `SwipeableWordRow` `touchmove` içinde 60 Hz `setState` çağırdı.
- **Kök Neden:** Masaüstü cam efekti sınıfları mobil kırılım olmadan uygulanmış, sanallaştırıcı üst bileşenle aynı state ağacında tutulmuş ve dokunma hareketi React state üzerinden sürülmüştü.
- **Kalıcı Koruma Kuralı:** Mobil (`< md`) görünümde **0 görünür `backdrop-filter`** (`md:backdrop-blur-*` yalnızca masaüstü); dış `<AnimatePresence>` üzerinde `mode="popLayout"` yok (ekranlar `absolute inset-0`); `touchmove`/`pointermove`/`scroll`/`rAF` içinde React `setState` yok; `WordList` sanallaştırıcısı `VirtualizedWordRows` (`memo`) içinde izole; `ShopifyPortalTransition` önceden hesaplanmış `Float32Array` tabloları kullanır.
- **Regresyon & Doğrulama:** `src/` taramasında ön eksiz `backdrop-blur` sayısı `0` ve mobil `390×844` Chromium kontrolünde `blurredVisibleCount === 0` doğrulanır.

### H-03: `Suspense` İçinde `AnimatePresence` Hayalet Üst Üste Binme & Ağır Açılış Dokuları
- **Ne Oldu?** `React.lazy` ekran geçişleri `AnimatePresence` ile doğrudan sarmalandığında çıkış/giriş katmanları üst üste binebiliyordu; açılış kartlarının ~1,8 MB'lık dokuları ve 9 CSS filtresi ilk karede gecikme yaratıyordu.
- **Kök Neden:** Tembel yükleme `Suspense` sınırının `AnimatePresence` çıkış yaşam döngüsüyle çakışması ve sıkıştırılmamış yüksek boyutlu görsel varlıklar.
- **Kalıcı Koruma Kuralı:** Açılış metalik kart dokuları hafif (`src/assets/images/card_metal_*.jpg`, toplam `109,1 KB`) tutulur; gereksiz CSS `filter` zincirleri eklenmez; tembel yüklenen ekranlar güvenli `Suspense` sınırlarıyla yönetilir.
- **Regresyon & Doğrulama:** `src/assets/images/card_metal_*` toplam boyutu `< 200 KB` kalır; mobil ve masaüstü Playwright ekran geçişlerinde hayalet katman görülmemelidir.

---

## 2. Ses, Piper TTS, WASM ve Mikrofon Tuzakları

### H-04: Açılışta / AI Studio Iframe'inde İstenmeyen Mikrofon İzni İstemi
- **Ne Oldu?** Uygulama açılır açılmaz tarayıcı/iframe "Microphone access request" penceresi çıkarıyordu.
- **Kök Neden:** `metadata.json` içinde `requestFramePermissions` mikrofon izni beyan ediyor veya pasif açılışta erken mikrofon erişimi tetikleniyordu.
- **Kalıcı Koruma Kuralı:** `metadata.json` içinde `requestFramePermissions: []` olarak kalır. `getUserMedia` / `SpeechRecognition` yalnızca kullanıcı açıkça kayıt düğmesine tıkladığında çağrılır; izin reddedilirse uygulama kırılmadan sakin Türkçe yönlendirme gösterir.
- **Regresyon & Doğrulama:** `metadata.json` `requestFramePermissions` uzunluğu `0` doğrulanır; açılış ekranı Playwright oturumunda mikrofon izin istemi oluşmamalıdır.

### H-05: Piper TTS Kısaltma Açılım Hatası ve `/piper-wasm/*` Önbellek Zehirlenmesi
- **Ne Oldu?** Ham İngilizce metnin sonuna nokta `.` eklenince eSpeak-ng kısa kelimeleri kısaltma sanıp yanlış açıyordu (`apt.` → *"apartment"*, `fig.`, `no.`, `sun.`, `min.`, `sec.`). Ayrıca eksik `/piper-wasm/*` dosyalarına SPA `index.html` döndüğü için Workbox bozuk HTML'i WASM diye önbelleğe alıyordu.
- **Kök Neden:** Fonemleştirme öncesi ham metne noktalama eklenmesi ve Express/Workbox SPA düşüşünün ikili varlık yollarını dışlamaması.
- **Kalıcı Koruma Kuralı:** Ham metne son nokta eklenmez; düşen öğretmen entonasyonu (`.`) **yalnızca fonemleştirme sonrasında** fonem dizisine eklenir (`src/lib/ingilizce/speech-pronunciation.ts`, `local-neural-tts.ts`). Yavaş modda tarayıcı zaman-germe yerine VITS `length_scale` kullanılır. `server.ts` `/piper-wasm/*` ve `/voice-samples/*` için açık MIME başlığı + eksik dosyada düz `404` döner; `vite.config.ts` `navigateFallbackDenylist` bu yolları hariç tutar.
- **Regresyon & Doğrulama:** `tests/ingilizce/engine.test.ts` (telaffuz ve normalizasyon testleri) + `server.ts` / `vite.config.ts` yol kontrolü.

---

## 3. Etkileşim, Jest ve Pedagoji Tuzakları

### H-06: Aralık Sürükle-Seç Sırasında `<mark>` DOM Yenilenmesiyle Mobil Dokunma Kopması
- **Ne Oldu?** Mobilde parmakla kelime aralığı seçerken canlı `<mark>` etiketi DOM düğümünü yenileyince `touchmove`/`touchend` olayı kopuyordu; ayrıca sürükleme sırasında kart veya alt çekmece yanlışlıkla kayıyordu.
- **Kök Neden:** Mobil tarayıcılarda dokunma hedefi DOM'dan ayrılıp yeniden bağlandığında olay akışının kaybolması ve üst sürükleme kapsayıcılarının kilitsiz kalması.
- **Kalıcı Koruma Kuralı:** `use-sentence-range-drag.ts` çift bağlı dokunma dinleyicisi + olay tekilleştirme + `220 ms` basılı tutma + `14 px` başparmak toleransı kullanır; `WordLookupRangeLockContext` aktifken kart, slayt ve çekmece sürüklemeleri kilitlenir.
- **Regresyon & Doğrulama:** `tests/ingilizce/engine.test.ts` (Test #47 ve #48: aralık çevirisi ve 2B çok satırlı geometri).

### H-07: `Duy ve Seç` Eşsesli Çakışması ve 5 Saniyelik Sayaç İptali
- **Ne Oldu?** Eşsesli kelimeler (`sea/see`, `write/right`, `hear/here`, `wear/where`) aynı sesli soruda çıkarsa kullanıcı yalnızca duyarak ayırt edemez; ayrıca cevap sonrası incelerken otomatik geçiş kullanıcıyı yarıda kesmemelidir.
- **Kök Neden:** Benzer sesli çeldirici üreticisinin eşsesli grupları ayırmaması ve zamanlayıcının kullanıcı etkileşiminden bağımsız çalışması.
- **Kalıcı Koruma Kuralı:** Eşsesliler aynı soruda şık yapılmaz; yanlış cevapta asla otomatik geçiş çalışmaz; doğru cevaptaki 5 sn (`5000 ms`) sayaç herhangi bir kullanıcı etkileşiminde kalıcı olarak iptal olur.
- **Regresyon & Doğrulama:** `tests/ingilizce/audio-quiz-auto-advance.test.ts` ve `tests/ingilizce/engine.test.ts`.

### H-08: `Blok Röntgeni` Tamlama Kopması (`…`) ve `Kelime Ağı` Deste Konumu Kayması
- **Ne Oldu?** Uzun cümlelerde Türkçe isim tamlamaları yanlış bloğa kayıp `…` kopukluğu üretiyordu; Kelime Ağı içinde keşif yaparken işaretleme yapılırsa ana destedeki sıra ve `Geri Al (Z)` bozulma riski taşıyordu.
- **Kök Neden:** Türkçe tamlama başlarının komşu bloğa taşması ve keşif durumunun aktif deste sırasından yalıtılmaması.
- **Kalıcı Koruma Kuralı:** `sentence-blocks.ts` tamlama bütünlüğünü korur ve sade Türkçe soru etiketleri (`Kim / Ne?`, `Ne oldu?`) kullanır; `StudyScreen` keşif modunda aktif deste konumunu (`queueIndex`, `deckCursor`, `undoStack`, kart açık/kapalı hâli) dondurur; `Escape` yığın sırası korunur.
- **Regresyon & Doğrulama:** `tests/ingilizce/engine.test.ts` (Test #40 ve kelime ağı testleri).

### H-09: `MasteryDial` `scaleX` Çift Ölçekleme ve `type="search"` Çift `×` Hatası
- **Ne Oldu?** İlerleme çubuğunda oran iki kez uygulandığında görsel doluluk hatalı görünüyordu; arama kutusunda `type="search"` kullanıldığında tarayıcının kendi `×` düğmesi bizim temizleme düğmemizle çiftleniyordu.
- **Kök Neden:** Hem CSS genişlik hem `scaleX` ölçeklemesinin birlikte uygulanması ve tarayıcı yerel `search` girişinin yerleşik temizleme düğmesi üretmesi.
- **Kalıcı Koruma Kuralı:** `scaleX` yalnızca tek katmanda uygulanır (çok küçük oranlar `<%0,1` gösterilir); tüm arama kutuları `type="text" role="searchbox"` olur.
- **Regresyon & Doğrulama:** `src/` taramasında `type="search"` ve `<select` sayısı `0` doğrulanır.

### H-10: `Playwright` Doğrulamasında Yanlış Seçici ve Paralel CPU Çakışması
- **Ne Oldu?** Giriş düğmesinde `"Başla"` kardeş `<span>` olduğu için `getByRole("button", { name: /Başla/i })` eşleşmedi; ayrıca 6× CPU FPS testi ile 70+ birim testi aynı anda koşulunca konteyner CPU rekabeti ölçümleri gürültüledi.
- **Kök Neden:** Erişilebilir isim ile görünür kardeş metnin karıştırılması ve tek konteynerde paralel ağır işlem çalıştırılması.
- **Kalıcı Koruma Kuralı:** Giriş düğmesi için `page.getByTestId("welcome-enter-btn")` kullanılır; FPS/Long Task performans ölçümleri her zaman arka planda ağır test/derleme süreci yokken izole çalıştırılır.
- **Regresyon & Doğrulama:** Performans ölçümleri tek başına çalıştırılır ve oturum `trap 'playwright-cli close' EXIT` ile kapatılır.

### H-11: Şeffaf Karttan Alttaki Yazının Sızması ve Işınlanan Kart Çıkışı (`SwipeCard`)
- **Ne Oldu?** `✓` / `✕` tıklandığında kart 200 ms'de yolun %80'ini atlayıp ışınlanıyormuş gibi görünüyor, her kart değişiminde `queueIndex` anahtarıyla yeniden mount olduğu için göz kırpıyor ve şeffaf `.glass-card` arka planından alttaki kart yazısı görünüyordu.
- **Kök Neden:** Deste katmanlarının şeffaf cam sınıfı kullanması, sabit olmayan React `key` ile yeniden mount edilmesi ve aşırı sert `EASE_OUT_EXPO` eğrisi.
- **Kalıcı Koruma Kuralı:** Kartlar 100% opak `.study-deck-card` / `.study-deck-card-back` katmanlarıyla kalıcı 3 katmanlı destede tutulur; çıkışlar bağımsız `ExitingCardLayer` (`380 ms` parabolik `EASE_CARD_THROW`, 5 eşzamanlı hızlı tıklama) ile çalışır.
- **Regresyon & Doğrulama:** `tests/ingilizce/engine.test.ts` hareket fiziği testleri + kart çıkışı ve arka katman opaklığı görsel kontrolü.

### H-12: EN↔TR Hizalamada Hover Renk Ezilmesi, Sahte `-es` Kökleri ve Katmanlı `Esc`/`E` Sızıntıları
- **Ne Oldu?** Seçili İngilizce kelime üzerinde fare dururken hover amber rengi aktif seçim rengini eziyordu; naif `-es` kök düşürme `ones → on`, `uses → us`, `notes → not` gibi sahte kökler üretiyordu (`woodworking` → `ahşap işleri` de kaçıyordu); üst üste açık katmanlarda `Esc` alt katmana sızıyor ve Kelime Ağı keşfinden dönünce `E` tuşu eski keşif cümlesini okuyordu.
- **Kök Neden:** Hover sınıfının `!isSelected` koruması olmaması, ıslıklı olmayan `-es` köklerinin kontrolsüz kesilmesi, ortak `activeExampleRef` paylaşımı ve `Esc` dinleyicisinde senkron katman kontrolü olmaması.
- **Kalıcı Koruma Kuralı:** Hover arka planı `!isSelected` ile korunur; `-es` kök indirgeme yalnızca gerçek ıslıklı/`-o` kökleriyle sınırlıdır; `StudyScreen` ayrı `deckActiveExampleRef` / `exploredActiveExampleRef` tutar; `Esc` katman önceliği senkron `isLookupOpen()` + `stopImmediatePropagation()` ile korunur.
- **Regresyon & Doğrulama:** `tests/ingilizce/engine.test.ts` (B2 `retirement` 10/10, C1 `acoustically`, korpus hizalama ve keşif yığını testleri).

### H-13: Eksik Piper WASM İkilileri, Zararsız `stderr` İptali ve WASM Bellek/Önbellek Sızıntısı
- **Ne Oldu?** `public/piper-wasm/` içinde `ort-wasm-simd-threaded.wasm` ve `piper_phonemize.data` eksik olunca Piper sessizce Cihaz Sesi'ne düşüyor; eSpeak-ng'nin zararsız `stderr` uyarıları geçerli fonem JSON çıktısını bozuyor; tahliye edilen ONNX oturumları `ortSession.release()` çağrılmadığı için WASM belleği sızdırıyordu.
- **Kök Neden:** İkili çalışma zamanı varlıklarının bütünlük kontrolü (`\0asm` başlığı, HTML reddi) yapılmadan önbelleğe alınması, `stderr` varlığının hata sayılması ve telaffuz kuralları değiştiğinde eski ses önbelleğinin sürümlenmemesi.
- **Kalıcı Koruma Kuralı:** `local-neural-tts.ts` önbelleğe yazmadan ikili bütünlük doğrular, `parsePhonemizerRunResult` ile geçerli fonem çıktısını korur ve oturum tahliyesinde/silmede `ortSession.release()` çağırır; telaffuz kuralı değiştiğinde `CLIENT_CACHE_NAME` sürümü artırılır.
- **Regresyon & Doğrulama:** `tests/ingilizce/engine.test.ts` (telaffuz & `parsePhonemizerRunResult` testleri) + `public/piper-wasm/` dosya varlığı.
