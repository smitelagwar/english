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

### H-14: Cümle İçi Kelime Sürükle-Seç Sırasında Framer Motion `drag="x"` Slayt Kayması Çakışması
- **Ne Oldu?** Örnek cümlede bir kelimeye (ör. `"Turkish"`) basılı tutup sola (`"The contemporary Turkish"`) veya sağa sürüklerken, üstteki `SentenceCarousel` slaytı aynı anda yatay kaymaya başlıyordu.
- **Kök Neden:** Motion'ın `drag="x"` özelliği `<m.div data-testid="sentence-carousel-slide">` üzerine doğrudan **yerel DOM `pointerdown`** dinleyicisi bağlar. React 19'un sentetik `onPointerDown` (`event.stopPropagation()`) olayı kök konteynerde delegasyonla çalıştığından, çocuk kelime tokenı üzerindeki `stopPropagation()` Motion'ın yerel dinleyicisini durduramaz ve slayt PanSession anında başlar.
- **Kalıcı Koruma Kuralı:** `SentenceCarousel` her zaman `dragListener={false}` + `useDragControls()` kullanır ve `slideDragControls.start(event)` yalnızca `shouldStartSlideDragFromTarget` (`src/lib/ingilizce/sentence-drag-arbitration.ts`) cümle metni / kelime tokenı / düğme dışındaki boş slayt alanını onayladığında çağrılır. Dokunmatikte `classifyTouchDragIntent` yatay kelime seçimini dikey kaydırmadan ayırır; kelime tokenları `touch-pan-y` (kilitliyken `touch-none`) kullanır; `StudyScreen` `useEdgeSwipeBack` kancası aralık seçimi aktifken devre dışı bırakılır.
- **Regresyon & Doğrulama:** `tests/ingilizce/sentence-drag-arbitration.test.ts` + canlı Playwright testinde `"Turkish" → "The"` ve `"Turkish" → "won"` sürüklemede slayt kayması `0 px` doğrulanmalıdır.

### H-15: Sekme Geçişlerinde Remount / `memo` Kırılması, Pop-Exit Alt Ekran Yeniden Montajı ve WAAPI `fill: "forwards"` Siyah Ekran Tuzağı
- **Ne Oldu?** (1) Canlı mobil sitede her sekme geçişi tüm ekranı unmount/remount ediyor, kararsız callback'ler ve `isActive`/`settingsOpen` prop değişimleri tüm sekmeler + `Ayarlar` içeriğinde `React.memo`'yu bozuyordu. (2) Çalışma ekranından geri çıkarken (`pop-exit`) aktif `StudyScreen` sökülüp çıkış katmanında sıfırdan yeniden mount edilince 755 ms'lik donma oluşuyordu. (3) `KeepAliveTabLayer` içinde `onfinish` olayında `animRef.current = null` yapılınca bitmiş `fill: "forwards"` (`opacity: 0`) çıkış animasyonu temizlenemiyor ve sekmeye geri dönüldüğünde ekran görünmez/siyah kalıyordu.
- **Kök Neden:** Gezinme state'ine bağlı yeniden oluşturulan callback'ler, ayrı `exitingOverlay` ağacıyla bileşen kimliğinin değişmesi ve Web Animations API `fill: "forwards"` efektinin yalnızca `anim.cancel()` (veya `el.getAnimations()` temizliği) ile kaldırılabileceğinin gözden kaçırılması.
- **Kalıcı Koruma Kuralı:** (1) 4 ana sekme `KeepAliveTabLayer` ile canlı tutulur, `navStateRef` ile tüm gezinme callback'leri sabit kimlikte kalır, sekmelere `isActive` prop'u geçirilmez ve `direction`/`transitionId` yalnızca `entering`/`exiting` katmanlara verilir. (2) Alt ekranlar (`StudyScreen`, `AudioQuizScreen`, `GrammarLessonScreen`) `phase`/`transitionId`'den bağımsız `useMemo` ve sabit `key=overlay-${instanceId}` ile `pop-exit` boyunca aynı canlı örnekte tutulur. (3) `KeepAliveTabLayer` ve `DrilldownOverlayLayer` `useLayoutEffect` temizliğinde koşulsuz `anim.cancel()` çağırır ve `"active"`/`"hidden"` durumuna otururken `el.getAnimations()` listesini temizler. (4) `SettingsSheet` içinde `<SectionPickerSheet>` her zaman `createPortal(..., document.body)` ile açılır ki GPU `transform` uygulanmış kabuk içinde `position: fixed` kırpılmasın.
- **Regresyon & Doğrulama:** `tests/ingilizce/navigation-motion.test.ts` + canlı mobil (`390×844`) 4 sekme hızlı kesme stres testi + geri dönüş ekran görüntüsü kontrolü (`op: 1`, `visibleCount: 1`).

### H-16: Toplu Sözlük Dönüşümünde Hedef Vurgu Kaybı, `bundle.counts` / `LEXICON_DATA_REV` Sapması ve Aşırı Kelime Değişimi Tuzakları
- **Ne Oldu?** `T-11` Amerikan İngilizcesi toplu dönüşümünün ilk turlarında şu 5 gizli yan etki yakalandı: (1) Bazı kalıp değişimleri (`ground floor → first floor`, `public transport → public transportation`, `cash machine → ATM`, `have a shower → take a shower`, `have got on → have gotten along`) ilgili kartın kendi hedef kelimesini (`ground`, `transport`, `cash`, `having`, `get on`) cümleden çıkarıp hedef vurguyu bozdu; (2) resmî/millî bayram anlamındaki `holiday` (`national holiday`, `holiday weekend`) körlemesine `vacation` yapılınca Türkçe `resmî tatil` ile anlam çatışması oluştu; (3) `e.n` temizlenirken `e.l` etiketlerindeki `BK / İngiltere` rozetleri ve boşalan `warn`/`sense` etiketleri geride kaldı; (4) `modal verb/modal` gibi eğik çizgili başlıklar sadeleşince tekil parça (`modal`) `supplemental-glossary.ts` içinde eksik kaldı; (5) kart çıkarıldığında `bundle.counts` ve `LEXICON_DATA_REV` güncellenmezse eski Cache API/SW paketi tarayıcıda bayat kalır.
- **Kök Neden:** 32.600+ cümlelik korpus üzerinde bağlamdan bağımsız regex uygulamak ve yan alanları (`e.l`, `e.n`, `bundle.counts`, `LEXICON_DATA_REV`, `splitHighlightedExample`, `lookupPhraseChunk`) tek turda birlikte doğrulamamak.
- **Kalıcı Koruma Kuralı:** Sözlükte her toplu düzenleme veya yeni kayıt eklemesi sonrasında: (1) mevcut kart ID'leri kullanıcı ilerlemesini korumak için sabit tutulur, `bundle.counts` + `bundle.total` + `LEXICON_DATA_REV` birlikte güncellenir; (2) `holiday` (resmî/dini/millî bayram) ile `vacation` (seyahat/dinlenme tatili) ayrımı korunur; (3) tüm EN/TR para birimi (`dollar` ↔ `dolar`), şehir (`Chicago/Boston/Seattle`), `a/an` grameri, `k === "q"` soru işareti, `warn`/`sense` `l` & `n` doluluğu ve `splitHighlightedExample` %100 vurgu kapsama oranı doğrulanır; (4) `tests/ingilizce/us-english-corpus.test.ts` ve tüm `tests/ingilizce/engine.test.ts` (Stage 4 Global QA dâhil) sıfır hata ile geçmeden işlem kapatılmaz.
- **Regresyon & Doğrulama:** `tests/ingilizce/us-english-corpus.test.ts` (5 test) + `tests/ingilizce/engine.test.ts` (tüm A1–C2/PV/GK/ED vurgu, soru, Piper nokta ve Global QA testleri).

### H-17: Yeniden Adlandırılan Başlıklarda Bayat A–Z `item.s` Harfi, Notlarda İngiliz RP IPA, Totoloji ve Çok Kelimeli Bileşen Eksikliği (`T-12`)
- **Ne Oldu?** `T-12` 3 kör yeniden denetim turunda şu 5 ince hata sınıfı yakalandı: (1) `T-11`'de yeniden adlandırılan 15 US kartının (`movie theater`, `cell phone`, `parking lot`, `eggplant`, `trash can`, `gas station` vb.) A–Z bölüm harfi (`item.s`) eski BK baş harfinde (`C`, `M`, `A`, `D`, `P`) kalmıştı; (2) 47 karttaki 51 Türkçe telaffuz notunda İngiliz RP IPA (`/əʊ/`, `/ɒ/`, `/ɪə/`, `/ʊə/`) kalmıştı; (3) `whiskey` ve `underground` gibi toplu düzeltilmiş cümlelerde totoloji (`spell whiskey ... write whiskey`) veya coğrafi tutarsızlık (`Chicago Underground`) sızmıştı; (4) `B1-1118`, `C1-0356`, `C2-0654`, `B2-0495`, `ED-330` ve eski gramer dosyalarında `off/onto the pitch`, `wing mirror`, `secondhand caravan`, `optician's`, `avoid queues` gibi ince BK kalıpları kalmıştı; (5) yeni eklenen `pickup truck` kartının tekil `pickup` bileşeni `supplemental-glossary.ts` içinde olmadığı için Stage 4 Global QA'yı tetikledi.
- **Kök Neden:** Başlık yeniden adlandırmasında `item.s` güncellemesinin otomatikleştirilmemesi, fonetik IPA notlarının yalnızca İngilizce alan taramasından kaçması ve çok kelimeli yeni kartların bileşen sözlük kontrolünün ekleme anında çalıştırılmaması.
- **Kalıcı Koruma Kuralı:** (1) A1–C2'de her kartın `item.s` değeri daima `item.w` ilk alfabetik harfiyle birebir eşleşir; (2) CEFR seviye düzeltmelerinde mevcut `item.id` asla değiştirilmez (yalnızca `item.t` güncellenir); (3) Türkçe telaffuz notlarında yalnızca Genel Amerikan (US) IPA kullanılır (`/oʊ/`, `/ɑː/`, `/ɪr/`, `/ʊr/`); (4) yeni eklenen çok kelimeli US kartlarının her bileşeni `supplemental-glossary.ts` veya ana sözlükte karşılık bulur; (5) fiziksel sıraya girme (`line up / wait in line`) ile dijital/yazılım kuyruğu (`print queue / streaming queue`) bağlamı ayrılır.
- **Regresyon & Doğrulama:** `tests/ingilizce/us-english-corpus.test.ts` (A–Z `item.s` eşitliği + ince BK + RP IPA + fiziksel kuyruk + totoloji koruması) + `tests/ingilizce/engine.test.ts` (Stage 4 Global QA `32.959` cümle).

### H-18: Giriş Ekranında Ağır Başlangıç Yüklemesi, Dönen Vektör `<svg>` / `ctx.shadowBlur` / `mix-blend-overlay` ve Karşılama Sırasında `postMessage` Donması (`T-16`)
- **Ne Oldu?** Giriş ekranı masaüstünde bile `32.4 FPS` (`maxDt: 1.566 ms`, `readyMs: 4.809 ms`, `9` uzun görev) ve 6× CPU mobilde `17.9 FPS` (`readyMs: 15.994 ms`, `38` uzun görev / `5.442 ms`) ile belirgin biçimde kasıyordu; ayrıca üst üste binen yarı saydam SVG plakaları çapraz tel kafes çizgileri oluşturuyordu.
- **Kök Neden:** (1) `english-app.tsx` ~2,5 MB çalışma alanı, gramer, sözlük arama ve ses kodunu daha giriş ekranı boyanmadan senkron import edip mount ediyordu; (2) `1140×1140` dönen canlı `<svg>` (26 yarı saydam `<rect>`) ve 3D kartlardaki `mix-blend-overlay` her karede GPU overdraw ve offscreen readback üretiyordu; (3) Canvas'ta `ctx.shadowBlur` kullanımı yazılım/mobil CPU'da 13 plaka için `132–741 ms` Gaussian bulanıklaştırma yakıyordu; (4) `lexicon.worker.ts` 9.528 nesnelik sözlüğü karşılama animasyonunun ortasında `postMessage` ile ana iş parçacığına aktararak `53–382 ms` yapısal klonlama duraklaması yaratıyordu; (5) `ShopifyPortalTransition` `Başla` tıklamasında senkron WebGL GLSL gölgelendirici derlemesi tetikliyordu; (6) otomatik önizlemede çakışan `setTimeout(2500)` + `setInterval(4000)` 2. kartı erken fırlatıyordu.
- **Kalıcı Koruma Kuralı:** (1) `english-app.tsx` yalnızca hafif açılış kabuğunu yükler; `english-workspace.tsx` tembel (`React.lazy`) kalır ve `entryPhase === "welcome"` boyunca asla mount edilmez. (2) `lexicon.worker.ts` 7,9 MB sözlüğü t=0'da arka planda indirip ayrıştırır ama `postMessage({ type: "bundle" })` aktarımını `signalLexiconAppEntered()` çağrısına kadar Worker RAM'inde tutar. (3) `ObsidianSpiralStage` dönen canlı `<svg>` ve `ctx.shadowBlur` kullanmaz; 2 katmanlı katı opak CNC obsidyen `<canvas>` diski 3 geçişli sıfır-bulanıklık temas gölgesiyle `< 2 ms`'de bir kez boyanır. (4) 3D dönen kartlarda `mix-blend-overlay` kullanılmaz; sürükleme ve otomatik önizleme tek `useMotionValue` (`dragX`) zinciriyle 0 re-render çalışır ve tek zincirli `setTimeout` döngüsü kullanır. (5) `ShopifyPortalTransition` senkron WebGL derlemesi olmadan hafif 3 geçişli Canvas2D organik yırtılma kullanır; `main.tsx` PWA SW kaydını `requestIdleCallback` ile 1. perde sonrasına erteler.
- **Regresyon & Doğrulama:** `tests/ingilizce/engine.test.ts` (`computeWelcomeSpiralCanvasSize`, `splitWelcomeSpiralLayers`, `computeWelcomeDragPhysics`) + canlı Chromium profilinde `svgRects === 0`, `canvases === 3`, `blurs === 0`, `overflowX === false`, 2. perdede 0 uzun görev ve `Başla` → `Anasayfa` `< 400 ms` geçiş doğrulanır.

### H-19: Paylaşılan `dragX` + Motion `drag="x" dragConstraints` Geri-Yay Sızıntısı (Yeni Kartın Soldan Uçup Gelmesi) ve Arka Spiral Sıçraması (`T-17`)
- **Ne Oldu?** Giriş ekranında öndeki kart sağa veya sola atıldığında arkadan gelmesi gereken yeni kart merkezden pürüzsüz yükselmek yerine **soldan yatay olarak kayıp geliyordu**; ayrıca kart bırakılıp `dragX` sıfırlandığında arkadaki gri obsidyen spiral anlık `0°`'a geri sıçrıyor ve `.welcome-hero-breathe` sınıfı sürükleme sırasında eklenip çıkarıldığından kart dikey zıplama yapıyordu.
- **Kök Neden:** Framer Motion'ın `drag="x" dragConstraints={{ left: 0, right: 0 }}` mekanizması, `onDragEnd` tetiklendikten *sonra* dahili `PanSession` elastik geri-dönüş yayını bağlı `dragX` MotionValue'su üzerinde eski kartın bırakma hızıyla başlatır. `key={frontCard.id}` değişip yeni kart aynı `dragX`'e bağlandığında bu artık yatay yay yeni kartı soldan merkeze savurur. Aynı anda `dragX.set(0)` çağrısı, `dragX`'e bağlı spiral torkunu ivmesiz sıfırlayarak arka halkayı geri fırlatır.
- **Kalıcı Koruma Kuralı:** (1) `WelcomeStackReveal` asla Motion `drag="x" dragConstraints` kullanmaz; yatay sürükleme doğrudan `dragX` süren yerel Pointer Events (`onPointerDown`/`Move`/`Up`/`Cancel` + mobil Safari kaçık dokunuşları için `window` `pointerup`/`pointercancel` güvenlik ağı, `pointermove` içinde 0 React `setState`) ile yönetilir ve commit anında `dragX.stop(); dragX.set(0)` yapılır. (2) Arkadaki sıradaki kart her an `x: 0, opacity: 1` konumunda kalıp `nextDimOpacity` (`0.36 → 0.06`) ile açılır; commit anında `deckState = { headIndex, promo }` atomik güncellenir ve yeni ön kart `computeWelcomePromotionStart(dragXAtCommit, settledY)` başlangıcından `x: 0` sabitinde kritik sönümlü `STACK_PROMOTE_SPRING` (`stiffness: 248, damping: 29`) ile tam merkezden yükselir. (3) `dragX` sıfırlanmadan önce anlık tork açısı `spiralImpulse` MotionValue'suna aktarılıp `velocity: direction * 24` ile yumuşakça sıfırlanır; 3 ön-boyalı obsidyen `<canvas>` halkası (`outer`/`mid`/`inner`) kesintisiz ters-faz GPU salınımı yapar ve `.welcome-hero-breathe` sınıfı sürükleme sırasında asla sökülmez.
- **Regresyon & Doğrulama:** `tests/ingilizce/engine.test.ts` (`splitWelcomeSpiralThreeRings`, 3 halkalı `computeWelcomeSpiralCanvasSize`, `computeWelcomePromotionStart` `x === 0` sürekliliği) + canlı Chromium kare-kare doğrulamasında hem sağa hem sola sürüklemede yeni kart merkez sapması `0.00 px` (`outerCx === 720` / `195`, sabit `innerCx`) ve 3 halkanın (`data-spiral-ring="outer|mid|inner"`) aktif ters faz açıları doğrulanır.


