# İngilizce Kelime Kartları — Tam Çevrimdışı Amerikan İngilizcesi Stüdyosu

`https://muhendislik-site.vercel.app/ingilizce` altındaki portal modülünün kaynak stüdyo deposudur. **%100 ücretsiz, kotalı/bulut API'siz**, çevrimdışı Piper VITS ONNX/WASM seslendirme + Whisper STT + milisaniye hassasiyetli YouTube Gerçek Medya senkronizasyonu sunar.

---

## Yapay Zekâ Ajanları İçin Hızlı Başlangıç (Portal Entegrasyonu)

Bu depoyu **`muhendislik-site` (Next.js App Router + Vercel)** projesindeki `/ingilizce` rotasına entegre ediyorsan **tek doğruluk kaynağı olan aktarım kılavuzunu sırayla uygula**:

1. **Ana Entegrasyon Kılavuzu:** [`docs/SITE_AKTARIM_REHBERI.md`](docs/SITE_AKTARIM_REHBERI.md)
   - Tam dosya aktarım matrisi (kopyalanacaklar ve **kesinlikle kopyalanmayacaklar**)
   - Canlı siteden tespit edilmiş **8 kritik Next.js / Vercel adaptasyonu** (başta `Permissions-Policy: microphone=(self)` düzeltmesi, `/ingilizce-sw.js` `ingilizce-lexicon-v2` sürüm artışı, Piper Worker çift ses + Thought Groups yaması, `EnglishApp` sıfır-fork `onThemeModeChange` adaptörü, `ingilizce.css` senkronizasyonu ve `Toaster` offset ayarı)
   - Zorunlu derleme, tip, lint, birim testi (`161` test) ve tarayıcı doğrulama kapıları
2. **Proje Anayasası & Kırmızı Çizgiler:**
   - [`AGENTS.md`](AGENTS.md) — Kalıcı ajan sözleşmesi ve korunması gereken yapılandırmalar
   - [`ISTEMEDIKLERIM.md`](ISTEMEDIKLERIM.md) — Kesin yasaklar (mobilde sıfır `backdrop-blur`, sıfır `<select>`, sıfır harici API/LLM, sıfır açılış mikrofon izni)
   - [`MASTER.md`](MASTER.md) — İkinci Beyin belge yapısı

---

## Modül Özeti (Güncel Sürüm: `T-39` / `LEXICON_DATA_REV = 2026-12-20-us-english-v6`)

- **Sözlük & Kelime Kartları:** `9.700` kayıt, `34.048` örnek cümle (`A1–C2`, `PV`, `GK`, `ED`, `WEAK`), Web Worker ayrıştırma ve sanallaştırılmış liste
- **Anasayfa:** `12` eşit ağırlıklı modül kartı (`HomeHubView`)
- **Gramer:** `30` Ünite + `30` Ustalık Laboratuvarı + `5` İnteraktif Laboratuvar (`Cümle Mutatörü`, `Cümle Röntgeni`, `Turklish Avcısı`, `Sesli Gramer Refleksi`, `Kalıp İnşaatçısı`)
- **Duy ve Seç / Akıcılık Stüdyosu:**
  - `60` **Gerçek Medya · YouTube** kesintisiz tam uzunlukta ikonik sekans (`1:21–14:07`, `259,9 dk`, `3.831` cümle, `29.276` akustik hizalı kelime, `152` sinema tepki/sahne işareti, `44/60` sahnede konuşmacı etiketi; tembel JSON mimarisi `public/data/real-media/clips/*.json`, sessizlik temizlikli sinema altyazı motoru, tek-sayfa kaydırmasız düzen, dikey videoda tam ekran tuşu, YouTube tarzı tam ekran `⋯` menüsü, satır içi çevrimdışı Türkçe sözlük)
  - `162` **Dinle ve Anla** parçası (`18` konu × `9` seviye)
  - `30` **Diyalog Stüdyosu** senaryosu (`30` B Planı varyantı + çift ses + gölgeleme kaydedici)
  - `48` **Hızlı Konuşma** (Connected Speech), `48` **Minimal Çift**, `50` **Ne Dersin?** (Quick Response), `24` **ABD Okuma** (Graded Readings)
- **Çevrimdışı Ses Motorları:** Yerel Piper VITS ONNX/WASM (İngilizce + Türkçe, `6` EN + `3` TR önizleme) ve yerel Whisper Tiny/Base EN (`@huggingface/transformers`)

## Yerel Doğrulama Komutları (Bu Depo)

```bash
npx --yes tsx --test tests/ingilizce/*.test.ts   # 161 birim testi
npm run lint                                     # tsc --noEmit
npm run build                                    # vite build
```
