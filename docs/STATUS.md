# Proje Durum Özeti (`docs/STATUS.md`)

> **Son Güncelleme:** 2026-12-17  
> **Genel Sağlık:** Yeşil — Tüm birim testleri, tip denetimi ve üretim derlemesi sıfır hata ile geçiyor; uygulama üretim yayınına hazır.

---

## 1. Güncel Durum ve Tamamlanan Son İş

- **Son Tamamlanan Talimat:** `T-15` — Giriş ekranı (`WelcomeStackReveal`) `Revolut Card Ready` animasyonundan ilham alan dikey (portre) lüks açılış deneyimine yükseltildi: üst kenardan yakın plan makro 3D açılış (`computeWelcomeHeroEntrance`), 13 katmanlı mat obsidyen mimari spiral girdap (`computeWelcomeSpiralPlates`, 26 hafif `<rect>`, saf GPU dönüşlü drift), kobalt→iris→magenta `"revolut"` saten-anotize lider kart + 4 seçkin kaplama (`emerald`, `platinum`, `champagne`, `sapphire`), 2 satırlı beyaz başlık ve saf beyaz tam genişlik `Başla` hap düğmesi (`124/124` test geçti).
- **Önceki Büyük Kilometre Taşları:** Dikey 3D metalik kart oranları (`T-14`), `Dinle ve Anla` A1–C2 Kategori Merkezi + 120 parça / 360 cümle + `Tane tane` v3 (`T-13`), US English çapraz denetim + 120 yeni US kelime + 165 CEFR düzeltmesi (`T-12`), US English ana dönüşümü (`T-11`), `muhendislik-site` portal hazırlığı & React Compiler uyumu (`T-10`), aktarım rehberi (`T-09`), canlı site profili + yön-duyarlı Keep-Alive GPU geçiş mimarisi (`T-08`), `Dinle ve Anla` sadeleştirme + `Tane tane` tek tuş döngüsü (`T-07`), Thought Groups (`T-06`), 3. okuma modu (`T-05`), cümle sürükle-seç hakemliği + akıllı `Bilmediklerime ekle` (`T-04`), Mimari `Anasayfa` merkezi (`T-03`), İkinci Beyin Markdown işletim sistemi (`T-01`–`T-02`) ve Mobil 60 FPS performans mimarisi.

---

## 2. Çalışan Ana Bileşenler Envanteri

| Modül | Kapsam | Durum |
| --- | --- | --- |
| **Mimari Anasayfa (`home-hub-view.tsx`, `home-hub.ts`)** | 3 bölgeli merkez: Odak devam + `MasteryDial`, 6 çalışma alanına tek dokunuşla doğrudan yönlendirme, birleşik kart anatomili 10 deste (`A1`–`C2`, `PV`, `GK`, `ED`, `Bilmediklerim`), kademeli CEFR hidrasyonu | Çalışıyor |
| **Gezinme & GPU Geçiş Motoru (`navigation-motion.ts`, `navigation-stage.tsx`, `mobile-bottom-nav.tsx`)** | 4 canlı Keep-Alive ana sekme (`Anasayfa`, `Gramer`, `Duy ve Seç`, `Sözlük`), yön-duyarlı saf GPU WAAPI (`translate3d + opacity`) kayma, tek canlı örnekli remount'suz Push/Pop alt ekranlar, sıfır `layoutId` FLIP mobil alt bar | Çalışıyor |
| **Sözlük & Veri (`lexicon.worker.ts`)** | **9.528 kayıt** / **32.959 cümle** %100 US English (A1–C2, PV, GK, ED), çevrimdışı Cache API (`2026-12-16-us-english-v2`), Web Worker `JSON.parse` + NFD arama + Kelime Ağı çekirdek dizini, O(1) hızlı filtre yolu | Çalışıyor |
| **Giriş & Portal Geçişi** | Revolut Card Ready ilhamlı dikey (portre) makro 3D açılış + 13 katmanlı mat obsidyen mimari spiral girdap (`26` hafif `<rect>`, `0` SVG filtresi, saf GPU dönüş) + 5 saten-anotize kaplama (`revolut`, `emerald`, `platinum`, `champagne`, `sapphire`, `109,1 KB` dokular) + saf beyaz hap `Başla` düğmesi ve parmak noktasından (`uOrigin`) yırtılarak açılan portal | Çalışıyor |
| **Fiziksel Kart Destesi & Keşif** | 3 katmanlı sürüklenebilir kart, canlı okuma takibi, çift yönlü EN↔TR hizalama, 0 px slayt kaymalı 2B sürükle-seç aralık çevirisi, akıllı `Bilmediklerime ekle` + sözlük dışı `custom:*` kartlar, geniş pencere Blok Röntgeni, dondurulmuş konumlu Kelime Ağı | Çalışıyor |
| **Gramer Yol Haritası & Ustalık Atölyesi** | 30 ünite (A1–C2, 6 adımlı rehberli ders + `Tümü`), 30 atölye modülü, 696+ sesli US English örnek, Hata Defteri SRS, `GrammarExamplesModal` | Çalışıyor |
| **5 İnteraktif Gramer Laboratuvarı** | Sesli Gramer Refleksi, 12 Zaman Çizelgesi Simülatörü, Canlı Cümle Mutasyon Makinesi, Cümle Röntgeni (B2–C2), Türkçe Beyin Tuzak Avcısı (%100 US English) | Çalışıyor |
| **Dinleme Modları** | `Duy ve Seç` (4 yakın şık, 5 sn iptal edilebilir sayaç, kelime detay modalı) + `Dinle ve Anla` (**120 parça / 360 US English cümle · A1–C2 her seviyede 20 parça**, girişte sade A1–C2 Kategori Merkezi + akıllı devam, odaklı `←` · `⋯` üst şerit, tek tuşlu `Normal 1.0× → Yavaş 0.78× → Tane tane` Thought Groups v3 döngüsü, tek tıkla tam metin + `/` öbek göstergesi, cümle bazlı tekrar, `"Tümü"` için kayan 12'li nokta penceresi ve `⋯` seçenekler çekmecesi) | Çalışıyor |
| **Sözlük Ekranı (`word-list.tsx`)** | İzole sanallaştırılmış 9.528 satır, 4 sekmeli tutarlı masaüstü başlığı, yatay filtre çipleri, sıfır `setState` sağa/sola kaydırarak işaretleme, 0 `<select>` | Çalışıyor |
| **Çevrimdışı Ses & Konuşma** | Piper VITS ONNX/WASM (6 EN + 3 TR ses, anında MP3 önizleme, VITS `length_scale`, `Thought Groups` fonem nefes motoru), cihaz sesi yedeği (`formatThoughtGroupsForSpeech`), Whisper ONNX (Tiny/Base) kelime bazlı telaffuz analizi, açılışta 0 mikrofon istemi | Çalışıyor |
| **Kategorili Ayarlar & PWA** | Hafif GPU kabuk + `memo` içerikli Türkçe aramalı alt sayfalı Ayarlar, `document.body` portallı bölüm seçici, bölüm bazlı ilerleme sıfırlama, Workbox çevrimdışı önbellek | Çalışıyor |

---

## 3. Son Gerçek Derleme, Lint ve Test Çıktıları (2026-12-17)

- **Birim Testleri (`npx --yes tsx --test tests/ingilizce/*.test.ts` — 12 test dosyası):**
  - Sonuç: **124/124 test geçti** (`14 suite`, `fail 0`, `skipped 0` — 120 parça / 360 cümle Thought Groups + Tane tane v3 + Kategori Merkezi testleri ve `us-english-corpus.test.ts` dâhil).
  - Kapsanan dosyalar: `engine.test.ts`, `audio-quiz-auto-advance.test.ts`, `grammar.test.ts`, `grammar-lab.test.ts`, `grammar-interactive-labs.test.ts`, `home-hub.test.ts`, `listening-comprehension.test.ts`, `lookup-weak-words.test.ts`, `navigation-motion.test.ts`, `pronunciation-evaluator.test.ts`, `sentence-drag-arbitration.test.ts`, `us-english-corpus.test.ts`.
- **Tip Denetimi (`npm run lint` / `tsc --noEmit`):** Sıfır hata.
- **Üretim Derlemesi (`npm run build` / `vite build`):** Başarılı (Worker ve PWA paketlemesi dâhil sıfır hata).
- **Son Canlı Tarayıcı Kontrolü (`T-15` — Masaüstü `1440×900` + Mobil `390×844` + Kompakt Mobil `390×700`):**
  - 4 turlu görsel öz-eleştiri ve GPU overdraw (%60) optimizasyonu sonrası makro açılış, 13 katmanlı mat obsidyen spiral, kobalt→magenta `ephemeral` + fırçalanmış platin `eloquent` + zümrüt `resilient` kaydırma akışı ve saf beyaz `Başla` hap düğmesi → `Anasayfa` portal geçişi doğrulandı (`scrollWidth === innerWidth`, `blurCount: 0`, `svgRects: 26`, `welcomeGone: true`, `0` konsol hatası ve `0` uyarı).

---

## 4. Bilinen Sınırlar ve Açık Riskler

- **Fiziksel Cihaz Doğrulaması:** Konteyner ortamında fiziksel telefon GPU'su, hoparlör ve mikrofon donanımı bulunmadığından son fiziksel cihaz testi, kullanıcı bu sürümü `muhendislik-site.vercel.app/ingilizce` adresine aktardığında gerçek telefonda yapılacaktır.
- **Bilinen Açık Hata:** Yok.

---

## 5. Bir Sonraki `"Devam"` Komutunda Yapılacak İş

- Aktif planlanmış yarım aşama bulunmamaktadır.
- Kullanıcı yeni bir talep verirse o talep uygulanır; yalnızca `"Devam"` derse yol haritası dışına çıkmadan kapsamlı kalite/regresyon/erişilebilirlik/performans denetimi yürütülür.
