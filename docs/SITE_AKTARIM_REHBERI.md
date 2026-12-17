# Mühendislik Sitesine (`smitelagwar/muhendislik-site` → `/ingilizce`) Aktarım ve Hız Rehberi

> **HEDEF KİTLE:** Bu rehber, bu GitHub reposundaki (`smitelagwar/english`) en güncel `İngilizce` modülünü doğrudan **`https://github.com/smitelagwar/muhendislik-site`** (`https://muhendislik-site.vercel.app/ingilizce`, Next.js App Router + Vercel) deposuna aktaran yapay zekâ ajanları için birebir repo incelemesine dayanan teknik el kitabıdır.
> **KURAL:** Aktarıma başlamadan önce `/MASTER.md`, `/ISTEMEDIKLERIM.md`, `/docs/brain/MISTAKES_AND_GUARDRAILS.md` ve bu dosyanın tamamı okunur. Portal deposundaki mevcut `docs/ingilizce-performans/ADR-061-SENKRONIZASYON-2026-12-15.md` kaydındaki portal adaptörleri korunarak yeni delta (`T-03` – `T-18`) temizce birleştirilir.

---

## 1. Gerçek Repo Karşılaştırması: `muhendislik-site`'de Eksik Olan Yeni Modüller ve Delta

`smitelagwar/muhendislik-site` (`main`) incelendiğinde portalın şu an **15 Aralık 2026** (`ADR-061` / `e621dae`) tabanında kaldığı ve aşağıdaki `T-03` – `T-18` geliştirmelerinin henüz portala geçmediği doğrulanmıştır:

### 1.1. Portala Yeni Eklenecek Dosyalar (Henüz `muhendislik-site`'de Yok!)

| Yeni Kaynak Dosya | Görevi |
| --- | --- |
| `src/components/ingilizce/english-workspace.tsx` | Tembel (`React.lazy`) yüklenen ana çalışma alanı — `english-app.tsx` giriş kabuğundan ayrılır, `entryPhase === "welcome"` boyunca mount edilmez (~2,5 MB JS başlangıç yolundan çıkar, `T-16`) |
| `src/lib/ingilizce/navigation-motion.ts` | Kanonik 4 sekme sırası, yön-duyarlı geçiş yönü ve saf GPU WAAPI (`translate3d + opacity`) eğrileri (`T-08`) |
| `src/components/ingilizce/navigation-stage.tsx` | 4 canlı `KeepAliveTabLayer` + tek canlı örnekli remount'suz `DrilldownOverlayLayer` (`T-08`) |
| `src/lib/ingilizce/home-hub.ts` | 3 bölgeli Mimari `Anasayfa` saf veri modeli (`T-03`) |
| `src/components/ingilizce/home-hub-view.tsx` | Mimari `Anasayfa` bileşeni (`T-03`, `T-08` kademeli CEFR hidrasyonu + `cv-auto`) |
| `src/lib/ingilizce/lookup-weak-words.ts` | Kelime anlam penceresinden akıllı `Bilmediklerime ekle` + sözlük dışı `custom:<lemma>` uygunluk filtresi (`T-04`) |
| `src/lib/ingilizce/sentence-drag-arbitration.ts` | Cümlede kelime sürükle-seç yaparken slayt kaymasını `0 px` kilitleyen hakem modülü (`T-04`) |
| `src/lib/ingilizce/listening-comprehension-types.ts` | `Dinle ve Anla` A1–C2 seviye üstverileri (`LISTENING_LEVEL_META`), beceri etiketleri ve tip tanımları (`T-13`) |
| `src/lib/ingilizce/listening-comprehension-a1-a2.ts` | `Dinle ve Anla` 36 yeni gerçek hayat US English parçası (`A1` 20 parça `lc-21`–`lc-40` + `A2` 16 parça `lc-41`–`lc-56`, `T-13`) |
| `src/lib/ingilizce/listening-comprehension-b1-b2.ts` | `Dinle ve Anla` 28 yeni gerçek hayat US English parçası (`B1` 14 parça `lc-57`–`lc-70` + `B2` 14 parça `lc-71`–`lc-84`, `T-13`) |
| `src/lib/ingilizce/listening-comprehension-c1-c2.ts` | `Dinle ve Anla` 36 yeni gerçek hayat US English parçası (`C1` 16 parça `lc-85`–`lc-100` + `C2` 20 parça `lc-101`–`lc-120`, `T-13`) |
| `src/lib/ingilizce/grammar-tense-timeline-advanced.ts` | İnteraktif Zaman Çizelgesi 72 yeni çok cümlecikli B2–C2 US English örneği, 72 temel kutup dönüşümü ve `resolveTimelineSentenceView` motoru (`T-18`) |
| `src/components/ingilizce/timeline-stage-visual.tsx` | 12 duraklı hassas kronolojik SVG sahnesi (`TimelineDiagramSvg`) + pointer-capture destekli yüzen göstergeli scrubber (`ChronologicalScrubberBar`, `T-18`) |
| `tests/ingilizce/home-hub.test.ts` | `Anasayfa` saf mantık birim testleri |
| `tests/ingilizce/lookup-weak-words.test.ts` | `Bilmediklerime ekle` & özel isim/işlev kelimesi eleme testleri |
| `tests/ingilizce/navigation-motion.test.ts` | Yön-duyarlı geçiş, katman modu ve WAAPI eğri testleri (6 test) |
| `tests/ingilizce/sentence-drag-arbitration.test.ts` | Cümle içi sürükleme hakemliği testleri |
| `tests/ingilizce/us-english-corpus.test.ts` | %100 Amerikan İngilizcesi (`9.528` kart, A–Z `item.s` eşitliği, Genel Amerikan IPA + tüm içerik modülleri) korpus koruma testleri (`T-11`–`T-12`) |

### 1.2. Güncellenecek Ana Bileşenler, Veri ve Modüller (`T-03` – `T-18`)
- **%100 Amerikan İngilizcesi Sözlük & İçerik (`T-11`–`T-12` — MUTLAKA BİREBİR KOPYALA!):**
  - `public/data/ingilizce-lexicon.v1.json` (**9.528 kart / 32.959 cümle**, `LEXICON_DATA_REV = "2026-12-16-us-english-v2"` — 120 yeni günlük US kartı, 165 CEFR A1–C2 düzeltmesi, 15 düzeltilmiş A–Z `item.s` harfi ve 51 Genel Amerikan IPA notu; mevcut kullanıcı ilerleme ID'leri korunmuştur!).
  - `src/lib/ingilizce/lexicon-loader.ts`, `welcome-stack.ts`, `supplemental-glossary.ts`, `phrase-expressions-stage2.ts`, `phrase-expressions-stage3.ts`, `grammar-data-a2.ts`..`grammar-data-c2.ts`, `grammar-lab-data-active.ts`, `grammar-lab-data-core.ts`, `grammar-lab-examples-meaning.ts`, `grammar-lab-examples-pairs.ts`, `grammar-lab-examples-pairs-adv.ts`, `grammar-lab-topics-1.ts`, `grammar-lab-topics-2.ts`, `grammar-tense-timeline.ts`, `grammar-corpus.ts`, `listening-comprehension-data.ts`.
  - **ÖNEMLİ (`public/ingilizce-sw.js`):** Yeni `ingilizce-lexicon.v1.json` (9.528 US kart) eski kullanıcıların cihazlarına anında düşsün diye portalın `public/ingilizce-sw.js` içindeki veri önbellek sürümünü de (`DATA_CACHE` / SW sürümü) mutlaka artır!
- **Gezinme, Tüy Hafifliğinde Giriş Ekranı, 3 Halkalı Canlı Obsidyen Spiral & Mobil Hız (`T-08`, `T-10`, `T-14`–`T-17`):** `english-app.tsx` + yeni `english-workspace.tsx` tembel ayrımı (portal adaptörlerini `english-workspace.tsx` / `english-app.tsx` içinde koru!), `lexicon.worker.ts` + `lexicon-loader.ts` (`deferDeliveryUntilEnter` + `signalLexiconAppEntered`), `shopify-portal-transition.tsx` + `portal-transition.ts` (`920 ms` 3 geçişli Canvas2D organik yırtılma), `mobile-bottom-nav.tsx`, `settings-sheet.tsx`, `deck-list.tsx`, `grammar-roadmap-screen.tsx`, `word-list.tsx`, `resume-deck.ts`, `welcome-stack.ts`, `welcome-stack-reveal.tsx` (3 halkalı ön-boyalı CNC obsidyen `<canvas>` spiral + ters-faz canlı salınım + `spiralImpulse` açısal ivme aktarımı + yerel Pointer Events sürükleme + `computeWelcomePromotionStart` ile `0.00 px` merkezden yükselme; ayrıca `src/index.css` sonundaki `.welcome-spiral-outer-drift`, `.welcome-spiral-mid-drift`, `.welcome-spiral-inner-drift`, `.welcome-metallic-sheen` ve `.welcome-hero-breathe` kurallarını portalın `ingilizce.css` dosyasına eksiksiz ekle!).
- **İnteraktif Zaman Çizelgesi (`02`, `T-18`):** `grammar-tense-timeline.ts`, yeni `grammar-tense-timeline-advanced.ts`, yeni `timeline-stage-visual.tsx`, `lab-tense-timeline.tsx`, `grammar-interactive-labs.tsx` ve güncellenmiş `tests/ingilizce/grammar-interactive-labs.test.ts`.
- **Cümle Sürükleme & `Bilmediklerime ekle` (`T-04`):** `sentence-carousel.tsx`, `use-sentence-range-drag.ts`, `word-lookup-popover.tsx`, `study-screen.tsx`, `storage.ts`, `deck.ts`, `audio-quiz.ts`, `types.ts`.
- **`Dinle ve Anla` — 120 Parça A1–C2 Kategori Merkezi & `Tane tane` Thought Groups v3 (`T-05` – `T-07`, `T-13`):** `listening-comprehension-data.ts` (+ 4 yeni `listening-comprehension-*.ts` modülü, 360/360 cümlede `breathGroups`), `listening-comprehension.ts`, `listening-comprehension-view.tsx`, `home-hub.ts`, `speech-pronunciation.ts`, `local-neural-tts.ts`, `speech.ts` (`::darticulated-v3::`).

### 1.3. KESİNLİKLE Portalın Üzerine Yazılmayacak Dosyalar
- Bu repodaki `server.ts`, `vite.config.ts`, `index.html`, `metadata.json`, `src/main.tsx`, `src/App.tsx` ve `public/assets/aistudio/` portala **taşınmaz**.
- `@google/genai` portala **kurulmaz** (`src/` içinde sıfır kullanım vardır).
- Portalda zaten mevcut olan `src/app/ingilizce/*`, `src/components/site-shell.tsx`, `public/ingilizce-sw.js`, `public/ingilizce-pwa.webmanifest`, `public/ingilizce/assets/*`, `src/lib/ingilizce/piper-queue.ts`, `piper-worker-client.ts`, `piper.worker.ts` ve `scripts/check-ingilizce-parite.mjs` **silinmez** — aşağıda Bölüm 2'deki nokta atışı uyarlamalarla güncellenir.

---

## 2. `muhendislik-site` Deposuna Özel 6 Kritik Uyarlama (Yapılmazsa Sessiz Hata Çıkar!)

### 2.1. KRİTİK: `piper-worker-client.ts` ve `piper.worker.ts` İçine `delivery` + `breathGroups` Ekle!
Portalda Piper VITS sentezi ana iş parçacığını kilitlememek için özel bir Web Worker (`src/lib/ingilizce/piper-worker-client.ts` → `piper.worker.ts`) üzerinden çalışır. **Bu iki dosya şu an `delivery` ve `breathGroups` parametrelerini iletmiyor!** Eğer güncellenmezse `Dinle ve Anla`'daki **`Tane tane` (Thought Groups)** modu Piper VITS kullanırken sessizce yok sayılır ve normal okur!

- **`src/lib/ingilizce/piper-worker-client.ts` (`SynthesisArgs`) içine ekle:**
  ```ts
  import type { SpeechDeliveryStyle } from "./speech-pronunciation";

  interface SynthesisArgs {
    text: string;
    voice: string;
    accent: TtsSpeechLang;
    rate: number;
    partOfSpeech?: string;
    delivery?: SpeechDeliveryStyle;
    breathGroups?: readonly string[];
  }
  ```
- **`src/lib/ingilizce/piper.worker.ts` içindeki çağrıyı güncelle:**
  ```ts
  synthesizeWithLocalNeural(
    args.text,
    args.voice,
    args.accent,
    undefined,
    false,
    args.rate,
    args.partOfSpeech,
    args.delivery,
    args.breathGroups,
  )
  ```
- **`src/lib/ingilizce/speech.ts` (portal birleştirmesi):** `synthesizePiper(...)` çağrısına `delivery` ve `breathGroups` alanlarını da geçir. (Böylece hem Piper Worker hız avantajı korunur hem `Tane tane` Thought Groups %100 çalışır!)

### 2.2. `src/components/ingilizce/english-app.tsx` Portal Adaptörleri (Çok Daha Temiz Birleşme!)
Bu repodaki `english-app.tsx` artık **`EnglishAppProps` (`initialSearch?: string`)** desteğini doğuştan içeriyor ve **React Compiler ESLint temiz** (`useLayoutEffect` ref senkronu, sıfır `useEffect` senkron `setState`, `welcomeSettled` erken çıkışı). Portala birleştirirken yalnızca şu 3 mevcut portal adaptörünü koru:
1. **`next-themes` çift yönlü senkronu (`setNextThemeRef`):** Portal üst çubuğu / `ThemeProvider` ile `settings.theme` uyumunu koru (mevcut `english-app.tsx` içindeki adaptörü taşı).
2. **`/ingilizce-sw.js` servis çalışanı kaydı:** Yalnızca üretimde `/ingilizce` kapsamıyla kayıtlı kalsın.
3. **`preparePiperWorker` / `discardPiperWorker`:** Portalın Piper Worker ön ısıtma ve temizleme kancalarını koru.
4. **DİKKAT:** Bu repodaki `KeepAliveTabLayer` + `DrilldownOverlayLayer` + `navStateRef` + kademeli idle chunk ön ısıtma (`welcomeSettled` sonrası `grammar-roadmap-screen`, `word-list`, `study-screen`, `listening-comprehension-view`, `audio-quiz-screen`, `settings-sheet`) yapısını **kesinlikle eski `<AnimatePresence>` unmount/remount yapısına geri döndürme!**

### 2.3. `src/app/ingilizce/ingilizce.css` Güncellemesi (Sızıntısız & 0 `backdrop-blur`)
Portal zaten `src/app/ingilizce/ingilizce.css` içinde `.ingilizce-scope` ve `html:has([data-english-studio])` izolasyonunu çok temiz kurmuş. Bu repodaki `src/index.css` ile karşılaştırıp şu eklemeleri `.ingilizce-scope` içine mutlaka yansıt:
- **Sıfır Mobil Dokunma Gecikmesi (`touch-action: manipulation`):**
  ```css
  .ingilizce-scope button,
  .ingilizce-scope [role="button"],
  .ingilizce-scope [role="tab"],
  .ingilizce-scope [role="switch"] {
    -webkit-tap-highlight-color: transparent;
    -webkit-touch-callout: none;
    touch-action: manipulation;
  }
  ```
- **Mobilde 100% Opak Alt Çekmece (`--glass-bg-strong`):** Mobil `@media (max-width: 1024px), (hover: none) and (pointer: coarse)` bloğunda `--glass-bg` ve `--glass-bg-strong` değerlerini açık temada `#ffffff`, koyu temada `#131317` (100% opak) tut; böylece `backdrop-blur` olmadan alttaki metnin `Ayarlar` çekmecesinin arkasından sızması ve mobil GPU alpha-blend maliyeti sıfırlanır.
- **`.cv-auto`, `.mobile-tab-bar`, `.study-deck-card`, `.study-deck-card-back`, `.virtual-list-surface`, `.quiz-option-surface`, `.welcome-metallic-sheen`:** Hepsinin `.ingilizce-scope` altında birebir güncel olduğunu ve `< 1025px` / mobil kırılımda **hiçbir `backdrop-filter` kuralının aktif olmadığını** doğrula.
- **Not:** `html, body { overflow: hidden; }` kuralını asla `src/app/globals.css`'e taşıma — mevcut `html:has([data-english-studio])` izolasyonu mükemmeldir, sitenin diğer mühendislik sayfalarının kaydırmasını bozmaz.

### 2.4. `welcome-stack-reveal.tsx` Statik Görsel Yolları
Bu repodaki `welcome-stack-reveal.tsx` artık `resolveStaticAssetSrc(asset: string | { src: string })` yardımcısına sahip (hem Vite `string` hem Next.js `StaticImageData` ile çalışır). Portalda mevcut `/ingilizce/assets/card_metal_*.jpg` yollarını korumaya devam edebilirsin; ayrıca `public/ingilizce-sw.js` içinde `/ingilizce/assets/` yolunu `ASSET_CACHE` (`CacheFirst`) kuralına eklemen önerilir ki çevrimdışı açılışta 3 metalik kart dokusu da anında önbellekten gelsin.

### 2.5. `src/components/site-shell.tsx` & `GlobalOverlays` Kontrolü
`site-shell.tsx` içinde `isEnglishStudio` dalı zaten `<Navbar />`, `<Footer />`, `<BottomNav />` ve `<BackToTop />` öğelerini gizliyor ve `Toaster`'da `bg-card/95 md:backdrop-blur-xl` kullanıyor (çok iyi!).
- **Küçük Hız Tavsiyesi:** `src/components/global-overlays.tsx` içinde `<DeferredCommandPalette key={pathname} />` şu an `/ingilizce` rotasında da `window` üzerinde `keydown` dinleyicisi açıyor; sorun değil (çok hafif), ancak `isEnglishStudio` açıkken `Ctrl+K` / `Cmd+K` çakışmasını önlemek istersen `{!isEnglishStudio && <DeferredCommandPalette key={pathname} />}` yapılabilir.

### 2.6. Satır Sonu (CRLF/LF) ve React Compiler ESLint Disiplini
- Portal deposunda CRLF/LF karışık dosyalar olduğu için birleştirmeyi LF uzayında yapıp dosya desenini koru (bkz. `ADR-061`).
- Bu repodaki yeni/güncel dosyaların tamamı (`navigation-stage.tsx`, `english-app.tsx`, `settings-sheet.tsx`, `grammar-roadmap-screen.tsx`) React Compiler ESLint kurallarına (**render içinde `ref.current = ...` yok**, **`useEffect` içinde senkron `setState` yok**) uygun hâle getirildi (`T-10`). Birleştirme sırasında yeni render-phase ref yazımı veya senkron effect `setState` ekleme.

---

## 3. Canlı Sitede (`muhendislik-site.vercel.app/ingilizce`) Tespit Ettiğimiz Hız Darboğazları ve Kök Çözümleri

Canlı siteyi `390×844` mobil görünümde ve `6× CPU` kısıtlamasında profilleyerek çözdüğümüz tüm ana darboğazlar (`T-08` – `T-10`):

1. **4 Ana Sekmede Tam Unmount/Remount + `layoutId` FLIP (`150–335 ms` → `0.3–5.0 ms` JS commit, `-77%` Long Task):**
   - `Anasayfa`, `Gramer`, `Duy ve Seç`, `Sözlük` artık `KeepAliveTabLayer` sahnesinde canlı tutulur ve basılan sekmenin yönüne sadık saf GPU WAAPI (`translate3d + opacity`, `contain: strict`, pasifte `visibility: hidden` + `inert`) ile kayar.
   - Mobil alt çubuk (`mobile-bottom-nav.tsx`) ve sekmelerde Framer Motion `layoutId` FLIP yerine saf CSS `translate3d(activeIndex * 100%, 0, 0)` göstergesi kullanılır.
2. **Alt Ekrandan Geri Çıkışta `StudyScreen` Yeniden Montajı (`755 ms` → `125 ms`, `-82%` Long Task, Sıfır Remount):**
   - `DrilldownOverlayLayer` (`key=overlay-${instanceId}`) ve `phase`/`transitionId`'den bağımsız `useMemo` sayesinde geri basıldığında canlı ekran sökülmeden pürüzsüzce kayarak kapanır.
3. **WAAPI `fill: "forwards"` Siyah Sekme Tuzağı (`H-15`):**
   - `navigation-stage.tsx` içinde `useLayoutEffect` temizliğinde koşulsuz `anim.cancel()` + `el.getAnimations()` iptali şarttır; asla kaldırılmamalıdır.
4. **`SettingsSheet` Açılış Gecikmesi (`283 ms` → `111 ms`, `-61%` Long Task, `0.3 ms` JS) & `<SectionPickerSheet>` Kırpılması:**
   - Hafif CSS GPU dış kabuk + `memo` `SettingsSheetContent` ayrımı; OPFS/Cache istatistikleri 230 ms gecikmeyle geçiş bittikten sonra yenilenir; `speechSynthesis.getVoices()` yalnızca `"audio"` alt sayfasında okunur; `<SectionPickerSheet>` portalları `createPortal(..., document.body)` ile render edilir.
5. **İlk Sekme Tıklamasında 4G Chunk Gecikmesinin Önlenmesi (`T-10`):**
   - `english-app.tsx` içindeki kademeli idle ön ısıtma `welcomeSettled && bundle` anında (980 ms karşılama yelpazesi bittikten hemen sonra) `grammar-roadmap-screen`, `word-list`, `study-screen`, `listening-comprehension-view`, `audio-quiz-screen` ve `settings-sheet` chunk'larını sessizce indirir.
6. **Sıfır Silinen Animasyon & Sıfır Mobil `backdrop-blur` (`H-02`):**
   - Animasyonlar asla silinmez; mobilde (`< md`) görünür `backdrop-filter` sayısı daima `0` kalır; 7,9 MB sözlük + NFD + Kelime Ağı daima `lexicon.worker.ts` üzerinde çalışır (`H-01`).

---

## 4. `muhendislik-site` Aktarım Sonrası Zorunlu Doğrulama Kapıları

Aktarımı yapan ajan işi tamamlamadan önce portal deposunda şu gerçek komutların tamamını sıfır hata ile geçirmelidir:

1. **Birim Testleri (Portalın `piper-queue.test.ts` ve yeni `us-english-corpus.test.ts` testleri dâhil 13 dosya · 125+ test):**
   ```bash
   npx tsx --test tests/ingilizce/*.test.ts
   ```
2. **Tip Denetimi (Next.js üretim yapılandırması):**
   ```bash
   npx tsc -p tsconfig.next.json --noEmit --incremental false
   ```
3. **Strict React Compiler ESLint:**
   ```bash
   npx eslint src/components/ingilizce src/lib/ingilizce src/app/ingilizce tests/ingilizce
   ```
4. **ADR-061 Parite Kapısı:**
   ```bash
   node scripts/check-ingilizce-parite.mjs
   ```
5. **Üretim Derlemesi:**
   ```bash
   npm run build
   ```
6. **Canlı Tarayıcı Kabulü (`chromium-mobile-390` & `chromium-desktop-1366` + `390×700` kompakt mobil):**
   - `Anasayfa → Gramer → Duy ve Seç → Sözlük → Anasayfa` yön-duyarlı geçişler + 40 ms aralıklı hızlı sekme kesme stres testi (`activeCount: 1, visibleCount: 1, op: 1`).
   - Kart çalışması `←` Geri (`pop-exit` sıfır takılma), cümlede `"Turkish"` sürükle-seç (`0 px` slayt kayması) + `Bilmediklerime ekle`.
   - `Dinle ve Anla` (`390×700`): oynatıcı + tek tuşlu `Normal 1.0× → Yavaş 0.78× → Tane tane` (Piper Worker üzerinden `breathGroups` çalıştığını doğrula!) + soru + A/B/C şıkları kaydırmasız ilk ekranda + `⋯` menüsü.
   - `Ayarlar` aç-kapa + `SectionPickerSheet` kesilmeden portalda açılıyor.
   - `lexicon.worker` aktif, `/piper-wasm/*.wasm` (`application/wasm`), `/voice-samples/*.mp3` (`audio/mpeg`), açılış kart görselleri sağlam, `blurredVisibleCount === 0`, yatay taşma `false`, `0` konsol/ağ hatası, açılışta `0` mikrofon izni istemi.
   - Mühendislik sitesinin **diğer sayfalarında** (`/`, `/dokumantasyon`, vb.) kaydırma, tema ve üst menü sorunsuz çalışıyor.
