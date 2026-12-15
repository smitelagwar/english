# Mimari Karar Kayıtları (`docs/DECISIONS.md`)

> **AMAÇ:** Projede alınan kalıcı teknik, görsel ve mimari kararların gerekçelerini ve elenen alternatifleri kaydeder; sonraki oturumlarda aynı tartışmaların tekrarlanmasını veya eski yanlış çözümlere dönülmesini önler.

---

## ADR-01: %100 Çevrimdışı Yerel Ses ve Konuşma Mimarisi (Piper VITS + Whisper ONNX)
- **Karar:** Tüm TTS seslendirmesi tarayıcı içi Piper VITS ONNX/WASM (`local-neural`, OPFS depolamalı 6 EN + 3 TR ses, `/public/voice-samples/*.mp3` önizlemeli) + `speechSynthesis` (`browser`) ile; konuşma analizi ise `whisper-stt.worker.ts` (Whisper Tiny/Base ONNX Web Worker + Needleman-Wunsch hizalama) ile tamamen çevrimdışı yapılır.
- **Gerekçe:** Sıfır API maliyeti, sıfır kota sınırı, internetsiz eksiksiz kullanım ve doğal öğretmen telaffuzu (VITS `length_scale` yavaşlatma ve fonemleştirme sonrası entonasyon kontrolü).
- **Elenen Alternatifler:** Google Cloud TTS, Gemini TTS (`/api/tts`) ve bulut STT servisleri (kullanıcı tarafından kesin olarak reddedildi ve kaldırıldı).

## ADR-02: Ağır Sözlük Ayrıştırma ve İndekslemenin Web Worker'a Taşınması (`lexicon.worker.ts`)
- **Karar:** 7,9 MB `/public/data/ingilizce-lexicon.v1.json` dosyasının Cache API okuması, `JSON.parse` işlemi, 9.452 kayıtlık NFD arama dizini ve `WordNetworkCoreIndex` (`buildFamilyGraph`) derlemesi tamamen `src/lib/ingilizce/lexicon.worker.ts` içinde çalıştırılır; ana iş parçacığına kompakt tamsayı/dizi formatında aktarılıp ~14 ms'de hidrate edilir.
- **Gerekçe:** Mobilde (4×–6× CPU) ana iş parçacığında `JSON.parse` (~360 ms), NFD indeksleme (~1.468 ms) ve `buildCoreIndex` (~650 ms) ağır donmalara yol açıyordu.
- **Elenen Alternatifler:** Ana iş parçacığında `scheduleSearchIndexWarmup` toplu dilimleme (20 sn boyunca kaydırmayı takıltıyordu) ve ilk kart açılışında senkron indeks inşası (1.550 ms donma yaratıyordu).

## ADR-03: Mobil 60 FPS GPU Bütçesi (0 `backdrop-blur`, Dış `popLayout` Yok, Sıfır 60Hz `setState`)
- **Karar:** Mobilde (`< md`) tüm `backdrop-blur` sınıfları kaldırılıp yalnızca masaüstüne (`md:backdrop-blur-*`) sınırlandı; dış ekran geçiş `<AnimatePresence>` kapsayıcısından `mode="popLayout"` kaldırıldı (ekranlar `absolute inset-0`); `WordList` sanallaştırıcısı `VirtualizedWordRows` (`memo`) bileşenine izole edildi; `SwipeableWordRow` `touchmove` içinde doğrudan DOM `transform` günceller; `ShopifyPortalTransition` önceden hesaplanmış `Float32Array` tabloları kullanır.
- **Gerekçe:** Animasyonları ve görsel kaliteyi bozmadan mobil GPU geri okumasını, tam DOM FLIP ölçümlerini ve 60–120 Hz React yeniden çizimlerini ortadan kaldırmak.
- **Elenen Alternatifler:** Mobilde animasyonları kapatmak (kullanıcı kesinlikle reddetti) veya tüm yüzeylerde `backdrop-blur` bırakmak (canlı mobilde 2 FPS'ye düşüyordu).

## ADR-04: Açılışta Sıfır Mikrofon İstemi (`requestFramePermissions: []`)
- **Karar:** `metadata.json` içindeki `requestFramePermissions` boş `[]` tutulur; mikrofon erişimi yalnızca kullanıcı kayıt düğmesine bastığında istenir.
- **Gerekçe:** Sayfa açılışında (özellikle AI Studio iframe ortamında) beliren istenmeyen mikrofon izin penceresini kökünden engellemek.
- **Elenen Alternatifler:** Açılışta izin ön kontrolü veya `metadata.json` içinde `microphone` beyanı.

## ADR-05: `/piper-wasm/*` ve `/voice-samples/*` İçin Açık MIME + Düz 404 İzolasyonu
- **Karar:** `server.ts` bu iki yol için açık `Content-Type` başlıkları ve eksik dosyada düz `404` döner; `vite.config.ts` Workbox `navigateFallbackDenylist` bu yolları SPA `index.html` düşüşünden hariç tutar.
- **Gerekçe:** Eksik WASM/ses dosyası için `index.html` dönülmesinin PWA önbelleğini zehirlemesini önlemek.
- **Elenen Alternatifler:** Tüm yolları tek SPA fallback'e bırakmak.

## ADR-06: Mimari Porselen & Obsidyen Tasarım Sistemi ve 0 `<select>` Kuralı
- **Karar:** Açık temada `#f7f7f5` / `#ffffff` / `#111315`, koyu temada `#09090b` / `#121215` / `#f4f4f6`, ilerleme `#0f766e` teal ve tekrar `#be123c` gül paleti benimsendi; tüm doğal tarayıcı `<select>` elemanları yatay dokunmatik çipler, `SectionPickerSheet` ve `VoiceManager` ile değiştirildi; arama kutuları `type="text" role="searchbox"` olarak standartlaştırıldı.
- **Gerekçe:** Giriş 3D metalik sahnesiyle tam görsel bütünlük, mobilde doğal uygulama hissiyatı ve çift `×` / tutarsız tarayıcı açılır liste sorunlarının giderilmesi.
- **Elenen Alternatifler:** Eski sarı-bej/turuncu palet ve doğal `<select>` / `type="search"` kontrolleri.

## ADR-07: Dondurulmuş Deste Konumlu Kelime Ağı ve Geniş Portal Blok Röntgeni
- **Karar:** Çalışma ekranında Kelime Ağı keşfine çıkıldığında aktif deste konumu (`queueIndex`, `deckCursor`, `undoStack`, açık/kapalı hâl) dondurulur; Blok Röntgeni `document.body` portalında geniş modal/alt çekmece ve sade Türkçe sorularla açılır.
- **Gerekçe:** Kullanıcının derin keşif yaptıktan sonra tam kaldığı karta kayıpsız dönmesi ve yeni öğrenenlerin akademik jargonla boğulmaması.
- **Elenen Alternatifler:** Kart içine sıkışık dar röntgen görünümü ve keşif sırasında ana desteyi ilerleten akış.

## ADR-08: `Dinle ve Anla` Kontrol Ergonomisi
- **Karar:** "Dinleme odağı" düğmesi kaldırıldı; yerine tek tıkla komple metni gösterme, her cümleyi ayrı ayrı tekrar dinleme ve hızlı ses/motor değiştirme kısayolu konuldu.
- **Gerekçe:** Kullanıcının TTS aksanı veya belirli bir cümleyi kaçırması durumunda doğrudan o cümleye veya farklı sese anında geçebilmesi.
- **Elenen Alternatifler:** Yalnızca tüm parçayı baştan çalan tek buton ve metni gizleyen "Dinleme odağı" katmanı.

## ADR-09: Kalıcı "İkinci Beyin" Markdown İşletim Sistemi (`T-01`)
- **Karar:** `AGENTS.md`, `MASTER.md`, `ISTEMEDIKLERIM.md`, `docs/brain/` (6 çekirdek dosya), `docs/STATUS.md`, `docs/DECISIONS.md` ve `DEGISIKLIK_KAYDI.md` yapısı tek doğruluk kaynağı olarak benimsendi.
- **Gerekçe:** Uzun dönemli geliştirmede bağlam sıkıştırması, oturum/model değişiminde sıfır hafıza kaybı ve otonom `"Devam"` protokolü.
- **Elenen Alternatifler:** Yalnızca sohbet geçmişine veya tek uzun kronolojik günlüğe güvenmek.
