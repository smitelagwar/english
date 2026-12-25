# Doğrulama Kapıları ve Kontrol Listesi (`VERIFICATION_AND_CHECKLIST.md`)

> **KURAL:** Hiçbir değişiklik, bu dosyadaki ilgili doğrulama kapılarını **son kod düzenlemesinden sonra** geçmeden tamamlanmış sayılmaz. Çalıştırılmamış kontrol "geçti" olarak raporlanamaz.

---

## 1. Kod Yazmadan Önce (Pre-Flight) Kontrolü

- [ ] `/MASTER.md`, `/ISTEMEDIKLERIM.md` ve `/docs/brain/` altındaki 6 çekirdek dosya okundu.
- [ ] `MASTER.md` Bölüm 2'deki 5 iç netleştirme sorusu yanıtlandı.
- [ ] Değişiklik `ISTEMEDIKLERIM.md` içindeki hiçbir kırmızı çizgiyi tetiklemiyor.
- [ ] Değişiklik `MISTAKES_AND_GUARDRAILS.md` içindeki geçmiş bir hatayı (`H-01`–`H-30`) geri getirme riski taşımıyor.
- [ ] Saf iş mantığı (`src/lib/ingilizce/`) ile UI katmanı (`src/components/ingilizce/`) ayrımı korundu.

---

## 2. Kritik Altyapı ve Güvenlik Kontrolü (Bu Projeye Özel)

- [ ] **`metadata.json`:** `requestFramePermissions` hâlâ boş `[]` (açılışta mikrofon izni istemi yok).
- [ ] **%100 Çevrimdışı / Kotasız:** Harici ücretli/kotalı TTS, STT veya LLM API çağrısı ve gömülü gizli anahtar yok.
- [ ] **`server.ts` & `vite.config.ts`:** `/piper-wasm/*` ve `/voice-samples/*` yolları açık MIME başlığı + düz 404 + Workbox `navigateFallbackDenylist` korumasında; `worker: { format: "es" }` bozulmadı.
- [ ] **Web Worker Sınırı:** 7,9 MB sözlük `JSON.parse`, NFD arama dizini ve `WordNetworkCoreIndex` ana iş parçacığına geri sızmadı (`lexicon.worker.ts` aktif).
- [ ] **Kullanıcı İlerleme Verisi:** Mevcut `localStorage` / IndexedDB anahtarları ve şemaları geriye dönük uyumlu; ilerleme silinmiyor.
- [ ] **Amerikan İngilizcesi (US English) Korpus, Bağlam, A–Z & Fonetik Kapısı (`T-11`–`T-27`):** Yeni/güncellenen tüm sözlük (`9.700` kart / `34.048` cümle, `LEXICON_DATA_REV = "2026-12-20-us-english-v6"`), cümle, gramer, atölye, laboratuvar, `Dinle ve Anla` (`162` parça / `486` cümle), `Diyalog & Rol Yapma` (`30` diyalog / `30` Sürpriz B Planı), `Hızlı Konuşma Çözücü` (`48`), `Minimal Çiftler Labı` (`12` grup / `48` çift), `Ne Dersin? · Refleks` (`50`) ve `ABD Okuma Parçaları` (`24` parça / `48` soru) içerikleri %100 Amerikan İngilizcesi standardındadır; bağlamsal BK çok-anlamlıları barındırmaz, A1–C2 `item.s` harfleri başlıkla eşleşir, Türkçe notlarda Genel Amerikan IPA kullanılır ve `us-english-corpus.test.ts` + `grammar-interactive-labs.test.ts` + `dialogue-studio.test.ts` + `fluency-studio-modules.test.ts` sıfır ihlal ile geçer.

---

## 3. UX, Mobil 60 FPS ve Sıfır Hile Kontrolü

- [ ] **Sıfır Çalışmayan Kontrol:** Her buton, sekme, modal, hoparlör ve filtre gerçek duruma bağlı çalışıyor.
- [ ] **0 `<select>` & 0 `type="search"`:** Doğal tarayıcı `<select>` veya çift `×` üreten `type="search"` eklenmedi.
- [ ] **Mobilde 0 `backdrop-blur`:** `390×844` mobil görünümde `backdropFilter !== "none"` olan görünür öğe sayısı `0`.
- [ ] **Sıfır 60Hz `setState`, Keep-Alive GPU Geçiş & Sıfır `popLayout`/`layoutId` FLIP:** `touchmove`/`scroll`/`rAF` içinde React `setState` yok; 4 ana sekme `KeepAliveTabLayer` ile canlı tutulur, alt ekranlar `pop-exit` sırasında remount edilmez, WAAPI çıkış animasyonları `anim.cancel()` + `el.getAnimations()` ile temizlenir, dış ekranlarda `mode="popLayout"` ve gezinme çubuklarında `layoutId` FLIP kullanılmaz.
- [ ] **İlk Bakışta Sade İlk Ekran & `⋯` Menüsü (`T-07`):** Uygulamayı ilk kez açan kullanıcının gözüyle mobilde (`390×700`–`390×844`) asıl görev ve etkileşimli seçenekler kaydırmasız ilk ekranda doğrudan görünüyor; filtre, istatistik, mod geçişi ve ikincil ayarlar üstte yer yiyip kafa karıştırmak yerine `⋯` seçenekler menüsünde tutuluyor.
- [ ] **Tutarlı Türkçe & Erişilebilirlik:** Doğal Türkçe metinler, gerçek `<button>`/`<a>`, simge butonlarında `aria-label`, `>= 40–44px` dokunma hedefleri, koyu + açık tema kontrastı ve `390×844` mobilde **0 yatay taşma**.

---

## 4. Otomatik Derleme, Lint ve Test Kapıları (Gerçek Proje Komutları)

Aşağıdaki komutların tamamı **son kod değişikliğinden sonra** sıfır hata ile geçmelidir:

1. **Tam Birim Test Paketi (16 dosya · 14 suite · 176 test):**
   ```bash
   npx --yes tsx --test tests/ingilizce/*.test.ts
   ```
   *(Hedef: `%100 pass`, `fail 0` — 9.700 kartlık `engine.test.ts` & `us-english-corpus.test.ts`, 1–6 cümlelik **108 senaryo / 12 kategorili** çoklu-bilinmeyen `Bağlam Yazıları` motoru `weak-context-engine.test.ts`, 59 doğrulanmış Kohort A tam uzunlukta sekans / 3.820 cümle / 28.413 kelime / 0 OOB cue / 0 `wordCount` sapması / 0 eksik sözlük kelimesi / 59-dosya birebir disk-katalog eşliği / `T-42`, `T-46` & `T-47` adli kilitleri `real-media-studio.test.ts`, 30 diyalog / 30 B Planı `dialogue-studio.test.ts` ve 48 Hızlı Konuşma / 48 Minimal Çift / 50 Anlık Tepki / 24 Okuma `fluency-studio-modules.test.ts` kapıları dâhil.)*
2. **TypeScript Tip ve Sözdizimi Denetimi (`lint_applet`):**
   ```bash
   npm run lint
   ```
   *(Çalıştırdığı komut: `tsc --noEmit` — hedef: 0 hata.)*
3. **Üretim Derlemesi (`compile_applet`):**
   ```bash
   npm run build
   ```
   *(Çalıştırdığı komut: `vite build` — Worker ve PWA paketlemesi dâhil 0 hata.)*

*(Not: Final doğrulamada `compile_applet` ve `lint_applet` birlikte çalıştırılır; yeni saf mantık eklendiyse ilgili `tests/ingilizce/*.test.ts` dosyasına birim testi eklenir.)*

---

## 5. Canlı Tarayıcı Kontrolü ve Ortam Sınırları (Dürüst Ayrım)

### Bu Ortamda Otomatik Doğrulanabilenler (`playwright-cli` + Headless Chromium)
- Dev sunucusu `restart_dev_server` ile yenilendikten sonra (`DISABLE_HMR=true` nedeniyle zorunlu):
  - Masaüstü (`1440×900`) ve mobil (`390×844`) koyu/açık tema düzen, kontrast ve yatay taşma kontrolü.
  - Etkileşim akışları (giriş `welcome-enter-btn`, portal geçişi, kart açma/kaydırma, gramer, sözlük arama, dinleme ekranları) ve **0 konsol/sayfa hatası**.
  - Performans işlerinde CDP `Emulation.setCPUThrottlingRate({ rate: 6 })` ile FPS, `p50`/`p95`/`maxMs`, Long Task, `lexicon.worker` yüklemesi ve `blurredVisibleCount === 0` ölçümü.
  - İş bitiminde `trap 'playwright-cli close' EXIT` ve `rm -rf .playwright-cli` temizliği.

### Bu Ortamda Doğrudan Doğrulanamayanlar (Kullanıcıya Dürüstçe Ayrılır)
- **Gerçek Fiziksel Telefon Dokunmatiği, Hoparlör Çıkışı ve WebGPU/OPFS Gerçek Cihaz Hızı:** Konteynerde ses donanımı, fiziksel mikrofon ve mobil GPU yoktur (Chromium yazılım render + 6× CPU simülasyonu kullanır).
- **Canlı Vercel Yayını (`muhendislik-site.vercel.app/ingilizce`):** Dış sunucuya otomatik dağıtım yapılmaz; kullanıcı güncel kodu kendi sitesine aktarıp yayınladıktan sonra gerçek cihazda doğrular.

---

## 6. Görev Sonu İkinci Beyin Tutarlılık Kontrolü

Her görev bitiminde tüm `.md` dosyaları çapraz kontrol edilir:
- [ ] `docs/brain/WORK_LOG_AND_RATIONALE.md` içine 4 başlıklı yeni kayıt eklendi.
- [ ] Yeni talimat varsa `docs/brain/USER_INSTRUCTIONS_ARCHIVE.md` güncellendi.
- [ ] Yeni veto / tercih / hata / hedef varsa ilgili dosyalara işlendi.
- [ ] `docs/STATUS.md` içindeki test sayısı, derleme durumu ve sıradaki adım güncel gerçek verilerle eşleşiyor.
- [ ] `AGENTS.md`, `MASTER.md`, `ISTEMEDIKLERIM.md`, `docs/brain/*`, `docs/STATUS.md`, `docs/DECISIONS.md` ve `DEGISIKLIK_KAYDI.md` arasında çelişkili veya bayat bilgi yok.
