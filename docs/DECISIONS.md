# Mimari Karar Kayıtları (`docs/DECISIONS.md`)

> **AMAÇ:** Projede alınan kalıcı teknik, görsel ve mimari kararların gerekçelerini ve elenen alternatifleri kaydeder; sonraki oturumlarda aynı tartışmaların tekrarlanmasını veya eski yanlış çözümlere dönülmesini önler.

---

## ADR-01: %100 Çevrimdışı Yerel Ses ve Konuşma Mimarisi (Piper VITS + Whisper ONNX)
- **Karar:** Tüm TTS seslendirmesi tarayıcı içi Piper VITS ONNX/WASM (`local-neural`, OPFS depolamalı 6 EN + 3 TR ses, `/public/voice-samples/*.mp3` önizlemeli) + `speechSynthesis` (`browser`) ile; konuşma analizi ise `whisper-stt.worker.ts` (Whisper Tiny/Base ONNX Web Worker + Needleman-Wunsch hizalama) ile tamamen çevrimdışı yapılır.
- **Gerekçe:** Sıfır API maliyeti, sıfır kota sınırı, internetsiz eksiksiz kullanım ve doğal öğretmen telaffuzu (VITS `length_scale` yavaşlatma ve fonemleştirme sonrası entonasyon kontrolü).
- **Elenen Alternatifler:** Google Cloud TTS, Gemini TTS (`/api/tts`) ve bulut STT servisleri (kullanıcı tarafından kesin olarak reddedildi ve kaldırıldı).

## ADR-02: Ağır Sözlük Ayrıştırma ve İndekslemenin Web Worker'a Taşınması (`lexicon.worker.ts`)
- **Karar:** 7,9 MB `/public/data/ingilizce-lexicon.v1.json` dosyasının Cache API okuması, `JSON.parse` işlemi, 9.452 kayıtlık NFD arama dizini ve `WordNetworkCoreIndex` (`buildFamilyGraph`) derlemesi tamamen `src/lib/ingilizce/lexicon.worker.ts` içinde çalıştırılır; ana iş parçacığına kompakt tamsayı/dizi formatında aktarılıp ~14 ms'de hidrate edilir.
- **Gerekçe:** Mobilde (4×–6× CPU) ana iş parçacığında `JSON.parse` (~360 ms), NFD indeksleme (~1.468 ms) ve `buildCoreIndex` (~650 ms) ağır donmalara yol açıyordu.
- **Elenen Alternatifler:** Ana iş parçacığında `scheduleSearchIndexWarmup` toplu dilimleme (20 sn boyunca kaydırmayı takıltıyordu) ve ilk kart açılışında senkron indeks inşası (1.550 ms donma yaratıyordu).

## ADR-03: Mobil 60 FPS GPU Bütçesi (0 `backdrop-blur`, Dış `popLayout` Yok, Sıfır 60Hz `setState`)
- **Karar:** Mobilde (`< md`) tüm `backdrop-blur` sınıfları kaldırılıp yalnızca masaüstüne (`md:backdrop-blur-*`) sınırlandı; dış ekran geçiş `<AnimatePresence>` kapsayıcısından `mode="popLayout"` kaldırıldı (ekranlar `absolute inset-0`); `WordList` sanallaştırıcısı `VirtualizedWordRows` (`memo`) bileşenine izole edildi; `SwipeableWordRow` `touchmove` içinde doğrudan DOM `transform` günceller; `ShopifyPortalTransition` önceden hesaplanmış `Float32Array` tabloları kullanır.
- **Gerekçe:** Animasyonları ve görsel kaliteyi bozmadan mobil GPU geri okumasını, tam DOM FLIP ölçümlerini ve 60–120 Hz React yeniden çizimlerini ortadan kaldırmak.
- **Elenen Alternatifler:** Mobilde animasyonları kapatmak (kullanıcı kesinlikle reddetti) veya tüm yüzeylerde `backdrop-blur` bırakmak (canlı mobilde 2 FPS'ye düşüyordu).

## ADR-04: Açılışta Sıfır Mikrofon İstemi (`requestFramePermissions: []`)
- **Karar:** `metadata.json` içindeki `requestFramePermissions` boş `[]` tutulur; mikrofon erişimi yalnızca kullanıcı kayıt düğmesine bastığında istenir.
- **Gerekçe:** Sayfa açılışında (özellikle AI Studio iframe ortamında) beliren istenmeyen mikrofon izin penceresini kökünden engellemek.
- **Elenen Alternatifler:** Açılışta izin ön kontrolü veya `metadata.json` içinde `microphone` beyanı.

## ADR-05: `/piper-wasm/*` ve `/voice-samples/*` İçin Açık MIME + Düz 404 İzolasyonu
- **Karar:** `server.ts` bu iki yol için açık `Content-Type` başlıkları ve eksik dosyada düz `404` döner; `vite.config.ts` Workbox `navigateFallbackDenylist` bu yolları SPA `index.html` düşüşünden hariç tutar.
- **Gerekçe:** Eksik WASM/ses dosyası için `index.html` dönülmesinin PWA önbelleğini zehirlemesini önlemek.
- **Elenen Alternatifler:** Tüm yolları tek SPA fallback'e bırakmak.

## ADR-06: Mimari Porselen & Obsidyen Tasarım Sistemi ve 0 `<select>` Kuralı
- **Karar:** Açık temada `#f7f7f5` / `#ffffff` / `#111315`, koyu temada `#09090b` / `#121215` / `#f4f4f6`, ilerleme `#0f766e` teal ve tekrar `#be123c` gül paleti benimsendi; tüm doğal tarayıcı `<select>` elemanları yatay dokunmatik çipler, `SectionPickerSheet` ve `VoiceManager` ile değiştirildi; arama kutuları `type="text" role="searchbox"` olarak standartlaştırıldı.
- **Gerekçe:** Giriş 3D metalik sahnesiyle tam görsel bütünlük, mobilde doğal uygulama hissiyatı ve çift `×` / tutarsız tarayıcı açılır liste sorunlarının giderilmesi.
- **Elenen Alternatifler:** Eski sarı-bej/turuncu palet ve doğal `<select>` / `type="search"` kontrolleri.

## ADR-07: Dondurulmuş Deste Konumlu Kelime Ağı ve Geniş Portal Blok Röntgeni
- **Karar:** Çalışma ekranında Kelime Ağı keşfine çıkıldığında aktif deste konumu (`queueIndex`, `deckCursor`, `undoStack`, açık/kapalı hâl) dondurulur; Blok Röntgeni `document.body` portalında geniş modal/alt çekmece ve sade Türkçe sorularla açılır.
- **Gerekçe:** Kullanıcının derin keşif yaptıktan sonra tam kaldığı karta kayıpsız dönmesi ve yeni öğrenenlerin akademik jargonla boğulmaması.
- **Elenen Alternatifler:** Kart içine sıkışık dar röntgen görünümü ve keşif sırasında ana desteyi ilerleten akış.

## ADR-08: `Dinle ve Anla` Kontrol Ergonomisi
- **Karar:** "Dinleme odağı" düğmesi kaldırıldı; yerine tek tıkla komple metni gösterme, her cümleyi ayrı ayrı tekrar dinleme ve hızlı ses/motor değiştirme kısayolu konuldu.
- **Gerekçe:** Kullanıcının TTS aksanı veya belirli bir cümleyi kaçırması durumunda doğrudan o cümleye veya farklı sese anında geçebilmesi.
- **Elenen Alternatifler:** Yalnızca tüm parçayı baştan çalan tek buton ve metni gizleyen "Dinleme odağı" katmanı.

## ADR-09: Kalıcı "İkinci Beyin" Markdown İşletim Sistemi (`T-01`)
- **Karar:** `AGENTS.md`, `MASTER.md`, `ISTEMEDIKLERIM.md`, `docs/brain/` (6 çekirdek dosya), `docs/STATUS.md`, `docs/DECISIONS.md` ve `DEGISIKLIK_KAYDI.md` yapısı tek doğruluk kaynağı olarak benimsendi.
- **Gerekçe:** Uzun dönemli geliştirmede bağlam sıkıştırması, oturum/model değişiminde sıfır hafıza kaybı ve otonom `"Devam"` protokolü.
- **Elenen Alternatifler:** Yalnızca sohbet geçmişine veya tek uzun kronolojik günlüğe güvenmek.

## ADR-10: 3 Bölgeli Mimari `Anasayfa` Merkezi ve Tek Dokunuşla Alt Sekme Yönlendirmesi (`T-03`)
- **Karar:** Giriş sonrası varsayılan ekran (`homeMode === "cards"`) `HomeHubView` + saf veri modülü `home-hub.ts` ile 3 net bölgeye ayrıldı: (1) Odak devam kartı + eşit yükseklikli `MasteryDial`, (2) 6 çalışma alanına doğrudan alt sekme geçişi (`GrammarRoadmapScreen` `workspaceSyncKey` + `EnglishApp` seviyesine taşınmış `audioSubTab`), (3) Birleşik kart anatomili tüm 10 deste (`A1`–`C2` 2×3/3×2 matrisi + `PV`/`GK`/`ED`/`Bilmediklerim` 2×2/4×1 ızgarası). Üst ve alt gezinmedeki ilk sekme `Anasayfa` (`LayoutGrid`) olarak adlandırılırken mevcut test seçicileri (`home-mode-cards`, `deck-row-*`, `mobile-tab-cards`) korundu.
- **Gerekçe:** Uygulamanın tüm özelliklerini ve destelerini gereksiz açıklama, kart içi kart veya çoklu sekme sürtünmesi olmadan tek ekranda, 60 FPS ve mobilde 0 `backdrop-blur` disiplinini koruyarak sunmak.
- **Elenen Alternatifler:** Eski yalnızca kart destesi listesi (diğer modülleri sekmelerin arkasına gizliyordu) ve uzun açıklayıcı tanıtım kartları (acemice metin kalabalığı yaratıyordu).

## ADR-11: Cümle Aralık Sürükleme Hakemliği ve Sözlük Dışı Akıllı `CustomWeakWord` Kartları (`T-04`)
- **Karar:** (1) `SentenceCarousel` üzerinde `dragListener={false}` + `useDragControls()` kullanılır ve yatay slayt sürükleme yalnızca `shouldStartSlideDragFromTarget` (`sentence-drag-arbitration.ts`) cümle metni ve kelime tokenı dışındaki boş alanı onayladığında başlar; dokunmatikte `classifyTouchDragIntent` yatay aralık seçimini dikey kaydırmadan ayırır. (2) Kelime pop-up'ındaki `Bilmediklerime ekle` düğmesi `evaluateLookupWeakEligibility` ile yönetilir: 9.452 ana sözlükteki kelimeler doğrudan kendi `card.id` kimliğiyle `WEAK` destesine girer; ana sözlükte bulunmayan ancak gerçek öğrenilebilir içerik kelimeleri (`acclaim`, `tragicomedy` vb.) hafif kalıcı `CustomWeakWord` (`id: "custom:<lemma>"`) kaydıyla ve karşılaşıldığı çift dilli cümleyle birlikte yalnızca `Bilmediklerim` (`WEAK`) destesinde ve `Duy ve Seç → Bilmediklerim` kuyruğunda görünür; özel isim/şehir/milliyet/gün/ay, temel işlev kelimeleri/kısaltmalar/sayılar, aralık seçimleri ve aktif kart elenir.
- **Gerekçe:** React 19 sentetik `stopPropagation()`'ı Motion'ın yerel DOM `pointerdown` dinleyicisini durduramadığı için kök mimari çözüm gerekti; sözlük dışı gerçek kelimeleri ayrı bir "özel deste" kalabalığı yaratmadan ve 9.452 CEFR deste sayılarını bozmadan `Bilmediklerim` hazinesine katmak en sade ve pedagojik olarak en doğru mimaridir.
- **Elenen Alternatifler:** Tüm cümle kelimelerini (şehirler/işlev kelimeleri dâhil) körlemesine eklemek (deste kirliliği), sözlük dışı kelimeleri tamamen yoksaymak (`acclaim`/`tragicomedy` kaybı) veya ana 9.452 JSON paketini kırılgan biçimde yeniden numaralandırmak.

## ADR-12: `Dinle ve Anla` 3. Okuma Modu — Çift Motorlu Doğal Mikro-Nefes (`Nefesli`, `T-05`)
- **Karar:** `SpeakOptions` ve `LISTENING_PLAYBACK_MODES` içine `delivery: "articulated"` (`Nefesli`) eklendi; hem Piper VITS hem Cihaz Sesi üzerinde %100 çevrimdışı çalışır. *(Doğal anlam öbekleriyle genişletildi — bkz. ADR-13.)*
- **Gerekçe:** Kelimeleri tek tek ayrı sentezlemek veya her kelimeden sonra nokta/virgül koymak robotik, düşen tonlamalı ve yapay bir okuma yaratır; oysa bütün cümle entonasyonunu koruyarak mikro-nefes eklemek hem doğal hem seçilebilir bir öğretmen temposu sunar.
- **Elenen Alternatifler:** Her kelimeyi ayrı `speakText` çağrısıyla kesik okumak (robotik düşen tonlama ve yüksek motor gecikmesi) veya yalnızca `0.60×` daha yavaş sürekli hız eklemek (kelimeleri sürükleyip hâlâ birbirine karıştırıyordu).

## ADR-13: Ana Dili İngilizce Anlam ve Nefes Öbekleri (`Thought Groups`) Standardı (`T-06`)
- **Karar:** `ListeningSentence` arayüzüne zorunlu `breathGroups: readonly string[]` alanı eklendi ve `lc-01`–`lc-20` içindeki tüm 60 cümle (ileride eklenecek `lc-21+` parçaları dâhil) tek tek ana dili İngilizce **Thought Groups (Rhythm Groups)** standardına göre elle öbeklendi. `LISTENING_PLAYBACK_MODES` içindeki `articulated` modu `rate = 0.85`, `betweenSentencePauseMs = 460` olarak kalibre edildi. Hem Piper VITS (`local-neural-tts.ts` tek bütün geçiş + `formatThoughtGroupsForSpeech` + `applyThoughtGroupPhonemeBreaths`) hem Cihaz Sesi (`prepareBrowserSpeech` + `formatThoughtGroupsForSpeech`) öbek içindeki kelimeleri doğal akışta koruyup yalnızca öbek sınırlarında düşmeyen devam tonlamalı hafif nefes verir. Ses önbellek anahtarı (`buildClientCacheKey`) `::darticulated-v2::tg<öbek-imzası>` ile sürümlendi; `Metni gör` çekmecesi `Tane tane` modda zarif `/` ayraçlarıyla nefes öbeklerini görselleştirir.
- **Gerekçe:** Kelime bazlı sezgisel boşluklar yerine dilbilimsel Thought Groups kullanmak, İngilizce eşdizimleri (collocations), phrasal verb'leri ve edat öbeklerini bütün tutar; konuşmacının gerçek doğal ritmini korurken öğrenenin cümleyi zahmetsizce yakalamasını sağlar. Tek geçişli bütün cümle sentezlemesi, her öbeğin sonunda yapay düşen nokta tonlaması oluşmasını engeller.
- **Elenen Alternatifler:** Her Thought Group'u ayrı ayrı sentezleyip PCM birleştirmek (her parça sonunda düşen bitiş tonlaması ve yapay kesiklik yaratır) veya 60 cümleyi kaba otomatik kural tabanlı bölmeye bırakmak (ince anlam/vurgu öbeklerini tutturamaz).

## ADR-14: İlk Bakışta Sade Odaklı Ekran, Tek Tuşlu Hız Döngüsü (`Tane tane`) ve `⋯` Seçenekler Menüsü (`T-07`)
- **Karar:** `Dinle ve Anla` ekranında 3. okuma modunun adı **`Tane tane`** olarak güncellendi ve 3'lü hız çubuğu tek bir döngü düğmesiyle (`getNextListeningPlaybackSpeed`: `Normal 1.0×` → `Yavaş 0.78×` → `Tane tane` → `Normal 1.0×`) değiştirildi. Mobildeki tekrarlayan dış `İngilizce`+tema başlığı ve `Kelime Tanıma | Dinle ve Anla` üst çubuğu `Dinle ve Anla` odaklı görünümünde gizlendi; yerine tek satırlık `←` Geri · `Dinle ve Anla` · `⋯` (üç nokta) üst şeridi ve kompakt yatay oynatıcı kartı konuldu. Seviye filtresi (`Tümü / A2 / B1 / B2 / C1`), `X/Y kavrandı` ilerleme özeti, konuşan ses/aksan/motor seçici, `Kelime Tanıma`'ya geçiş ve tema değiştirme `document.body` portalı üzerinde **0 `backdrop-blur`** (`bg-black/55` + opak `bg-card`) kullanan `⋯` Seçenekler alt çekmecesi/penceresine taşındı.
- **Gerekçe:** Mobilde (~390×700 px) üst üste binen marka başlığı, mod seçici, seviye filtresi, ilerleme satırı ve uzun ses kartı ~620 px yer yiyerek kavrama sorusunu ve A/B/C şıklarını tamamen ekran dışına itiyordu. Yeni düzenle soru + A/B/C şıkları en kısa telefonlarda bile kaydırmasız ilk ekranda görünür ve uygulamayı ilk kez açan kullanıcı kafa karışıklığı yaşamaz.
- **Elenen Alternatifler:** Tüm filtre, istatistik ve ses kontrollerini sürekli ekran tepesinde açık bırakmak (ilk ekranı boğar) veya bu özellikleri tamamen silmek (ileri kullanıcıların seviye/ses değiştirme gücünü kaybettirir).

## ADR-15: Keep-Alive 4 Sekme Sahnesi, Tek Örnekli Push/Pop Alt Ekranlar ve Saf GPU WAAPI Geçiş Motoru (`T-08`)
- **Karar:** Tüm ana sekmeler (`Anasayfa`, `Gramer`, `Duy ve Seç`, `Sözlük`) `navigation-motion.ts` + `navigation-stage.tsx` (`KeepAliveTabLayer`) üzerinde canlı tutulur; basılan sekmenin yönüne göre saf GPU Web Animations API (`translate3d + opacity`, sabit `contain: "strict"`, pasif katmanlarda `visibility: hidden` + `inert`, koşulsuz `anim.cancel()` + `el.getAnimations()` temizliği) ile kayar. Alt ekranlar (`StudyScreen`, `AudioQuizScreen`, `GrammarLessonScreen`) tek canlı `DrilldownOverlayLayer` (`key=overlay-${instanceId}`) ve `phase`/`transitionId`'den bağımsız `useMemo` ile geri çıkışta (`pop-exit`) yeniden mount edilmeden kayar. `EnglishApp` `navStateRef` ile sabit callback kimliği sağlar; `SettingsSheet` hafif CSS GPU kabuğu + `memo` içerik (`activatedNonce`/`resetNonce` gecikmeli istatistik yenileme, `document.body` portallı `<SectionPickerSheet>`) olarak ayrıştırıldı; mobil alt çubuk ve sekmelerde Framer Motion `layoutId` FLIP yerine saf CSS `translate3d` göstergesi benimsendi.
- **Gerekçe:** Canlı sitede (`muhendislik-site.vercel.app/ingilizce`) her sekme değişiminde tüm ekranların yeniden mount olması, `layoutId` FLIP ölçümleri ve `pop-exit` remount'u mobilde 150–755 ms donmalar üretiyordu. Yeni mimariyle 6× mobil CPU'da JS tıklama→commit süresi `0.3–5.0 ms` aralığına, uzun görev süresi `Home→Gram`da `-77%`, `Pop Study→Home`da `-82%` düştü; tüm animasyonlar korunup birbirine uyumlu hâle getirildi.
- **Elenen Alternatifler:** Geçiş animasyonlarını tamamen kaldırmak (kullanıcı ve `ISTEMEDIKLERIM.md` tarafından kesin olarak reddedildi) veya Framer Motion `<AnimatePresence>` + tam unmount/remount yapısını yamalamak (DOM kurulumu ve `layoutId` FLIP maliyetini kökten çözmez).

## ADR-16: Tam Amerikan İngilizcesi (US English) Sözlük, CEFR Doğrulaması ve Fonetik Standardı (`T-11`–`T-12`)
- **Karar:** Uygulamadaki tüm öğretim içeriği (`public/data/ingilizce-lexicon.v1.json` **9.528 kart / 32.959 cümle**, gramer üniteleri, Ustalık Atölyesi, 5 İnteraktif Laboratuvar, `Dinle ve Anla`, çok kelimeli kalıplar, tamamlayıcı sözlük ve karşılama kartları) kalıcı olarak **%100 Amerikan İngilizcesi (US English)** standardına alındı (`LEXICON_DATA_REV = "2026-12-16-us-english-v2"`). Saf BK/mükerrer/çöp 44 kart kaldırıldı, US karşılığı olmayan BK kartları yerinde US karşılıklarına dönüştürülüp A–Z `item.s` harfleri senkronlandı, 165 belirgin CEFR A1–C2 seviye kayması **kullanıcı ilerleme anahtarlarını bozmamak için mevcut `item.id` sabit tutularak** düzeltildi, 120 temel günlük US kelimesi eklendi, Türkçe telaffuz notlarındaki 51 İngiliz RP IPA'sı Genel Amerikan IPA'sına çevrildi ve `tests/ingilizce/us-english-corpus.test.ts` kalıcı otomatik kapısı eklendi.
- **Gerekçe:** Kullanıcının doğrudan Amerika'da günlük hayatta kullanılan doğal İngilizceyi, doğru CEFR seviyesinde ve tutarlı Genel Amerikan fonetiğiyle öğrenmesi; İngiltere'ye özgü kelime/yazım/deyim/karşılaştırma notlarının bilişsel gürültüsünü sıfırlamak. İsteğe bağlı UK TTS sesleri (varsayılan yine `en-US`) ve arama/hizalama motorlarındaki pasif arka plan esnekliği korunarak mevcut kullanıcı deneyimi bozulmadı.
- **Elenen Alternatifler:** Her kartta `UK/US` çift başlık ve kıyaslama notu tutmak (kalabalık ve gereksiz bilişsel yük) veya CEFR/US yeniden sınıflandırmasında kart ID'lerini baştan numaralandırmak (mevcut kullanıcıların kayıtlı kart ilerlemesini bozardı).
