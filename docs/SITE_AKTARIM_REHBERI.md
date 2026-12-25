# `muhendislik-site` (/ingilizce) Yapay Zekâ Entegrasyon Kılavuzu

> **SON GÜNCELLEME:** `T-39` (`2026-12-23`) · **Sözlük Sürümü:** `LEXICON_DATA_REV = "2026-12-20-us-english-v6"` (`9.700` kayıt · `34.048` örnek cümle) · **Gerçek Medya:** `60` tam uzunlukta ikonik YouTube sekansı (`1:21–14:07` · `259,9 dk` · `3.831` cümle · `29.276` akustik kelime · `152` sahne/tepki işareti · `44/60` sahnede konuşmacı etiketi · tembel JSON mimarisi)
> **HEDEF SİTE:** `https://muhendislik-site.vercel.app/ingilizce` (Next.js App Router + Vercel)
> **AMAÇ:** Bu GitHub deposunu (`smitelagwar/english`) alan **herhangi bir yapay zekâ ajanının** tek seferde, sıfır hata ve sıfır regresyonla `muhendislik-site` içindeki `/ingilizce` rotasına entegre etmesini sağlamak.

---

## 0. Ajan İçin Tek Bakışta Çalışma Sırası

Bu kılavuzu sırasıyla, hiçbir adımı atlamadan uygula:

1. **Bağımlılıkları kontrol et** (Bölüm 2): `package.json` içinde tüm gerekli paketlerin kurulu olduğundan emin ol.
2. **Kaynak ve statik varlıkları kopyala** (Bölüm 1): Yalnızca "Kopyalanacaklar" listesini aktar; **"Asla Kopyalanmayacaklar"** listesine (özellikle `public/assets/aistudio/`, `server.ts`, `vite.config.ts`, `src/App.tsx`, `index.html`) dokunma.
3. **Canlı siteden tespit edilen 8 kritik `muhendislik-site` adaptasyonunu uygula** (Bölüm 3):
   - **#1 (KRİTİK):** `next.config.*` / `middleware.ts` üzerinde `/ingilizce` rotası için `Permissions-Policy` başlığını `microphone=(self)` yap (canlı sitede şu an `microphone=()` olduğu için Whisper STT / Diyalog Gölgeleme / Sesli Gramer Refleksi engelleniyor!).
   - **#2 (KRİTİK):** `public/ingilizce-sw.js` içinde `LEXICON_CACHE` adını `ingilizce-lexicon-v2` yap (eski `9.452` kelimelik `v1` önbelleğini temizle) ve `/ingilizce/assets/` kuralını ekle.
   - **#3 (KRİTİK):** `muhendislik-site` Piper Web Worker köprüsünü (`piper-worker-client.ts`, `piper.worker.ts`, `speech.ts`) **hem `delivery` + `breathGroups` hem de Diyalog çift sesi için `voiceOverride`** geçirecek şekilde güncelle.
   - **#4:** Portal sarmalayıcısında (`english-studio-portal.tsx` veya `ingilizce-client.tsx`) yeni sıfır-fork `onThemeModeChange={setTheme}` prop'unu kullan; `english-app.tsx` ve `english-workspace.tsx` dosyalarını gereksiz yere çatallama.
   - **#5:** `src/app/ingilizce/ingilizce.css` dosyasını `src/index.css` ile senkronize et (mobil `%100` opak yüzeyler, `touch-action: manipulation`, welcome spiral & breathe animasyonları, `@keyframes shrink-x`, `.ingilizce-scope` izolasyonu).
   - **#6:** `src/components/site-shell.tsx` içinde `<Toaster offset={{ top: 72 }} mobileOffset={{ top: 64 }} />` ayarla ve `/ingilizce` rotasında `DeferredCommandPalette`'i devre dışı bırak.
   - **#7:** `public/ingilizce-pwa.webmanifest` ve `/ingilizce/page.tsx` meta açıklamalarını `9.452` → `9.700` kayıt olarak güncelle.
   - **#8:** `welcome-stack-reveal.tsx` metalik kart görsellerini (`src/assets/images/card_metal_*.jpg`) kopyala (Next.js `StaticImageData` ve Vite `string` her ikisi de `resolveStaticAssetSrc` ile doğrudan çalışır).
4. **Zorunlu doğrulama kapılarının tamamını geçir** (Bölüm 5): `161` birim testi + Next.js TypeScript + ESLint + üretim derlemesi + canlı tarayıcı kontrolü.

---

## 1. Kesin Dosya Aktarım Matrisi

### 1.1. Birebir Kopyalanacak Dosyalar

Bu depodaki tüm uygulama modülleri Next.js App Router uyumludur:
- `src/components/ingilizce/` altındaki **58/58** bileşenin hepsinde `"use client";` direktifi vardır.
- `0` adet Vite'a özel import (`import.meta.env`, `virtual:pwa-register`, `@google/genai`) içerir.
- `0` adet SSR'ı kıran üst-düzey `window`/`document`/`localStorage` erişimi içerir.
- `<img>` kullanılan 3 noktanın hepsinde `/* eslint-disable-next-line @next/next/no-img-element */` vardır.
- `local-neural-tts.ts` içindeki dinamik `/piper-wasm/piper_phonemize.mjs` import'u hem `/* @vite-ignore */` hem `/* webpackIgnore: true */` taşır.

| Kaynak (Bu Depo) | Hedef (`muhendislik-site`) | Adet / Boyut | Not |
| :--- | :--- | :--- | :--- |
| `src/components/ingilizce/*` | `src/components/ingilizce/*` | **58 dosya** | Tamamını senkronize et. (Portal özel adaptörünü ayrı wrapper dosyasında tut; Bölüm 3.4.) |
| `src/lib/ingilizce/*` | `src/lib/ingilizce/*` | **105 dosya** | Tamamını senkronize et. Eski `real-media-clips-*.ts` dosyaları varsa **sil** (yerine hafif `real-media-catalog.ts` + `real-media-loader.ts` geldi). Eğer `muhendislik-site` özel `piper-worker-client.ts` / `piper.worker.ts` kullanıyorsa `speech.ts` bağlantısını Bölüm 3.3'e göre koru. |
| `tests/ingilizce/*` | `tests/ingilizce/*` | **15 dosya (`161` test)** | Tüm regresyon testlerini aktar. |
| `src/lib/utils.ts` | `src/lib/utils.ts` | 1 dosya | `cn(...)` (`clsx` + `tailwind-merge`) zaten varsa uyumluluğu doğrula. |
| `src/assets/images/card_metal_*.jpg` | `src/assets/images/card_metal_*.jpg` | **3 dosya** | `card_metal_platinum_1797077594412.jpg`, `card_metal_champagne_1797077594634.jpg`, `card_metal_obsidian_1797077591908.jpg` (veya çevrimdışı SW için `public/ingilizce/assets/` altına da kopyala). |
| `public/data/ingilizce-lexicon.v1.json` | `public/data/ingilizce-lexicon.v1.json` | **1 dosya (`8,59 MB`)** | `9.700` kelime · `34.048` cümle (`rev=2026-12-20-us-english-v6`). |
| `public/data/real-media/clips/*.json` | `public/data/real-media/clips/*.json` | **60 JSON** | Gerçek Medya tembel yüklemeli tam uzunlukta sekans dosyaları (`real-media-loader.ts` `/data/real-media/clips/<id>.json` yolundan çeker). |
| `public/piper-wasm/*` | `public/piper-wasm/*` | **5 dosya** | `ort-wasm-simd-threaded.mjs`, `ort-wasm-simd-threaded.wasm`, `piper_phonemize.mjs`, `piper_phonemize.wasm`, `piper_phonemize.data`. |
| `public/voice-samples/*` | `public/voice-samples/*` | **9 MP3** | `en_US-{lessac,ryan,hfc_female,joe}-medium.mp3`, `en_GB-{alba,alan}-medium.mp3`, `tr_TR-{dfki,fahrettin,fettah}-medium.mp3`. |
| `public/fonts/*` | `public/fonts/*` | **7 WOFF2** | `IBM-Plex-Sans-{Regular,Medium,SemiBold,Bold}.woff2`, `IBM-Plex-Mono-{Regular,Medium,Bold}.woff2` (Next.js `next/font/google` kullanıyorsa veya yerel font yüklüyorsa çakışmayı kontrol et). |

### 1.2. ASLA Kopyalanmayacak Dosyalar

Aşağıdaki dosyalar yalnızca bu bağımsız Vite/Express stüdyo deposuna aittir — **`muhendislik-site` deposuna KESİNLİKLE kopyalama**:

- `server.ts`, `vite.config.ts`, `index.html`, `metadata.json`, `tsconfig.json`, `package.json`, `bun.lock`
- `src/main.tsx`, `src/App.tsx`, `src/index.css` (doğrudan kopyalama; CSS kurallarını Bölüm 3.5'teki gibi `.ingilizce-scope` içine uyarlayarak `src/app/ingilizce/ingilizce.css`'e aktar)
- **`public/assets/aistudio/*`** (sohbet sırasında yüklenmiş geçici ekran görüntüleri — üretim sitesinde kesinlikle yer almamalı!)
- `scripts/*`, `data/*`, `dev-dist/*`, `.aistudio/*`
- `@google/genai` veya herhangi bir bulut/LLM API bağımlılığı (**YASAK** — `ISTEMEDIKLERIM.md`)

---

## 2. Gerekli NPM Bağımlılıkları (`muhendislik-site/package.json`)

`src/components/ingilizce/` ve `src/lib/ingilizce/` dosyalarının doğrudan kullandığı dış paketler aşağıdadır. Eksik olanları kur ve sürümlerin React 19 + Next.js App Router ile uyumlu olduğunu doğrula:

```json
{
  "react": "^19.0.1",
  "react-dom": "^19.0.1",
  "motion": "^12.23.24",
  "lucide-react": "^0.546.0",
  "sonner": "^2.0.8",
  "clsx": "^2.1.1",
  "tailwind-merge": "^3.7.3",
  "@tanstack/react-virtual": "^3.14.32",
  "@mintplex-labs/piper-tts-web": "^1.0.5",
  "@huggingface/transformers": "^4.3.2",
  "onnxruntime-web": "^1.21.0"
}
```

> **Not (`onnxruntime-web`):** `src/lib/ingilizce/local-neural-tts.ts` doğrudan `import("onnxruntime-web/wasm")` çağırır. Strict paket yöneticilerinde (`pnpm` / `bun`) geçişli bağımlılık görünmeyebileceği için `onnxruntime-web` paketinin `muhendislik-site/package.json` içinde doğrudan listelenmesi önerilir.
> **Not (`next.config.*`):** Eğer Next.js Webpack/Turbopack `@huggingface/transformers` içindeki `sharp` veya `onnxruntime-node` modüllerini istemci paketine çekmeye çalışırsa `next.config.*` içinde `resolveAlias` / `webpack.resolve.alias` ile `sharp: false`, `"onnxruntime-node": false` ekle.

---

## 3. Canlı Siteden Tespit Edilen 8 Kritik `muhendislik-site` Adaptasyonu

Bu bölüm, `https://muhendislik-site.vercel.app/ingilizce` canlı dağıtımı üzerinde yapılan HTTP başlığı, DOM, CSS ve Service Worker denetiminden çıkarılmış **gerçek gereksinimlerdir**.

### 3.1. KRİTİK: HTTP Güvenlik Başlıkları (`Permissions-Policy` & YouTube & WASM MIME)

Canlı site denetiminde `/ingilizce` yanıtında şu başlık tespit edildi:
```http
permissions-policy: camera=(), microphone=(), geolocation=()
```
Bu başlık, tarayıcı düzeyinde `navigator.mediaDevices.getUserMedia({ audio: true })` çağrısını **tamamen engeller** ve şu 3 özelliği çalışmaz hâle getirir:
1. **Diyalog Stüdyosu — Gölgeleme / Telaffuz Kaydedici** (`dialogue-shadow-recorder.tsx`)
2. **Gramer — Sesli Gramer Refleksi** (`lab-voice-reflex.tsx`)
3. **Gramer — Telaffuz Koçu / Çevrimdışı Whisper STT** (`grammar-speak-modal.tsx`, `offline-stt.ts`)

**Zorunlu Düzeltme (`next.config.ts` / `next.config.mjs` veya `middleware.ts`):**
- `/ingilizce` ve `/ingilizce/:path*` rotaları için `Permissions-Policy` başlığını **`camera=(), microphone=(self), geolocation=()`** olarak ayarla. (Uygulama açılışta asla mikrofon istemez; yalnızca kullanıcı kayıt düğmesine bastığında ister.)
- **`Referrer-Policy`:** Mevcut `strict-origin-when-cross-origin` başlığını **koru** (YouTube Gömülü Oynatıcı `Error 153` hatasını önler).
- **`Cross-Origin-Embedder-Policy` / `Cross-Origin-Opener-Policy`:** `/ingilizce` üzerinde `COEP: require-corp` **AÇMA** — aksi hâlde YouTube `iframe` (`www.youtube.com`) ve kapak görselleri (`i.ytimg.com`) tarayıcı tarafından engellenir! (`local-neural-tts.ts` zaten `self.crossOriginIsolated` kontrolü ile tek iş parçacıklı WASM moduna güvenle düşer.)
- **CSP (eğer projede ileride eklenirse):** YouTube Gerçek Medya (`60` tam uzunlukta sekans) için aşağıdakilere izin verilmelidir:
  - `script-src`: `https://www.youtube.com https://s.ytimg.com`
  - `frame-src`: `https://www.youtube.com https://www.youtube-nocookie.com`
  - `img-src`: `https://i.ytimg.com`
  - `connect-src`: `https://huggingface.co https://*.hf.co https://cdn-lfs*.hf.co https://cdn.jsdelivr.net` (tek seferlik Piper/Whisper model indirimi için)
- **Statik WASM / Ses Başlıkları (`next.config.*` `headers()`):**
  - `/piper-wasm/:path*.wasm` → `Content-Type: application/wasm`, `Cache-Control: public, max-age=31536000, immutable`
  - `/piper-wasm/:path*.mjs` → `Content-Type: text/javascript; charset=utf-8`, `Cache-Control: public, max-age=31536000, immutable`
  - `/piper-wasm/:path*.data` → `Content-Type: application/octet-stream`, `Cache-Control: public, max-age=31536000, immutable`
  - `/voice-samples/:path*.mp3` → `Content-Type: audio/mpeg`, `Cache-Control: public, max-age=31536000, immutable`
  - **Auth Middleware İstisnası:** `middleware.ts` oturum yönlendirmesinin (307 → `/giris`) `/piper-wasm/*`, `/voice-samples/*`, `/data/ingilizce-lexicon.v1.json`, **`/data/real-media/clips/*`**, `/fonts/*`, `/ingilizce-sw.js`, `/ingilizce-pwa.webmanifest` dosyalarını HTML giriş sayfasına çevirmediğinden emin ol (aksi hâlde WASM/JSON önbelleği zehirlenir!).

### 3.2. KRİTİK: Service Worker (`public/ingilizce-sw.js`) Önbellek Sürüm Artışı & Gerçek Medya Klipleri

Canlı sitedeki `public/ingilizce-sw.js` hâlâ `LEXICON_CACHE = "ingilizce-lexicon-v1"` kullanıyor. Yeni sözlük `9.700` kelime / `34.048` cümle içerdiği ve Gerçek Medya `60` adet tembel JSON sekansına geçtiği için:

1. `LEXICON_CACHE` sabitini **`"ingilizce-lexicon-v2"`** yap (`KEEP_CACHES` içine ekle ki `activate` olayı eski `"ingilizce-lexicon-v1"` önbelleğini otomatik silsin).
2. `PAGE_CACHE` ve `ASSET_CACHE` sürümlerini birer artır (`ingilizce-pages-v2`, `ingilizce-app-assets-v2`) ki yeni JS/CSS yığınları ve `9.700` kelimelik meta etiketleri anında tazelensin.
3. Kural #5 (`ASSET_CACHE`) içine **`url.pathname.startsWith("/ingilizce/assets/")`** ekle (metalik kart dokuları çevrimdışı çalışsın) ve `/data/real-media/clips/*.json` istekleri için **`ingilizce-real-media-clips-v1`** `CacheFirst` önbellek kuralı ekle (`KEEP_CACHES` listesine dâhil et).
4. **Dış kaynak geçiş kuralını koru:** `if (url.origin !== self.location.origin) return;` satırı **kesinlikle korunmalıdır** — böylece YouTube video akışları (`youtube.com`, `googlevideo.com`, `i.ytimg.com`) ve Hugging Face model indirmeleri SW tarafından asla yakalanmaz.
5. `public/ingilizce-pwa.webmanifest` içindeki açıklamayı güncelle: `"9.452 kayıtlık..."` → `"9.700 kayıtlık..."`.

### 3.3. Piper Worker Köprüsü (`speech.ts`, `piper-worker-client.ts`, `piper.worker.ts`)

`muhendislik-site` Piper VITS sentezini ayrı bir Web Worker (`piper-worker-client.ts` + `piper.worker.ts`) üzerinden yürütüyorsa, bu depoda `T-13`–`T-24` arasında eklenen **iki yeni yetenek** korunmalıdır:

1. **Nefesli / Anlam Öbekli Okuma (`Thought Groups`):** `delivery?: SpeechDeliveryStyle` (`"natural" | "articulated"`) ve `breathGroups?: readonly string[]` parametreleri `speech.ts` → `piper-worker-client.ts` → `piper.worker.ts` → `local-neural-tts.ts` zincirinden eksiksiz geçirilmelidir.
2. **Diyalog Stüdyosu Çift Konuşmacılı Ön-Yükleme (`voiceOverride`):** `prefetchSpeech(...)` son parametre olarak `voiceOverride?: string` kabul eder (`speech.ts:1602`). `voiceOverride` verildiğinde, kullanıcının varsayılan motoru `browser` olsa bile cihazda o ses modeli indiriliyse arka planda Piper ile ön-hazırlık yapar; `speakText` tarafında ise `opts.voice` ve `opts.pitch` (tek cihaz sesi olan tarayıcılarda çift konuşmacı perde ayrımı) desteklenir.

Örnek `piper-worker-client.ts` ve `piper.worker.ts` imza özeti:

```ts
// piper-worker-client.ts
export function synthesizeWithLocalNeuralInWorker(
  text: string,
  voicePreference: string,
  lang: TtsSpeechLang,
  onProgress?: (progress: LocalNeuralDownloadProgress) => void,
  allowAutoDownload = true,
  requestedRate = 1,
  partOfSpeech?: string,
  delivery: SpeechDeliveryStyle = "natural",
  breathGroups?: readonly string[]
): Promise<LocalNeuralSynthesisResult>
```

> Eğer `muhendislik-site` doğrudan bu depodaki `src/lib/ingilizce/local-neural-tts.ts` + `speech.ts` ikilisini kullanıyorsa ek yama gerekmez; hepsi kutudan çıktığı gibi desteklenir.

### 3.4. Sıfır-Fork Portal Adaptörü (`next-themes` + SW + Fullscreen)

Bu depodaki `EnglishApp` artık iki isteğe bağlı portal prop'u destekler (`src/components/ingilizce/english-app.tsx`):

```tsx
export interface EnglishAppProps {
  /** Next.js Server Component `searchParams`'tan gelen "?..." sorgu dizesi (SSR/CSR hydration uyumu için) */
  initialSearch?: string;
  /** Portal tema yöneticisi (ör. `next-themes` `setTheme`) ile senkronizasyon geri çağrısı */
  onThemeModeChange?: (mode: ThemeMode) => void;
}
```

Bu sayede `muhendislik-site` içinde **`english-app.tsx` veya `english-workspace.tsx` dosyalarını çatallaman gerekmez!** İnce bir istemci sarmalayıcı (`src/app/ingilizce/ingilizce-client.tsx`) yeterlidir:

```tsx
"use client";

import { useEffect } from "react";
import { useTheme } from "next-themes";
import { EnglishApp } from "@/components/ingilizce/english-app";

export function IngilizcePortalClient({ initialSearch }: { initialSearch?: string }) {
  const { setTheme } = useTheme();

  useEffect(() => {
    if ("serviceWorker" in navigator) {
      void navigator.serviceWorker.register("/ingilizce-sw.js", { scope: "/ingilizce" }).catch(() => {});
    }
  }, []);

  return (
    <div data-english-studio="" className="flex h-[100dvh] flex-col overflow-hidden">
      <div className="ingilizce-scope h-full w-full overflow-hidden">
        <EnglishApp initialSearch={initialSearch} onThemeModeChange={setTheme} />
      </div>
    </div>
  );
}
```

> **Tam Ekran (`RealMediaStudioView`) Notu:** `english-workspace.tsx` içinde `KeepAliveTabLayer` zaten `disableContainment={isRealMediaFullscreen}` ve `MobileBottomNav` zaten `visible={shouldShowMobileBottomNav(screen) && !isRealMediaFullscreen}` ile bağlanmıştır. Dış sarmalayıcıda (`[data-english-studio]`) `transform`, `filter`, `perspective` veya `contain: paint/layout` kullanma; aksi hâlde tam ekran `fixed inset-0` veya Fullscreen API kırpılabilir.

### 3.5. `src/app/ingilizce/ingilizce.css` Senkronizasyonu

`muhendislik-site`'nin diğer sayfalarını (`/`, `/hesaplayicilar`, vb.) etkilememek için `src/index.css` dosyasını global olarak kopyalama; değişiklikleri `src/app/ingilizce/ingilizce.css` içinde `.ingilizce-scope` kapsamına uyarlayarak senkronize et:

1. **Kök kilidi (yalnızca `/ingilizce` aktifken):**
   ```css
   html:has([data-english-studio]),
   html:has([data-english-studio]) body {
     height: 100%;
     overflow: hidden;
     overscroll-behavior: none;
   }
   ```
2. **Mobil/dokunmatik `%100` opak yüzeyler (`@media (max-width: 1024px), (hover: none) and (pointer: coarse)`):**
   - Açık modda `--glass-bg: #ffffff; --glass-bg-strong: #ffffff;`
   - Koyu modda (`html.dark .ingilizce-scope`) `--glass-bg: #131317; --glass-bg-strong: #131317;`
   - **MOBİLDE (`< 1025px`) SIFIR `backdrop-filter` / `backdrop-blur`** (`.glass-dock` ve `.glass-sheet` blur kuralı yalnızca `@media (min-width: 1025px) and (hover: hover) and (pointer: fine)` içinde!).
3. **Eksik yeni yardımcı sınıflar & keyframes (`src/index.css` satır 514–676):**
   - `.cv-auto` (`content-visibility: auto; contain-intrinsic-size: auto 340px;`)
   - `.ingilizce-scope button, [role="button"], [role="tab"], [role="switch"] { -webkit-tap-highlight-color: transparent; -webkit-touch-callout: none; touch-action: manipulation; }`
   - `.pt-safe`, `.pb-safe`, `.mobile-tab-bar`, `.no-scrollbar`
   - `.welcome-metallic-sheen`, `.welcome-spiral-outer-drift`, `.welcome-spiral-mid-drift`, `.welcome-spiral-inner-drift`, `.welcome-hero-breathe` + `prefers-reduced-motion: reduce` kuralları
   - `@keyframes shrink-x` (Hızlı Tepki / Ne Dersin? geri sayım çubuğu için)
   - `.audio-eq-wave`, `.audio-eq-bar`, `.audio-ripple-ring`

### 3.6. `site-shell.tsx` (`Toaster` Offset & Global Overlay'ler)

- `sonner` `<Toaster>` bileşeninde masaüstü üst gezinme çubuğunu (`Anasayfa | Gramer | Duy ve Seç | Sözlük`) asla kapatmaması için `position="top-center"` ile birlikte şu boşlukları ekle:
  ```tsx
  <Toaster
    position="top-center"
    offset={{ top: 72 }}
    mobileOffset={{ top: 64 }}
    toastOptions={{
      className: "!rounded-2xl !border !border-border !bg-card !text-card-foreground !shadow-lg",
    }}
  />
  ```
- `/ingilizce` rotasında portal üst başlığını (`Navbar`) ve `DeferredCommandPalette`'i gizli tut; böylece `100dvh` tek-sayfa stüdyo düzeni (özellikle Gerçek Medya kaydırmasız oynatıcı) tam ekran alanını kullanır.

### 3.7. `/ingilizce/page.tsx` Meta Verisi & `searchParams`

- Metadata açıklamasını `9.700` kayıt olarak güncelle (`"9.700 kayıtlık Amerikan İngilizcesi kelime kartları, 30 ünite gramer, 60 tam uzunlukta gerçek YouTube sekansı ve çevrimdışı seslendirme stüdyosu."`).
- Next.js 15/16 `searchParams` (Promise) parametresini okuyup `initialSearch` prop'u olarak `IngilizcePortalClient`'a geçir (ör. `?autostart=1`, `?deck=B1`, `?mode=grammar&unit=u01` derin bağlantılarının SSR/CSR uyumlu çalışması için).

### 3.8. Kalıcı Kullanıcı İlerleme Anahtarları (Geriye Dönük Uyumluluk)

Aşağıdaki tarayıcı depolama anahtarları **asla değiştirilmemeli veya silinmemelidir** — mevcut kullanıcıların tüm çalışma ilerlemesi bunlarda saklanır:

- **IndexedDB:** `ingilizce-studyo-v1` (store: `kv`, key: `snapshot`)
- **OPFS:** `piper/` dizini (indirilen `.onnx` + `.onnx.json` ses modelleri)
- **Cache Storage:** `ingilizce-tts-audio-v4`, `piper-wasm-runtime-v2`, `ingilizce-whisper-stt-v1`, `ingilizce-lexicon-v2` (SW), `ingilizce-real-media-clips-v1` (SW)
- **`localStorage` (16 anahtar):**
  - `ingilizce-studyo-v1:snapshot`, `ingilizce-theme-v1`, `ingilizce-studyo-v1:gesture-hint-seen`
  - `ingilizce-grammar-v1:progress`, `ingilizce-grammar-lab-v1:store`, `ingilizce:interactive-labs:v1`
  - `ingilizce.audioQuiz.stats.v1`, `ingilizce:listening-comprehension:v1`
  - `ingilizce:dialogue-progress:v1`, `ingilizce:dialogue-voices:v1`
  - `ingilizce:connected-speech:v1`, `ingilizce:minimal-pairs:v1`, `ingilizce:quick-response:v1`, `ingilizce:graded-readings:v1`
  - `ingilizce:real-media:v1`, `ingilizce_stt_prefs_v1`

---

## 4. `T-18` → `T-39` Arasında Eklenen Büyük Modüller Özeti

Canlı site en son `T-18` öncesi (`9.452` kelime) sürümündedir. Bu aktarımla gelen tüm yeni yetenekler:

- **Sözlük Genişletmesi:** `9.452` → **`9.700` kayıt**, `34.048` ABD İngilizcesi odaklı örnek cümle (`LEXICON_DATA_REV = 2026-12-20-us-english-v6`)
- **Anasayfa (`HomeHubView`):** `12` eşit ağırlıklı modül kartı (desteler, gramer, interaktif lablar, dinleme, diyalog, gerçek medya, hızlı konuşma, minimal çift, ne dersin?, ABD okuma, sesli test, sözlük)
- **Gerçek Medya · YouTube (`RealMediaStudioView` + `RealMediaFullscreenOverlays` + `real-media-loader.ts`):**
  - `60` kesintisiz tam uzunlukta ikonik film/dizi/animasyon/belgesel/konuşma sekansı (**`1:21`–`14:07`**, toplam **`259,9 dk`**, **`3.831` cümle**, **`29.276` akustik hizalı kelime**, **`152` sinema tepki/sahne işareti**, **`44/60` sahnede karakter konuşmacı etiketi**), sahne bazlı tembel JSON (`public/data/real-media/clips/*.json`) + Workbox `CacheFirst` + adaptif `<= 24` scrubber + kaldığın saniyeden devam + oynatma anında sessizlik temizliği (`resolveSubtitleDisplayState`)
  - Tek-sayfa kaydırmasız (0 sayfa scroll) sinematik düzen, video üzerinde sıfır YouTube tuşu/filigranı (tek tık oynat/duraklat + bitince yeniden oynat)
  - Dikey videoda tam ekran tuşu + YouTube tarzı tam ekran deneyimi (yalnızca İngilizce + milisaniye aktif kelime vurgusu + konuşmacı etiketi + tepki işaretleri + `⋯` ayar menüsü + tam metin + satır içi çevrimdışı Türkçe sözlük)
  - Çevrimdışı TTS yedeği
- **Diyalog Stüdyosu (`DialogueStudioView` + `DialogueShadowRecorder` + `DialogueVoiceSheet`):** `30` ABD senaryosu + `30` B Planı varyantı + çift konuşmacı seslendirme + mikrofonlu gölgeleme telaffuz puanlayıcı
- **Akıcılık Stüdyosu (4 Yeni Modül):** `48` Hızlı Konuşma (`ConnectedSpeechView`), `48` Minimal Çift (`MinimalPairsView`), `50` Ne Dersin? (`QuickResponseView`), `24` ABD Okuma (`GradedReadingsView`)
- **Dinle ve Anla (`ListeningComprehensionView`):** `162` sesli parça (`18` konu × `9` seviye)
- **Gramer:** `30` Ünite + `30` Ustalık Laboratuvarı + `5` İnteraktif Laboratuvar (`Cümle Mutatörü`, `Cümle Röntgeni`, `Turklish Avcısı`, `Sesli Gramer Refleksi`, `Kalıp İnşaatçısı`)

---

## 5. Zorunlu Entegrasyon Sonrası Doğrulama Kapıları

Entegrasyon ancak aşağıdaki **tüm kapılar 0 hata ile geçtiğinde** tamamlanmış sayılır:

### 5.1. Otomatik Komut Kapıları
```bash
# 1) Tüm İngilizce modül birim testleri (15 dosya, 161 test — 0 hata)
npx --yes tsx --test tests/ingilizce/*.test.ts

# 2) Next.js TypeScript tip kontrolü (0 hata)
npx tsc --noEmit
# (projede ayrı tsconfig.next.json varsa: npx tsc -p tsconfig.next.json --noEmit)

# 3) Katı ESLint (React Compiler + @next/next kuralları — 0 hata)
npx eslint src/components/ingilizce src/lib/ingilizce src/app/ingilizce

# 4) Varsa parite kontrol betiği
# node scripts/check-ingilizce-parite.mjs

# 5) Next.js üretim derlemesi (0 hata)
npm run build
```

### 5.2. Canlı Tarayıcı & Güvenlik Kontrolleri (`http://localhost:3000/ingilizce`)
1. **HTTP Başlık Doğrulaması:**
   - `/ingilizce` yanıtında `permissions-policy` içinde `microphone=(self)` olduğunu ve `referrer-policy: strict-origin-when-cross-origin` olduğunu doğrula.
   - `/piper-wasm/piper_phonemize.wasm` → `200`, `application/wasm`; `/data/ingilizce-lexicon.v1.json` → `200`, `9700` kayıt; `/data/real-media/clips/rm-talk-jobs.json` → `200`, `application/json`; `/voice-samples/en_US-lessac-medium.mp3` → `200`, `audio/mpeg`.
2. **Anasayfa & Karşılama:**
   - `/ingilizce` açılışta karşılama ekranını açar; `?autostart=1` doğrudan `12` modüllü Anasayfa'ya girer; `0` konsol/hydration hatası.
3. **Gerçek Medya · YouTube (Masaüstü `1440×900` + Mobil `390×844`):**
   - `60` tam uzunlukta sekans listelenir (`1:21`–`14:07`); bir sahne açıldığında `/data/real-media/clips/<id>.json` tembel yüklenir ve sayfa dışı kaydırma yoktur (`scrollHeight <= clientHeight`).
   - Dikey videodaki tam ekran tuşu tam ekranı açar; `⋯` menüsü, tam metin ve satır içi Türkçe sözlük sorunsuz çalışır.
4. **Diyalog & Sesli Gramer Refleksi:**
   - Diyalog Stüdyosu'nda `30` senaryo + `B Planı` + gölgeleme kaydedici açılır (`Permissions-Policy` engeli olmadan).
5. **Mobil 60 FPS & Yasak Denetimi (`390×844`):**
   - Görünür öğelerde `backdropFilter !== "none"` sayısı **0** olmalıdır.
   - `<select>` sayısı **0**, `input[type="search"]` sayısı **0** olmalıdır.
   - Yatay taşma (`document.documentElement.scrollWidth <= window.innerWidth`) olmamalıdır.
6. **Portal İzolasyonu:**
   - `/ingilizce` dışındaki ana portal sayfalarının (`/`, vb.) tema, stil ve düzeninde sıfır bozulma olduğunu doğrula.
