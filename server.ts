import "dotenv/config";
import express from "express";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === "production";

async function startServer() {
  const app = express();
  app.disable("x-powered-by");

  const piperWasmDir = path.resolve(
    __dirname,
    IS_PROD ? "dist/piper-wasm" : "public/piper-wasm"
  );
  const ortDistDir = path.resolve(
    __dirname,
    "node_modules/onnxruntime-web/dist"
  );
  const setPiperHeaders = (res: express.Response, filePath: string) => {
    res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
    if (filePath.endsWith(".mjs") || filePath.endsWith(".js")) {
      res.setHeader("Content-Type", "text/javascript; charset=utf-8");
    } else if (filePath.endsWith(".wasm")) {
      res.setHeader("Content-Type", "application/wasm");
    } else if (filePath.endsWith(".data")) {
      res.setHeader("Content-Type", "application/octet-stream");
    }
  };
  app.use(
    "/piper-wasm",
    express.static(piperWasmDir, {
      maxAge: "365d",
      immutable: true,
      setHeaders: setPiperHeaders,
    })
  );
  if (fs.existsSync(ortDistDir)) {
    app.use(
      "/piper-wasm",
      express.static(ortDistDir, {
        maxAge: "365d",
        immutable: true,
        setHeaders: setPiperHeaders,
      })
    );
  }
  app.use("/piper-wasm", (_req, res) => {
    res.status(404).type("text/plain").send("Piper runtime asset not found");
  });

  const voiceSamplesDir = path.resolve(
    __dirname,
    IS_PROD ? "dist/voice-samples" : "public/voice-samples"
  );
  app.use(
    "/voice-samples",
    express.static(voiceSamplesDir, {
      maxAge: "365d",
      immutable: true,
      setHeaders: (res) => {
        res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
        res.setHeader("Content-Type", "audio/mpeg");
      },
    })
  );
  app.use("/voice-samples", (_req, res) => {
    res.status(404).type("text/plain").send("Voice sample not found");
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
    app.get("*", (_req, res) => {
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
