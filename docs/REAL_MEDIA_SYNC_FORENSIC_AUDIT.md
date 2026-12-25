# Gerçek Medya · YouTube — Altyazı Senkronizasyonu ve Kendi Kendine İlerleme Adli Hata Raporu (`T-44` / `T-45` → `T-46` Çözüldü)

> **Durum:** ✅ **Çözüldü (`T-46`, 2026-12-25)** — Rapordaki tüm **19 çalışma-zamanı/arayüz hatası (`SYNC-BUG #1`–`#19`)** ve **7 veri/katalog/önbellek hatası (`DATA-BUG #1`–`#7`)** 5 fazlı kök-neden planıyla giderildi; `165/165` birim testi, `tsc --noEmit`, `vite build` ve canlı Headless Chromium (`1440×900` + Tam Ekran + `390×844` mobil) doğrulamaları sıfır hatayla geçti.  
> **Tarih:** 2026-12-24 (Denetim) · 2026-12-25 (2. Tur Tarama & Tam Çözüm)  
> **Tetikleyici Kullanıcı Bildirimi (`T-44`):**  
> *"altyazı ile videonun alakası yok. elrond'un konuştuğu yer ile altyazı tamamen farklı. ayrıca konuşmuyorken bile altyazı kendi kendine ilerliyor. Bu sorunu kökünden çözecek şekilde hataları bul sadece şuan. tüm gücünü hataları bulmaya, sorunları saptamaya çalış sadece. sonraki promptta bulduğun sorunları çözmeni isterim ben"*  
> **İncelenen Ekran Görüntüsü:** `/public/assets/aistudio/Screenshot_2026-12-24-16-20-46-021_com.android.chrome_4df3c602.jpg` (`rm-mov-23`, *Yüzük Kardeşliği Kuruluyor · Yüzüklerin Efendisi*, YouTube ID `Bypor4e04rg`, Android Chrome yatay tam ekran, `0:26 / 3:58`, segment `4/39`, `BOROMİR: One does not simply [walk] into Mordor. Its black gates are guarded by more than just Orcs.`)

---

## 1. Yönetici Özeti — Kullanıcının Gördüğü İki Belirtinin Kök Nedenleri

Kullanıcının Android Chrome'da yaşadığı iki temel belirti (**1. Elrond'un konuştuğu yer ile altyazının alakasız olması**, **2. Kimse konuşmuyorken bile altyazının kendi kendine kelime kelime ilerlemesi**) tek bir küçük hatadan değil, **veri kaynağı katmanı + sentetik kelime zamanlaması katmanı + oynatıcı/saat/reklam katmanının** üst üste binmesinden doğmaktadır:

1. **Veri Kaynağı Çöküşü (`Cohort B` — `rm-mov-22` ve `T-43`'te eklenen `20` yeni klibin TAMAMI, toplam `21 / 80` klip):**
   - Bu 21 klip, HuggingFace `ChristophSchuhmann/movie-clips` veri setindeki **VAD'sız (sessizlik algılamasız) ve tam saniyeye yuvarlanmış (`00:XX:XX,000`)** kaba Whisper SRT bloklarından üretilmiştir.
   - VAD olmadığı için Whisper, konuşma başlamadan önceki **5–25 saniyelik sessiz bakışma/tepki/yürüme çekimlerini** doğrudan bir sonraki konuşma bloğunun içine yutmuştur.
   - Ekran görüntüsündeki **`rm-mov-23-s4`** (`23.4s → 35.0s = 11.6 saniye!`) bunun birebir kanıtıdır: Ham HF SRT bloğu `00:00:23,000 --> 00:00:35,000` (`12.0s` / 17 kelime = `1.47 kelime/sn`) idi. Elrond'un `"One of you must do this."` repliğinden sonraki ~5–7 saniyelik sessiz konsey tepki montajı Boromir'in bloğuna yutulduğu için **`0:23.4` saniyesinden itibaren kimse konuşmuyorken (Elrond ve konsey susarken) ekranda `BOROMİR` beliriyor** ve sentetik kelime zamanlamaları **`0:26`'da `One → does → not → simply → [walk]`** kelimelerini sessizlik üzerinde yürüterek ilerliyor.
   - Üstelik `rm-mov-23` içinde `41+` saniyelik gerçek diyalog (Gandalf'ın çıkışı, konsey kavgası, Frodo'nun ilk `"I will take it!"` repliği) kaynak SRT'de tamamen düşmüştür (`78.8→103.0` = `24.2s` delik, `105.0→124.0` = `19.0s` delik) ve `T-43` sırasında ses dinlenmeden el yordamıyla saniye tahmini yapılmıştır (`rm-mov-41`, `rm-mov-26`, `rm-mov-27` vb.).

2. **Sistemik Regresyon (`80 / 80` Klibin TAMAMINDA Gerçek Akustik `wordTimings` Sıfırlandı):**
   - Tüm 80 klibin (`4.672` segment) akustik zamanlama parmak izi taramasında **`0 / 80` klipte gerçek akustik kelime zamanlaması** kaldığı doğrudan kanıtlandı.
   - `T-42` ve `T-43` toplu düzeltme betikleri, mevcut 59 orijinal klibin (`Cohort A`) dahi gerçek akustik `wordTimings` verisini üzerine yazarak **karakter uzunluğuna orantılı sentetik (uydurma) kelime zamanlamalarıyla** değiştirmiştir (`64` klip `SYNTH_T43`, `15` klip `SYNTH_T42`, `1` klip `rm-ani-14` sabit yapay boşluklar; komşu kelimelerin `%76–97`'si sıfır boşlukla birbirine yapışık).
   - Sonuç: `63` klipte **`482` tekil kelime `0.95s – 2.066s` arası absürt süreler** alır ve `31` klipte **`52` uzun çok-cümleli segment (`>= 5s`)** aktörün 1–5 saniyelik gerçek nefes/dramatik duraklamalarını `0.18s–0.22s` sahte noktalama boşluğuna indirger. Tam ekran canlı kelime vurgusu (`fsWordHighlightEnabled`) varsayılan `true` olduğu için turkuaz vurgu gerçek sesten kopup sessizlik boyunca kendi kendine yürür.

3. **Çalışma Zamanı Oynatıcı, Reklam (Ad), Saat ve Arayüz Kök Hataları (`SYNC-BUG #1` – `SYNC-BUG #7`):**
   - **YouTube ön-reklam (pre-roll) / ara-reklam (mid-roll) algılaması sıfır:** `getDuration()` arayüzde tanımlı olduğu hâlde kodun hiçbir yerinde çağrılmıyor; para kazanılan Movieclips videolarında (`Bypor4e04rg` gibi) Android Chrome'da reklam oynarken `getPlayerState() === 1` dönüyor, reklamın saniyeleri `MediaSyncClock`'a gerçek video saniyesi gibi beslenip Elrond/Boromir altyazısını reklam sırasında ilerletiyor, `localStorage` konumunu reklam saniyesiyle zehirliyor, `postPlaySeekTargetSec`'i tüketiyor ve `iframe` üzerindeki `pointer-events-none` yüzünden kullanıcı YouTube'un **"Reklamı Atla"** tuşuna dahi basamıyor.
   - **Duraklatmada gerçek video karesi gizleniyor:** Kullanıcının `0:26` ekran görüntüsünde arkada Elrond/Boromir yerine 9 Yüzük Kardeşi ve kırmızı `RT` logosunun görünmesinin nedeni, `showPosterBackdrop` koşulunun `overlayMode === "paused"` durumunu da kapsaması (`real-media-studio-view.tsx:3114`) ve duraklatılan canlı video karesinin üstünü statik `hqdefault.jpg` kapak resmiyle örtmesidir.
   - **Agresif sessizlik-tutma sabitleri & saat kaçakları:** `SHORT_INTER_SEGMENT_HOLD_SEC = 2.4s`, `FULLSCREEN_SPEECH_TAIL_HOLD_SEC = 0.95s`, ilk kare çözümlenmeden `0.00`'da `+465 ms` ileri ekstrapolasyon (`s1.startSec = 0.4`'ü ses başlamadan yakma), YouTube `PLAYING`'e girmeden `trackWords = true` yakma, mobilde `850 ms` sabit seek korumasının erken düşüp geri sıçraması ve soğuk başlatmada `0.75s` (750 ms) tolerans boşluğu.

---

## 2. Doğrulanmış Kod, Oynatıcı, Saat ve Arayüz Hataları (`SYNC-BUG #1` – `SYNC-BUG #7`)

Aşağıdaki 7 hatanın tamamı `src/lib/ingilizce/youtube-audio-player.ts`, `src/lib/ingilizce/real-media-engine.ts`, `src/lib/ingilizce/real-media-types.ts` ve `src/components/ingilizce/real-media-studio-view.tsx` dosyaları %100 satır satır okunarak doğrulanmıştır:

### `SYNC-BUG #1` [P0 KRİTİK] — Sıfır YouTube Reklam (Pre-Roll / Mid-Roll) Algılaması & Atlanamayan Reklam Kilidi
- **Konumlar:**
  - `src/lib/ingilizce/youtube-audio-player.ts:25` (`getDuration?: () => number` tanımlı ama **kod tabanında 0 kez çağrılıyor**)
  - `src/lib/ingilizce/youtube-audio-player.ts:231` (`iframe.className = "... pointer-events-none ..."`)
  - `src/lib/ingilizce/youtube-audio-player.ts:331` (`postPlaySeekTargetSec` reklam sırasında `PLAYING` geldiğinde sıfırlanıyor)
  - `src/lib/ingilizce/youtube-audio-player.ts:489-502` (`getCurrentTime()` yalnızca `if (loadedId && loadedId !== this.currentVideoId)` kontrolü yapıyor)
  - `src/components/ingilizce/real-media-studio-view.tsx:1575-1705` (`rAF` döngüsü + `recordRealMediaPlayback` `localStorage` kaydı)
- **Mekanizma ve Etki:**
  1. Movieclips gibi para kazanılan kanallarda (özellikle mobil Android Chrome'da) video başlamadan önce 6–30 sn ön-reklam oynar.
  2. Reklam sırasında YouTube IFrame API `getPlayerState() === 1 (PLAYING)` döndürür; `getVideoData()?.video_id` boş string `""` (bu durumda `if (loadedId && ...)` atlanır!) veya hedef video ID'si olarak kalabilir; ancak **`getDuration()` reklamın süresini** (ör. `15s` / `30s`, videonun gerçek `248s` süresi yerine) döndürür ve `getCurrentTime()` `0 → 30s` boyunca artar.
  3. Bizim `rAF` döngüsü reklam saniyelerini gerçek klip saniyesi sanıp `MediaSyncClock`'a yazar → **reklam oynarken Elrond ve Boromir altyazısı kendi kendine ilerler**, `localStorage` (`recordRealMediaPlayback`) reklam saniyesini kaydeder ve `postPlaySeekTargetSec` tüketildiği için reklam bitince video yanlış saniyeden devam eder.
  4. Üstelik `iframe` `pointer-events-none` ve üstünde `z-10` dokunma katmanı (`real-media-video-tap-overlay`) olduğu için kullanıcı reklamı atlamak istediğinde **"Skip Ad / Reklamı Atla"** düğmesine dokunamaz.

### `SYNC-BUG #2` [P0 KRİTİK] — Sentetik `wordTimings`'in Akustik Gibi Sunulması ve Kaba/Genişletilmiş Segmentlerde Varsayılan Karaoke Vurgusu
- **Konumlar:**
  - `src/lib/ingilizce/real-media-types.ts:58` (`wordTimings` yorumu gerçek ses dalga formundan çıkarıldığı iddiasında)
  - `src/lib/ingilizce/real-media-engine.ts:556-687` (`findActiveWordState` ve `findActiveSegmentAndWord` tüm `wordTimings` demetlerine körü körüne güvenir)
  - `src/components/ingilizce/real-media-studio-view.tsx:679` (`fsWordHighlightEnabled` varsayılan `true`) ve `3733-3767` (tam ekran turkuaz vurgu `bg-teal-400`)
- **Mekanizma ve Etki:**
  - `80/80` klibin hiçbirinde artık gerçek akustik kelime zamanlaması kalmadığı hâlde (`Bölüm 3` kanıtlarına bkz.), motor her kelimenin süresini karakter sayısına göre doğrusal bölüp gerçek sesmiş gibi 60 FPS turkuaz vurguyla yürütür.
  - Özellikle `6–12 sn`'ye yayılmış sessizlik-yutan bloklarda (`rm-mov-23-s4` `23.4–35.0s` gibi) konuşma henüz başlamadan veya çoktan bittikten sonra parlak turkuaz vurgu ekranda kelime kelime ilerlemeye devam eder — kullanıcının *"konuşmuyorken bile altyazı kendi kendine ilerliyor"* şikayetinin birincil çalışma-zamanı sebebidir.

### `SYNC-BUG #3` [P1 YÜKSEK] — Duraklatıldığında Canlı Video Karesinin Statik `hqdefault.jpg` Kapak Resmiyle Örtülmesi
- **Konum:** `src/components/ingilizce/real-media-studio-view.tsx:3111-3116` ve `3642-3680`
- **Mekanizma ve Etki:**
  - `showPosterBackdrop` koşulu `overlayMode === "paused"` durumunu içerir (`satır 3114`).
  - Kullanıcı bir repliği veya konuşmacıyı kontrol etmek için videoyu duraklattığında (tam ekran veya normal modda), videonun o anki gerçek karesi `hqdefault.jpg` (`opacity-55` + `bg-black/30`) ile örtülür.
  - Headless Chromium doğrulamasıyla `Bypor4e04rg` videosunun `hqdefault.jpg` karesinin tam olarak kırmızı `RT` logolu 9 Yüzük Kardeşi görseli olduğu doğrulandı — kullanıcının `0:26` ekran görüntüsündeki arka plan birebir budur. Kullanıcı duraklattığında kimin konuştuğunu videodan göremez, görsel-altyazı bütünlüğü kopar.

### `SYNC-BUG #4` [P1 YÜKSEK] — Agresif Sessizlik-Tutma Sabitleri ve Duraklatmada Sessizlik İçinde Eski Repliği Zorlama
- **Konum:** `src/lib/ingilizce/real-media-engine.ts:1429-1554` (`resolveSubtitleDisplayState`)
- **Mekanizma ve Etki:**
  - `SHORT_INTER_SEGMENT_HOLD_SEC = 2.4`: İki segment arasındaki sessizlik `<= 2.4 sn` ise bitmiş eski cümleyi tüm sessizlik boyunca ekranda yapışık tutar.
  - `FULLSCREEN_SPEECH_TAIL_HOLD_SEC = 0.95`: Uzun sessizliklerde bile konuşma bittikten sonra neredeyse 1 tam saniye boyunca eski cümleyi ekranda tutar.
  - `satır 1479`: `!isPlaying` (duraklatılmış) iken kullanıcı 20 saniyelik sessizliğin tam ortasında duraklatsa dahi `showSpeechInFullscreen: true` zorlanarak konuşmayan sahnede ilgisiz eski replik gösterilir.

### `SYNC-BUG #5` [P1 YÜKSEK] — İlk Kare Çözümlenirken (`0.00s` Takılıyken) `+465 ms` İleri Saat Ekstrapolasyonu
- **Konum:** `src/components/ingilizce/real-media-studio-view.tsx:1564-1643`, `src/lib/ingilizce/real-media-engine.ts:242-245, 441-513`
- **Mekanizma ve Etki:**
  - YouTube `liveState === 1 (PLAYING)` döndürdüğü ilk anda video çözücü henüz `0.00s` karesinde beklerken bile `MediaSyncClock` `MAX_EXTRAPOLATION_SEC = 0.42s` + `SYNC_LEAD_SEC = 0.045s` = **`+465 ms`** ileriye koşar.
  - `rm-mov-23-s1` gibi `startSec: 0.4` olan sahnelerde daha ilk ses karesi duyulmadan `s1` aktif olur ve ilk kelime turkuaz yanar.

### `SYNC-BUG #6` [P1 YÜKSEK] — `handleTogglePlayPause` İçinde YouTube `PLAYING` Olmadan `trackWords = true` Yakılması
- **Konum:** `src/components/ingilizce/real-media-studio-view.tsx:1996`
- **Mekanizma ve Etki:**
  - Kullanıcı Oynat'a bastığı anda, YouTube henüz tamponlama (`buffering`) aşamasındayken `applyVisualPosition(startTarget, true, true)` (`trackWords = true`) çağrılır. Ses henüz başlamadığı hâlde aktif kelimenin vurgusu hemen yanar.

### `SYNC-BUG #7` [P1 YÜKSEK] — Mobilde Erken Düşen `850 ms` Seek Koruması ve `0.75s` Soğuk-Başlatma Toleransı
- **Konum:** `src/components/ingilizce/real-media-studio-view.tsx:1451, 1848, 1918, 1999` ve `src/lib/ingilizce/youtube-audio-player.ts:336`
- **Mekanizma ve Etki:**
  - `seekGuardUntilRef` sabit `850 ms` olarak ayarlıdır. Mobil şebekelerde YouTube `seekTo()` işleminin oturması sıkça `1.0–2.2 sn` sürer; `850 ms` dolduğunda koruma düşer ve `shouldAcceptPolledTime` eski (seek öncesi) `rawSec` değerini kabul ederek altyazıyı geriye zıplatıp sonra tekrar ileri fırlatır.
  - Soğuk başlatmada `postPlaySeekTargetSec` doğrulaması (`satır 336`: `Math.abs(actual - target) > 0.75`) **`750 ms`'ye kadar olan başlangıç kaymasını** düzeltmeden bırakır. Bu, özellikle `clipStartSec >= 4s` olan `10` Cohort A klibinde ve kaldığın yerden devam (`resume`) senaryosunda kalıcı başlangıç kayması yaratır.

---

## 3. Tüm 80 Klip (`4.672` Segment) Veri ve Kaynak SRT Adli Taraması

80 klibin tamamı (`public/data/real-media/clips/*.json`) ve 20 yeni klibin + örnek eski kliplerin doğrudan ham HuggingFace `ChristophSchuhmann/movie-clips` SRT kaynakları kırpmasız taranarak iki kesin kohorta ayrılmıştır:

### 3.1. Kohort Karşılaştırma Özeti (`80 / 80` Klip)

| Metrik | Kohort B (`21` Klip: `rm-mov-22` + `rm-mov-23..42`) | Kohort A (`59` Orijinal Klip) | Toplam (`80` Klip) |
| --- | ---: | ---: | ---: |
| Toplam Segment | `852` | `3.820` | `4.672` |
| Segment Sınırı Hassasiyeti | **BOZUK** (`%83–100` tam sn / `0.1s` ızgara; `16/20` yeni klip `%100` tam sn ham SRT) | **GERÇEK MİLİSANİYE** (`%1–33` `0.1s` ızgara; orijinal altyazı/DTW sınırları korunmuş) | `21` bozuk / `59` sağlam sınır |
| Gerçek Akustik `wordTimings` | **`0 / 21`** (`100%` sentetik) | **`0 / 59`** (`T-42`/`T-43` tarafından sentetikle ezildi!) | **`0 / 80` (%0 akustik!)** |
| Aşırı Gerilmiş Segment (`wps` çok düşük / sessizlik yutan) | **`54` segment** | **`63` segment** | **`117` segment** |
| Uzun Çok-Cümleli Segment (`>= 5s`, sahte `0.18–0.22s` ara) | **`19` segment** | **`33` segment** | **`52` segment (`31` klip)** |
| Absürt Uzun Tekil Kelime (`>= 0.95s` / kelime) | **`279` kelime** | **`203` kelime** | **`482` kelime (`63` klip, maks `2.066s`)** |
| Büyük Konuşma Boşluğu (`>= 8s`) | **`43` boşluk** | — | `rm-mov-23`'te `24.2s` + `19.0s` kayıp diyalog dâhil |

---

### 3.2. Kohort B Derin Analizi (`21` Klip: `rm-mov-22` ve Tüm `T-43` Klipleri `rm-mov-23`..`rm-mov-42`)

Bu 21 klibin **segment sınırlarının kendisi** güvenilmezdir (`±2 sn` ile `±15 sn` arası kayma, sessizlik yutma, atlanmış diyaloglar ve sese bakılmadan yapılmış elle bölme tahminleri):

#### A) `rm-mov-23` (`Bypor4e04rg` — *Yüzük Kardeşliği Kuruluyor*, Kullanıcının Ekran Görüntüsündeki Birebir Sahne)
- **Ham HF SRT Kanıtı:** `40/40` (%100) tam saniye (`00:XX:XX,000`) zaman damgası, VAD kapalı.
- **`s1 [0.4 → 8.0 = 7.6s]` (Elrond):** `"The Ring was made in the fires of Mount Doom."` + Elrond'un birkaç saniyelik dramatik sessizliği + `"Only there can it be unmade."` tek blokta birleştirilmiş; sentetik `wordTimings` araya yalnızca `0.22s` (`4.736 → 4.956`) koyduğu için Elrond sustuğunda vurgu 2. cümleyi erken yürütüyor.
- **`s3 [19.0 → 22.8 = 3.8s]` (Elrond):** 6 kelimelik (`"One of you must do this."`, gerçekte ~1.8s) cümle `3.8s`'ye gerilmiş (`1.58 wps`).
- **`s4 [23.4 → 35.0 = 11.6s]` (Boromir — EKRAN GÖRÜNTÜSÜNDEKİ `0:26` SEGMENTİ!):**
  - Ham HF SRT bloğu: `00:00:23,000 --> 00:00:35,000` (`12.0s` / 17 kelime = `1.47 wps`).
  - Whisper, Elrond'un repliği bittikten sonraki ~5–7 saniyelik sessiz yüz tepkisi çekimlerini Boromir'in repliğinin başına yutmuş.
  - Sentetik `wordTimings` her kelimeyi `0.47s – 1.045s` aralığına germiş: `"One"` `23.400–24.038`, `"does"` `24.038–24.611`, `"not"` `24.611–25.082`, `"simply"` `25.082–26.025` (**`943 ms`**), **`"walk"` `26.025–26.598`** (ekran görüntüsünde tam `0:26`!), `"guarded"` `31.125–32.170` (**`1.045 s`**).
  - Sonuç: `0:23.4–0:28` arasında sahnede kimse konuşmuyorken / Elrond tepkisi varken ekranda `BOROMİR` görünüp kelimeleri sessizlik üstünde yürütüyor.
- **`s5 [36–44 = 8s]`, `s6 [45–51 = 6s]`, `s7 [52–60 = 8s]`:** Aynı sessizlik-yutma ve 3 cümleyi `0.22s` sahte boşlukla sıkıştırma hatası devam ediyor.
- **`41+` Saniyelik Kayıp Diyalog & Ses Dinlenmeden Metin Yaması:**
  - `78.8 → 103.0` (`24.2s` boşluk): Gandalf'ın *"Do you not understand that while we bicker amongst ourselves, Sauron's power grows?!"* çıkışı, konsey kavgası ve Frodo'nun ilk *"I will take it!"* repliği tamamen kayıp.
  - `105.0 → 124.0` (`19.0s` boşluk): Frodo'nun tekrarlanan repliği kayıp.
  - Ham HF satır 12–13 Whisper bozulmasıydı (`"So much of it"`, `"Now I trust the elf"`), `T-43` sırasında ses doğrulanmadan `77.0–78.8 "Never trust an Elf!"` olarak yamalandı.

#### B) Kohort B İçindeki Diğer Ağır Kırılma Örnekleri (Ham HF SRT ile Doğrudan Doğrulandı)
- **`rm-mov-41` (`gDadfh0ZdBM`, The Matrix — Red Pill / Blue Pill):** Ham HF blok 1 = `0.00 → 29.52` (**`29.5 saniye`** içinde 7 kelime!). `T-43` sesi duymadan `startSec: 25` tahmin etti.
- **`rm-mov-40` (`f3mVNXbdOxo`, Spider-Man: Far From Home):** `90/90` tam saniye ham SRT; ham bloklar `59–70` (`11s`/4 kelime), `100–110` (`10s`/6 kelime), `257–282` (**`25s`** / 8 kelime!).
- **`rm-mov-26` (`vOulsEGvSCo`, LOTR Prologue):** Ham blok 1 = `0–18.92` (`18.9s`) ve `10s` bloklar (`80.92–90.92`, `100.92–110.92`); ses dinlenmeden elle bölündü (`9` gerilmiş segment).
- **`rm-mov-27` (`gtEKXaUkQRI`, LOTR Healing King Théoden):** Ham blok 1 = `0–8.78`, `156.98–166.98` (`10s`, Whisper halüsinasyonu `"Hey, Rohan"` ← gerçek `"Hail, Théoden King!"`); ses dinlenmeden elle bölündü.
- **`rm-mov-32` (`uT4gDtEhJKc`, Thor: The Dark World):** Ham blok 1 = `0–16.5` (`"..."`), bütün zaman çizelgesi kaba bloklu.
- **`rm-mov-35` (`67/67` tam sn), `rm-mov-38` (`65/65` tam sn) ve diğer tüm `rm-mov-24..39, 42`:** Tamamı aynı `ChristophSchuhmann/movie-clips` VAD'sız kaba Whisper SRT kaynağından gelmekte olup toplamda `54` aşırı gerilmiş blok, `279` `>= 0.95s` tekil kelime ve `43` `>= 8s` boşluk içerir.
- **`rm-mov-22` (`W7_c-R7i8F4`, LOTR Pelennor / I Am No Man):** `T-38`'den kalma olmasına rağmen aynı kaba tam-saniye sınıfında: `s1 [3.4–11 = 7.6s / 4 kelime = 0.53 wps]`, `s3 [15.4–24.1 = 8.7s / 9 kelime = 1.03 wps]`.

---

### 3.3. Kohort A Analizi (`59` Orijinal Klip — `3.820` Segment)

- **Sağlam Olan Kısım:** Bu 59 klibin **segment (`startSec`/`endSec`) sınırları** orijinal milisaniyelik altyazı/DTW kaynaklarından gelmektedir (`%1–33` `0.1s` ızgara oranı). Dolayısıyla Kohort B'deki gibi 5–15 saniyelik kaba sahne kayması bu 59 klipte genel bir sorun değildir.
- **Bozulan Kısımlar:**
  1. **`0 / 59` gerçek akustik `wordTimings`:** `T-42` (`SYNTH_T42`, sabit `0.14–0.24s` ara) ve `T-43` (`SYNTH_T43`, sabit `0.08/0.13/0.22s` ara) sentetik kelime üretimi tüm 59 klibin akustik kelime zamanlamalarını ezmiştir (`rm-ani-01-s77` içinde `"Track"` kelimesi tek başına **`2.066s`** sürüyor!).
  2. **`63` gerilmiş segment & `33` uzun çok-cümleli segment (`>= 5s`) & `203` `>= 0.95s` kelime:** İçinde sessizlik veya dramatik duraklama barındıran uzun segmentlerde sentetik kelime vurgusu gerçek konuşmadan kopar.
  3. **`10` klipte `clipStartSec >= 4s`:** `SYNC-BUG #7`'deki `0.75s` soğuk başlatma seek toleransından doğrudan etkilenebilir.

---

## 4. Dürüst Ortam ve Doğrulama Sınırı Bildirimi

- **Doğrudan Doğrulananlar (100% Kanıtlı):**
  - `real-media-engine.ts`, `youtube-audio-player.ts`, `real-media-studio-view.tsx`, `real-media-loader.ts`, `real-media-types.ts`, `vite.config.ts` kodlarının %100'ü satır satır okundu.
  - `80/80` klip JSON dosyasının (`4.672` segment, `33.719` kelime) tamamı sıfır kırpmayla tarandı.
  - `20/20` yeni klibin + örnek eski kliplerin doğrudan HuggingFace `ChristophSchuhmann/movie-clips` ham `URL`/`SRT` kayıtları karşılaştırıldı.
  - Canlı Headless Chromium (`http://localhost:3000`) üzerinde `rm-mov-23` (`Bypor4e04rg`) gömme meta verisi (`dur: 248`, `isPlayable: true`, başlık doğrulaması) ve `hqdefault.jpg` poster örtüşmesi ekran görüntüsüyle kanıtlandı.
- **Ortam Kısıtı Nedeniyle Doğrudan Dinlenemeyenler (Dürüst Beyan):**
  - Bu konteynerin veri merkezi IP'si YouTube oynatma akışlarında `errorCode: "auth"` (bot/oturum doğrulaması) döndürdüğü ve konteynerde `yt-dlp` / `whisper` / `faster_whisper` kurulu olmadığı için, **canlı YouTube ses akışı bu konteyner içinde dinlenememekte veya yeniden akustik forced-alignment çalıştırılamamaktadır.**
  - Bu kısıt bir sonraki fazdaki çözüm mimarisi açısından kritiktir: Sesini doğrulayamadığımız ve kaynak SRT'si 5–25 sn sessizlik yutan (`ChristophSchuhmann/movie-clips`) klipleri "elle tahmin ederek yamalamaya" çalışmak **kesinlikle başarısız olur ve kullanıcıya yeniden bozuk senkron sunar**.

---

## 6. İkinci Tur Ultra-Derin Yeniden Tarama Bulguları (`T-45` — `T-44`'te Görülmeyen Yeni Hatalar ve Düzeltmeler)

> **Tarih:** 2026-12-25 · **Kapsam:** Salt Okunur (`0` uygulama kodu / `0` klip JSON değişikliği)  
> **Tetikleyici (`T-45`):** *"Şimdi bu taradıklarında da hatalar vesaire olabilir veya daha önce göremediğin şeyler olabilir. Tekrar genel bir tara. Eminim ki daha fazla şey bulacaksın. İyice bir tara, bir bak bakayım gerçekten neler var."*

İkinci turda yalnızca `rm-mov-23` veya reklam/saat yüzeyine değil; **tüm yaşam döngüsü (`visibilitychange`, `settingsOpen`, mobil ekran kilidi, `cueClip` sahne geçişi), döngü/seek koruma matematiği, `syncOffsetSec` tutarlılığı, tam ekran dokunma/kaydırma etkileşimleri, TTS↔YouTube geçişi, PWA Workbox önbellek limiti, 80/80 canlı YouTube `oEmbed` erişimi ve 59 Kohort A klibinin metin/çeviri/boşluk/cue/katalog bütünlüğü** satır satır yeniden tarandı. Sonuç: **`12` yeni çalışma-zamanı/arayüz hatası (`SYNC-BUG #8`–`#19`)** ve **`7` yeni veri/katalog/Kohort A hatası (`DATA-BUG #1`–`#7`)** bulundu.

---

### 6.1. `T-44` Varsayımlarına Dürüst Düzeltmeler (Öz-Eleştiri)
1. **Kohort A (`59` orijinal klip) "tamamen tertemiz" değil:** `T-44`'te Kohort A yalnızca sentetik `wordTimings` ve gerilmiş segment açısından ele alınmıştı. `T-45` taraması Kohort A içinde de **doğrudan düşmüş/kesik İngilizce kelimeler** (`rm-talk-jobs#19`, `rm-ani-22#54`), **12–16 saniyelik boşlukla ikiye bölünmüş tek cümleler** (`rm-mov-20#23→24`, `rm-ani-10#5→6`), **kaymış Türkçe çeviri** (`rm-ani-22#63`), **klip sınırları dışında kalan `4` ölü sahne ipucu (OOB cue)** (`rm-ani-07`, `rm-ani-15`, `rm-tlk-01`, `rm-nws-02`), **`22` etiketsiz `>= 10s` orta-klip boşluğu** ve **`21` Kohort A + `3` Kohort B = `24` katalog `wordCount` uyumsuzluğu** olduğunu ortaya çıkardı.
2. **80/80 sentetik `wordTimings` matematiksel kesinleşti:** Tüm 80 klipte noktalama işareti (`, . ! ? ; : —`) dışındaki komşu kelime çiftleri tarandığında **58/59 Kohort A klibinde `0` noktalama-dışı kelime arası boşluk** bulundu (`real-media-engine.ts:553` ve `621` yorumlarının iddia ettiği *"gerçek ses dalga formundan çıkarılmış akustik zamanlar"* tüm 80 klipte artık geçerli değil).
3. **`rm-mov-22` (`W7_c-R7i8F4`, LOTR Pelennor) kontrolü:** Sahne içindeki `Orc Captain` / Korsan Gemileri diyalogları hatalı birleştirme değil, sinema kurgusunun gerçek paralel sahnesidir; ancak `rm-mov-22`'nin ilk 3 ve son 3 segmenti `0.1s` tam/ondalık ızgaralı ve ağır gerilmiş (`3.4–11.0s` = `7.6s` / 4 kelime) olduğundan yine Kohort B sınıfında kalır.
4. **`vite.config.ts` Workbox regex kontrolü:** Satır `81` `urlPattern: /\/data\/real-media\/clips\/.*\.json(\?.*)?$/i` `?v=...` sorgusunu doğru yakalıyor (sağlam); ancak `maxEntries: 80` değeri tam 80 klip için **0 revizyon payı** bırakıyor (yeni klip veya revizyon geçişinde eski önbellek girdileri sınırda sıkışır).

---

### 6.2. Yeni Bulunan Çalışma-Zamanı, Saat, Döngü ve Arayüz Hataları (`SYNC-BUG #8` – `SYNC-BUG #19`)

#### `SYNC-BUG #8` [P0 KRİTİK] — Sıfır `visibilitychange` / `pagehide` / Mobil Ekran Kilidi & Arka Plan Sekmesi Yönetimi
- **Konum:** `src/components/ingilizce/real-media-studio-view.tsx:1358-1369` (ve dosyanın tamamı)
- **Mekanizma:** `RealMediaStudioView` yalnızca uygulama içi sekme değişiminde (`!isTabActive`) oynatmayı duraklatır; `document.visibilitychange` (`hidden`) veya `pagehide` dinleyicisi **hiç yoktur**.
- **Etki:** Android Chrome kullanıcısı ekranı kilitlediğinde, başka uygulamaya geçtiğinde veya tarayıcıyı küçülttüğünde `rAF` durur ama YouTube bağımsız askıya alınabilir veya devam edebilir. Kullanıcı geri döndüğünde `performance.now() - anchorPerfMs` dakikalarca atlamış olur, oynatıcı `status` durumu YouTube'un gerçek durumuyla kopar ve `MediaSession` / `WakeLock` eşgüdümü sağlanmaz.

#### `SYNC-BUG #9` [P0 KRİTİK] — `syncOffsetSec` Hesap Tutarsızlıkları, Duraklatmada Kelime Yakma ve Kalıcılık Eksikliği
- **Konum:** `src/components/ingilizce/real-media-studio-view.tsx:965-968, 1645-1695, 1748, 2053, 2085, 2116, 2153`
- **Mekanizma ve Etki:**
  1. `hasReachedClipEnd` (`satır 1672`) `rawSec >= clipEndSec - 0.05` kontrolünü **`syncOffsetSec` olmadan** yapar → negatif ofsette son replik erken kesilir.
  2. `commitScrubberRatio` (`satır 2153`) ve `handleJumpRelative` (`satır 2116`) `syncOffsetSec`'i yok sayarken `handleSeekToSegment` (`satır 2053`) ve `handleSeekToWord` (`satır 2085`) ofseti çıkarır → aynı ekranda iki farklı zaman koordinat sistemi çakışır.
  3. `setFineSyncOffset` (`satır 965-968`) duraklatılmış/tamponlanan durumda bile `trackWords = true` geçirerek video dururken kelime vurgusunu yakar.
  4. `handleOpenClip` (`satır 1748`) her yeni sahne açılışında `syncOffsetSec`'i `0`'a sıfırlar ve `localStorage`'a (`RealMediaProgressSnapshot`) kaydetmez → Bluetooth kulaklık kullanan kullanıcı her videoda gecikme ayarını baştan girmek zorunda kalır.

#### `SYNC-BUG #10` [P1 YÜKSEK] — Tembel Klip JSON Hidrasyon Yarışı & Sahne Geçişinde (`cueClip`) `220 ms` Erken Kilit Açılması
- **Konum:** `src/components/ingilizce/real-media-studio-view.tsx:1381-1425, 1740-1759, 2000`
- **Mekanizma ve Etki:**
  1. Önbelleksiz bir sahne açıldığında JSON gelmeden `activeClip.segments` boştur (`[]`); kullanıcı JSON tamamlanmadan Oynat'a basarsa `handleTogglePlayPause` boş dizi üzerinde çalışır, YouTube boş segmentlerle başlar ve JSON geldiğinde `rAF` efekti (`satır 1719`) sökülüp yeniden kurulur.
  2. Oynatıcı içinden `Önceki/Sonraki Sahne` ile Klip A'dan Klip B'ye geçerken (`satır 1416-1424`), mevcut `YoutubeAudioController` `existing.cueClip(...)` ile yeniden kullanılır ve `isTransitioningRef.current = false` **sadece `220 ms` sonra** açılır — oysa `cueVideoById` henüz Klip B'yi yüklememiş olabilir ve Klip A'nın bayat `onStateChange` / `getCurrentTime()` değerleri bu pencerede Klip B'ye sızabilir.

#### `SYNC-BUG #11` [P1 YÜKSEK] — Soğuk Durumda (`-1`/`5`/`0`) `seekTo(..., autoPlay=false)` ve `play()` `Math.floor(initialStartSec)` Kayması
- **Konum:** `src/lib/ingilizce/youtube-audio-player.ts:403-413, 433-463`
- **Mekanizma ve Etki:**
  1. `seekTo(sec, false)` soğuk durumlarda (`-1`/`5`/`0`) `postPlaySeekTargetSec = null` yapıp doğrudan `player.seekTo(safeSec, true)` çağırır; YouTube IFrame API'de bu çağrı ya videoyu beklenmedik şekilde kendiliğinden başlatır ya da ilk oynatma öncesi sessizce düşürülür.
  2. `play()` içindeki `Math.abs(safeFallback - Math.floor(this.initialStartSec)) > 0.35` karşılaştırması kesirli başlangıçları `Math.floor` ile kırptığından `300 ms`'ye kadar başlangıç kaymasını atlar; mobil tarayıcılarda `cueVideoById` `startSeconds` parametresini yuttuğunda `postPlaySeekTargetSec` `null` kaldığı için video `0:00`'dan başlayabilir.

#### `SYNC-BUG #12` [P0 KRİTİK] — Kilitli Cümle Tekrarında (`Tekrar`) 60 Hz Seek Fırtınası (`<= 1.25s` Erken Seek-Guard Düşmesi)
- **Konum:** `src/components/ingilizce/real-media-studio-view.tsx:1615-1622` ve `1696-1716`
- **Mekanizma ve Etki:**
  - `satır 1616-1622`: `Math.abs(rawSec - seekTargetRef.current) <= 1.25` koşulu sağlanır sağlanmaz `seekGuardUntilRef.current = 0` yapılır!
  - `1.25 sn`'den kısa bir cümle (ör. `"No!"`, `"Wait!"`, `"One of you must do this."` vb.) **`Tekrar` (Locked Segment Loop)** modundayken cümlenin sonuna gelindiğinde `ctrl.seekTo(loopTarget)` çağrılır.
  - Ancak cümlenin sonundaki eski `rawSec` değeri **zaten `loopTarget`'a `<= 1.25 sn` uzaklıktadır!** Dolayısıyla bir sonraki `rAF` karesinde (`16 ms` sonra, YouTube henüz `seekTo`'yu işlemeden!) `shouldAcceptPolledTime` eski bitiş saniyesini kabul edip `seekGuardUntilRef`'i sıfırlar ve `evaluateLockedSegmentLoop` **YouTube yanıt verene kadar saniyede 60 kez üst üste `ctrl.seekTo(loopTarget)` ateşler!** Aynı hata `< 1.25s` mesafedeki kelime tıklamalarında ve kısa `Önceki Cümle` geçişlerinde de tetiklenir.

#### `SYNC-BUG #13` [P1 YÜKSEK] — `findActiveSegmentIndex` `-350 ms` Erken Düşüşü & Üst Üste Binen Erken-Başlama Eşikleri (`185–395 ms`)
- **Konum:** `src/lib/ingilizce/real-media-engine.ts:370, 387, 1488, 1517`
- **Mekanizma ve Etki:**
  - `satır 370`: `if (currentSec < segments[0].startSec - 0.35) return -1;` → `startSec - 0.35` ile `startSec` arasında döngü eşleşmez ama `satır 387` doğrudan `return 0;` düşüşü yaptığı için 1. cümle konuşmadan **`350 ms` önce** aktifleşir.
  - `resolveSubtitleDisplayState` içinde ilk segment `-0.22s` (`satır 1488`), sonraki her segment `-0.14s` (`satır 1517`) erken yakılır; `DEFAULT_YT_LEAD_COMP_SEC = +0.045s` ile toplandığında altyazı gerçek sesten **`185–395 ms` erken** ekrana fırlar.

#### `SYNC-BUG #14` [P1 YÜKSEK] — Tam Ekran Tüm Cümleler Çekmecesinin (`FullscreenCinemaTranscriptSheet`) Her 2–4 Saniyede Kullanıcı Kaydırmasını Geri Çekmesi
- **Konum:** `src/components/ingilizce/real-media-fullscreen-overlays.tsx:588-597`
- **Mekanizma ve Etki:** Normal moddaki transkript çekmecesi (`real-media-studio-view.tsx:2433-2442`) yalnızca açıldığında bir kez kaydırırken (`[transcriptSheetOpen]`), tam ekran transkript çekmecesi `[open, activeSegmentIndex]` bağımlılığıyla çalışır ve oynatmayı duraklatmaz. Kullanıcı tam ekranda ilerideki veya gerideki bir repliği aramak için listeyi kaydırırken video arkada oynadığı için **her yeni cümlede liste zorla aktif cümleye geri zıplar**.

#### `SYNC-BUG #15` [P1 YÜKSEK] — Doğal YouTube Bitişinde İlerleme Kaydının Atlanması & Spontan Tamponlamanın Arayüzde Görünmemesi
- **Konum:** `src/components/ingilizce/real-media-studio-view.tsx:1463-1474, 1564-1573, 1633-1641, 1679`
- **Mekanizma ve Etki:**
  1. YouTube videosu `clipEndSec`'ten önce doğal bitiş (`ev.data === 0`, `"ended"`) verirse `onStateChange` yalnızca `status = "ended"` yapar; `clipCompletedRef` ve `recordRealMediaPlayback(..., { completed: true })` çağrılmaz (sahne "Tamamlandı" olarak kaydedilmez).
  2. Oynatma sırasında YouTube kendiliğinden tamponlamaya (`liveState === 3`) girdiğinde `rAF` saati dondurur (`satır 1633-1641`) ama React `status` değerini `"buffering"` yapmaz → video donmuş beklerken arayüz hâlâ "Oynatılıyor" gösterir.

#### `SYNC-BUG #16` [P1 ORTA] — Tam Ekranda Tek Dokunuşun HUD Gösterirken Zorla Duraklatması & CSS Tam Ekranda Android Geri Tuşu
- **Konum:** `src/components/ingilizce/real-media-studio-view.tsx:1289-1313, 3144-3153, 3684-3714`
- **Mekanizma ve Etki:**
  1. Tam ekranda `handleVideoSurfaceTap` (`satır 3144`) hem `revealFsHud(2400)` hem de `handleTogglePlayPause()` çağırır. Kullanıcı YouTube alışkanlığıyla yalnızca süreyi görmek veya `⋯` menüsüne basmak için ekrana bir kez dokunduğunda **video zorla duraklatılır** (üstüne `SYNC-BUG #3` yüzünden kapak resmi açılır).
  2. Yerel Fullscreen API başarısız olup CSS tam ekran yedeğine düşülen cihazlarda (iOS Safari / iframe kısıtı) `history.pushState` / `popstate` koruması olmadığı için Android donanım Geri tuşu tam ekrandan çıkmak yerine uygulamadan/sayfadan çıkabilir.

#### `SYNC-BUG #17` [P2 ORTA] — Çevrimdışı TTS Modu Kelime Atlama, TTS→YouTube Senkron Boşluğu ve `lookup` Modunda Kaydırma Çakışması
- **Konum:** `src/components/ingilizce/real-media-studio-view.tsx:372-384, 1061-1135, 1797, 2075, 4399`
- **Mekanizma ve Etki:**
  1. Çevrimdışı TTS modunda belirli bir kelimeye atlamak (`handleSeekToWord`) tüm cümleyi 0. kelimeden baştan okutur.
  2. TTS modundan YouTube moduna geri geçildiğinde (`handleSwitchAudioSource`) YouTube konumu güncellenmez; `shouldSeekYoutubeOnResume` `1.5s` eşiği yüzünden eski YT saniyesine yakın bir yerde oynatma yanlış konumdan devam edebilir.
  3. Normal modda `tapMode === "lookup"` iken `FocusedCinemaSubtitle` üzerindeki `onPointerDownCapture={onPauseForLookup}`, uzun bir cümleyi mobilde aşağı kaydırmaya çalışan kullanıcının ilk parmak temasında dahi videoyu hemen duraklatır.

#### `SYNC-BUG #18` [P2 DÜŞÜK] — Normal Modda Kelime Vurgusu Anahtarı Eksikliği, Çift `data-testid` ve Workbox `maxEntries: 80` Sınırı
- **Konum:** `src/components/ingilizce/real-media-studio-view.tsx:2656, 2686, 2914, 2954, 4803-4887`, `vite.config.ts:86`
- **Mekanizma ve Etki:**
  1. `fsWordHighlightEnabled` (kelime vurgusunu kapatma) anahtarı yalnızca tam ekran `⋯` menüsündedir; normal modda kullanıcı sentetik kelime vurgusunu kapatamaz.
  2. Mobil Filtre alt çekmecesi açıldığında masaüstü satır içi filtreleriyle aynı `data-testid="rm-level-*"` ve `data-testid="rm-status-*"` öznitelikleri DOM'da iki kez bulunur.
  3. `vite.config.ts:86` `maxEntries: 80` ayarı mevcut 80 kliple birebir sınırdadır; revizyon değişiminde veya yeni klipte önbellek tahliyesi başlar (`160` olmalı).

#### `SYNC-BUG #19` [P1 YÜKSEK] — `Ayarlar` Modalı Açıldığında YouTube / TTS Oynatmasının Duraklatılmaması
- **Konum:** `src/components/ingilizce/real-media-studio-view.tsx:1317, 1358-1369, 2322`
- **Mekanizma ve Etki:** `settingsOpen === true` olduğunda yalnızca tam ekrandan çıkılır (`satır 1317`) ve klavye kısayolları engellenir (`satır 2322`), **ancak oynayan YouTube veya TTS sesi duraklatılmaz** (`satır 1358` yalnızca `!isTabActive` kontrol eder). Kullanıcı normal modda (veya tam ekrandan çıkıp) Ayarlar'ı açtığında film sesi yüksek sesle arkada oynamaya devam eder.

---

### 6.3. Yeni Bulunan Veri, Katalog ve 80/80 Canlı YouTube Bulguları (`DATA-BUG #1` – `DATA-BUG #7`)

1. **`DATA-BUG #1` — 80/80 Canlı YouTube `oEmbed` Doğrulaması & 20/20 Kohort B Ondalık Izgara Kanıtı:**
   - Tüm 80/80 YouTube video ID'si canlı `youtube.com/oembed` üzerinden **`80/80 HTTP 200 OK`** döndü (`0` silinmiş, `0` gömme engelli). *(Not: Konteyner IP'si `watch?v=` isteğinde YouTube `LOGIN_REQUIRED` bot duvarına takıldığından kesin `lengthSeconds` karşılaştırması yalnızca `oEmbed` + mevcut katalog üzerinden doğrulanabildi.)*
   - **`rm-mov-23..42` (`20/20` klibin tamamı)** segment sınırlarında **`%99–100` yalnızca `0.1s` (ondalık) ızgara** ve **`%24–70` tam `.0/.5` saniye** taşır (milisaniye/yüzdelik hassasiyet **sıfır**).
   - **`58/59` Kohort A klibinde `0` noktalama-dışı kelime arası boşluk** vardır → 80/80 klibin tamamında `wordTimings` %100 sentetiktir.
2. **`DATA-BUG #2` — Kohort A İçinde Doğrudan Düşmüş/Eksik İngilizce Kelimeler, 12–16 sn Bölünmüş Cümleler ve Kaymış Çeviri:**
   - `rm-talk-jobs#19` (*Steve Jobs · Stanford*): `"...and that my father had never graduated from"` → sonraki satır `"She refused to sign the final adoption papers."` (**`"high school."` İngilizceden tamamen düşmüş**, oysa Türkçe çeviride *"liseden"* duruyor!).
   - `rm-ani-22#54` (*TED-Ed · Berlin Wall*): `"...caused mass demonstrations for free travel and demands for"` → sonraki satır `"On the evening of November 9, 1989..."` (**`"democracy."` İngilizceden tamamen düşmüş**, Türkçede *"demokrasi"* duruyor!).
   - `rm-ani-22#63`: `EN="we can also break down."` karşısında `TR="yine bizim tarafımızdan yıkılabileceğinin bir hatırlatıcısı olarak hâlâ ayakta duruyor."` (`3.78×` oran — önceki cümlenin yarısı sonraki satıra taşmış).
   - `rm-mov-20#23→24` (*Spider-Man: Homecoming*): `"You're messing with things you don't"` (`135.06–136.86`) → **`12.3s` boşluk** → `"understand!"` (`149.21`)!
   - `rm-ani-10#5→6` (*Shrek*): `"I wanted to show you"` (`19.1–20.2`) → **`16.3s` boşluk** → `"before."` (`36.47`)!
   - `rm-ani-16#37→38` (*Despicable Me 3*): `"I'm not"` → **`5.1s` boşluk** → `"enjoying this!"`.
3. **`DATA-BUG #3` — `4` Klip Dışı Ölü Sahne İpucu (Out-of-Bounds `cues`):**
   - `rm-ani-07` (*Rango*): cue `[1.0–29.48]` ama `clipStartSec = 29.98` (klip başlamadan biter, **asla görünmez**).
   - `rm-ani-15` (*Megamind*): cue `[1.0–12.04]` ama `clipStartSec = 7.04` (klipten 6 sn önce başlar).
   - `rm-tlk-01` (*Bill Gates · Ellen*): cue `[255.1–258.259]` ama `clipEndSec = 240.53` (klip bittikten 15 sn sonra, **asla görünmez**).
   - `rm-nws-02` (*Vox*): cue `[369.2–378.8]` ama `clipEndSec = 327.28` (klip bittikten 42 sn sonra, **asla görünmez**).
4. **`DATA-BUG #4` — `24 / 80` Klipte Katalog `wordCount` Tutarsızlığı:**
   - `real-media-catalog.ts` içindeki `wordCount` değeri `24` klipte (`21` Kohort A + `3` Kohort B: `rm-mov-30/31/35`) diskteki JSON'dan farklıdır (`rm-mov-35`: `425 != 439`, `rm-mov-31`: `316 != 325`, `rm-ani-19`: `596 != 604`, `rm-nws-01`: `1291 != 1297` vb.).
5. **`DATA-BUG #5` — Sözlük Lookup Boşluğu (`6-6`, `24-7`), Ultra-Uzun (`>= 9s`) ve Aşırı Hızlı/Yavaş Segmentler:**
   - `mapSegmentWordIndexToLookupIndex` `rm-mov-07-s14` (`"6-6"`) ve `rm-nws-01-s81` (`"24-7"`) için `null` döner.
   - `23` segment `>= 9.0s` (`rm-ser-06#1` **`12.96s`**, `rm-mov-23#3` `11.60s`, `rm-nws-01#77` `10.74s`, `rm-ani-18#79` `10.46s` / 7 kelime!, `rm-ani-01#65` `10.08s`, `rm-ani-07#0` `9.09s` / 5 kelime!).
   - `37` Kohort A klibinde aşırı hızlı (`> 6.5 wps`, `rm-mov-09#68` `9.5 wps`) veya aşırı yavaş (`< 1.15 wps`, `rm-ani-01#44` `0.51 wps` — 4 kelime `7.80s`!) segmentler ve `60` sonlanmamış cümle ortası bölünme bulunur.
6. **`DATA-BUG #6` — `22` Etiketsiz `>= 10s` Orta-Klip Sessizlik Boşluğu:**
   - Uzun giriş boşluklarının tamamında (`8/8` klip, `16.5s–124.2s`) açılış ipucu mevcutken; klip ortasında `>= 10s` süren **`22` etiketsiz boşluk** (`rm-movie-sintel` `104.2s` / `62.1s` / `51.9s`, `rm-ani-07` `54.1s`, `rm-ani-16` `15.7s`, `rm-ani-06` `14.4s` vb.) hâlâ sessiz/etiketsiz kalır.
7. **`DATA-BUG #7` — Çift JSON Şeması & Küçük Çeviri Kusurları:**
   - `60` klip JSON'u (`rm-mov-01..22` + `ser`/`ani`/`talk`/`nws`) yalnızca `{ id, segments, cues? }` tutarken `20` klip (`rm-mov-23..42`) `youtubeId`/`clipStartSec`/`clipEndSec` alanlarını tekrarlar; `rm-ani-09#111` İngilizce soru cümlesinde Türkçe `?` eksiktir.

---

## 7. Bir Sonraki Komutta Uygulanacak Yükseltilmiş 5 Fazlı Master Çözüm Planı (`T-44` + `T-45` Tamamı)

Bir sonraki komutta onay alındığında, `SYNC-BUG #1`–`#19` ve `DATA-BUG #1`–`#7`'nin **tamamı** sıfır geçici yamayla 5 fazda kökünden çözülecektir:

### Faz 1 — Oynatıcı, Reklam Koruması, Saat, Döngü & Yaşam Döngüsü Kök Düzeltmeleri (`SYNC-BUG #1, #3–#15, #19`)
1. **Gerçek YouTube Reklam (Pre-Roll / Mid-Roll) Algılayıcısı & "Reklamı Atla" Erişimi (`SYNC-BUG #1`):** `getDuration()` + `video_id` ile `ad-playing` tespiti; reklam süresince saat, altyazı, `localStorage` kaydı ve `postPlaySeekTargetSec` tüketiminin dondurulması; yalnızca reklam boyunca `iframe` etkileşiminin açılması.
2. **Kilitli Cümle Tekrarı (`Tekrar`) 60 Hz Seek Fırtınası Kök Çözümü (`SYNC-BUG #12`):** `seekGuardUntilRef` kilidinin yalnızca `<= 1.25s` yakınlıkla değil, gerçek **hedef-yönlü yakınsama + minimum bekleme eşiği (`minGuardMs`)** ve hedef bazlı tekil debounce ile çözülmesi; mobil `seekGuard` tavanının `1800 ms`'ye çıkarılması ve soğuk `postPlaySeekTargetSec` toleransının `0.75s → 0.25s` indirilmesi (`SYNC-BUG #7`, `#11`).
3. **Yaşam Döngüsü Korumaları (`SYNC-BUG #8, #10, #15, #19`):** `document.visibilitychange` (`hidden`) + `pagehide` + `settingsOpen === true` anlarında YouTube/TTS duraklatma ve saat dondurma; dönüşte temiz yeniden hizalama; doğal YouTube `"ended"` (`ev.data === 0`) anında `recordRealMediaPlayback({ completed: true })`; spontan tamponlamada (`liveState === 3`) React `status = "buffering"` güncellemesi; tembel JSON hidrasyon bekçisi ve `cueClip` geçiş izolasyonu.
4. **Saat, Sessizlik & `syncOffsetSec` Birliği (`SYNC-BUG #4, #5, #6, #9, #13`):**
   - `0.00s` decode duraklamasında `+420 ms` ekstrapolasyonun engellenmesi; `handleTogglePlayPause`'ta `PLAYING` gelmeden `trackWords = false` tutulması.
   - `SHORT_INTER_SEGMENT_HOLD_SEC` `2.4s → 0.55s`, `FULLSCREEN_SPEECH_TAIL_HOLD_SEC` `0.95s → 0.25s`; duraklatmada sessizlik ortasında eski replik zorlanmaması; `findActiveSegmentIndex` `-350 ms` erken düşüşünün ve `resolveSubtitleDisplayState` üst üste binen erken-başlama ofsetlerinin sıkılaştırılması.
   - `syncOffsetSec`'in `hasReachedClipEnd`, `commitScrubberRatio` ve `handleJumpRelative` ile tam tutarlı hâle getirilmesi, duraklatmada kelime yakmaması ve `localStorage`'a kalıcı kaydedilmesi.

### Faz 2 — Tam Ekran & Normal Mod UX Düzeltmeleri (`SYNC-BUG #3, #14, #16, #17, #18`)
1. **Duraklatmada Canlı Video Karesi Koruması (`SYNC-BUG #3`):** `hasRenderedVideoFrame === true` sonrası `paused` durumunda `hqdefault.jpg` kapak örtüsünün kaldırılması.
2. **YouTube Standardı Tam Ekran Dokunma & Transkript Kaydırma (`SYNC-BUG #14, #16`):** Tam ekranda HUD gizliyken tek dokunuşun yalnızca HUD'ı açması (videoyu zorla duraklatmaması; duraklatma/oynatma için HUD görünürken dokunma veya orta/alt düğme); `FullscreenCinemaTranscriptSheet`'te kullanıcı manuel kaydırırken otomatik geri-çekmenin durdurulması; CSS tam ekran yedeğinde `popstate` Geri tuşu desteği.
3. **TTS / Lookup / TestID / Workbox Temizliği (`SYNC-BUG #17, #18`):** `FocusedCinemaSubtitle` `lookup` modunda kaydırma niyetinde videoyu duraklatmama (`onClick` tabanlı duraklatma); TTS→YouTube geçişinde konum eşitleme; normal modda kelime vurgusu tercihi erişimi; mobil Filtre çekmecesinde benzersiz `data-testid`; `vite.config.ts` `maxEntries: 80 → 160`.

### Faz 3 — Dürüst Zamanlama Hassasiyeti Mimarisi (`SYNC-BUG #2`)
- `timingPrecision: "acoustic" | "segment"` şeması:
  - Gerçek akustik forced-alignment taşımayan tüm sentetik kliplerde (`80/80` mevcut durum) uydurma turkuaz kelime yürüyüşü varsayılan kapalı tutulur; bunun yerine net sinema/YouTube CC satır senkronu gösterilir (tüm kelimeler yine tıklanabilir ve sözlüğe bakılabilir).
  - İleride gerçek akustik `wordTimings` üretilen kliplerde `timingPrecision: "acoustic"` ile milisaniye karaoke otomatik etkinleşir; ayrıca motor içi anomali kilidi (`wps < 1.3` veya kelime `> 0.90s`) aktif kalır.

### Faz 4 — Kohort B (`21` Kaba HF Klip) ve Kohort A (`59` Klip) Veri Temizliği (`DATA-BUG #1`–`#7`)
1. **Kohort B (`rm-mov-22` + `rm-mov-23..42`):** Ses doğrulaması olmayan VAD'sız tam-saniyelik `ChristophSchuhmann/movie-clips` SRT'leri katalogda tutulmayacak — doğrulanmış milisaniyelik kaynakla yeniden kurulabilenler yenilenecek, kurulamayanlar katalogdan çıkarılacak.
2. **Kohort A (`59` Orijinal Klip):**
   - `rm-talk-jobs#19` (`"high school."`), `rm-ani-22#54` (`"democracy."`), `rm-ani-22#63` (TR hizalama), `rm-mov-20#23→24`, `rm-ani-10#5→6` ve `rm-ani-09#111` (`?`) doğrudan düzeltilecek.
   - `4` ölü OOB sahne ipucu (`rm-ani-07`, `rm-ani-15`, `rm-tlk-01`, `rm-nws-02`) temizlenecek/hizalanacak.
   - `24` katalog `wordCount` farkı eşitlenecek, `6-6` / `24-7` lookup desteği tamamlanacak, gerilmiş/ultra-uzun segmentler temizlenecek ve `REAL_MEDIA_DATA_REVISION` artırılacak.

### Faz 5 — Kalıcı Adli Regresyon Kilitleri & Canlı Tarayıcı Doğrulaması
- `tests/ingilizce/real-media-studio.test.ts` içine yeni kilitler eklenecek: reklam algılama + saat/localStorage/seek dondurma, `< 1.25s` kısa segment loop seek-storm engeli, `visibilitychange` / `settingsOpen` duraklatma, `syncOffsetSec` uçtan uca tutarlılık + kalıcılık, `-350 ms` erken segment düşüş engeli, duraklatma canlı kare koruması, `0` OOB cue, `0` katalog `wordCount` sapması, `0` `%80+` tam-saniye kaba SRT ve sentetik `wordTimings` üzerinde sahte karaoke yasağı.
- Tam `tests/ingilizce/*.test.ts`, `npm run lint`, `npm run build` ve canlı Headless Chromium (`1440×900` + `390×844` + yatay tam ekran) doğrulamasıyla kapatılacak.

