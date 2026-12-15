# AGENTS.md — Kalıcı Ajan Sözleşmesi (`İngilizce`)

> **KAPSAM:** Bu dosya, `İngilizce` projesi üzerinde çalışan tüm yapay zekâ ajanları için bağlayıcı çalışma sözleşmesidir. Sohbet geçmişi kısaldığında, yeni oturum açıldığında veya model değiştiğinde ana doğruluk kaynağı bu sözleşme ve İkinci Beyin belgeleridir.

---

## Bölüm 0: ZORUNLU İKİNCİ BEYİN PROTOKOLÜ

Bu proje üzerinde çalışacak **her yapay zekâ ajanı**, kullanıcıdan gelen **HER komutta** tek satır kod yazmadan **ÖNCE** aşağıdaki dosyaları okumak **ZORUNDADIR**:

1. `/MASTER.md` (İkinci Beyin İşletim Sistemi, okuma/güncelleme protokolü ve çelişki önceliği)
2. `/ISTEMEDIKLERIM.md` (Kesin Veto / Kırmızı Çizgiler Listesi)
3. `/docs/brain/USER_PREFERENCES_AND_MINDSET.md` (Kullanıcı zevki, ürün mantığı, iletişim tarzı)
4. `/docs/brain/USER_INSTRUCTIONS_ARCHIVE.md` (Kronolojik talimat arşivi)
5. `/docs/brain/MISTAKES_AND_GUARDRAILS.md` (Yaşanmış hatalar ve kalıcı teknik yasaklar)
6. `/docs/brain/GOALS_AND_ROADMAP.md` (Kilometre taşları ve sıradaki hedefler)
7. `/docs/brain/WORK_LOG_AND_RATIONALE.md` (Yapılan işlerin gerekçeleri ve doğrulama kanıtları)
8. `/docs/brain/VERIFICATION_AND_CHECKLIST.md` (Pre-Flight, derleme, test, tarayıcı ve tutarlılık kapıları)

**Bağlayıcı Kurallar:**
- `/ISTEMEDIKLERIM.md` içindeki hiçbir madde "hızlı çözüm", "geçici yama" veya "kolay yol" adına ihlal edilemez.
- Her görev tamamlandığında `MASTER.md` Bölüm 5 (`UPDATE AFTER ACTING`) matrisine göre; ortaya çıkan yeni tercihler, istenmeyenler, talimatlar, hedefler, hata dersleri, kontrol kapıları ve yapılan işlerin gerekçeleri + gerçek doğrulama kanıtları ilgili `/docs/brain/*` dosyalarına ve teknik hafıza dosyalarına (`docs/STATUS.md`, `docs/DECISIONS.md`, `DEGISIKLIK_KAYDI.md`) tutarlı biçimde işlenir.

---

## Bölüm 1: Proje Kimliği ve Korunması Gereken Kritik Yapılandırmalar

- **Uygulama Adı:** `İngilizce Kelime Kartları` (kısa ad: `İngilizce`)
- **Teknoloji Yığını:** React 19 + Vite 8 + TypeScript 7 + Tailwind CSS 4 (`@tailwindcss/vite`) + Motion 12 (`<LazyMotion features={domMax} strict>`) + `@tanstack/react-virtual` + `vite-plugin-pwa` (Workbox) + Express 4 (`server.ts`, port `3000`).
- **Yayın Hedefi:** Kod tabanı kullanıcı tarafından düzenli olarak `https://muhendislik-site.vercel.app/ingilizce` altına aktarılır. Uygulama kendi kendine yeterli, %100 çevrimdışı ve mobilde sıfır kasmalı olmalıdır.

### Korunması Zorunlu Kritik Yapılandırmalar (ASLA Bozma!)

1. **`metadata.json` ve `index.html` İzin, Kimlik ve Tema Kilidi:**
   - `metadata.json` içindeki `name` (`"İngilizce Kelime Kartları"`) ve platform alanı `majorCapabilities` korunur; ancak uygulama kaynak kodunda (`src/`) asla `@google/genai` veya harici bulut/kotalı API çağrısı yapılmaz.
   - `requestFramePermissions` **boş dizi `[]`** olarak kalır; uygulama açılışında asla tarayıcı/iframe mikrofon izni tetiklenmez.
   - `index.html` içindeki `<title>` / meta açıklamaları ve React öncesi FOUC önleyici tema betiği (`ingilizce-theme-v1` + `theme-color` `#09090b`/`#f7f7f5`) korunur.
2. **`server.ts` İkili Varlık ve MIME İzolasyonu:**
   - `/piper-wasm` (`public/piper-wasm` + `node_modules/onnxruntime-web/dist`) ve `/voice-samples` (`public/voice-samples`) statik yolları açık `Content-Type` başlıklarıyla (`application/wasm`, `text/javascript`, `application/octet-stream`, `audio/mpeg`) ve eksik dosyada **düz 404** ile servis edilir (asla SPA `index.html` düşüşüne bırakılmaz; aksi hâlde WASM önbelleği zehirlenir).
   - Geliştirme ortamında `"dev": "tsx server.ts"` (Express + `vite.middlewares`), üretimde `"start": "node server.ts"` ve port `3000` korunur.
3. **`vite.config.ts` PWA, Worker ve Paketleme Kilidi:**
   - Workbox `navigateFallbackDenylist` içinde `/^\/api\//`, `/^\/piper-wasm\//`, `/^\/voice-samples\//` kuralları korunur.
   - `worker: { format: "es" }` ayarı (`lexicon.worker.ts` ve `whisper-stt.worker.ts` için) ve `optimizeDeps.exclude` (`@mintplex-labs/piper-tts-web`, `onnxruntime-web`, `@huggingface/transformers`) korunur.
   - `copy-unbundled-src-assets` eklentisi ve `hmr: process.env.DISABLE_HMR !== "true"` korunur.
4. **Çevrimdışı Sözlük ve Arka Plan İş Parçacığı Kilidi:**
   - 7,9 MB sözlük (`/public/data/ingilizce-lexicon.v1.json`, 9.452 kayıt), NFD arama dizini ve `WordNetworkCoreIndex` daima `src/lib/ingilizce/lexicon.worker.ts` üzerinde ayrıştırılır ve derlenir; ana iş parçacığına geri taşınmaz.
5. **Kullanıcı İlerleme Verisi Bütünlüğü:**
   - `src/lib/ingilizce/storage.ts`, `grammar-storage.ts`, `grammar-lab-storage.ts`, `grammar-interactive-storage.ts`, `audio-quiz.ts` ve `listening-comprehension.ts` içindeki mevcut depolama anahtarları ve şema uyumluluğu geriye dönük korunur; yeni özellikler mevcut kullanıcı ilerlemesini silemez.

---

## Bölüm 2: Mühendislik ve Kalite Standartları

- **Saf Mantık / UI Ayrımı:** Tüm algoritmalar, dilbilgisi kuralları, puanlama, filtreleme, ses hizalama ve durum makineleri `src/lib/ingilizce/` altındaki saf TypeScript modüllerinde tutulur; UI bileşenleri (`src/components/ingilizce/`) yalnızca sunum ve etkileşimi üstlenir.
- **Sıfır Sahte Veri & Sıfır Çalışmayan Kontrol:** Mock istatistik, uydurma telaffuz puanı, harici kotalı/API'li servis veya çalışmayan dekoratif buton eklenmez.
- **Mobil 60 FPS ve Sıfır `backdrop-blur`:** Mobilde (`< md`) hiçbir öğede `backdrop-blur` bulunmaz; `touchmove`/`scroll`/`rAF` içinde React `setState` çağrılmaz; dış ekran `<AnimatePresence>` üzerinde `mode="popLayout"` kullanılmaz; uzun listeler ayrı `memo` sanallaştırıcıda izole edilir. Akıcılık için animasyonlar silinmez.
- **Pedagoji ve Telaffuz Kalitesi:** Örnek cümleler, çeldiriciler ve açıklamalar deneyimli bir İngilizce öğretmeni özeninde hazırlanır; Piper VITS fonemleştirme kuralları (ham metne son nokta eklememe, yavaş modda VITS `length_scale`) bozulmaz.
- **Gerçek Doğrulama Zorunluluğu:** `npx --yes tsx --test tests/ingilizce/*.test.ts`, `npm run lint` (`tsc --noEmit`), `npm run build` (`vite build`) ve UI/performans işlerinde gerçek headless Chromium (`playwright-cli`) kontrolleri geçmeden hiçbir iş tamamlanmış sayılmaz.

---

## Bölüm 3: Kalıcı `"Devam"` Otonom Geliştirme Protokolü

Kullanıcı yalnızca **`"Devam"`**, **`"Devam et"`** veya **`"İlerle"`** yazdığında ajan soru sormadan aşağıdaki akışı yürütür:

1. **Tam Bağlam Okuma:** Bölüm 0'daki tüm 8 İkinci Beyin dosyasını ve ek olarak `docs/STATUS.md`, `docs/DECISIONS.md` ile `DEGISIKLIK_KAYDI.md` dosyasının güncel başını oku.
2. **Durum Tespiti:** Mevcut kaynak kodu, son gerçek test/derleme durumunu ve `GOALS_AND_ROADMAP.md` + `docs/STATUS.md` içindeki aktif hedefi kendin tespit et.
3. **Otonom İlerleme:**
   - Mevcut aşamada eksik veya başarısız test/kusur varsa önce onu kapat.
   - Mevcut aşama tamamsa gereksiz *"devam edeyim mi?"* sorusu sormadan sıradaki hedefe geç.
   - Tüm planlanan hedefler tamamlandıysa rastgele özellik eklemek yerine kalite, performans, regresyon ve tasarım cilası denetimi yürüt.
4. **Zorunlu Kalite Döngüsü:** `Planla → Geliştir → Test Et → Derle & Lint → Canlı Tarayıcıda Denetle → Öz-Eleştiri & Kusurları Düzelt → Tekrar Doğrula → İkinci Beyin & Hafıza Dosyalarını Güncelle`.
5. **Yetki Sınırları (Kullanıcı Onayı Gereken Tek Durumlar):**
   - Ücretli servis, harici bulut/API bağımlılığı veya maliyet oluşturan entegrasyon eklemek.
   - Harici sistemlerde yayınlama, dış GitHub repolarını değiştirme veya kullanıcı verisini silen geri döndürülemez işlemler.
   - Yol haritası dışında büyük yeni ürün modülleri başlatmak.
