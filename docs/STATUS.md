# Proje Durum Özeti (`docs/STATUS.md`)

> **Son Güncelleme:** 2026-12-18  
> **Genel Sağlık:** Yeşil — Tüm birim testleri, tip denetimi ve üretim derlemesi sıfır hata ile geçiyor; uygulama üretim yayınına hazır.

---

## 1. Güncel Durum ve Tamamlanan Son İş

- **Son Tamamlanan Talimat:** `T-20` — `Gramer` ekosistemi baştan sona büyük, sade ve modern mimari dile geçirildi: 3 büyük direk kartı (`01 Dersler (A1–C2)`, `02 Pratik Atölyesi`, `03 İnteraktif Araçlar`), 1 ferah odak devam kartı, 6 büyük CEFR seviye kartı (`A1`–`C2` → 5 ünitelik odaklı 2 sütunlu ızgara), 2 görünümlü Atölye (`Aktif Yöntemler 6` ↔ kategorili `Konu Atölyeleri 24`), `max-w-[1120px]` hizalı 5 Bento Araç kartı ve tıklanan tüm alt ekranlarda (`GrammarLessonScreen`, `GrammarGuidedLesson`, `GrammarPracticePanel`, `GrammarLabSession`, `LabHeader`) tek başlıklı konumsal ekmek kırıntıları (`Dersler ›` / `Atölye ›` / `Araçlar ›`) ile düzleştirilmiş `rounded-3xl` kartlar kuruldu (`127/127` test geçti).
- **Önceki Büyük Kilometre Taşları:** Canlı Cümle Mutasyon Makinesi (`03`) 6 eksen × 1.320 kombinasyon & aktif tahmin (`T-19`), İnteraktif Zaman Çizelgesi (`02`) 12 duraklı hassas scrubber & 144 temel/ileri US örneği (`T-18`), giriş ekranı 3 halkalı canlı obsidyen spiral & merkezden sıfır-sapmalı kart yükselmesi (`T-17`), giriş ekranı kökten hızlandırma & tembel çalışma alanı bölünmesi (`T-16`), Revolut dikey giriş ekranı (`T-15`), dikey 3D metalik kart oranları (`T-14`), `Dinle ve Anla` A1–C2 Kategori Merkezi + 120 parça / 360 cümle + `Tane tane` v3 (`T-13`), US English çapraz denetim + 120 yeni US kelime + 165 CEFR düzeltmesi (`T-12`), US English ana dönüşümü (`T-11`), `muhendislik-site` portal hazırlığı & React Compiler uyumu (`T-10`), aktarım rehberi (`T-09`), canlı site profili + yön-duyarlı Keep-Alive GPU geçiş mimarisi (`T-08`), `Dinle ve Anla` sadeleştirme + `Tane tane` tek tuş döngüsü (`T-07`), Thought Groups (`T-06`), 3. okuma modu (`T-05`), cümle sürükle-seç hakemliği + akıllı `Bilmediklerime ekle` (`T-04`), Mimari `Anasayfa` merkezi (`T-03`), İkinci Beyin Markdown işletim sistemi (`T-01`–`T-02`) ve Mobil 60 FPS performans mimarisi.

---

## 2. Çalışan Ana Bileşenler Envanteri

| Modül | Kapsam | Durum |
| --- | --- | --- |
| **Mimari Anasayfa (`home-hub-view.tsx`, `home-hub.ts`)** | 3 bölgeli merkez: Odak devam + `MasteryDial`, 6 çalışma alanına tek dokunuşla doğrudan yönlendirme, birleşik kart anatomili 10 deste (`A1`–`C2`, `PV`, `GK`, `ED`, `Bilmediklerim`), kademeli CEFR hidrasyonu | Çalışıyor |
| **Gezinme & GPU Geçiş Motoru (`navigation-motion.ts`, `navigation-stage.tsx`, `mobile-bottom-nav.tsx`)** | 4 canlı Keep-Alive ana sekme (`Anasayfa`, `Gramer`, `Duy ve Seç`, `Sözlük`), yön-duyarlı saf GPU WAAPI (`translate3d + opacity`) kayma, tek canlı örnekli remount'suz Push/Pop alt ekranlar, sıfır `layoutId` FLIP mobil alt bar | Çalışıyor |
| **Sözlük & Veri (`lexicon.worker.ts`)** | **9.528 kayıt** / **32.959 cümle** %100 US English (A1–C2, PV, GK, ED), çevrimdışı Cache API (`2026-12-16-us-english-v2`), Web Worker `JSON.parse` + NFD arama + Kelime Ağı çekirdek dizini, O(1) hızlı filtre yolu | Çalışıyor |
| **Giriş & Portal Geçişi** | Tüy hafifliğinde `english-app.tsx` kabuğu + tembel `english-workspace.tsx` bölünmesi (~2,5 MB JS giriş yolundan çıktı), 3 halkalı canlı ters-faz ön-boyalı CNC obsidyen `<canvas>` spiral (`outer`/`mid`/`inner`, `0` `<svg>`, `0` `ctx.shadowBlur`, kademeli iris açılışı + `spiralImpulse` ivme aktarımı), yerel Pointer Events + sıfır-sapmalı merkezden yükselme (`computeWelcomePromotionStart` + `STACK_PROMOTE_SPRING` + `0` `mix-blend-overlay`), 5 saten-anotize kaplama (`109,1 KB` ön-decode dokular), saf beyaz `Başla` hap düğmesi ve 3 geçişli Canvas2D organik portal (`uOrigin`, `920 ms`) | Çalışıyor |
| **Fiziksel Kart Destesi & Keşif** | 3 katmanlı sürüklenebilir kart, canlı okuma takibi, çift yönlü EN↔TR hizalama, 0 px slayt kaymalı 2B sürükle-seç aralık çevirisi, akıllı `Bilmediklerime ekle` + sözlük dışı `custom:*` kartlar, geniş pencere Blok Röntgeni, dondurulmuş konumlu Kelime Ağı | Çalışıyor |
| **Mimari Gramer Merkezi, Dersler & Atölye (`grammar-hub-architecture.ts`, `grammar-roadmap-screen.tsx`, `grammar-lesson-screen.tsx`, `grammar-guided-lesson.tsx`, `grammar-lab-hub.tsx`)** | 3 büyük direk kartı (`01 Dersler`, `02 Pratik Atölyesi`, `03 İnteraktif Araçlar`), odak devam kartı, 6 büyük CEFR kartı (`A1`–`C2` → 5 ünitelik 2 sütunlu ızgara), tek başlıklı `Dersler › {level} › Ünite {no}` rehberli ders (`max-w-[820px]`) + `Tümü` (`max-w-[1120px]`), 2 görünümlü Atölye (`Aktif Yöntemler 6` ↔ kategorili `Konu Atölyeleri 24`, 696+ US English örnek, Hata Defteri SRS, `Atölye ›` oturum başlığı) | Çalışıyor |
| **5 İnteraktif Gramer Laboratuvarı** | `max-w-[1120px]` 5 Bento kartı + `Araçlar ›` birleşik başlığı: Sesli Gramer Refleksi, 12 Zaman Çizelgesi Simülatörü (`12 duraklı scrubber`, `144 temel/ileri US örneği`, `432 canlı kutup dönüşümü`, `Nasıl Kurulur / Nasıl Olmalı?`), Canlı Cümle Mutasyon Makinesi (`10 çekirdek cümle`, `6 eksen / 1.320 kombinasyon`, `Cümle Mimarisi`, `Delta açıklama`, `Nasıl Olmalı?`, `4 hızlı tarif`, `12 adımlı Geri Al`, `aktif yazmalı Kendin Tahmin Et`), Cümle Röntgeni (B2–C2), Türkçe Beyin Tuzak Avcısı (%100 US English) | Çalışıyor |
| **Dinleme Modları** | `Duy ve Seç` (4 yakın şık, 5 sn iptal edilebilir sayaç, kelime detay modalı) + `Dinle ve Anla` (**120 parça / 360 US English cümle · A1–C2 her seviyede 20 parça**, girişte sade A1–C2 Kategori Merkezi + akıllı devam, odaklı `←` · `⋯` üst şerit, tek tuşlu `Normal 1.0× → Yavaş 0.78× → Tane tane` Thought Groups v3 döngüsü, tek tıkla tam metin + `/` öbek göstergesi, cümle bazlı tekrar, `"Tümü"` için kayan 12'li nokta penceresi ve `⋯` seçenekler çekmecesi) | Çalışıyor |
| **Sözlük Ekranı (`word-list.tsx`)** | İzole sanallaştırılmış 9.528 satır, 4 sekmeli tutarlı masaüstü başlığı, yatay filtre çipleri, sıfır `setState` sağa/sola kaydırarak işaretleme, 0 `<select>` | Çalışıyor |
| **Çevrimdışı Ses & Konuşma** | Piper VITS ONNX/WASM (6 EN + 3 TR ses, anında MP3 önizleme, VITS `length_scale`, `Thought Groups` fonem nefes motoru), cihaz sesi yedeği (`formatThoughtGroupsForSpeech`), Whisper ONNX (Tiny/Base) kelime bazlı telaffuz analizi, açılışta 0 mikrofon istemi | Çalışıyor |
| **Kategorili Ayarlar & PWA** | Hafif GPU kabuk + `memo` içerikli Türkçe aramalı alt sayfalı Ayarlar, `document.body` portallı bölüm seçici, bölüm bazlı ilerleme sıfırlama, Workbox çevrimdışı önbellek | Çalışıyor |

---

## 3. Son Gerçek Derleme, Lint ve Test Çıktıları (2026-12-18)

- **Birim Testleri (`npx --yes tsx --test tests/ingilizce/*.test.ts` — 12 test dosyası):**
  - Sonuç: **127/127 test geçti** (`14 suite`, `fail 0`, `skipped 0` — `grammar-hub-architecture.ts` 3 direk/6 CEFR/kategori gruplama testleri, 1.320 mutasyon kombinasyonu, 12 duraklı zaman çizelgesi + 432 varyant, 3 halkalı obsidyen spiral + `computeWelcomePromotionStart`, 120 parça / 360 cümle Thought Groups v3 ve `us-english-corpus.test.ts` dâhil).
  - Kapsanan dosyalar: `engine.test.ts`, `audio-quiz-auto-advance.test.ts`, `grammar.test.ts`, `grammar-lab.test.ts`, `grammar-interactive-labs.test.ts`, `home-hub.test.ts`, `listening-comprehension.test.ts`, `lookup-weak-words.test.ts`, `navigation-motion.test.ts`, `pronunciation-evaluator.test.ts`, `sentence-drag-arbitration.test.ts`, `us-english-corpus.test.ts`.
- **Tip Denetimi (`npm run lint` / `tsc --noEmit`):** Sıfır hata.
- **Üretim Derlemesi (`npm run build` / `vite build`):** Başarılı (Worker ve PWA paketlemesi dâhil sıfır hata).
- **Son Canlı Tarayıcı Kontrolü (`T-20` — 2 Turlu Headless Chromium Doğrulaması: Masaüstü `1440×900` Koyu/Açık + Mobil `390×844`):**
  - 3 büyük direk kartı (aktif üst teal çizgisi, 0 köşe taşması), odak devam kartı, 6 CEFR seviye kartı → 5 ünitelik `A1` ızgarası → tek başlıklı `Ünite 01` rehberli ders, `02 Pratik Atölyesi` (6 yöntem kartı anında görünür + 24 konu + oturum `Atölye ›`), `03 İnteraktif Araçlar` (5 Bento kartı anında `opacity: 1` + `Araçlar ›`); mobilde 3 direk kartı `0` kesilme, tek satır kahraman başlık, `overflow: false`, `blurred: 0`, `selects: 0`, `searchInputs: 0`, `consoleErrors: 0`.

---

## 4. Bilinen Sınırlar ve Açık Riskler

- **Fiziksel Cihaz Doğrulaması:** Konteyner ortamında fiziksel telefon GPU'su, hoparlör ve mikrofon donanımı bulunmadığından son fiziksel cihaz testi, kullanıcı bu sürümü `muhendislik-site.vercel.app/ingilizce` adresine aktardığında gerçek telefonda yapılacaktır.
- **Bilinen Açık Hata:** Yok.

---

## 5. Bir Sonraki `"Devam"` Komutunda Yapılacak İş

- Aktif planlanmış yarım aşama bulunmamaktadır.
- Kullanıcı yeni bir talep verirse o talep uygulanır; yalnızca `"Devam"` derse yol haritası dışına çıkmadan kapsamlı kalite/regresyon/erişilebilirlik/performans denetimi yürütülür.
