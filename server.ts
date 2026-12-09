import "dotenv/config";
import express from "express";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  hasGeminiTtsConfigured,
  parseTtsRequest,
  synthesizeSpeech,
  TtsServiceError,
} from "./src/server/tts-service.ts";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === "production";

async function startServer() {
  const app = express();
  app.disable("x-powered-by");
  app.use(express.json({ limit: "32kb" }));

  app.get("/api/tts/status", (_req, res) => {
    const geminiReady = hasGeminiTtsConfigured();
    res.json({
      engines: {
        "gemini-hd": geminiReady,
        "gemini-studio": geminiReady,
        "google-neural": true,
        browser: true,
      },
    });
  });

  app.post("/api/tts", async (req, res) => {
    try {
      const parsed = parseTtsRequest(req.body);
      const result = await synthesizeSpeech(parsed);

      res.status(200);
      res.setHeader("Content-Type", result.mimeType);
      res.setHeader("Content-Length", String(result.audio.length));
      res.setHeader("Cache-Control", "public, max-age=86400");
      res.setHeader("X-TTS-Engine", result.engine);
      res.setHeader("X-TTS-Voice", result.voice);
      res.setHeader("X-TTS-Cache", result.cacheHit ? "HIT" : "MISS");
      res.send(result.audio);
    } catch (err: unknown) {
      if (err instanceof TtsServiceError) {
        res.status(err.status).json({ error: err.message });
        return;
      }
      const message =
        err instanceof Error && err.message
          ? err.message
          : "Ses üretilirken beklenmeyen bir hata oluştu.";
      res.status(500).json({ error: message });
    }
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, "dist");
    app.use(
      express.static(distDir, {
        index: false,
        maxAge: "1d",
      })
    );
    app.get("*", (req, res, next) => {
      if (req.path.startsWith("/api/")) {
        next();
        return;
      }
      const indexFile = path.join(distDir, "index.html");
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send("Not found");
      }
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
