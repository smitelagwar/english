import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import fs from "fs";
import path from "path";
import { defineConfig } from "vite";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      VitePWA({
        registerType: "autoUpdate",
        includeAssets: [
          "icon.svg",
          "apple-touch-icon.png",
          "pwa-192x192.png",
          "pwa-512x512.png",
          "pwa-maskable-512x512.png",
        ],
        manifest: {
          id: "/",
          name: "İngilizce Kelime Kartları",
          short_name: "İngilizce",
          description:
            "9.528 kayıtlık CEFR A1–C2 Amerikan İngilizcesi kelime hazinesi, phrasal verbs, gündelik kalıplar, eşdizimler ve çevrimdışı sesli çalışma uygulaması.",
          theme_color: "#0a0a09",
          background_color: "#0a0a09",
          display: "standalone",
          start_url: "/",
          scope: "/",
          lang: "tr",
          icons: [
            {
              src: "/pwa-192x192.png",
              sizes: "192x192",
              type: "image/png",
              purpose: "any",
            },
            {
              src: "/pwa-512x512.png",
              sizes: "512x512",
              type: "image/png",
              purpose: "any",
            },
            {
              src: "/pwa-maskable-512x512.png",
              sizes: "512x512",
              type: "image/png",
              purpose: "maskable",
            },
          ],
        },
        workbox: {
          globPatterns: ["**/*.{js,css,html,ico,png,svg,woff,woff2,mp3}"],
          globIgnores: ["**/piper-wasm/**", "**/assets/aistudio/**"],
          maximumFileSizeToCacheInBytes: 16 * 1024 * 1024,
          navigateFallback: "/index.html",
          navigateFallbackDenylist: [
            /^\/api\//,
            /^\/piper-wasm\//,
            /^\/voice-samples\//,
          ],
          runtimeCaching: [
            {
              urlPattern: /\/data\/ingilizce-lexicon\.v1\.json/i,
              handler: "CacheFirst",
              options: {
                cacheName: "ingilizce-lexicon-v1",
                expiration: {
                  maxEntries: 4,
                  maxAgeSeconds: 60 * 60 * 24 * 365,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
            {
              urlPattern: /\/data\/real-media\/clips\/.*\.json(\?.*)?$/i,
              handler: "StaleWhileRevalidate",
              options: {
                cacheName: "ingilizce-real-media-clips-v3",
                expiration: {
                  maxEntries: 160,
                  maxAgeSeconds: 60 * 60 * 24 * 365,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
            {
              urlPattern: /\/voice-samples\/.*\.mp3$/i,
              handler: "CacheFirst",
              options: {
                cacheName: "ingilizce-voice-samples-v1",
                expiration: {
                  maxEntries: 20,
                  maxAgeSeconds: 60 * 60 * 24 * 365,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
            {
              urlPattern: /\/piper-wasm\/.*/i,
              handler: "CacheFirst",
              options: {
                cacheName: "piper-wasm-runtime-v2",
                matchOptions: {
                  ignoreSearch: true,
                },
                expiration: {
                  maxEntries: 12,
                  maxAgeSeconds: 60 * 60 * 24 * 365,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
            {
              urlPattern: /\/fonts\/.*\.woff2$/i,
              handler: "CacheFirst",
              options: {
                cacheName: "ingilizce-fonts-v1",
                expiration: {
                  maxEntries: 20,
                  maxAgeSeconds: 60 * 60 * 24 * 365,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
            {
              urlPattern: ({ url, request }) =>
                request.method === "GET" &&
                url.origin === self.location.origin &&
                !url.pathname.startsWith("/api/") &&
                !url.pathname.startsWith("/piper-wasm/") &&
                !url.pathname.startsWith("/voice-samples/") &&
                !url.pathname.startsWith("/data/") &&
                !url.pathname.startsWith("/@vite/"),
              handler: "NetworkFirst",
              options: {
                cacheName: "ingilizce-app-runtime-v1",
                networkTimeoutSeconds: 4,
                expiration: {
                  maxEntries: 200,
                  maxAgeSeconds: 60 * 60 * 24 * 30,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
          ],
        },
        devOptions: {
          enabled: true,
          type: "module",
        },
      }),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: "copy-unbundled-src-assets",
        apply: "build",
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, "dist");
          const srcAssets = path.resolve(__dirname, "src/assets");
          const distAssets = path.resolve(distDir, "src/assets");
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, { recursive: true, force: true });
          }
        },
      },
    ],
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "src"),
      },
    },
    worker: {
      format: "es" as const,
    },
    build: {
      rollupOptions: {
        output: {
          manualChunks(id: string) {
            if (id.includes("node_modules/motion") || id.includes("node_modules/framer-motion")) {
              return "vendor-motion";
            }
            if (id.includes("node_modules/lucide-react")) {
              return "vendor-icons";
            }
            if (id.includes("src/lib/ingilizce/grammar-data-") || id.includes("src/lib/ingilizce/grammar-lab-")) {
              return "grammar-data";
            }
            if (id.includes("src/lib/ingilizce/phrase-expressions")) {
              return "phrase-data";
            }
            return undefined;
          },
        },
      },
    },
    optimizeDeps: {
      exclude: [
        "@mintplex-labs/piper-tts-web",
        "onnxruntime-web",
        "@huggingface/transformers",
      ],
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== "true",
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === "true" ? null : {},
    },
  };
});
