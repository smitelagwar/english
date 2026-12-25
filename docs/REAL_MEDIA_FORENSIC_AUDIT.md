# Gerçek Medya (Real Media) — Tam Adli Hata Denetim Raporu (1. + 2. Tur 360° Master Dossier)

> **Denetim Tarihi:** 2026-12-24 (`T-40` 1. Tur + `T-41` 2. Tur Ultra-Derin 360° Yeniden Denetim)  
> **Kapsam (Tam Yığın):**  
> - **Veri:** `public/data/real-media/clips/*.json` (`60` klip, `3.831` konuşma segmenti, `29.276` kelime, `152` sahne ipucu)  
> - **Kod (%100 Satır Satır Okundu):** `youtube-audio-player.ts` (541 satır), `real-media-loader.ts` (142 satır), `real-media-engine.ts` (1.591 satır), `real-media-types.ts` (206 satır), `real-media-clips.ts` (9 satır), `real-media-meta.ts` (70 satır), `real-media-catalog.ts` (60 klip meta + `keyExpressions` + `summaryTr`), `real-media-fullscreen-overlays.tsx` (872 satır), `real-media-studio-view.tsx` (4.896 satır), `word-lookup.ts`, `supplemental-glossary.ts`, `vite.config.ts`  
> - **Canlı Doğrulama:** `60/60` YouTube `oEmbed` + küçük resim (`hqdefault.jpg`) canlı erişim testi ve gerçek Headless Chromium (`1440×900` Masaüstü + Tam Ekran + `390×844` Mobil) denetimi  
> **Kural (Sıfır Halüsinasyon):** Tüm bulgular diskteki gerçek kaynak kodun/JSON'ların satır satır okunması, otomatik tarama betikleri ve canlı Chromium ekran görüntüleriyle doğrulanmıştır. YouTube oynatıcısı konteyner ağ/bot kısıtı nedeniyle canlı ses çalamadığından ses teyidi gereken geniş zaman boşlukları ayrıca **"Doğrulanmamış Ses/Boşluk Kontrolü"** olarak ayrılmıştır.  
> **Durum:** **TAMAMLANDI (`T-42`, 2026-12-24).** Bölüm 5'teki 5 fazlı sıfır-açık düzeltme planının tamamı (`BUG #0`–`BUG #29` — 30/30 sistemik hata sınıfı) uygulandı: önbellek (`StaleWhileRevalidate` + `?v=2026-12-24-r3`), saat/motor/oynatıcı/UI kod düzeltmeleri, 60/60 klip JSON temizliği (`3.832` segment, `28.473` kelime, `143` sahne ipucu, `0` boş konuşmacı, `0` çakışan/ALL-CAPS/hayali cue, `0` PG küfür, `60/60` duraklamalı `wordTimings`, `minTailPad = 0.58s`), katalog (`3` düzeltilen özet + `240/240` birebir `keyExpressions`), ek sözlük (`44` Whisper çöpü temizlendi + `40` yeni gerçek kelime → `%100` / `0` eksik kelime) ve kalıcı regresyon testleri (**`163/163` geçti**, `tsc --noEmit` + `vite build` temiz, canlı Chromium `1440×900` + `390×844` + Tam Ekran doğrulandı). Yalnızca konteyner ağ/GPU kısıtı nedeniyle canlı YouTube ses akışı gerçek kullanıcı cihazı dışında doğrudan dinlenememiştir.

---

## 1. Yönetici Özeti ve Ekran Görüntüsünün Kök Nedeni

Kullanıcının paylaştığı ekran görüntüsü (`rm-ani-06` — *Puss in Boots: The Last Wish*, `0:20`, `3/26`) iki katmanlı bir sorunu aynı anda ortaya çıkardı:

1. **P0 Sistemik Önbellek Zehirlenmesi (`BUG #0`):** Ekran görüntüsünde klip `3/26` segment sayacıyla, konuşmacı etiketsiz, sahne ipuçsuz, `"He's here for"` (eksik `"me"`) ve `"SONRAKİ Enjoyed the chase cut-o But I think we've reached the end now you and I"` bozuk metniyle görünüyor. Oysa diskteki güncel `rm-ani-06.json` dosyası `22` segmentli ve konuşmacı etiketlidir. Sebep: `vite.config.ts:81-93` klip JSON'larını Workbox **`CacheFirst`** (`ingilizce-real-media-clips-v1`, 365 gün) stratejisiyle önbelleğe alıyor ve `src/lib/ingilizce/real-media-loader.ts:41` dosyaları **sürüm sorgusu (`?v=...`) olmadan** `/data/real-media/clips/${clipId}.json` adresinden istiyor. Bu yüzden geri dönen kullanıcılar (ve ekran görüntüsü) eski bozuk JSON sürümünde kilitli kalıyor!
2. **Gerçek Disk Hatası (Güncel `rm-ani-06.json` içinde bile):** Diskteki güncel `rm-ani-06.json` dosyasında `s3 [14.22–15.24]` hâlâ `"He's here for..."` olarak bölünmüş ve Türkçe çevirisi **`"Buraya onun için geldi..."`** ("for him") şeklinde **yanlış** yazılmış — oysa `5.3s` sonraki `s4 [20.5–21.48]` `"me."` (`"benim için."`) diyerek kendi çevirisiyle çelişiyor.

### Genel Doğrulanmış İstatistikler (1. + 2. Tur Master Envanter — Toplam 30 Sistemik Hata Sınıfı: `BUG #0`–`BUG #29`)

| Metrik | Doğrulanmış Değer | Önem |
|---|---|---|
| Toplam klip / segment / kelime / sahne ipucu | `60` klip / `3.831` segment / `29.276` kelime / `152` cue | Şema bütünlüğü OK (`0` katalog uyumsuzluğu, `0` segment çakışması, `0` `wordTimings` monotonluk hatası, `0` UK English yazımı) |
| YouTube canlı video erişimi (`oEmbed` + `hqdefault.jpg`) | **`60 / 60` (`200 OK`)** ve video başlıkları sahnelerle eşleşiyor | **TEMİZ** |
| Sistemik önbellek, motor, saat, oynatıcı & UI kod hataları | **`17` kod hatası** (`BUG #0`, `BUG #7`–`BUG #22`) | **P0–P2** (Runaway clock, seek sonrası donan `subtitleDisplay`, duraklamada cue+speech üst üste binmesi, erken loop kesimi, stuck teal vurgu vb.) |
| Konuşmacı (`speaker`) etiketi eksik | **`1.640` segment / `17` klip** (`16` klip tamamen boş + `rm-ani-02` `50/73` boş) | **P0 KRİTİK** (`BUG #2`) |
| Çakışan / halüsinasyonlu / ALL-CAPS sahne ipuçları | **`38` çakışan cue (`15` klip)** + **`5` hayali `[Applause]` cue** + `ALL-CAPS` etiketler (`40/152` sorunlu) | **P0 KRİTİK** (`BUG #1`, `BUG #23`) |
| Kapanış cümlesi son hecesi kesilme riski (`tailPad <= 0.14s`) | **`42 / 60` klip** (`hasReachedClipEnd` `clipEndSec - 0.05` + `45ms` avans) | **P0 KRİTİK** (`BUG #24`) |
| Ağır Whisper bozulması, PG küfür, EN≠TR ters anlam & eksik ikonik giriş | **`3` PG küfür** + **yüzlerce Whisper bozulması** + **`6` ciddi EN≠TR sapması** + `rm-mov-06` eksik `"Those aren't mountains..."` girişi + **`98` yetim cümle sonu bölünmesi** + **`54` `?` uyuşmazlığı** | **P0 KRİTİK** (`BUG #3`, `BUG #25`) |
| Katalogda yanlış sahne özeti & sahnede hiç geçmeyen `keyExpressions` | **`3` hatalı `titleTr`/`summaryTr`** (`rm-mov-17`, `rm-mov-04`, `rm-mov-10`) + **`85+` gerçek yetim `keyExpressions`** (`8` klipte `0/4` eşleşme!) + **`8` kelime ortası kesik `searchPreview`** | **P0 KRİTİK** (`BUG #27`) |
| `supplemental-glossary.ts` sahte Whisper kelimesi kirliliği | **`25+` uydurma/yanlış Türkçe tanımlı Whisper çöp kelimesi** (`telenet`, `titers`, `nachty`, `cyrus`, `jew`, `damon`, `duet`, `luxy`, `caramatosu` vb.) | **P0 KRİTİK** (`BUG #28`) |
| `Sözlük Bak` aktif kelime eşleme kopukluğu (`mapSegmentWordIndexToLookupIndex`) | **`195` sayısal `null` dönüşü** + **`3` `a.m.` indeks çakışması** | **P1 YÜKSEK** (`BUG #29`) |
| Ultra-kısa (`< 0.45s`) & aşırı hızlı/yavaş kelime zamanlamaları | **`313` `<0.45s` segment** + **`221` WPS aşırılığı** + **`12` `<40ms` flaş kelime** + **`14` `>2.2s` donuk kelime** + **`56/60` sıfır-duraklamalı `wordTimings`** | **P1 YÜKSEK** (`BUG #4`, `BUG #5`, `BUG #26`) |
| Cümle ortası bölünmeler & kapsamasız boşluklar | **`321` cümle ortası bölünme** + **`184` adet `2.4s–4.5s` sessizlik-düşüş boşluğu** (`50` klip) + **`151` adet `>= 4.5s` boşluk** | **P1–P2 / Ses Kontrolü** (`BUG #6`, `BUG #25`) |

---

## 2. Sistemik Mimari, Önbellek ve Motor Hataları

### `BUG #0` [P0 KRİTİK] — Workbox `CacheFirst` Klip JSON Önbellek Zehirlenmesi
- **Konum:** `vite.config.ts` (`ingilizce-real-media-clips-v1`, `handler: "CacheFirst"`, `maxAgeSeconds: 60 * 60 * 24 * 365`) + `src/lib/ingilizce/real-media-loader.ts:41` (`fetch(\`/data/real-media/clips/${clipId}.json\`)`).
- **Etki:** Klip JSON dosyaları güncellendiğinde Service Worker eski kopyayı 1 yıl boyunca sunmaya devam eder. `real-media-catalog.ts` içindeki `segmentCount` güncel JSON ile değişse bile kullanıcı eski segmentleri ve eski bozuk altyazıları görür.
- **Düzeltme Planı:**
  1. `vite.config.ts` içinde `/\/data\/real-media\/clips\/.*\.json/i` kuralını **`StaleWhileRevalidate`** (veya `NetworkFirst`, 2s timeout + offline cache fallback) yap ve önbellek adını `ingilizce-real-media-clips-v2` olarak yükselt (eski `v1` cache'i temizle).
  2. `real-media-loader.ts` içine `REAL_MEDIA_DATA_REVISION` sabiti (ör. `?v=2026-12-24-r2`) ekle; böylece hem tarayıcı HTTP cache hem SW cache anında tazelensin.

### `BUG #1` [P0 KRİTİK] — Konuşma Üstüne Binen 38 Sahne İpucu (Cue Overlap)
- **Konum:** `src/lib/ingilizce/real-media-engine.ts:1515-1552` (`resolveSubtitleDisplayState`) ve 15 klip JSON dosyası.
- **Etki:** 15 klipteki **38 sahne ipucu** (`rm-ani-01` 3, `rm-ani-07` 7, `rm-ani-08` 4, `rm-ani-09` 2, `rm-mov-20` 2, `rm-movie-sintel` 1, `rm-nws-03` 2, `rm-ser-01` 1, `rm-ser-02` 3, `rm-ser-04` 3, `rm-ser-05` 3, `rm-ser-06` 3, `rm-ser-07` 1, `rm-ser-09` 1, `rm-tlk-01` 2) aktif konuşma segmentleriyle veya birbirleriyle (`rm-ani-01-c10/c11`, `rm-tlk-01-c1/c2`) çakışıyor. Örnekler: `rm-mov-20-c3` `s33 ("Run!")` segmentini, `rm-mov-20-c4` `s37 ("No!")` segmentini, `rm-ser-05-c3` `s113–s116` (4 segmenti), `rm-tlk-01-c2` `s56–s61` (6 segmenti) yutuyor. Ayrıca `resolveSubtitleDisplayState` içinde `!activeCue` koşulu, çakışan cue varsa konuşmanın kuyruk tutma (`tail-hold`) ve kısa boşluk korumasını erken iptal ediyor.
- **Ek Biçim Hatası:** `rm-ser-06` (`c3–c6`) ve `rm-ser-07` (`c1`) BÜYÜK HARFLİ `[LAUGHTER]` / `[CHEERS AND APPLAUSE]` etiketleri kullanıyor (standart: `[Laughter]`, `[Cheers and applause]`).
- **Düzeltme Planı:**
  1. Tüm 38 çakışan cue'yu konuşma sınırlarından en az `0.15s` boşluk kalacak şekilde kırp/böl/kaldır; `ALL-CAPS` etiketleri normalize et.
  2. `real-media-engine.ts` içinde konuşmanın her zaman cue'ya öncelikli olmasını garanti et (`activeSegment` varken veya kısa konuşma kuyruğunda cue bastırılmalı; birim testle `0 cue-speech overlap` ve `0 cue-cue overlap` kilitle).

### `BUG #2` [P0 KRİTİK] — 17 Klipte (1.640 Segment) Eksik Konuşmacı Etiketi ve Çoklu Klipte Yanlış/Birleşik Konuşmacı
- **Konum:** 16 klip %100 `speaker` etiketsiz (`rm-ani-01, 03, 07, 08, 09, 18, 19`, `rm-ser-01, 02, 03, 04, 05, 06, 07, 09`, `rm-tlk-01`); `rm-ani-02` 50/73 eksik. Ayrıca konuşmacı etiketli kliplerde bile **ters/yanlış konuşmacı** (`rm-mov-19-s30..36`, `rm-mov-11-s10`, `rm-mov-13-s10/16/50/51`, `rm-mov-16-s6`, `rm-ani-02-s8/63/65`, `rm-ani-20-s32`) ve **tek segmentte birleştirilmiş 2–3 konuşmacı** (`rm-ani-15-s19` 3 kişi, `rm-mov-09` 9 segment, `rm-mov-10` 7 segment, `rm-mov-19` 13+ segment, `rm-ani-19` 11+ segment vb.) mevcut.
- **Düzeltme Planı:** Her 60 klipte %100 konuşmacı etiketi tamamlansın, birleşik konuşmacı satırları ayrı segmentlere bölünsün ve birim testle boş `speaker` yasaklansın.

### `BUG #3` [P0 KRİTİK] — Ham Whisper Transkripsiyon Bozulmaları, PG Filmlerde Küfür Halüsinasyonları ve Mükerrer Satırlar
- **Öne Çıkan Kritik Örnekler:**
  - **PG/Çocuk filmlerinde Whisper küfür halüsinasyonu (3 adet):** `rm-ani-02-s7` (*Spider-Verse*: `"This is fucking hell!"`), `rm-ani-09-s18` (*Shrek 2*: `"Oh, shut the fuck up, how about it?"`), `rm-ani-09-s34` (*Shrek 2*: `"Oh, fuck."`).
  - **Ciddi anlam/isim bozulmaları:** `rm-ani-01-s8` (`web on my Facebook`), `rm-ani-03-s7/13/19/25/26` (`rating active`, `normal league`, `big you and state`, `glider`, `A spot would exist`), `rm-ani-07` (`wring goes`, `Denny's`, `brief animation`), `rm-ani-09` (`little cart`, `Hostile!`, `bar-baka`, `very godmother`), `rm-ani-18` (`Suck, suck, suck`, `Uncle Dad`, `How's keeping?.`), `rm-ani-19` (`baby core`, `private body`, `tempertans`, `pet conviction`), `rm-ser-01` (`home over rectus`, `Did Charlotte`, `knee a spore`, `figure account`), `rm-ser-02` (`T.R.E.T.E.T.E.T.`, `fires`, `Damon`), `rm-ser-03` (`Manny's grave`, `B2`, `a stable | Suppressor`), `rm-ser-05` (`the Jew arts`, `Mrs. Cyrus`, `sore posture`, `Dr. Arrow`, `Unballot`, `in size`), `rm-ser-06` (`BLOCK!` yerine `BLACK!`), `rm-ser-07` (`class of champagne`, `star Gazer Lab`, `Check and starts`), `rm-ser-09` (`Hulk's fans`, `It's that go`), `rm-talk-jobs` (`Was and I`, `paperback for him`, `what I want to do`), `rm-nws-02` (`high eddies` -> `Hyades`), `rm-nws-04` (`Nuralagus wrecks`, `one-field swoop`, `Ocean Cross`), `rm-tlk-01` (`which` -> `Twitch`, `Tied pods`, `what you want`).
  - **Birebir mükerrer (duplicate) segmentler:** `rm-ani-03-s27/28`, `rm-ani-07-s10/11, s71/72, s90/91`, `rm-ani-08-s79/80, s122/124, s165/166`, `rm-ani-09-s61/62`, `rm-ani-18-s56/57`, `rm-ani-19-s4/5, s6/7`, `rm-nws-01-s51/52`, `rm-nws-02-s62/63`, `rm-nws-03-s45/46, s103/104`, `rm-nws-04-s57/58`, `rm-ser-01-s129/130`, `rm-ser-02-s24..26 / s28..30`, `rm-ser-03-s13/14, s49..50 / s51..52`, `rm-ser-05-s115/116`, `rm-ser-06-s3/4`, `rm-talk-jobs-s21/22`, `rm-tlk-01-s24/25, s68/69`.
  - **Kesik (cut-off) replikler:** `rm-ani-01-s51`, `rm-ani-22-s65` (klip sonu cümle ortasında kesiliyor!), `rm-mov-18-s28`, `rm-nws-01-s7`, `rm-ser-05-s123`, `rm-ser-09-s22`, `rm-talk-jobs-s54`, `rm-tlk-01-s90`.
  - **Sponsorluk / YouTube abone ol reklamları:** `rm-nws-02-s64..76` (13 segment Raycon kulaklık reklamı), `rm-ani-23-s46..48` (Audible reklamı), `rm-nws-01-s95..96` (Vox bağış kapanışı), `rm-nws-04-s134..143` (PBS uygulaması/Patreon), `rm-tlk-01-s87..90` (Ellen YouTube abone ol kapanışı).

### `BUG #4` [P1 YÜKSEK] — 313 Ultra-Kısa Segment (`< 0.45s`) ve Zamanlama Titremesi
- **Veri:** `313` segment `0.18s–0.44s` arasında (ör. `rm-ani-15-s15` `"Presentation!"` `0.20s`, `rm-ani-22-s23` `"Regime."` `0.18s`, `rm-ser-09` içinde 17 adet).
- **Etki:** YouTube IFrame `getCurrentTime()` ~200–250ms çözünürlükte güncellendiğinden, `< 0.45s` segmentler tek kare yanıp söner veya tamamen atlanır; kullanıcının "konuşuyor ama altyazıda göremiyorum" hissinin ikinci büyük nedenidir.
- **Düzeltme Planı:** Tek kelimelik kopuk parçaları mantıksal cümleye birleştir, gerçek kısa ünlemlerde minimum okunabilir pencereyi (`>= 0.55s` veya boşluk izin veriyorsa `0.65s` uzatma) motor + veri düzeyinde sağla.

### `BUG #5` [P1 YÜKSEK] — 56/60 Klipte Sıfır Duraklamalı Sentetik `wordTimings`
- **Veri:** `56` klipte hiçbir `wordTimings` dizisinde `>= 0.05s` iç duraklama yok (`4` karma, `0` saf akustik).
- **Etki:** `real-media-engine.ts` içindeki `REAL_PAUSE_GAP_SEC = 0.14` (gerçek nefes/duraklama algılama) kuralı 56 klipte hiç devreye girmiyor; kelime vurgusu virgül, nokta ve dramatik esler boyunca duraksamadan akıyor.
- **Düzeltme Planı:** Noktalama ağırlıklı (`. ! ? — … , ; :`) duraklama modelini hem kelime zamanlama üreticisine hem `real-media-engine.ts` fallback interpolatörüne (noktalama es payı) uygula.

### `BUG #6` [P2 ORTA] — 321 Cümle Ortası Bölünme ve Türkçe Çeviri Uyuşmazlıkları
- **Örnekler:** Bölünmüş cümlenin ikinci parçasında yanlış büyük harf (`rm-ani-21, 22, 23`, `rm-nws-01..04`, `rm-talk-jobs`), iki parçada Türkçe cümlenin tekrarlanması, ciddi yanlış Türkçe çeviriler (`rm-ani-06-s3`, `rm-ani-04-s8`, `rm-mov-16-s50`, `rm-mov-17-s27`, `rm-ser-08-s22` özne-nesne ters!).

---

## 2B. Çalışma Zamanı, Oynatıcı, Senkron Saati ve Arayüz Kod Hataları (`BUG #7` – `BUG #22` · 2. Tur)

*(Tüm `real-media-*` ve `youtube-audio-player.ts` kaynak dosyalarının %100 satır satır okunması + canlı Chromium doğrulamasıyla tespit edildi.)*

### `BUG #7` [P1 YÜKSEK] — Soğuk Başlatma / Devam Etmede `0.5s–1.99s` Seek Sapması Asla Düzeltilmiyor
- **Konum:** `src/lib/ingilizce/real-media-engine.ts:114` (`buildYoutubeEmbedUrl`), `src/lib/ingilizce/youtube-audio-player.ts:299, 329, 398`.
- **Kök Neden:** `buildYoutubeEmbedUrl` `start=` parametresini `Math.floor(startSeconds)` ile tam sayıya kesiyor; `play()` soğuk başlatmada yalnızca `Math.abs(safeFallback - this.initialStartSec) > 1.5` ise seek atıyor; `onStateChange(1)` içindeki `postPlaySeekTargetSec` doğrulaması yalnızca `Math.abs(actual - target) > 2.0` ise düzeltiyor. Sonuç: Kaldığı yerden (`0.5s–1.99s` farkla) devam eden veya yeni açılan videoda ses `1.9s` geriden/ileriden başlayıp hiç düzeltilmiyor.

### `BUG #8` [P0 KRİTİK] — Cümleye/Kelimeye Tıklayınca `subtitleDisplay` Güncellenmiyor (`cue`/`silence` Ekranı Donuyor)
- **Konum:** `src/components/ingilizce/real-media-studio-view.tsx:1804-1818` (`seekYoutubeAndPlay`).
- **Kök Neden:** Kullanıcı transkriptten veya altyazıdan bir cümleye/kelimeye tıkladığında (`explicitSegIdx !== undefined && explicitWordIdx !== undefined`), `seekYoutubeAndPlay` doğrudan `setSyncCursor(...)` çağırıp **`applyVisualPosition` adımını atlıyor** — dolayısıyla `setSubtitleDisplay(...)` hiç güncellenmiyor! Kullanıcı o an `"cue"` (sahne ipucu) veya `"silence"` durumundaysa, tıkladığı cümle oynatma `rAF` döngüsü yeni bir oynatma karesi üretene kadar (duraklatma/hata durumunda ise **kalıcı olarak**) `"cue"`/`"silence"` arkasında sıkışıp kalıyor.

### `BUG #9` [P2 ORTA] — `setFineSyncOffset` İçinde Eksik Eşitlik Koruması ve Yanlış `trackWords` Bayrağı
- **Konum:** `src/components/ingilizce/real-media-studio-view.tsx:980-988`.
- **Kök Neden:** `setSubtitleDisplay` eşitlik kontrolü `applyVisualPosition:924`'ün aksine `curr.upcomingSegmentIndex === nextDisplay.upcomingSegmentIndex` karşılaştırmasını atlıyor ve `resolveSubtitleDisplayState`'e `trackWords` yerine `status === "playing"` geçiriyor.

### `BUG #10` [P2 ORTA] — `Sözlük Bak` Modunda `InteractiveSentence` Hızı `rate={1}` Sabitlenmiş
- **Konum:** `src/components/ingilizce/real-media-studio-view.tsx:370-382` (`FocusedCinemaSubtitle`).
- **Kök Neden:** Kullanıcı oynatma hızını `0.75×` veya `1.25×` seçmiş olsa bile `Sözlük Bak` modundaki `<InteractiveSentence rate={1} ... />` hızı daima `1` olarak sabitliyor.

### `BUG #11` [P2 ORTA] — Hidrasyon Tamamlanınca Çalışan `useEffect` Oynatmayı Kısa Süreliğine `isPlaying=false` Zorluyor
- **Konum:** `src/components/ingilizce/real-media-studio-view.tsx:932-948`.
- **Kök Neden:** Klip JSON'u yeni indirilirken kullanıcı çoktan `Oynat`'a bastıysa (`status === "playing"` / `"buffering"`), hidrasyon `useEffect`'i `applyVisualPosition(sec, false, true)` çağırarak o karede `isPlaying = false` zorluyor.

### `BUG #12` [P2 ORTA] — Mount `onStatusChange` Kapanımında Bayat `activeClip` Referansı
- **Konum:** `src/components/ingilizce/real-media-studio-view.tsx:1439`.
- **Kök Neden:** `activeClipRef.current` yerine kapanımdaki `activeClip.clipStartSec`/`clipEndSec` okunuyor; klip geçişlerinde sınır kontrolü eski klibin zamanlarına göre çalışabilir.

### `BUG #13` [P2 ORTA] — Tam Ekran Sözlük Kartında `showSentenceTr` Durumu Sonraki Kelimeye Sızıyor
- **Konum:** `src/components/ingilizce/real-media-fullscreen-overlays.tsx:732` (`FullscreenWordLookupCard`).
- **Kök Neden:** `FullscreenWordLookupCard` `lookup === null` iken unmount edilmeden `return null` döndüğünden yerel `showSentenceTr` state'i sıfırlanmıyor; kullanıcı bir kelimede `"Cümle TR"` açıp kapattıktan sonra bambaşka bir kelimeye tıkladığında çeviri otomatik açık sızıyor.

### `BUG #14` [P2 ORTA] — Çevrimdışı TTS Okuyucu Sahne İpuçlarını ve Konuşmacı Değişimlerini Yok Sayıyor
- **Konum:** `src/components/ingilizce/real-media-studio-view.tsx:1054-1126`.
- **Kök Neden:** Çevrimdışı TTS döngüsü tüm karakterleri tek sesle okuyor, `cues` akışını tamamen atlıyor ve her adımda `applyVisualPosition(seg.startSec, false)` çağırıyor.

### `BUG #15` [P1 YÜKSEK] — `findActiveStageCue` Her Sahne İpucunu `200 ms` Fazladan Şişiriyor
- **Konum:** `src/lib/ingilizce/real-media-engine.ts:1408-1420`.
- **Kök Neden:** `cue.startSec - 0.08` ve `cue.endSec + 0.12` şişirmesi her sahne ipucunu konuşmanın `80ms` öncesine ve `120ms` sonrasına taşırarak bitişik repliklerle yapay çakışma yaratıyor. Ayrıca çakışan cue'larda yalnızca ilk eşleşmeyi dönüyor.

### `BUG #16` [P1 YÜKSEK] — Tam Ekranda `buffering` / `paused` Anında Konuşma Metni Cue veya Sessizlik Üzerinde Yanıp Sönüyor
- **Konum:** `src/components/ingilizce/real-media-studio-view.tsx:3723-3727`.
- **Kök Neden:** `showSpeech={audioSource === "tts" || status !== "playing" || subtitleDisplay.showSpeechInFullscreen}` koşulu, video giriş boşluğunda, sessizlikte veya bir sahne ipucundayken `buffering` ya da `paused` durumuna geçtiğinde `showSpeech = true` zorlayıp hem sahne ipucunu hem de konuşulmamış cümleyi ekranda aynı anda gösteriyor.

### `BUG #17` [P1 YÜKSEK] — Normal Modda Duraklatılmış Giriş/Cue Ekranında Üst Üste Binen Replik, Çelişkili Saat ve Eksik `SONRAKİ` Konuşmacı *(CANLI CHROMIUM'DA DOĞRULANDI)*
- **Konum:** `src/components/ingilizce/real-media-studio-view.tsx:4315-4328, 4415-4465, 4486`.
- **Kanıt (`p2-mobile-ser05.png`):**
  1. `rm-ser-05` `0:00` konumunda duraklatılmış açıldığında `[Applause] · Alkışlar` şeridi altında `s1 ("Oh, man!")` **%100 tam opaklıkla** aktif konuşma gibi görünüyor (yalnızca `status === "playing"` iken soluklaştırılıyor).
  2. Konuşmacısı olmayan kliplerde sağ üstte `activeSegment.startSec - clipStartSec` (`0:02`) gösterilirken alt scrubber `0:00` gösteriyor — kullanıcıya bozuk/uyumsuz saat izlenimi veriyor.
  3. `"SONRAKİ"` önizleme satırı (`4486`) `prevSegment` (`4409`) gibi `nextSegment.speaker` bilgisini göstermiyor; konuşmacı değişimi kaçıyor.

### `BUG #18` [P1 YÜKSEK] — Giriş Sessizliğinde `findActiveSegmentAndWord` İlk Repliği Erken Aktifleştiriyor
- **Konum:** `src/lib/ingilizce/real-media-engine.ts:361-384, 712-713`.
- **Kök Neden:** `currentSec < segments[0].startSec - 0.35` iken `findActiveSegmentIndex` `-1` döndürüyor, ancak `findActiveSegmentAndWord` bunu `0`'a (`segmentIndex: 0`) sabitliyor; böylece kimse henüz konuşmadan 1. cümle ve konuşmacı rozeti aktifmiş gibi ekrana basılıyor.

### `BUG #19` [P0 KRİTİK] — Seek Sonrası Sınırsız İleri Koşan `MediaSyncClock` (Runaway Clock) & `+135 ms` Erken Vurgu Sapması
- **Konum:** `src/lib/ingilizce/real-media-engine.ts:444-448, 493-495`.
- **Kök Neden:**
  1. **Runaway Clock:** `seekMediaSyncClock` `lastRawYtSec: null` atıyor; bu yüzden `tickMediaSyncClock` içindeki `MAX_STALL_EXTRAPOLATION_SEC` (`0.42s`) tavanı tamamen devre dışı kalıyor! YouTube bir seek sonrası 3–5 sn bufferlarken `resolveNextPlayerStatusAfterSeek(1)` durumu `"playing"` tuttuğundan senkron saati video donukken sınırsız şekilde sonraki cümlelere koşuyor.
  2. **Erken Vurgu Sapması:** `drift < 0 && Math.abs(drift) <= 0.09` koşulu `predicted` değerini geri çekmek yerine tutuyor; `+45ms` `leadCompSec` ile birleşince kelime vurgusu gerçek sesten **`+135 ms` erken** yanıp sonra geri sıçrıyor.

### `BUG #20` [P1 YÜKSEK] — Cümle Döngüsü (`evaluateLockedSegmentLoop`) Son Heceyi `165 ms` Erken Kesiyor
- **Konum:** `src/lib/ingilizce/real-media-engine.ts:268`.
- **Kök Neden:** Döngü başa sarmayı `seg.endSec - 0.12` anında tetikliyor; `+45ms` `leadCompSec` ile birleşince her döngüde son kelime/hece **`165 ms` erken** kesiliyor (özellikle 313 `< 0.45s` segmentte cümlenin yarısı gidiyor).

### `BUG #21` [P1 YÜKSEK] — Kelimeye Tıklamada (`getWordSeekTime`) `30 ms` Pre-Roll YouTube Keyframe Gecikmesinde Kelimenin Başını Kesiyor
- **Konum:** `src/lib/ingilizce/real-media-engine.ts:799-800`.
- **Kök Neden:** `segment.wordTimings` varsa yalnızca `0.03s` geri payı bırakılıyor; oysa `56/60` klipte sentetik zamanlama ve YouTube `seekTo` tarafında `±150–300ms` keyframe gecikmesi olduğundan tıklanan kelimenin ilk hecesi yutuluyor.

### `BUG #22` [P1 YÜKSEK] — Oynatma Hata/Duraklatma Anında Takılı Kalan Turkuaz Kelime Vurgusu & Tam Ekran Scrubber Klavye Eksikliği *(CANLI CHROMIUM'DA DOĞRULANDI)*
- **Konum:** `src/components/ingilizce/real-media-studio-view.tsx:1804-1818, 3894-3911`.
- **Kanıt (`p2-desktop-ani06.png`, `p2-fullscreen-ani06.png`):**
  1. Bir cümleye/kelimeye tıklandığında `wordIndex: 0` hemen turkuaz yanıyor; YouTube hemen ardından `"error"` veya `"paused"` durumuna geçse bile ilk kelime (`"He's"`) video duruk/hatalıyken parlak turkuaz vurgulu kalıyor.
  2. Tam ekran scrubber (`3894-3911`) normal mod scrubber'ının (`3159-3169`) aksine `onKeyDown` (`ArrowLeft`/`ArrowRight`) klavye desteğini unutmuş.

---

## 2C. 2. Tur Derin Veri, Katalog, Sahne İpucu ve Sözlük Kirliliği Hataları (`BUG #23` – `BUG #29`)

### `BUG #23` [P0 KRİTİK] — Seyircisiz Dram/Animasyon Sahnelerinde 5 Hayali `[Applause]` Sahne İpucu *(CANLI CHROMIUM'DA DOĞRULANDI)*
- **Doğrulanmış 5 Hatalı Cue:**
  - `rm-ser-05` (*Moon Knight* — Mısır ölüler diyarı sahnesi!) `[2.90–6.799]` `[Applause]` (**`p2-mobile-ser05.png` ekranında açılışta `0:00`'da görünüyor ve `s1` ile çakışıyor!**)
  - `rm-ani-07` (*Rango*) `[205.79–210.56]` `[Applause]` (4 segmentle çakışıyor) ve `[355.23–358.379]` `[Applause]` (1 segmentle çakışıyor)
  - `rm-ani-08` (*Surf's Up*) `[198.29–209.74]` `[Applause]` ve `[408.94–413.11]` `[Applause]`
- **Genel Cue Envanteri:** `152` sahne ipucunun toplam **`40` adedi** çakışan, hayali `[Applause]` veya `ALL-CAPS` (`[LAUGHTER]`, `[CHEERS AND APPLAUSE]`) kusurlu.

### `BUG #24` [P0 KRİTİK] — `42 / 60` Klipte Son Cümlenin Kapanış Hecesi Kesilme Riski (`tailPad = 0.00s–0.14s`)
- **Kök Neden:** `hasReachedClipEnd` oynatmayı `clipEndSec - 0.05` noktasında (`+45ms` `leadCompSec` ile) kesiyor; `42` klipte son segmentin `endSec` değeri `clipEndSec`'ten yalnızca `0.00s–0.14s` geride.
- **Etkilenen İkonik Kapanışlardan Örnekler:** `rm-mov-01` (*"...watch the world burn."*), `rm-mov-02` (*"...little push."*), `rm-mov-22` (*"I am no man!"*), `rm-ani-03` (*"...my own thing."*), `rm-ani-04` (*"Not bad, kid."*), `rm-talk-jobs` (*"Thank you all very much."*).
- **Düzeltme:** `hasReachedClipEnd` ve klip JSON `clipEndSec` değerlerine video sonunu aşmayacak şekilde güvenli `>= 0.50s` kapanış tamponu eklenmeli.

### `BUG #25` [P0 KRİTİK] — Gizli EN↔TR Anlam Sapmaları, Eksik İkonik Giriş Repliği, `98` Yetim Satır Sonu Bölünmesi & `184` Sessizlik-Düşüş Boşluğu
- **Tam EN≠TR Anlam Uyuşmazlıkları (6 kritik örnek):**
  - `rm-nws-01 #79`: `EN="The top deck."` ↔ `TR="İşlerin ne kadar hızlı değiştiğini görebilirsiniz."` (bambaşka cümle!)
  - `rm-ani-22 #65`: `EN="We can also break"` ↔ `TR="Yine bizim tarafımızdan yıkılabileceğinin bir hatırlatıcısı olarak hâlâ ayakta duruyor."`
  - `rm-mov-17 #8`: `EN="and myself go to the hospital and take Fran's statement."` ↔ `TR="Fran'ın ifadesini alırken Bay Drysdale'i gözaltında tutabilir misiniz?"`
  - `rm-ani-06 #3/#4`: `EN="He's here for..."` ↔ `TR="Buraya onun için geldi..."` ("for him" vs sonraki `#4 "me."` = `"benim için."`!)
  - `rm-ser-05 #89`: `EN="Without balance scales, do you want to eventually claim your soul?"` ↔ `TR="Dengelenmemiş teraziyle Duat eninde sonunda ruhunuzu ele geçirir."` (TR doğru `Duat`, EN hâlâ Whisper `"do you want to"`!)
  - `rm-talk-jobs #118`: `EN="What I am about to do today."` ↔ `TR="Bugün yapmak üzere olduğum şeyi yapmak ister miydim?"` (EN `"Would I want to do"` eksik!)
- **Eksik İkonik Giriş Repliği:** `rm-mov-06` (*Interstellar — Dev Dalga*) ilk segmenti `6.74s`'de (`"That one's moving away from us."`) başlatıyor; `0.0s–6.7s` arasındaki ikonik **`"Those aren't mountains... they're waves."`** repliği tamamen kayıp! Ek eksik açılış kelimeleri: `rm-ani-23 #1` (`"In"` eksik), `rm-talk-jobs #1` (`"I am"` eksik), `rm-ser-06 #3` (`"How"` eksik).
- **Noktalama, Bölünme & Boşluk Sayımları:**
  - **`54` EN↔TR soru işareti (`?`) uyuşmazlığı** ve **`10` tırnak/noktalama bozulması** (`rm-ser-01 #86` `mu?""`, `rm-talk-jobs #18` `him?""`, `rm-ani-18 #30` `"How's keeping?."`).
  - **`98` yetim cümle sonu bölünmesi** (ör. `rm-mov-09 #60/#61`, `rm-ani-06 #3/#4`, `rm-ani-15 #1/#2`, `rm-mov-19 #6/#7`).
  - **Konuşmacı etiketli kliplerde bile `6+` birleşik Soru-Cevap satırı** (`rm-mov-09 #50` `[Mark]: "Erica? Yes?"`, `rm-mov-10 #70` `[Mark]: "Mark? Yeah?"`, `rm-ani-14 #29`).
  - **`50` klipte `184` adet `2.4s–4.5s` kapsamasız boşluk** — tam ekranda altyazıyı boşaltıp normal modda `"Sahne akışı · Sonraki replik hazırlanıyor"` yanıp sönmesine yol açıyor.

### `BUG #26` [P1 YÜKSEK] — Kelime Düzeyi Zamanlama Aşırılıkları (`221` WPS, `12` Flaş, `14` Donuk Kelime)
- **`221` WPS aşırılığı:** Aşırı sıkıştırılmış (`> 6.5 wps`, en yüksek `12.5 wps`) veya uzun sessizlik üzerine yayılmış (`< 0.75 wps`, en düşük `0.39 wps` — ör. `rm-ani-01 #45` 4 kelimeye `10.34s`, `rm-ani-18 #81` `9.52s`, `rm-mov-18 #48` `7.70s`, `rm-mov-22 #1` `7.60s`).
- **`12` flaş kelime (`< 40 ms`:** `34–39 ms` — insan gözüyle okunamadan atlıyor) ve **`14` donuk tekil kelime (`> 2.2s`:** `2.35s–2.40s` boyunca tek kelimede sabit kalıyor).

### `BUG #27` [P0 KRİTİK] — `real-media-catalog.ts` İçinde Yanlış Sahne Özetleri, `85+` Gerçek Yetim `keyExpressions` ve `8` Kesik `searchPreview`
- **Gerçek Sahneyle Uyuşmayan `titleTr`/`summaryTr` (3 klip):**
  - `rm-mov-17` (*Knives Out*): `titleTr` `"Kafede İtiraf ve Plan"` ve `summaryTr` Ransom'un Marta'yı kafeye götürmesini anlatıyor — **TAMAMEN YANLIŞ SAHNE!** Gerçek YouTube videosu (`YpOuuX8PXFA`) malikânedeki final itiraf sahnesi (`10/10`: Benoit Blanc, Ransom, Trooper Wagner, Marta).
  - `rm-mov-04` (*Inception*): `summaryTr` Ariadne'nin rüya mimarisini anlatıyor — **YANLIŞ SAHNE!** Gerçek video (`i9zjvUywVG8`) açılış sahnesi (`1/10`: Cobb, Arthur, Nash, Saito; Ariadne sahnede yok!).
  - `rm-mov-10` (*The Social Network*): `summaryTr` Christy'nin Eduardo ile yüzleşip atkıyı yakmasını ("Putting Out Fires") eksik/yanlış yansıtıyor.
- **`85+` Gerçek Yetim `keyExpressions` (Toplam `136` işaretli):** Katalog kartında ve transkript çekmecesinde *"Sahnedeki Doğal Konuşma İfadeleri"* diye sunulan ifadeler **o sahnede hiç geçmiyor!** Tam **`8` klipte `0/4` eşleşme** (`rm-mov-05`, `rm-mov-10`, `rm-mov-17`, `rm-mov-19`, `rm-mov-20`, `rm-ser-06`, `rm-ser-08`, `rm-series-cosmos`) ve `5` klipte `1/4` eşleşme (`rm-mov-03`, `rm-mov-04`, `rm-mov-06`, `rm-ser-04`, `rm-ser-09`) var.
- **`8` Kelime Ortasında Kesik `searchPreview`:** `rm-mov-01` (`"figure out wha"`), `rm-mov-19`, `rm-ani-21`, `rm-ani-22`, `rm-ani-23`, `rm-nws-01`, `rm-nws-02`, `rm-nws-04`.

### `BUG #28` [P0 KRİTİK] — `supplemental-glossary.ts` İçine Sızmış `25+` Sahte Whisper Kelimesi & Uydurma Türkçe Tanım
- **Kök Neden:** Önceki "0 eksik kelime" betiği, kliplerdeki Whisper yanlış duyumlarını düzeltmek yerine doğrudan `SUPPLEMENTAL_GLOSSARY` içine uydurma/yanlış Türkçe tanımlarla eklemiş!
- **Doğrulanmış Kirlilik Örnekleri:**
  - `"telenet" → "bela / baş belası"` (`rm-ani-07 #30` Whisper çöpü)
  - `"titers" → "kestirme yol"` (`rm-ani-18 #76` Whisper çöpü)
  - `"nachty" → "uyku / iyi geceler (bebek dili)"` (`rm-ser-05 #48`)
  - `"cyrus" → "Kiros (Pers İmparatorluğu kurucusu)"` (`rm-ser-05 #111` `"Mrs. Cyrus"` = **Osiris**!)
  - `"jew" → "Yahudi"` (`rm-ser-05 #42` `"the Jew arts"` = **the Duat's**!) & `"jews" → "Yahudiler"` (`rm-ser-06 #6` `"Okay, Jews"` = **guys/dudes**!)
  - `"damon" → "Damon (kişi adı)"` (`rm-ser-02 #53` `"No, Damon, Damon!"` = **Demon, demon!**)
  - `"duet" → "düet"` (`rm-ser-05 #74` = **Duat**!)
  - Ek çöp/yetim/yanlış girdiler: `"luxy"`, `"caramatosu"`, `"kudo"`, `"pungu"`, `"n'z'ow"`, `"pero"`, `"pragata"` (0 klip), `"swars"` (0 klip), `"r1t"` (0 klip), `"crawley"` (`probably`), `"augustine's"`, `"wring"` (`Rango's`), `"cart"` (`cat`), `"char"`, `"jingling"`, `"jason"` (*Rango*'da `Jason Todd`!), `"lee"` (*Surf's Up*'ta `Meilin Lee`!), tek harfli `"e"`, `"r"`, `"t"` (`T.R.E.T.E.T.E.T.` artıklarından!).

### `BUG #29` [P1 YÜKSEK] — `mapSegmentWordIndexToLookupIndex` İçinde `195` Sayısal `null` ve `3` `a.m.` İndeks Çakışması
- **Konum:** `src/lib/ingilizce/real-media-engine.ts` (`tokenizeSegmentWords` + `mapSegmentWordIndexToLookupIndex`) vs `src/lib/ingilizce/phrase-chunks.ts` (`analyzeSentenceChunks`).
- **Kök Neden:** `tokenizeSegmentWords` saf sayıları (`1975`, `35,000`, `19.97`, `747`, `1898`) `isWord: true` işaretlerken `analyzeSentenceChunks` yalnızca harfli sözcükleri `isWord: true` kabul ediyor → **`195` kelimede `null` dönüp** `Sözlük Bak` modunda canlı kelime takibini koparıyor. Ayrıca `a.m.` (`rm-ser-07 #47`, `rm-nws-01 #62`, `rm-nws-01 #73`) bir tarafta 2 token (`a`, `m`), diğer tarafta 1 token (`a.m.`) olduğu için **3 indeks çakışması** oluşuyor.

---

## 3. Tüm 60 Klip Önem Derecesi Matrisi

| Önem | Klip Sayısı | Klip ID'leri |
|---|---|---|
| **P0 KRİTİK** (Eksik konuşmacı ve/veya ağır Whisper bozulması, PG küfür halüsinasyonu, ters konuşmacı) | **18** | `rm-ani-01`, `rm-ani-02`, `rm-ani-03`, `rm-ani-07`, `rm-ani-08`, `rm-ani-09`, `rm-ani-18`, `rm-ani-19`, `rm-mov-19`, `rm-ser-01`, `rm-ser-02`, `rm-ser-03`, `rm-ser-04`, `rm-ser-05`, `rm-ser-06`, `rm-ser-07`, `rm-ser-09`, `rm-tlk-01` |
| **P1 YÜKSEK** (Çakışan cue, kesik cümle, birleşik konuşmacılar, yanlış TR/zamir, sponsor reklamı, uzun kapsamasız çıkış) | **20** | `rm-ani-06` *(+Cache P0)*, `rm-ani-15`, `rm-ani-21`, `rm-ani-22`, `rm-mov-07`, `rm-mov-08`, `rm-mov-09`, `rm-mov-10`, `rm-mov-13`, `rm-mov-16`, `rm-mov-17`, `rm-mov-20`, `rm-mov-21`, `rm-movie-sintel`, `rm-nws-01`, `rm-nws-02`, `rm-nws-03`, `rm-nws-04`, `rm-ser-08`, `rm-series-cosmos`, `rm-talk-jobs` *(21 klip)* |
| **P2 ORTA** (Cümle ortası bölünme, noktalama, tekil TR/konuşmacı düzeltmesi, ultra-kısa segmentler) | **18** | `rm-ani-04`, `rm-ani-10`, `rm-ani-11`, `rm-ani-12`, `rm-ani-13`, `rm-ani-14`, `rm-ani-16`, `rm-ani-17`, `rm-ani-20`, `rm-ani-23`, `rm-mov-01`, `rm-mov-04`, `rm-mov-05`, `rm-mov-06`, `rm-mov-11`, `rm-mov-14`, `rm-mov-15`, `rm-mov-18` |
| **Temiz / Minör** | **3** | `rm-mov-02`, `rm-mov-03`, `rm-mov-22` |

*(Toplam: `18 + 21 + 18 + 3 = 60` klip. `BUG #0` önbellek ve `BUG #5` sentetik `wordTimings` iyileştirmesi tüm 60 klibe uygulanacaktır.)*

---

## 4. Klip Bazında Tam Adli Hata Kaydı (60 / 60 Klip)

### A. Animasyonlar (22 Klip: `rm-ani-01` – `rm-ani-23`, `rm-ani-05` yok)

#### 1. `rm-ani-01` — *Spider-Man: Across the Spider-Verse* (Chase) · **P0 KRİTİK** (79 seg, 11 cue)
- **Doğrulanmış Disk Hataları:**
  - `speaker`: **79/79 segmentte eksik.**
  - **Çakışan Cue (3/11):** `c1` `s4–s6` ile çakışıyor; `c10` ve `c11` birbiriyle çakışıyor.
  - **Whisper Bozulmaları & Eksikler:** `s8` (`web on my Facebook` → `web on my face?`), `s18` (`Mistake it, any damn winner?` → ses doğrulamalı düzeltme), `s25/s26/s33/s34` (`Who's not a | Father? Yeah! Yeah!` bölünme + birleşik konuşmacı), `s39` (`as crutch` → `as a crutch`), `s46` (`some somewhere`), `s51` kesik (`that you're`), `s57` (`change our body`), `s59` (`magical car`), `s64` (`I don't the reason`), `s65/s66` (`like | You.`), `s75` (`to you know` → `too, you know.`), `s76` (`Like you happen` → `happened.`), `s77` (`So My location over.`), `s79` (`No, no, no,` `0.29s`).
  - Ultra-kısa segmentler (`0.18s`: `s3`, `s21` vb.).
- **Doğrulanmamış Ses/Boşluk Kontrolü:** 11 kapsamasız boşluk (`4.6s–23.2s`).

#### 2. `rm-ani-02` — *Spider-Verse* (The Spot) · **P0 KRİTİK** (73 seg, 0 cue)
- **Doğrulanmış Disk Hataları:**
  - `speaker`: **50/73 segmentte eksik**; ek olarak yanlış etiketler: `s8` (PTA repliği `The Spot` etiketli), `s63/s65` (`"Look at me."` `Miles` yerine `The Spot` olmalı).
  - **PG Film Küfür Halüsinasyonu:** `s7` (`"This is fucking hell!"`).
  - **Whisper Bozulmaları & Birleşik Konuşmacılar:** `s2/s3` (`Super-Rally`), `s4` (`There's not`), `s10` (`but not`), `s11` (`Super-Rue, and a little cockroach`), `s12` (`real with the back`), `s13` noktasız run-on, `s16` eksik nokta, `s23` (`You're crucible`), `s31` (`story point in the map`), `s36/s41/s46` birleşik 2 konuşmacı (`s41`: `Aquamax` → `Alchemax`), `s38` (`contain the stuff` → `Spot`), `s43` (`It's` → `Its`), `s53` (`lighten the moon` → `mood`), `s56` (`What did you think that guy?` → `do to`), `s58` (`when you pulled up` → `blew it up`), `s61` (`do a hero`), `s62` (`do this`), `s66` (`How many do this to me?`), `s69` (`commander` → `nemesis`; TR zaten `baş düşmanınım` diyor!).

#### 3. `rm-ani-03` — *Spider-Verse* (Miguel vs Miles) · **P0 KRİTİK** (48 seg, 0 cue)
- **Doğrulanmış Disk Hataları:**
  - `speaker`: **48/48 segmentte eksik.**
  - **Ağır Whisper Bozulmaları:** `s7` (`rating active` → `radioactive`), `s8` (`right journey` → `the rest`), `s11` (`in the diving`), `s12` (`home......Stop!` 6 nokta + birleşik 2 konuşmacı), `s13` (`in the normal league` → `an anomaly`), `s18` (`fight you` → `bite you`), `s19` (`big you and state` → `it bit you instead`), `s20` (`!.`), `s23` (`fit` → `bitten`), `s25` (`glider` → `collider`), `s26` (`A spot would exist` → `The Spot wouldn't exist`), `s27/s28` **birebir mükerrer**, `s33` (`You're not enough!` → `Miguel, enough!`), `s38` birleşik 2 konuşmacı + noktasız, `s39` (`never can't see me` → `came to see me`), `s40` (`My old That's...` → `Miles! That's...` birleşik), `s42` (`There's no idea` → `He has no idea`), `s43` (`did war... away from you` → `did lure... away from HQ`).

#### 4. `rm-ani-04` — *Into the Spider-Verse* (Leap / Lab) · **P2 ORTA** (33 seg)
- **Doğrulanmış Disk Hataları:** `s8` **YANLIŞ TR** (`en: "Friends."` vs `tr: "Arkadaş mıyız?"` → `"Arkadaşız."`), `s18` TR `s17`'deki `"Peter,"` hitabını tekrarlıyor, `s19` `"Push the green button?"` yanlış `?` (`!` olmalı; `s19/s20` Peter/Miles teyit edilecek), `s32` TR `"Right."` kelimesini atlamış.

#### 5. `rm-ani-06` — *Puss in Boots: The Last Wish* (Death Duel) · **P1 YÜKSEK (+Cache P0)** (22 seg)
- **Doğrulanmış Disk Hataları:**
  - Kullanıcının ekran görüntüsündeki klip: eski cache `3/26` + `"He's here for"` + `"Enjoyed the chase cut-o"` gösteriyordu (`BUG #0`).
  - Güncel diskte **`s3 [14.22–15.24]` YANLIŞ TR:** `en: "He's here for..."` vs `tr: "Buraya onun için geldi..."` ("for him"!) — `s4 [20.5–21.48]` `"me."` (`"benim için."`) ile çelişiyor! (`tr` → `"Buraya ... için geldi"` / `"Peşimde..."` uyumlu hâle getirilmeli).
  - `s18/s19` cümle ortası bölünme (`legend | who thought...`).
- **Doğrulanmamış Ses/Boşluk Kontrolü:** 8 kapsamasız boşluk (`4.9s–14.4s`, özellikle `133.1–147.5s` `14.4s`).

#### 6. `rm-ani-07` — *Rango* · **P0 KRİTİK** (93 seg, 17 cue)
- **Doğrulanmış Disk Hataları:**
  - `speaker`: **93/93 segmentte eksik.**
  - **Çakışan Cue (7/17):** `c4, c7, c8, c11, c12, c15` konuşma segmentleriyle çakışıyor (toplam 7 çakışma).
  - **25+ Ağır Whisper Bozulması & Mükerrerler:** `s10/s11` mükerrer (`filled with` / `fellows`), `s13` eksik nokta, `s20` (`The wring goes in town` → `Rango's in town`), `s22` (`shoes shine`), `s23` (`I call it hot` → `Coffee hot`), `s24` (`Denny's` → `Danish`), `s25` (`in high` → `in the eye`), `s30` (`telenet bird, but four`), `s32` (`know you hazy`), `s34` (`work as tame` → `team`), `s35` (`how old you all... brief animation` → `how about you all... brief intermission`), `s43` (`Luxy`), `s45` (`This Jason had put that`), `s46` (`Angel`), `s53` (`Did you sleep like it`), `s59` (`had to hear` → `had a hero`), `s68` (`They're Steve Brother`), `s71/s72` mükerrer, `s74` (`Who do I have`), `s77` (`railway`), `s78` (`We're fussed it out`), `s80` (`hold the new york`), `s81` (`like and let`), `s90/s91` mükerrer.
- **Doğrulanmamış Ses/Boşluk Kontrolü:** 61.4s'ye varan geniş aksiyon boşlukları ve `10.0s` çıkış boşluğu.

#### 7. `rm-ani-08` — *Surf's Up* (Chicken Joe) · **P0 KRİTİK** (181 seg, 6 cue)
- **Doğrulanmış Disk Hataları:**
  - `speaker`: **181/181 segmentte eksik.**
  - **Çakışan Cue (4/6):** `c1, c2, c4, c5` konuşmayla çakışıyor.
  - **25+ Whisper Bozulması & Mükerrerler:** `s8` (`She worked`), `s19` (`not a lot` → `a lot`), `s21/s27/s148/s179` birleşik 2 konuşmacı, `s35` (`told you crap`), `s49/s50` (`Lex`), `s51` (`Smell on your bro`), `s59` (`Santa, there's blood`), `s63/s64` (`side of blood` → `sight`), `s71` (`other there`), `s72` (`Oh, Lee`), `s79/s80` mükerrer, `s81/s82/s83/s103` bozuk noktalama, `s89` (`I'm chicken, Joe`), `s110` (`I get` → `I bet`), `s115` (`Caramatosu`), `s122/s124` mükerrer, `s131` (`strong and cody`), `s137` (`Mondo Kudo Pungu` çevrilmemiş), `s146` (`final show`), `s147` (`first some more` → `surf`), `s154` (`Go to your head`), `s162` (`no-pattles rum` → `no-paddle run`), `s164` (`needs to have`), `s165/s166` mükerrer (`A fire!` → `On fire!`), `s171` (`beautiful tooth` → `tube`), `s172` (`heaven's drops in` → `Evans drops in`), `s173` (`is is gonna`), `s174` (`What's that we're doing`), `s178/s179` (`Rob`), `s181` eksik `?`.

#### 8. `rm-ani-09` — *Shrek 2* (Puss in Boots) · **P0 KRİTİK** (110 seg, 2 cue)
- **Doğrulanmış Disk Hataları:**
  - `speaker`: **110/110 segmentte eksik.**
  - **Çakışan Cue (2/2):** `c1` ve `c2` konuşmayla çakışıyor.
  - **2 PG Film Küfür Halüsinasyonu:** `s18` (`"Oh, shut the fuck up, how about it?"`), `s34` (`"Oh, fuck."`).
  - **20+ Whisper Bozulması:** `s1` (`done here` → `Donkey`), `s4/s20/s99` birleşik 2 konuşmacı, `s6` (`donkeys, don't purring`), `s11` (`little cart` → `cat`), `s12` (`You got a piece` → `He's got`), `s25/s26` (`Hostile!` → `Hold still!`), `s28` (`Did I miss?, oh` x13 + sonda virgül), `s29` sonda virgül, `s37` (`Ebb.`), `s39–s41` (`them`/`loot`/`bar-baka` → `him`/`neuter`/`Bob Barker`), `s42` (`not an open for both`), `s44` (`at in your` → `señor`), `s48` (`My jingling have a liter of brothers` → `I have a litter`), `s51` (`See?` → `Sí.`), `s61/s62` mükerrer, `s68` (`have to go again` → `begin`), `s72` (`stopped beating... going.`), `s77` (`feeling, babe` → `bad`), `s79` (`lickin' sack of`), `s82` (`very godmother` → `Fairy Godmother`), `s85` yanlış `?`, `s95` (`until you have saved your life` → `until I have`), `s104` (`keep them` → `him`), `s108` küçük harf `donkey`, `s110` (`Who goes to hell with a hoot of lighten up?` anlamsız).

#### 9. `rm-ani-10` — *Shrek 1* (Wedding) · **P2 ORTA** (44 seg)
- **Doğrulanmış Disk Hataları:** `s6/s7` bölünme (`I wanted to show you | before.`) TR'de `"daha önce"` tekrarlıyor; 6 ultra-kısa segment (`0.18–0.41s`).
- **Doğrulanmamış Ses/Boşluk Kontrolü:** 4 kapsamasız boşluk (`5.6–11.5s`).

#### 10. `rm-ani-11` — *Kung Fu Panda* (Bridge) · **P2 ORTA** (14 seg)
- **Doğrulanmış Disk Hataları:** `s5/s6` bölünme (`anything the | world...`) TR tekrarı + nokta eksik; `s7` eksik virgül; `s8/s9` bölünme (`will be | legendary!`) TR tekrarı.

#### 11. `rm-ani-12` — *Kung Fu Panda* (Dream) · **P2 ORTA** (36 seg)
- **Doğrulanmış Disk Hataları:** `s2/s3` bölünme TR tekrarı; `s8` TR `s7`'yi tekrarlıyor; `s24/s25` yanlış büyük harf `There's`; **`s26` birleşik 2 konuşmacı** (Po + Mr. Ping `"Po!"`).
- **Doğrulanmamış Ses/Boşluk Kontrolü:** 3 kapsamasız boşluk (`6.1–9.2s`).

#### 12. `rm-ani-13` — *How to Train Your Dragon* (Final Exam) · **P2 ORTA** (26 seg)
- **Doğrulanmış Disk Hataları:** `s16` (`Go!` `0.24s` vs TR `"Koş! Koş! Koş!"`), `s21` (`No. No. No!` vs TR `"Hayır!"`).
- **Doğrulanmamış Ses/Boşluk Kontrolü:** 5 kapsamasız boşluk (`5.0–8.5s`).

#### 13. `rm-ani-14` — *Madagascar* · **P2 ORTA** (86 seg)
- **Doğrulanmış Disk Hataları:** `s40` (`Don't you never, never`), `s44` (`Cuddly` büyük harf), `s49` TR eksik `?`, `s50/s51` garip bölünme (`coming out. | Good thing.`), `s66/s68` (`Oh!` vs TR `"Ah, ah, ah!"`), `s69/s70` bölünme.
- **Doğrulanmamış Ses/Boşluk Kontrolü:** 3 kapsamasız boşluk (`5.2–11.6s`).

#### 14. `rm-ani-15` — *Megamind* (Presentation) · **P1 YÜKSEK** (19 seg)
- **Doğrulanmış Disk Hataları:** `s1/s2` bölünme; `s15` `"Presentation!"` ultra-kısa (`0.20s` — ikonik replik ekrandan anında siliniyor!); **`s19` 3 KONUŞMACI BİRLEŞİK** (`Megamind + Roxanne + Tighten` tek segmentte!).
- **Doğrulanmamış Ses/Boşluk Kontrolü:** **Giriş boşluğu `5.5s`** (`7.04–12.54s`).

#### 15. `rm-ani-16` — *Despicable Me 3* · **P2 ORTA** (40 seg)
- **Doğrulanmış Disk Hataları:** `s6` yanlış büyük harf `Not`; `s16/s17` ve `s24/s25` TR tekrarı (`Ne?` / `Hmm.`); `s38/s39` `5.1s` boşluk üzerinden cümle bölünmesi.
- **Doğrulanmamış Ses/Boşluk Kontrolü:** `15.7s` kapsamasız boşluk.

#### 16. `rm-ani-17` — *SpongeBob* (Song) · **P2 ORTA** (21 seg)
- **Doğrulanmış Disk Hataları:** 7 cümle ortası bölünme (`s3/s4/s5`, `s7/s8`, `s13/s14`, `s16/s17`).
- **Doğrulanmamış Ses/Boşluk Kontrolü:** 2 kapsamasız boşluk (`9.4s`, `5.0s`).

#### 17. `rm-ani-18` — *Hotel Transylvania* · **P0 KRİTİK** (82 seg, 0 cue)
- **Doğrulanmış Disk Hataları:**
  - `speaker`: **82/82 segmentte eksik.**
  - **20+ Whisper Bozulması:** `s6` (`birthday extra`), `s7` (`Have a hands at tomorrow`), `s8` (`Kal` → `Count`), `s13` (`Suck, suck, suck` → `Drac, Drac, Drac`), `s19` (`rail it in` → `rein`), `s21` (`Now now`), `s23` (`Uncle Dad` → `Uncle Drac`), `s25` (`Way` → `Wayne`), `s29` (`fields` → `fleas`), `s30` (`How's keeping?.` → `Housekeeping!`), `s34/s35` ve `s48/s49` bölünme, `s38/s78` birleşik 2 konuşmacı, `s40` (`All your plan`), `s42` (`Augustine's horror, Ted`), `s44` (`cape, Ted?`), `s46` (`pitched` → `pinched`), `s56/s57` mükerrer, `s60` (`Track` → `Drac`), `s61` (`Descent, Murray...` → `The sand`), `s64` (`One, duh!`), `s70` (`just ahead` → `just a head`), `s72` (`Dr.?` → `Drac?`), `s76` (`titers through the now`), `s80` (`don't want like that`), `s81/s82` (`How's I was not the cause | Of that.`).

#### 18. `rm-ani-19` — *The Boss Baby* (HQ) · **P0 KRİTİK** (101 seg, 0 cue)
- **Doğrulanmış Disk Hataları:**
  - `speaker`: **101/101 segmentte eksik.**
  - **18+ Whisper Bozulması, Mükerrerler & 11 Birleşik Konuşmacı:** `s4/s5` ve `s6/s7` mükerrer, `s13` (`Like your horse?`), `s14` (`Grasp!`), `s16` (`We can't see us` → `They can't`), `s18/s19/s24/s25/s52/s58/s59/s60/s90/s95/s100` birleşik 2 konuşmacı, `s37` 6 nokta, `s40` (`seconder G`), `s48` (`Back to us!` → `work`), `s49` (`Formal break` → `Formula`), `s51` (`Bunch on over`), `s55` (`say this by turn` → `pie chart`), `s64` (`keeps up with Apple`), `s67/s68/s69/s71/s72` noktasız run-on + `baby core` (`Baby Corp`), `s85` (`private body` → `potty`), `s88` (`I'm on a family, man` → `not a family man`), `s94` (`tempertans` → `Templetons`), `s97` (`pet conviction` → `Pet Convention`).

#### 19. `rm-ani-20` — *Scoob!* · **P2 ORTA** (53 seg)
- **Doğrulanmış Disk Hataları:** `s31` birleşik 2 konuşmacı (`Officer + Shaggy`), `s32` yanlış konuşmacı (`Shaggy` → `Officer`), `s39` TR eksik `?`, `s40` TR `"Atıştırmalık."` tekrarı, `s44` (`Do.` → `Doo.`), `s45/s46` yanlış büyük harf `There's`.
- **Doğrulanmamış Ses/Boşluk Kontrolü:** `12.6s` kapsamasız boşluk (`s27`).

#### 20. `rm-ani-21` — *Kurzgesagt: Black Holes* · **P1 YÜKSEK** (79 seg)
- **Doğrulanmış Disk Hataları:** 13 cümle ortası bölünme + yanlış büyük harf; Whisper yazım hataları: `s23` (`whole part` → `hole part`), `s40` (`curved` → `curves`), `s45` (`get taller apart` → `get torn apart`), `s57` (`S50014 plus 81` → `S5 0014+81`), `s70` (`googled years` → `googol years`), `s72` (`before them` → `before then`).

#### 21. `rm-ani-22` — *TED-Ed: Berlin Wall* · **P1 YÜKSEK** (65 seg)
- **Doğrulanmış Disk Hataları:** 25 cümle ortası bölünme + yanlış büyük harf (`s23` `0.18s` `Regime.`, `s34` `0.36s` `Fencing.`); `s22` (`stake to claim` → `staked a claim`), `s57` (`diffuse` → `defuse`); **`s65` KLİP SONUNDA CÜMLE ORTASINDA KESİK** (`"We can also break"` → `"down."` eksik!).

#### 22. `rm-ani-23` — *TED-Ed: Stock Market* · **P2 ORTA** (48 seg)
- **Doğrulanmış Disk Hataları:** 12 cümle ortası bölünme + yanlış büyük harf; `s1` eksik `"In"` (`The 1600s,` → `In the 1600s,`); **`s46–s48` Audible sponsorluk reklamı** (`audible.com/ted-ed` — klip bitişini `s45`'e çekmek önerilir).

---

### B. Filmler (22 Klip: `rm-mov-01` – `rm-mov-22` [12 yok] + `rm-movie-sintel`)

#### 23. `rm-mov-01` — *The Dark Knight* (Watch the World Burn) · **P2 ORTA** (21 seg)
- **Doğrulanmış Disk Hataları:** `s4` (`so you squeezed them` → `sir. You squeezed them` — TR zaten `"efendim"` diyor!), `s18/s19` bölünme.

#### 24. `rm-mov-02` — *The Dark Knight* (Batman/Joker) · **Temiz / Minör** (28 seg)
- **Doğrulanmış Disk Hataları:** `s21` eksik `?`.

#### 25. `rm-mov-03` — *Inception* (Paris) · **Temiz / Minör** (11 seg)
- **Doğrulanmamış Ses/Boşluk Kontrolü:** `4.6s` boşluk (`s10`).

#### 26. `rm-mov-04` — *Inception* (Dream Collapsing) · **P2 ORTA** (10 seg)
- **Doğrulanmamış Ses/Boşluk Kontrolü:** **Giriş boşluğu `4.6s`** (`2.1–6.7s`) + `4.5s` boşluk (`s7`).

#### 27. `rm-mov-05` — *Interstellar* (Dr. Mann) · **P2 ORTA** (17 seg)
- **Doğrulanmış Disk Hataları:** `s14` ultra-kısa (`0.25s`).
- **Doğrulanmamış Ses/Boşluk Kontrolü:** 4 kapsamasız boşluk (`5.5–7.6s`).

#### 28. `rm-mov-06` — *Interstellar* (Miller's Planet) · **P2 ORTA** (24 seg)
- **Doğrulanmamış Ses/Boşluk Kontrolü:** 5 kapsamasız boşluk (`4.9–13.9s`, özellikle `103.24–117.1s`).

#### 29. `rm-mov-07` — *Good Will Hunting* (See About a Girl) · **P1 YÜKSEK** (58 seg)
- **Doğrulanmış Disk Hataları:** `s7` (`in a sidewalk` → `on`), `s13` (`was amazing` → `an amazing`), `s14/s15`, `s39/s40`, `s52/s53` bölünme; `s33` birleşik 2 konuşmacı (`Sean + Will`); **`s47` YANLIŞ ZAMİR** (`that's what you said` → `that's what I said`, TR zaten `"dedim"` diyor!); 4 ultra-kısa segment (`0.18–0.24s`).

#### 30. `rm-mov-08` — *Good Will Hunting* (Harvard Bar) · **P1 YÜKSEK** (39 seg)
- **Doğrulanmış Disk Hataları:** 11 cümle ortası bölünme (`s27/s28` TR tekrarı); `s6` (`convinced that` → `convinced of that`); `s35` birleşik 2 konuşmacı; `s36/s37` konuşmacı teyidi (`Will` vs `Chuckie`/`Clark`).

#### 31. `rm-mov-09` — *The Social Network* (Breakup) · **P1 YÜKSEK** (75 seg)
- **Doğrulanmış Disk Hataları:** **9 birleşik 2 konuşmacı segmenti** (`s11, s16, s34, s37, s38, s48, s49, s50, s54`); `s5` (`We'll prescribe` → `They'll prescribe`); `s20` eksik `?`; `s24/s25/s26`, `s35/s36`, `s60/s61` bölünme.

#### 32. `rm-mov-10` — *The Social Network* (Fires) · **P1 YÜKSEK** (75 seg)
- **Doğrulanmış Disk Hataları:** **7 birleşik 2 konuşmacı segmenti** (`s9, s10, s11, s23, s24, s60, s70`); `s9` (`its` → `his`); `s12/s13`, `s14/s15` bölünme.

#### 33. `rm-mov-11` — *Forrest Gump* · **P2 ORTA** (21 seg)
- **Doğrulanmış Disk Hataları:** **`s10` YANLIŞ KONUŞMACI** (`"Oh, look out, Jenny!"` repliği `Jenny` diye etiketli!); `s20/s21` bölünme.

#### 34. `rm-mov-13` — *Jurassic Park* · **P1 YÜKSEK** (52 seg)
- **Doğrulanmış Disk Hataları:** **Yanlış/Birleşik Konuşmacılar:** `s10` (`Dr. Harding` → `Ellie`), `s16` (`Ellie` → `Dr. Harding`), `s17` birleşik (`Ellie + Dr. Harding`), `s30` (`You got that?` teyit), `s50/s51` (`Ellie` → `Dr. Harding` / `Ian Malcolm`); `s39–s41` bölünme.
- **Doğrulanmamış Ses/Boşluk Kontrolü:** 6 kapsamasız boşluk (`4.7–7.5s`).

#### 35. `rm-mov-14` — *Catch Me If You Can* · **P2 ORTA** (44 seg)
- **Doğrulanmış Disk Hataları:** `s1` birleşik 2 konuşmacı; `s13` sonda virgül; `s27/s28` Fransızca replik çevrilmemiş; `s32` (`Well.`); `s34` (`Bellamy Jefferson` okul adı ses teyidi).
- **Doğrulanmamış Ses/Boşluk Kontrolü:** 2 kapsamasız boşluk (`5.2–5.7s`).

#### 36. `rm-mov-15` — *Moneyball* (Unfair Game) · **P2 ORTA** (64 seg)
- **Doğrulanmış Disk Hataları:** `s20` birleşik 2 konuşmacı; `s61/s62` bölünme (`0.18s`); `s50` `0.20s`.
- **Doğrulanmamış Ses/Boşluk Kontrolü:** `5.3s` boşluk (`s22`).

#### 37. `rm-mov-16` — *Moneyball* (He Gets On Base) · **P1 YÜKSEK** (60 seg)
- **Doğrulanmış Disk Hataları:** `s3` eksik `?`; **`s6` YANLIŞ KONUŞMACI + ZAMİR** (`(Scouts) I was still trying...` → `(Billy Beane) You guys are still trying...`); `s14` yanlış nokta (`...`/`?`); `s22/s23` ve `s52/s53` bölünme; **`s49/s50` BÖLÜNME + BİRLEŞİK 2 KONUŞMACI + YANLIŞ TR** (`s50` Billy'nin `"him."` kelimesiyle başlayıp `"onunla."` diye yanlış çevrilmiş!).
- **Doğrulanmamış Ses/Boşluk Kontrolü:** `7.5s` boşluk (`s3`).

#### 38. `rm-mov-17` — *Knives Out* · **P1 YÜKSEK** (40 seg)
- **Doğrulanmış Disk Hataları:** `s7/s8`, `s24/s25`, `s29/s30` bölünme; `s9` ve `s33` birleşik 2 konuşmacı; **`s27` TR YAZIM HATASI** (`"elimde"` → `"elinizde"`).
- **Doğrulanmamış Ses/Boşluk Kontrolü:** 3 kapsamasız boşluk (`4.8–6.0s`).

#### 39. `rm-mov-18` — *Apollo 13* · **P2 ORTA** (61 seg)
- **Doğrulanmış Disk Hataları:** `s8` birleşik 2 konuşmacı (`CAPCOM + Swigert`); **`s28` kesik** (`It doesn't make any`); `s39` (`Flight G and C.` → `Flight, GNC.`); `s60` (`shimmy's` → `shimmies`).
- **Doğrulanmamış Ses/Boşluk Kontrolü:** `6.1s` boşluk (`s8`).

#### 40. `rm-mov-19` — *Steve Jobs* (Wozniak Confrontation) · **P0 KRİTİK** (50 seg)
- **Doğrulanmış Disk Hataları:**
  - **13+ Birleşik Konuşmacı + Noktasız Run-on:** `s1, s2, s3, s4, s6, s7, s8, s9, s10, s24, s25, s29, s46`.
  - **TERS KONUŞMACI ETİKETLERİ (`s30–s36`):** Steve Jobs ona `"Woz"` diye hitap ederken etiket `Steve Wozniak` görünüyor!
  - **Yazım/Dilbilgisi:** `s7` (`history a personal` → `of`), `s15` (`it's` → `its`), `s19/s20` küçük harf `newton`, `s44` eksik virgül/nokta, `s47` (`that I have` → `than I have`).

#### 41. `rm-mov-20` — *Spider-Man: Homecoming* (Ferry) · **P1 YÜKSEK** (38 seg, 4 cue)
- **Doğrulanmış Disk Hataları:** **2 Çakışan Cue** (`c3` `s33 "Run!"` segmentini, `c4` `s37 "No!"` segmentini yutuyor); `s1/s2` ve `s25/s26` (`12.3s` boşluk üzerinden!) bölünme.
- **Doğrulanmamış Ses/Boşluk Kontrolü:** **Giriş boşluğu `5.1s`** + 7 kapsamasız boşluk (`6.3–12.3s`).

#### 42. `rm-mov-21` — *Creed* · **P1 YÜKSEK** (75 seg)
- **Doğrulanmış Disk Hataları:** `s15/s16`, `s62/s63` bölünme; `s20` eksik nokta; `s27` (`is looks like`); `s30/s33/s45` birleşik 2 konuşmacı; **`s35` YANLIŞ ZAMİR** (`I'm taking` → `He's taking`); **`s51` YANLIŞ ZAMİR** (`keep away from me` → `from him`).
- **Doğrulanmamış Ses/Boşluk Kontrolü:** `15.0s` ve `4.6s` boşluklar.

#### 43. `rm-mov-22` — *Lord of the Rings* · **Temiz / Minör** (12 seg)
- **Doğrulanmamış Ses/Boşluk Kontrolü:** `9.0s` boşluk (`s12`).

#### 44. `rm-movie-sintel` — *Sintel* (Blender) · **P1 YÜKSEK** (26 seg, 5 cue)
- **Doğrulanmış Disk Hataları:** **`c3 [215–270]` 3 konuşma segmentiyle (`s15, s16, s17`) çakışıyor**; `s6/s7` TR `"Peki"` tekrarı.
- **Doğrulanmamış Ses/Boşluk Kontrolü:** 6 geniş aksiyon/müzik boşluğu (`32s–115s` — ek sahne ipucu eklenmesi önerilir).

---

### C. Haber & Belgesel (4 Klip: `rm-nws-01` – `rm-nws-04`)

#### 45. `rm-nws-01` — *Vox: Titanic* · **P1 YÜKSEK** (96 seg)
- **Doğrulanmış Disk Hataları:** **31 cümle ortası bölünme** + yanlış büyük harf; **`s7` KESİK** (`how it all went` → `wrong.` eksik!); **`s51/s52` MÜKERRER İFADE** (`ship was protected from almost any crash` iki kez); Whisper hataları: `s12` (`When a Titanic` → `the`), `s14` (`ships sank` → `ship`), `s54` (`it's scraped` → `it`), `s62` (`1215 a.m.` → `12:15 a.m.`), `s67` (`going to bed` → `gone`), `s68` (`started ahead` → `started to head`), `s70` (`1.45am.m.`), `s84` (`Solas` → `SOLAS`), `s88` (`for shadowing` → `foreshadowing`), `s95` (`support-fox-video` → `support-vox-video`, `s95–s96` bağış reklamı); `s4/s5/s89` film alıntıları `Narrator` etiketli.

#### 46. `rm-nws-02` — *Vox: Einstein Eclipse* · **P1 YÜKSEK** (76 seg)
- **Doğrulanmış Disk Hataları:** **24 cümle ortası bölünme** + yanlış büyük harf; **`s43` WHISPER HATASI** (`high eddies` → **`Hyades`**; TR zaten `Hyades` diyor!); **`s62/s63` MÜKERRER CÜMLE**; **`s64–s76` (13 SEGMENT!) TAM RAYCON KULAKLIK REKLAMI** (klip bitişi `s63`'e çekilmeli!); `s13` (`a theory` → `his`), `s29` (`stars apparent` → `stars'`), `s37` (`that may require` → `that May required`), `s52` (`times of London`), `s73` (`Raycon's`), `s74` eksik nokta.

#### 47. `rm-nws-03` — *Vox: Napoleon's Hand* · **P1 YÜKSEK** (107 seg, 4 cue)
- **Doğrulanmış Disk Hataları:** **2 Çakışan Cue** (`c2` `s40–s42`'yi, `c4` `s87–s89`'u yutuyor); **20 cümle ortası bölünme**; **`s45/s46` MÜKERRER + KESİK** (`s46` bozuk yankı: `"A deformity, and everything to do with his public"`); **`s103/s104` BİREBİR MÜKERRER**; Whisper hataları: `s16` (`Napoleon today` → `to be`), `s51` (`The poses documented` → `The pose's`), `s55` (`Gentile` → **`Genteel`**), `s67` (`Maniac Ravens` → **`Maniac Ravings`**), `s103` (`hand and waistcoat` → `hand-in-waistcoat`); röportaj konukları (`s12–s21, s37, s88–s98`) `Narrator` etiketli.

#### 48. `rm-nws-04` — *PBS Eons: Mediterranean* · **P1 YÜKSEK** (143 seg)
- **Doğrulanmış Disk Hataları:** **41 cümle ortası bölünme** + yanlış büyük harf (`s35` `0.34s` `There.`); **`s58` (`0.40s`) `s57`'nin mükerrer yankısı**; Whisper hataları: `s11` (`Nuralagus wrecks` → **`Nuralagus rex`**), `s53/s57` (`straight` → **`strait`**), **`s61` (`one-field swoop` → `one fell swoop`)**, **`s110` (`Ocean Cross` → `ocean crust`)**, `s134` (`Hey, love- Binging PBS shows.` eksik `?`), `s135` (`While` → `Well`, `nova`), `s137` (`eons were there` → `Eons, we're there`); `s134–s143` PBS uygulama/Patreon kapanış reklamı.

---

### D. Diziler & Skeçler (10 Klip: `rm-ser-01` – `rm-ser-09` + `rm-series-cosmos`)

#### 49. `rm-ser-01` — *The Big Bang Theory* (Wi-Fi) · **P0 KRİTİK** (143 seg, 4 cue)
- **Doğrulanmış Disk Hataları:**
  - `speaker`: **143/143 segmentte eksik.**
  - **Çakışan Cue (1/4):** `c2` `s82` ile çakışıyor.
  - **20+ Ağır Whisper Bozulması:** `s2/s3/s96/s100` birleşik 2 konuşmacı, `s14` (`I'm from what the Wi-Fi?` → `What happened to the Wi-Fi?`), `s17` (`cannot I am` → `cannot IM`), `s24` (`what was shelled, and` → `it with Sheldon`), `s27` (`hog time` → `hog-tie and`), `s34` (`has awarded` → `is awarded`), `s39` (`Did Charlotte` → `Did Sheldon`), `s43/s44` bölünme (`s44` TR eksik `?`), `s47` (`I mean, there's something weird.` → `Hey, wanna hear something weird?`), `s59` (`shouting Sheldon`), `s67` (`Shout out to you.` → `Sheldon!`), `s70` (`if it's a Leonard` → `if it isn't Leonard`), `s71` (`I'm shouting` → `Sheldon,`), `s73` (`get the knee a spore, and` → `get the Neosporin,`), `s85/s86` (`Listen, this one.` → `Listen to this one.`), `s87` (`figure account` → `Flickr account`), `s89` (`lecture hold a flip you off` → `lecture hall to flip you off`), `s99` (`how do you do?` → `how did he do?`), `s100` (`Tron too` → `Tron 2`), `s109` (`Martha steward` → `Martha Stewart`), `s113` (`It's with a fancy spread` → `What's with...`), `s118` (`home over rectus` → `Homo erectus`), `s120` (`home-oined donor`), `s127` (`You said really` → `Really,`), `s129/s130` **birebir mükerrer**.

#### 50. `rm-ser-02` — *Friends* (Ross's Teeth) · **P0 KRİTİK** (101 seg, 7 cue)
- **Doğrulanmış Disk Hataları:**
  - `speaker`: **101/101 segmentte eksik.**
  - **Çakışan Cue (3/7):** `c1` (`s31`), `c3` (`s62–s64`), `c4` (`s87`) konuşmayı yutuyor.
  - **Ağır Whisper Bozulmaları & Döngüsel Mükerrerler:** `s2/s11` birleşik 2 konuşmacı, `s22` (`So we'll be` → `She will be`), **`s23–s30` DÖNGÜSEL TEKRAR + BOZULMA** (`Oh, hey, T.R.E.T.` → `Chandler`, `Char.`, `T.R.E.T.E.T.E.T.` → `Phoebe` + `s28–s30` `s24–s26`'yı birebir tekrarlıyor!), `s38` (`you're skin with lighter` → `your skin was...`), `s40` (`This is saying` → `I'm just saying`), `s48` (`I have the people` → `Half the people`), `s52` (`fires` → `flyers`), `s53` (`No, Damon, Damon!` → `Demon, demon!`), `s100` (`0.20s`).
- **Doğrulanmamış Ses/Boşluk Kontrolü:** 2 boşluk (`4.9s`, `10.0s`).

#### 51. `rm-ser-03` — *Modern Family* (Manny & Gloria) · **P0 KRİTİK** (121 seg, 0 cue)
- **Doğrulanmış Disk Hataları:**
  - `speaker`: **121/121 segmentte eksik.**
  - **Mükerrerler:** `s13/s14` birebir mükerrer; `s49+s50` çifti `s51+s52` tarafından birebir tekrarlanıyor!
  - **15+ Ağır Whisper Bozulması:** `s7` (`Robin?` → `Ruben?`), `s10` (`Manny's grave.` → **`Manny's grade.`**), `s15` (`Murph` → `mirth`), `s16` (`Ruben's son` → `Ruben-san`), `s19` (uydurma dil), `s25` (`money's` → **`Manny's`**), `s50/s52` (`lightening` → `lighting`), `s59` (`Oh, la` → `Hola,`), `s70` (`No, fancy.` ses teyidi), `s72` (`teacher's` → `teachers`), `s77/s78` (`raise motorcycle... go with B2, | The supermarket` → **`ride his motorcycle... go with me to | the supermarket`**), **`s91/s92` (`a stable | Suppressor.` → `a table at a restaurant` + birleşik 2 konuşmacı!)**, `s93` (`money` → **`Manny`**), `s100` (`Fabi` → `Papi`), `s111` (`for a sister Chloe` → `for his sister, Chloe`).
  - **Birleşik Konuşmacılar:** `s67`, `s85` (noktasız), `s90` (noktasız), `s91`.
  - **14 ultra-kısa segment (`0.18–0.42s`).**
- **Doğrulanmamış Ses/Boşluk Kontrolü:** 2 boşluk (`5.0s`, `4.8s`).

#### 52. `rm-ser-04` — *Young Sheldon* (Caltech Letter) · **P0 KRİTİK** (92 seg, 4 cue)
- **Doğrulanmış Disk Hataları:**
  - `speaker`: **92/92 segmentte eksik.**
  - **Çakışan Cue (3/4):** `c1` (`s2`), `c2` (`s10`), `c3` (`s22`) konuşmayla çakışıyor!
  - **Whisper Bozulmaları & Birleşik Konuşmacılar:** `s12` (`content stuff?` → `contents of?`), `s14` (`not-stand?` → `nightstand?`), `s30` eksik `?`, `s40` (`recruit and letter` → `recruiting letter`), `s53/s54` (`point and | Him` → `point in | him`), `s67` (`We felt like` → `He felt like`), `s68` eksik `?`; `s7`, `s50`, `s62` birleşik 2 konuşmacı; 8 ultra-kısa segment (`0.23–0.40s`).
- **Doğrulanmamış Ses/Boşluk Kontrolü:** `4.5s` (`s53`) ve `17.6s` (`s73`, `c4` kısmen kapsıyor).

#### 53. `rm-ser-05` — *Moon Knight* (Taweret & Scales) · **P0 KRİTİK** (124 seg, 4 cue)
- **Doğrulanmış Disk Hataları:**
  - `speaker`: **124/124 segmentte eksik.**
  - **Çakışan Cue (3/4):** `c1` (`s1`), `c2` (`s59–s60`), **`c3 [310–328.5]` 4 konuşma segmentini (`s113–s116`) yutuyor!**
  - **28+ AĞIR Whisper Bozulması:** `s10` (`shot at death` → `to death`), `s16` (`a sore posture here` → `a soul pass through here`), `s26` (`Just don't worry.` → `That's Taweret.`), `s33` (`And, afterlife` → `An afterlife`), `s36` (`or just gorgeous` → `oh, just gorgeous`), `s42` (`the Jew arts true nature` → **`the Duat's true nature`**), `s45` (`Dr. Arrow` → `Dr. Harrow`), `s47` (`organizer principle` → `organizing principle`), `s48` (`See, Dr. Nachty, we were teased.` ses teyidi), `s50` (`patience` → `patients`), `s52` (`What did you say` → `Where`), `s53` (`sending to our route to the Field of Reed, right, how are they?` → **`sailing the Duat to the Field of Reeds, right, Taweret?`**), `s56` (`Reed's` → `Reeds`), `s65` (`wearing a blue, your chest` → **`worried I blew your chests`**), `s68` (`wearing her hearts` → **`weighing our hearts`**), `s69` (`the sort of`), `s70/s71` bölünme + birleşik 2 konuşmacı, `s74` (`duet` → `Duat`), `s75` (`No one balance` → `No unbalanced`), `s89` (`do you want to eventually claim` → **`the Duat will eventually claim`**), `s91` (`her life's` → `your life's`), `s95` (`So where is` → `Taweret,`), `s97` (`Unballot` → `Unbalanced`), `s100` (`Hero,` → `Harrow!`), `s103` (`send words` → `send word`), `s107` (`You do this in our only shot` → `But this is our only shot`), `s109` (`now, Wether` → `Taweret`), `s111` (`Mrs. Cyrus` → **`Osiris`**), `s113` (`in size!` → `inside!`), `s115/s116` mükerrer + bozulma (`Cat those scales`), `s117` (`Don't worry,` → `Taweret,`), **`s123` KESİK** (`...now must claim` sonu eksik!).
- **Doğrulanmamış Ses/Boşluk Kontrolü:** 3 boşluk (`6.8s`, `5.1s`, `5.7s`).

#### 54. `rm-ser-06` — *SNL: High School Theatre Show* (Emma Stone) · **P0 KRİTİK** (83 seg, 6 cue)
- **Doğrulanmış Disk Hataları:**
  - `speaker`: **83/83 segmentte eksik.**
  - **Çakışan Cue (3/6) + ALL-CAPS:** `c1` (`s5`), `c2` (`s27`), `c4` (`s74`) konuşmayla çakışıyor; `c3–c6` ALL-CAPS (`[LAUGHTER]`, `[CHEERS AND APPLAUSE]`).
  - **Whisper Bozulmaları & Mükerrerler:** `s2/s3` bölünme + yanlış büyük harf (`Ever`) + **`s4` mükerrer** (`s3` tekrarı); `s30–s34` uydurma Çince İngilizce gibi yazılmış (`Me how?`, `Pero, me shoot.`); `s57` (`see you over shot` → `they overshot`); **`s76–s78` (`BLOCK!` → `BLACK!`; TR zaten `"Siyah!"` diyor!)**; `s79` küçük harf `black Lives Matter`.
- **Doğrulanmamış Ses/Boşluk Kontrolü:** 3 boşluk (`6.5s`, `4.6s`, `11.8s`).

#### 55. `rm-ser-07` — *SNL: Hotel Check-In* · **P0 KRİTİK** (85 seg, 1 cue)
- **Doğrulanmış Disk Hataları:**
  - `speaker`: **85/85 segmentte eksik.**
  - **Çakışan Cue (1/1) + ALL-CAPS:** `c1 [76.08–79.68] [LAUGHTER]` hem `s27` hem `s28` ile çakışıyor.
  - **Whisper Bozulmaları & Birleşik Konuşmacılar:** `s2/s3` (`first night's stateside.` → `first night stateside` + bölünme + TR tekrarı), `s10` (`I get some rest` → `Now get some rest`), `s12/s40/s76/s79` birleşik 2 konuşmacı (`s79`: `clean` → `cleaned`), `s31` (`Sorry, interrupt.` → `Sorry to interrupt.`), `s39` (`spa in Indulge... latitudes that Southwest Airlines in flight` → `spa, Indulge... Latitudes, the Southwest Airlines in-flight`), `s42` (`pick you` → `book you`), `s47` (`5.15` → `5:15`), `s51` (`There anything else... sir.` → `Is there...?`), `s54` (`class of champagne` → **`glass of champagne`**), `s62/s64/s69` 3 farklı yazım (`Latitudes` / `Latitude's` / `Latitude`), `s71` (`star Gazer Lab.` → **`Stargazer Lounge.`**), `s73/s74` bölünme, `s80` (`Check and starts` → **`Check-in starts`**), `s82` küçük harf `stargazer lounge`.
- **Doğrulanmamış Ses/Boşluk Kontrolü:** `6.5s` boşluk (`s16`).

#### 56. `rm-ser-08` — *Sherlock* (Flight Deduction) · **P1 YÜKSEK** (27 seg, 1 cue)
- **Doğrulanmış Disk Hataları:** `s10/s11` ve `s16–s19` cümle ortası bölünmeler + yanlış büyük harf; `s21` (`of any of the English language` ses teyidi); **`s22` AĞIR YANLIŞ TR** (`en: "I would have you right here on this desk until you begged for mercy twice."` vs `tr: "Beni bu masanın üzerinde iki kez merhamet dileyene kadar konuştururdun."` — özne ve nesne tamamen ters!); `s24/s25` bölünme + TR tekrarı (`We'll see if I'm | Right. Yeah.`).
- **Doğrulanmamış Ses/Boşluk Kontrolü:** `5.2s` boşluk (`s23`).

#### 57. `rm-ser-09` — *Avengers: Endgame Cast* (Drawing Game) · **P0 KRİTİK** (57 seg, 2 cue)
- **Doğrulanmış Disk Hataları:**
  - `speaker`: **57/57 segmentte eksik.**
  - **Çakışan Cue (1/2):** `c1 [20.98–26.5]` 3 konuşma segmentiyle (`s5, s6, s7`) çakışıyor!
  - **Whisper Bozulmaları, Noktasız Run-on & Birleşik Konuşmacılar:** `s1` noktasız run-on, `s2` dev noktasız run-on + TR `"games with an S"` esprisini atlamış, `s4/s6/s21/s46/s52` birleşik 2 konuşmacı, `s5` (`It's that go It's that go.` → **`Get set, go!`**), **`s22` kesik** (`It's not a`, `0.24s`), `s33` (`I guess why you're up now.`), `s39` (`Hulk's fans.` → **`Hulk's pants.`**), `s47` (`I can have you, Donnie.`), `s54` (`What's it's easy?` → `What? It's easy!`).
  - **17 ultra-kısa segment (`0.18–0.44s`).**

#### 58. `rm-series-cosmos` — *Cosmos Laundromat* (Blender) · **P1 YÜKSEK** (55 seg, 4 cue)
- **Doğrulanmış Disk Hataları:** `s23` TR `s22`'yi tekrarlıyor; `s26/s45` eksik virgül; `s16/s33` kıvrık kesme işareti `’`; `s29` TR ikinci `"I knew it."` tekrarını atlıyor; `s39` filmdeki gerçek küfür (`"fucking hooves"` — eğitim amaçlı filtrelenip filtrelenmeyeceği gözden geçirilebilir).
- **Doğrulanmamış Ses/Boşluk Kontrolü [KRİTİK]:** Son konuşma `s55` `350.01s`'de biterken `clipEndSec = 710.02s` (**tam 6 dakika konuşmasız!**). `c3 [360–455]` ve `c4 [465–600]` sonrası **`600–710.02s` (`110s` = neredeyse 2 dakika) tamamen kapsamasız!** Ayrıca filmin ikinci yarısında (6:00–11:50 arası) transkribe edilmemiş diyalog olup olmadığı sesle kontrol edilmeli (veya `clipEndSec` anlamlı sahne sonuna çekilmeli).

---

### E. Konuşmalar & Söyleşiler (2 Klip: `rm-talk-jobs`, `rm-tlk-01`)

#### 59. `rm-talk-jobs` — *Steve Jobs: Stanford Commencement* · **P1 YÜKSEK** (177 seg, 4 cue)
- **Doğrulanmış Disk Hataları:**
  - **`s22` BİREBİR MÜKERRER** (`s21`'deki `"She refused to sign the final adoption papers."` aynen tekrarlanıyor).
  - **`s54` KESİK** (`...no personal computer would have` → **`them.`** eksik!).
  - **`s176` ARTIK KESİK KELİME** (`Stay hungry, stay foolish. Thank` → `s177` `Thank you all very much.`).
  - **Whisper & Yazım Hataları:** `s1` eksik `"I am"`, `s17/s18` eşleşmeyen tırnak `"`, `s36` (`and friends rooms` → `in friends' rooms`), `s68` (`Was and I` → **`Woz and I`**), `s95/s99` (`Next` → **`NeXT`**), `s117/s118` (`what I want to do,` → **`would I want to do` + `?`**), `s131–s133` 3 eksik nokta + yanlış büyük harf, `s135` (`I Live` → **`I lived`**), `s140` eksik nokta, `s160` eksik `"When"`, `s161/s167` (`Stuart` vs `Stewart` → **`Stewart Brand`**), `s165` (`Google and paperback for him` → **`Google in paperback form`**), `s167` (`whole Earth catalog` → `Whole Earth Catalog`).
  - **26 cümle ortası bölünme** + yanlış büyük harf + TR tekrarları.
- **Doğrulanmamış Ses/Boşluk Kontrolü:** 2 boşluk (`4.7s`, `5.7s`).

#### 60. `rm-tlk-01` — *Bill Gates on The Ellen Show* · **P0 KRİTİK** (90 seg, 3 cue)
- **Doğrulanmış Disk Hataları:**
  - `speaker`: **90/90 segmentte eksik.**
  - **Çakışan Cue (2/3):** `c1 [139.11–141.85]` ve `c2 [139.38–156.19]` **hem birbiriyle çakışıyor hem de `c2` 6 konuşma segmentini (`s56–s61`) yutuyor!**
  - **Mükerrer + Whisper Bozulmaları:** **`s24/s25` mükerrer + yazım hatası** (`s24` `Tied pods` → `s25` `Tide Pods` birebir tekrar!), **`s68/s69` mükerrer + zamanlama anomalisi** (`$8.99!` `0.18s` + `8.9s` boşluk + `Eight ninety-nine!` `8.53s`!), `s10` (`which` → **`Twitch`**), `s14` (`Rice Oroni` → `Rice-A-Roni`), `s52` (`get a run` → `gotta run`), `s54` (`Totino` → `Totino's`), `s76` (`Hey, we go` → `Okay, we'll go`), `s84` (`what you want` → **`what you won`**), `s88/s89` bölünme, **`s87–s90` YouTube abone ol reklamı + `s90` KESİK** (`If you're into that sort of`).
  - **Birleşik 2 Konuşmacı:** `s3, s9, s22, s49, s62, s71`.
  - **9 ultra-kısa segment (`0.18–0.44s`).**
- **Doğrulanmamış Ses/Boşluk Kontrolü:** 5 boşluk (`4.6s–8.9s`).

---

## 4B. Canlı Headless Chromium Denetimi & YouTube 60/60 Canlı Erişim Sonucu (2. Tur)

- **YouTube Canlı Erişilebilirlik (`oEmbed` + `hqdefault.jpg`):** Tüm `60 / 60` `youtubeId` canlı HTTP ile doğrulandı: **`60/60` video `200 OK`**, küçük resimler `200 OK` ve tüm YouTube video başlıkları sahnelerle birebir eşleşiyor (silinmiş/kırık video yok). *(Not: Headless konteyner ortamında YouTube IFrame gömme/bot kısıtı nedeniyle canlı video sesi çalınamadığından ses teyidi gereken geniş sessizlik boşlukları dürüstçe ayrı tutulmuştur.)*
- **Canlı Headless Chromium (`playwright-cli` — Masaüstü `1440×900` + Tam Ekran + Mobil `390×844`):**
  - **Temiz Geçenler:** `0` konsol hatası, `0` sayfa hatası, `0 px` yatay/dikey taşma (`1440===1440`, `900===900`, `390===390`, `844===844`), mobilde `0` `backdrop-blur`.
  - **Görsel Olarak Canlı Yakalanan Hatalar:**
    1. `rm-ser-05` (*Moon Knight*, mobil `390×844`): Açılışta `0:00`'da hayali **`[Applause] · Alkışlar`** (`BUG #23`) ve hemen altında **%100 opak `"Oh, man!"`** (`BUG #17`) üst üste biniyor; sağ üst zaman damgası (`0:02`) scrubber ile (`0:00`) çelişiyor (`BUG #17`).
    2. `rm-ani-06` (*Puss in Boots*, masaüstü `1440×900` + tam ekran): Segment tıklandıktan sonra YouTube hata/duraklama durumundayken `"He's"` kelimesi **parlak turkuaz takılı kalıyor** (`BUG #22`).

---

## 5. Sonraki Komut İçin 5 Fazlı Sıfır-Açık Düzeltme ve Kalıcı Kilit Planı

1. **Faz 1 — Altyapı, Önbellek, Senkron Saati, Oynatıcı & UI Motoru (`BUG #0`, `BUG #7`–`#22`, `BUG #29`):**
   - `vite.config.ts` (`CacheFirst` → `StaleWhileRevalidate` / `NetworkFirst` + `ingilizce-real-media-clips-v2`) ve `real-media-loader.ts` (`?v=REAL_MEDIA_DATA_REVISION`).
   - `youtube-audio-player.ts` + `real-media-engine.ts`: Küsuratlı başlangıç hassasiyeti (`BUG #7`), seek sonrası `lastRawYtSec` / `MAX_STALL_EXTRAPOLATION_SEC` runaway clock kilidi & erken vurgu drift düzeltmesi (`BUG #19`), `evaluateLockedSegmentLoop` son hece koruma (`BUG #20`), `getWordSeekTime` akıllı pre-roll (`BUG #21`), `hasReachedClipEnd` güvenli kapanış tamponu (`BUG #24`), `findActiveStageCue` `200ms` şişirme temizliği & konuşma-öncelik kilidi (`BUG #1`, `BUG #15`), giriş sessizliği `segmentIndex` disiplini (`BUG #18`), `mapSegmentWordIndexToLookupIndex` sayısal/`a.m.` uyumu (`BUG #29`).
   - `real-media-studio-view.tsx` + `real-media-fullscreen-overlays.tsx`: `seekYoutubeAndPlay` → `applyVisualPosition` (`BUG #8`), `setFineSyncOffset` eşitlik/trackWords (`BUG #9`), `InteractiveSentence` dinamik `rate` (`BUG #10`), hidrasyon `isPlaying` (`BUG #11`), `activeClipRef` (`BUG #12`), `FullscreenWordLookupCard` `showSentenceTr` sıfırlama (`BUG #13`), TTS sahne/konuşmacı uyumu (`BUG #14`), tam ekran `buffering`/`paused` `showSpeech` kapısı (`BUG #16`), normal mod cue/saat/`SONRAKİ` konuşmacı cilası (`BUG #17`), hata/duraklatmada takılı turkuaz kelime temizliği & tam ekran scrubber klavye desteği (`BUG #22`).
2. **Faz 2 — Tüm 18 `P0` Klibin Tam Temizliği + Tüm 152 Sahne İpucunun Yeniden Denetimi (`BUG #1`, `#2`, `#3`, `#23`):**
   - 17 klipte **1.640 eksik `speaker`** etiketinin eksiksiz tamamlanması ve `rm-mov-19` dâhil tüm ters/yanlış konuşmacıların düzeltilmesi.
   - `3` PG küfür halüsinasyonu (`rm-ani-02-s7`, `rm-ani-09-s18/s34`), tüm doğrulanmış Whisper bozulmaları, mükerrer satırlar ve birleşik konuşmacıların düzeltilmesi.
   - `5` hayali `[Applause]` cue'nun silinmesi, `38` çakışan cue'nun temizlenmesi (`>= 0.15s` güvenli aralık) ve `ALL-CAPS` etiketlerin normalize edilmesi.
3. **Faz 3 — 21 `P1` & 18 `P2` Klibin Tam Temizliği, `rm-mov-06` Eksik Giriş & `wordTimings` Yeniden Üretimi (`BUG #4`, `#5`, `#6`, `#24`, `#25`, `#26`):**
   - Tüm `6` ağır EN≠TR uyuşmazlığı (`rm-ani-06 #3`, `rm-nws-01 #79`, `rm-ani-22 #65`, `rm-mov-17 #8`, `rm-ser-05 #89`, `rm-talk-jobs #118`), `rm-ser-08 #22` ters özne/nesne, `rm-mov-07/21` yanlış zamirler, `54` `?` uyuşmazlığı, `10` tırnak/noktalama hatası.
   - `rm-mov-06` eksik `"Those aren't mountains... they're waves."` açılışı, `rm-ani-23 #1` / `rm-talk-jobs #1` / `rm-ser-06 #3` eksik açılış kelimeleri, `98` yetim satır sonu bölünmesi, `321` cümle ortası bölünme, `313` `< 0.45s` ultra-kısa segment, sponsorluk reklamlarının kesilmesi (`rm-nws-02`, `rm-ani-23`, `rm-tlk-01` vb.), `rm-series-cosmos` çıkış sınırı ve `42/60` klip sonu `tailPad >= 0.50s` garantisi.
   - `56/60` klipte noktalama-duyarlı nefes/duraklamalı `wordTimings` yeniden üretimi (`0` `< 40ms` flaş kelime, `0` `> 2.2s` donuk kelime, WPS uçlarının temizlenmesi).
4. **Faz 4 — `real-media-catalog.ts` & `supplemental-glossary.ts` Sıfır-Kirlilik Temizliği (`BUG #27`, `#28`):**
   - `rm-mov-17`, `rm-mov-04`, `rm-mov-10` hatalı `titleTr`/`summaryTr` düzeltmeleri; tüm `85+` yetim `keyExpressions` girdisinin o klipte **gerçekten geçen** yüksek değerli ifadelerle değiştirilmesi; `8` kesik `searchPreview` + tüm `segmentCount`/`clipEndSec` senkronu.
   - `supplemental-glossary.ts` içindeki `25+` Whisper çöp kelimesinin (`telenet`, `titers`, `nachty`, `cyrus`, `jew`, `damon`, `duet`, `luxy`, `caramatosu`, `pragata`, `swars`, `r1t`, `e/r/t` vb.) temizlenip yalnızca gerçek temizlenmiş kelimelerle `%100` sözlük çözümünün sağlanması.
5. **Faz 5 — Kalıcı Otomatik Regresyon Kapıları & Canlı Çoklu-Cihaz Chromium Doğrulaması:**
   - `tests/ingilizce/real-media-studio.test.ts` içine kalıcı kilitler: `0` boş `speaker`, `0` cue-speech/cue-cue overlap, `0` ALL-CAPS/hayali cue, `0` birebir mükerrer, `0` PG küfür halüsinasyonu, `0` `< 40ms` flaş / `> 2.2s` donuk kelime, `0` `tailPad < 0.35s` son segment kesimi, `0` yetim `keyExpressions`, `0` `mapSegmentWordIndexToLookupIndex` `null`/çakışma, `0` eksik sözlük kelimesi + `MediaSyncClock` runaway & `seekYoutubeAndPlay` birim testleri.
   - `npx --yes tsx --test tests/ingilizce/*.test.ts`, `compile_applet`, `lint_applet` ve canlı Chromium (`1440×900` + tam ekran + `390×844` mobil, açık/koyu tema, sıfır konsol hatası) ile uçtan uca son doğrulama.
