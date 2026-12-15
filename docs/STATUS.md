# Proje Durum Özeti (`docs/STATUS.md`)

> **Son Güncelleme:** 2026-12-15  
> **Genel Sağlık:** Yeşil — Tüm birim testleri, tip denetimi ve üretim derlemesi sıfır hata ile geçiyor; uygulama üretim yayınına hazır.

---

## 1. Güncel Durum ve Tamamlanan Son İş

- **Son Tamamlanan Talimat:** `T-02` — 9–15 Aralık arasındaki tüm geçmiş tercihler, yasaklar, 14 kurulum öncesi talimat (`P-01`–`P-14`) ve 13 hata koruma kuralı (`H-01`–`H-13`) İkinci Beyin dosyalarına eksiksiz işlendi (`T-01` kurulumu ve 7 kapılı denetimin devamı).
- **Önceki Büyük Kilometre Taşı:** Mobil 60 FPS performans mimarisi (`lexicon.worker.ts` ile `7,87 MB` JSON + 9.452 NFD arama + `WordNetworkCoreIndex` arka plan derlemesi, mobilde 0 `backdrop-blur`, izole `VirtualizedWordRows`, sıfır `setState` dokunmatik satır kaydırma, `Float32Array` Canvas portal geçişi, `109,1 KB` açılış dokuları).

---

## 2. Çalışan Ana Bileşenler Envanteri

| Modül | Kapsam | Durum |
| --- | --- | --- |
| **Sözlük & Veri (`lexicon.worker.ts`)** | 9.452 kayıt (A1–C2, PV, GK, ED), çevrimdışı Cache API, Web Worker `JSON.parse` + NFD arama + Kelime Ağı çekirdek dizini | Çalışıyor |
| **Giriş & Portal Geçişi** | 3D fırçalanmış metalik kart yelpazesi (~110 KB dokular) + parmak noktasından (`uOrigin`) yırtılarak açılan portal | Çalışıyor |
| **Fiziksel Kart Destesi & Keşif** | 3 katmanlı sürüklenebilir kart, canlı okuma takibi, çift yönlü EN↔TR hizalama, 2B sürükle-seç aralık çevirisi, geniş pencere Blok Röntgeni, dondurulmuş konumlu Kelime Ağı | Çalışıyor |
| **Gramer Yol Haritası & Ustalık Atölyesi** | 30 ünite (A1–C2, 6 adımlı rehberli ders + `Tümü`), 30 atölye modülü, 696+ sesli örnek, Hata Defteri SRS, `GrammarExamplesModal` | Çalışıyor |
| **5 İnteraktif Gramer Laboratuvarı** | Sesli Gramer Refleksi, 12 Zaman Çizelgesi Simülatörü, Canlı Cümle Mutasyon Makinesi, Cümle Röntgeni (B2–C2), Türkçe Beyin Tuzak Avcısı | Çalışıyor |
| **Dinleme Modları** | `Duy ve Seç` (4 yakın şık, 5 sn iptal edilebilir sayaç, kelime detay modalı) + `Dinle ve Anla` (20 parça A2–C1, tek tıkla tam metin, cümle bazlı tekrar dinleme, hızlı ses seçici) | Çalışıyor |
| **Sözlük Ekranı (`word-list.tsx`)** | İzole sanallaştırılmış 9.452 satır, yatay filtre çipleri, sıfır `setState` sağa/sola kaydırarak işaretleme, 0 `<select>` | Çalışıyor |
| **Çevrimdışı Ses & Konuşma** | Piper VITS ONNX/WASM (6 EN + 3 TR ses, anında MP3 önizleme, VITS `length_scale`), cihaz sesi yedeği, Whisper ONNX (Tiny/Base) kelime bazlı telaffuz analizi, açılışta 0 mikrofon istemi | Çalışıyor |
| **Kategorili Ayarlar & PWA** | Türkçe aramalı alt sayfalı Ayarlar, bölüm bazlı ilerleme sıfırlama, Workbox çevrimdışı önbellek | Çalışıyor |

---

## 3. Son Gerçek Derleme, Lint ve Test Çıktıları (2026-12-15)

- **Birim Testleri (`npx --yes tsx --test tests/ingilizce/*.test.ts` — 7 test dosyası):**
  - Sonuç: **91/91 test geçti** (`13 suites`, `pass 91`, `fail 0`, `skipped 0`, süre `~57,3 sn`).
  - Kapsanan dosyalar: `engine.test.ts`, `audio-quiz-auto-advance.test.ts`, `grammar.test.ts`, `grammar-lab.test.ts`, `grammar-interactive-labs.test.ts`, `listening-comprehension.test.ts`, `pronunciation-evaluator.test.ts`.
- **Tip Denetimi (`npm run lint` / `tsc --noEmit`):** Sıfır hata.
- **Üretim Derlemesi (`npm run build` / `vite build`):** Başarılı (Worker ve PWA paketlemesi dâhil sıfır hata).
- **Son Canlı Tarayıcı Kontrolü (Mobil `390×844` · 6× CPU kısıtlamalı Chromium):**
  - `lexicon.worker` aktif (`worker: true`, ana iş parçacığında `mainLexicon: 0`), mobilde `blurredVisibleCount: 0`, `0` konsol/sayfa hatası.

---

## 4. Bilinen Sınırlar ve Açık Riskler

- **Fiziksel Cihaz Doğrulaması:** Konteyner ortamında fiziksel telefon GPU'su, hoparlör ve mikrofon donanımı bulunmadığından son fiziksel cihaz testi, kullanıcı bu sürümü `muhendislik-site.vercel.app/ingilizce` adresine aktardığında gerçek telefonda yapılacaktır.
- **Bilinen Açık Hata:** Yok.

---

## 5. Bir Sonraki `"Devam"` Komutunda Yapılacak İş

- Aktif planlanmış yarım aşama bulunmamaktadır.
- Kullanıcı yeni bir talep verirse (ör. `Dinle ve Anla` parça sayısını 20'den yukarı genişletme) o talep uygulanır; yalnızca `"Devam"` derse yol haritası dışına çıkmadan kapsamlı kalite/regresyon/erişilebilirlik/performans denetimi yürütülür.
