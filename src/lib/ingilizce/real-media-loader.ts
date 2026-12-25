import { REAL_MEDIA_CATALOG } from "./real-media-catalog";
import type {
  RealMediaClip,
  RealMediaClipMeta,
  RealMediaSegment,
  RealMediaStageCue,
  RealMediaTimingPrecision,
} from "./real-media-types";

interface RealMediaClipJsonPayload {
  id: string;
  youtubeId?: string;
  clipStartSec?: number;
  clipEndSec?: number;
  timingPrecision?: RealMediaTimingPrecision;
  segments: RealMediaSegment[];
  cues?: RealMediaStageCue[];
}

const catalogById = new Map<string, RealMediaClipMeta>(
  REAL_MEDIA_CATALOG.map((meta) => [meta.id, meta])
);

const clipCache = new Map<string, RealMediaClip>();
const inflightRequests = new Map<string, Promise<RealMediaClip>>();

export function getRealMediaClipMetaById(
  id: string
): RealMediaClipMeta | undefined {
  return catalogById.get(id);
}

export function getCachedRealMediaClip(id: string): RealMediaClip | null {
  return clipCache.get(id) ?? null;
}

export function clearRealMediaClipCache(): void {
  clipCache.clear();
  inflightRequests.clear();
}

/**
 * Sahne JSON dosyaları güncellendiğinde HTTP ve Service Worker önbelleklerinin
 * anında tazelenmesini sağlayan revizyon kimliği.
 */
export const REAL_MEDIA_DATA_REVISION = "2026-12-25-r5";

function buildClipDataUrl(clipId: string): string {
  return `/data/real-media/clips/${encodeURIComponent(clipId)}.json?v=${REAL_MEDIA_DATA_REVISION}`;
}

async function fetchClipPayload(
  clipId: string
): Promise<RealMediaClipJsonPayload> {
  if (typeof window === "undefined") {
    const [{ readFile }, pathMod] = await Promise.all([
      import("node:fs/promises"),
      import("node:path"),
    ]);
    const filePath = pathMod.resolve(
      process.cwd(),
      "public",
      "data",
      "real-media",
      "clips",
      `${clipId}.json`
    );
    const raw = await readFile(filePath, "utf-8");
    return JSON.parse(raw) as RealMediaClipJsonPayload;
  }

  const res = await fetch(buildClipDataUrl(clipId));
  if (!res.ok) {
    throw new Error(`Altyazı verisi yüklenemedi (${res.status}).`);
  }
  return (await res.json()) as RealMediaClipJsonPayload;
}

/**
 * Bir tam uzunluklu sahnenin milisaniye hizalamalı altyazı dosyasını isteğe bağlı
 * (lazy) olarak yükler ve bellek önbelleğinde saklar. Aynı anda yapılan yinelenen
 * istekleri tek bir Promise üzerinde birleştirir.
 */
export async function loadRealMediaClip(
  metaOrId: RealMediaClipMeta | string
): Promise<RealMediaClip> {
  const meta =
    typeof metaOrId === "string" ? catalogById.get(metaOrId) : metaOrId;
  if (!meta) {
    throw new Error("İstenen sahne katalogda bulunamadı.");
  }

  const cached = clipCache.get(meta.id);
  if (cached) return cached;

  const inflight = inflightRequests.get(meta.id);
  if (inflight) return inflight;

  const task = fetchClipPayload(meta.id)
    .then((payload) => {
      if (!payload || !Array.isArray(payload.segments) || payload.segments.length === 0) {
        throw new Error("Sahne altyazı içeriği geçersiz.");
      }
      const hydrated: RealMediaClip = {
        ...meta,
        clipStartSec:
          typeof payload.clipStartSec === "number"
            ? payload.clipStartSec
            : meta.clipStartSec,
        clipEndSec:
          typeof payload.clipEndSec === "number"
            ? payload.clipEndSec
            : meta.clipEndSec,
        timingPrecision:
          payload.timingPrecision ?? meta.timingPrecision ?? "segment",
        segments: payload.segments,
        cues: Array.isArray(payload.cues)
          ? payload.cues.map((cue, idx) => ({
              ...cue,
              id:
                typeof cue.id === "string" && cue.id.trim().length > 0
                  ? cue.id
                  : `${meta.id}-c${idx + 1}`,
            }))
          : undefined,
      };
      clipCache.set(meta.id, hydrated);
      return hydrated;
    })
    .finally(() => {
      inflightRequests.delete(meta.id);
    });

  inflightRequests.set(meta.id, task);
  return task;
}

/**
 * Kart üzerine gelindiğinde veya sonraki sahne hazırlandığında altyazı JSON'ını
 * sessizce önceden önbelleğe alır.
 */
export function prefetchRealMediaClip(
  metaOrId: RealMediaClipMeta | string | null | undefined
): void {
  if (!metaOrId || typeof window === "undefined") return;
  const id = typeof metaOrId === "string" ? metaOrId : metaOrId.id;
  if (clipCache.has(id) || inflightRequests.has(id)) return;
  void loadRealMediaClip(metaOrId).catch(() => {
    // Ön yükleme hatalarını kullanıcıyı rahatsız etmeden yoksay
  });
}
