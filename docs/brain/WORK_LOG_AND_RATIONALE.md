# Çalışma Günlüğü ve Gerekçe Kayıtları (`WORK_LOG_AND_RATIONALE.md`)

> **ZORUNLU FORMAT:** Her görev sonunda buraya kronolojik (en yeni en üstte) kayıt eklenir. Her kayıt şu 4 başlığı eksiksiz taşır: **Ne istendi? → Neden istendi? → Ne yapıldı? → Nasıl doğrulandı?**

---

## 2026-12-15 · `T-02` — Geçmiş Sohbet ve İşlem Tarihçesinden İkinci Beyin Hafıza Tamamlaması

- **Ne istendi?**
  - Tüm geçmiş sohbet/işlem geçmişi taranarak İkinci Beyin dosyalarında eksik kalmış eski tercihlerin, yasakların, talimatların ve çözülmüş hataların yalnızca gerçekten gerekli yerlerde tamamlanması.
- **Neden istendi?**
  - 9–15 Aralık arasındaki erken kararların (kısa kelime öğretmen telaffuzu, ışınlanmayan kart destesi, hover renk koruması, kategorili Ayarlar, adım adım gramer, tıklanabilir örnek penceresi, `H-11`–`H-13` kök hataları) kalıcı hafızada hiç boşluk bırakmadan görünür olması için.
- **Ne yapıldı?**
  - `DEGISIKLIK_KAYDI.md` baştan sona (9–15 Aralık tüm oturumlar) okunup mevcut İkinci Beyin dosyalarıyla karşılaştırıldı; yalnızca gerçek boşluk tespit edilen dosyalarda hedefe yönelik tamamlama yapıldı:
    - `ISTEMEDIKLERIM.md`: Tek sayfa dağınık Ayarlar / duvar gibi gramer düzeni, şeffaf karttan metin sızması, ışınlanan kart geçişi, hover renk ezilmesi, kesik kısa kelime / ham nokta kısaltma patlaması, EN↔TR sahte eşleşme ve onay dışı ekstra özellik uydurma vetoları eklendi.
    - `docs/brain/USER_PREFERENCES_AND_MINDSET.md`: Hareket referans çıtası (`Plasma Platinum` / `Shopify Editions`), `1× ↔ 0.68×` hoparlör geçişi, bırakınca otomatik okuyan aralık çevirisi, birebir EN↔TR renk eşitliği ve derin araştırma/korpus testi beklentisi eklendi.
    - `docs/brain/USER_INSTRUCTIONS_ARCHIVE.md`: Kurulum öncesi talimatlar 9–15 Aralık eksiksiz olacak şekilde `P-01`–`P-14` olarak tamamlandı ve `T-02` eklendi.
    - `docs/brain/MISTAKES_AND_GUARDRAILS.md`: `H-11` (şeffaf kart sızması & ışınlanan kart), `H-12` (hover renk ezilmesi, sahte `-es` kökleri, `Esc`/`E` sızıntısı) ve `H-13` (eksik Piper WASM ikilileri, `stderr` iptali, WASM bellek sızıntısı) eklendi; `VERIFICATION_AND_CHECKLIST.md` aralığı `H-01`–`H-13` olarak eşitlendi.
  - Zaten eksiksiz olan `AGENTS.md`, `MASTER.md`, `GOALS_AND_ROADMAP.md` ve `docs/DECISIONS.md` dosyalarına gereksiz dokunuş yapılmadı; uygulama kaynak koduna hiç dokunulmadı.
- **Nasıl doğrulandı?**
  - 12/12 dosya çapraz tutarlılık taraması (`0` kırık aktif yol, `0` yer tutucu/şablon sızıntısı), `npx --yes tsx --test tests/ingilizce/*.test.ts` (**91/91 geçti**), `compile_applet` ve `lint_applet` son düzenlemeden sonra sıfır hata ile geçti.

---

## 2026-12-15 · `T-01` (Denetim) — İkinci Beyin 7 Kapılı Acımasız Denetim ve Tutarlılık Düzeltmeleri

- **Ne istendi?**
  - Kurulan 12 dosyalık İkinci Beyin Markdown sisteminin yüzeysel onay verilmeden 7 ayrı kapıdan (dosya varlığı, bağlayıcı zincir & `"Devam"` protokolü, kırmızı çizgi & format disiplini, canlı kod/yapılandırma uyumu, çapraz tutarlılık, uygulama kodunun bozulmadığının doğrulanması ve dürüst raporlama) geçirilip bulunan her eksiğin düzeltilmesi.
- **Neden istendi?**
  - İkinci Beyin belgelerinde tek bir bayat ifade, eksik kontrol başlığı veya kod tabanıyla uyumsuz detay kalmasının uzun vadede yanlış ajan kararlarına yol açmasını en baştan önlemek.
- **Ne yapıldı?**
  - 12 dosyanın tamamı diskten tek tek okundu ve canlı kaynak koduyla (`package.json`, `metadata.json`, `index.html`, `vite.config.ts`, `server.ts`, `src/`, `public/`, `tests/`) karşılaştırıldı.
  - **4 gerçek eksiklik yakalanıp düzeltildi:** (1) `DEGISIKLIK_KAYDI.md` üstündeki `Mevcut Aktif Özellikler` özeti 2026-12-10'dan kalma bayat bilgiler içeriyordu; güncel tüm modüllerle senkronlandı. (2) `MASTER.md` Bölüm 5'e görev türüne göre somut **Zorunlu Güncelleme ve Tutarlılık Matrisi** tablosu eklendi. (3) `MISTAKES_AND_GUARDRAILS.md` içindeki tüm `H-01`–`H-10` maddelerine eksiksiz `Kök Neden` ve `Regresyon & Doğrulama` başlıkları ile kesin ölçümler (`7,87 MB`, `109,1 KB`) işlendi. (4) `AGENTS.md` Bölüm 1'e `metadata.json` platform `majorCapabilities` notu (`src/` içinde 0 bulut çağrısı) ve `index.html` FOUC önleyici tema betiği (`ingilizce-theme-v1`) kilidi eklendi; Bölüm 0 doğrudan `MASTER.md` Bölüm 5 matrisine bağlandı.
- **Nasıl doğrulandı?**
  - Canlı kod taramasında `0 <select>`, `0 type="search"`, `0` ön eksiz `backdrop-blur`, `0` `@google/genai`/`/api/tts` kullanımı, `0` yabancı şablon/placeholder ve `0` bozuk dosya yolu doğrulandı.
  - Tüm 7 test dosyası (`npx --yes tsx --test tests/ingilizce/*.test.ts` → **91/91 geçti · 13 suite · 0 hata**), `compile_applet` (`vite build`) ve `lint_applet` (`tsc --noEmit`) son düzenlemeden sonra sıfır hata ile geçti.

---

## 2026-12-15 · `T-01` — Kalıcı "İkinci Beyin" Markdown İşletim Sistemi Kurulumu

- **Ne istendi?**
  - Projeye uzun süreli geliştirme boyunca kullanıcının zevkini, ürün mantığını, kırmızı çizgilerini, talimatlarını, yapılan işlerin gerekçelerini ve çözülmüş hataları kalıcı olarak koruyacak tam bir "İkinci Beyin" Markdown işletim sistemi kurulması (`AGENTS.md`, `MASTER.md`, `ISTEMEDIKLERIM.md`, `docs/brain/` altında 6 çekirdek dosya, `docs/STATUS.md`, `docs/DECISIONS.md`, `DEGISIKLIK_KAYDI.md`); mevcut uygulama kodunun bozulmaması ve tüm dosyaların gerçek proje bilgileriyle doldurulması.
- **Neden istendi?**
  - Uzun sohbetlerde bağlam sıkıştırması, yeni oturum veya ajan/model değişiminde daha önce verilmiş kararların, iptal edilen öğelerin ve zor kazanılmış teknik derslerin unutulmasını kökünden engellemek; `"Devam"` komutuyla sıfır sürtünmeyle tutarlı ilerleyebilmek.
- **Ne yapıldı?**
  - Önce mevcut proje yapılandırması (`package.json`, `vite.config.ts`, `server.ts`, `tsconfig.json`, `metadata.json`), tüm modül dizinleri (`src/lib/ingilizce/` 73 dosya, `src/components/ingilizce/` 45 dosya, `tests/ingilizce/` 7 test dosyası) ve `DEGISIKLIK_KAYDI.md` incelendi.
  - Kök sözleşmeler (`/AGENTS.md`, `/MASTER.md`, `/ISTEMEDIKLERIM.md`), `/docs/brain/` altındaki 6 çekirdek dosya (`USER_PREFERENCES_AND_MINDSET.md`, `USER_INSTRUCTIONS_ARCHIVE.md`, `MISTAKES_AND_GUARDRAILS.md`, `GOALS_AND_ROADMAP.md`, `WORK_LOG_AND_RATIONALE.md`, `VERIFICATION_AND_CHECKLIST.md`) ve teknik hafıza dosyaları (`/docs/STATUS.md`, `/docs/DECISIONS.md`, `/DEGISIKLIK_KAYDI.md`) mevcut projenin gerçek verileriyle tutarlı biçimde oluşturuldu/güncellendi.
  - Uygulama kaynak koduna (`src/`, `public/`, `server.ts`, `vite.config.ts`) hiç dokunulmadı.
- **Nasıl doğrulandı?**
  - Mevcut tüm 7 test dosyası gerçek ortamda çalıştırıldı: `npx --yes tsx --test tests/ingilizce/*.test.ts` → **91/91 test geçti (13 suite, 0 hata)**.
  - `compile_applet` (`vite build`) ve `lint_applet` (`tsc --noEmit`) ile mevcut kod tabanının bozulmadığı doğrulandı.
  - Oluşturulan/güncellenen tüm 12 Markdown dosyası çapraz kontrol edilerek dosya adları, test sayıları, komutlar ve kırmızı çizgiler arasında sıfır çelişki ve sıfır bayat bilgi olduğu doğrulandı.

---

## 2026-12-15 · Mobil 60 FPS Performans Mimarisi (Web Worker + Sıfır `backdrop-blur` + İzole Sanallaştırma)

- **Ne istendi?**
  - `muhendislik-site.vercel.app/ingilizce` mobil sürümündeki yoğun kasma ve donmaların, animasyonları ve görsel kaliteyi bozmadan kesin olarak çözülmesi.
- **Neden istendi?**
  - Canlı site mobil testinde ana ekranın 2 FPS'ye (`max 967 ms`), ilk kart açılışının 1.550 ms donmaya düştüğü ve telefon kullanım deneyimini bozduğu görüldü.
- **Ne yapıldı?**
  - `src/lib/ingilizce/lexicon.worker.ts` oluşturularak 7,9 MB sözlük `JSON.parse`, 9.452 kayıtlık NFD arama dizini ve `serializeWordNetworkCoreIndex` tamamen Web Worker'a taşındı; ana iş parçacığı ~14 ms hidrasyona indirildi.
  - Ana iş parçacığını 20 saniye meşgul eden `scheduleSearchIndexWarmup` kaldırıldı; dış `<AnimatePresence>` üzerinden `mode="popLayout"` kaldırıldı; mobildeki tüm `backdrop-blur` sınıfları yalnızca masaüstüne (`md:backdrop-blur-*`) sınırlandı.
  - `WordList` sanallaştırıcısı `VirtualizedWordRows` (`memo`) içine izole edildi, `SwipeableWordRow` `touchmove` sıfır `setState` GPU transform'a geçirildi, `ShopifyPortalTransition` `Float32Array` önceden hesaplanmış polar tablolara geçirildi ve açılış kart dokuları 1,8 MB'tan ~110 KB'a indirildi.
- **Nasıl doğrulandı?**
  - 6× CPU kısıtlamalı mobil (`390×844`) Playwright stres testinde `worker: true`, `mainLexicon: 0`, `blurredVisibleCount: 0`, 0 konsol hatası, `study_open_and_swipe` tepe donmasının `1.550 ms → 283 ms` (ve ardından Worker kelime ağı hidrasyonuyla 550 ms'lik Gramer spike'ının kalkması), `wordlist_scroll_and_search` jank karelerinin `24 → 6` düşüşü doğrulandı; `compile_applet`, `lint_applet` ve birim testleri 0 hatayla geçti.
