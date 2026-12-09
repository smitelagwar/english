import { GoogleGenAI } from "@google/genai";
import {
  pickDialoguePartnerVoice,
  resolveVoiceForEngine,
  type TtsAccent,
  type TtsDialogueTurn,
  type TtsEngineId,
} from "../lib/ingilizce/tts-catalog.ts";

export type ServerTtsEngineId = Exclude<TtsEngineId, "browser">;

export interface NormalizedTtsRequest {
  text: string;
  engine: ServerTtsEngineId;
  voice: string;
  accent: TtsAccent;
  dialogue?: TtsDialogueTurn[];
}

export interface TtsAudioResult {
  audio: Buffer;
  mimeType: "audio/wav" | "audio/mpeg";
  engine: ServerTtsEngineId;
  voice: string;
  cacheHit: boolean;
}

export class TtsServiceError extends Error {
  readonly status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = "TtsServiceError";
    this.status = status;
  }
}

const MAX_TEXT_LENGTH = 500;
const MAX_DIALOGUE_TURNS = 6;
const MAX_CACHE_ENTRIES = 400;
const MAX_CACHE_BYTES = 64 * 1024 * 1024;
const GOOGLE_CHUNK_LIMIT = 180;

// speechMetadata and speechConfig require v1beta (SDK 3.0+ defaults to v1).
let cachedTtsAi: GoogleGenAI | null = null;
let cachedApiKey: string | undefined;

function getTtsAiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    throw new TtsServiceError(
      503,
      "Gemini HD ses servisi şu an yapılandırılmamış. Google Doğal veya Cihaz Sesi seçebilirsin."
    );
  }
  if (!cachedTtsAi || cachedApiKey !== apiKey) {
    cachedApiKey = apiKey;
    cachedTtsAi = new GoogleGenAI({
      apiKey,
      apiVersion: "v1beta",
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return cachedTtsAi;
}

export function hasGeminiTtsConfigured(): boolean {
  return Boolean(process.env.GEMINI_API_KEY?.trim());
}

function cleanText(raw: unknown): string {
  if (typeof raw !== "string") return "";
  return raw.replace(/\s+/g, " ").trim();
}

export function parseTtsRequest(body: unknown): NormalizedTtsRequest {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    throw new TtsServiceError(400, "Geçersiz ses isteği gövdesi.");
  }

  const raw = body as Record<string, unknown>;
  const engineRaw = raw.engine;
  if (
    engineRaw !== "gemini-hd" &&
    engineRaw !== "gemini-studio" &&
    engineRaw !== "google-neural"
  ) {
    throw new TtsServiceError(400, "Desteklenmeyen sunucu ses motoru.");
  }

  const accent: TtsAccent = raw.accent === "en-GB" ? "en-GB" : "en-US";
  const voice = resolveVoiceForEngine(
    engineRaw,
    typeof raw.voice === "string" ? raw.voice : undefined
  );

  let dialogue: TtsDialogueTurn[] | undefined;
  if (Array.isArray(raw.dialogue) && raw.dialogue.length >= 2) {
    const cleanedTurns: TtsDialogueTurn[] = [];
    for (const item of raw.dialogue.slice(0, MAX_DIALOGUE_TURNS)) {
      if (!item || typeof item !== "object") continue;
      const rec = item as Record<string, unknown>;
      const turnText = cleanText(rec.text);
      if (!turnText) continue;
      const speaker =
        typeof rec.speaker === "string" && rec.speaker.trim()
          ? rec.speaker.trim().slice(0, 12)
          : cleanedTurns.length % 2 === 0
            ? "A"
            : "B";
      cleanedTurns.push({ speaker, text: turnText });
    }
    if (cleanedTurns.length >= 2) {
      dialogue = cleanedTurns;
    }
  }

  const text =
    cleanText(raw.text) ||
    (dialogue ? dialogue.map((t) => t.text).join(" ") : "");

  if (!text) {
    throw new TtsServiceError(400, "Seslendirilecek metin boş olamaz.");
  }
  if (text.length > MAX_TEXT_LENGTH) {
    throw new TtsServiceError(
      400,
      `Metin en fazla ${MAX_TEXT_LENGTH} karakter olabilir.`
    );
  }

  return {
    text,
    engine: engineRaw,
    voice,
    accent,
    ...(dialogue ? { dialogue } : {}),
  };
}

export function buildTtsCacheKey(req: NormalizedTtsRequest): string {
  const dialogueSig =
    req.engine === "gemini-studio" && req.dialogue && req.dialogue.length >= 2
      ? req.dialogue.map((t) => `${t.speaker}:${t.text}`).join("|")
      : "";
  return `${req.engine}::${req.voice}::${req.accent}::${dialogueSig || req.text}`;
}

/**
 * Uzun İngilizce cümleleri Google Doğal TTS'in 200 karakterlik tek istek sınırına
 * uygun, doğal noktalama / kelime sınırlarından böler.
 */
export function splitTextForGoogleTts(
  text: string,
  maxLen = GOOGLE_CHUNK_LIMIT
): string[] {
  const normalized = cleanText(text);
  if (!normalized) return [];
  if (normalized.length <= maxLen) return [normalized];

  const chunks: string[] = [];
  let remaining = normalized;

  while (remaining.length > maxLen) {
    const windowStr = remaining.slice(0, maxLen + 1);
    let cut = -1;

    const sentenceMatches = [...windowStr.matchAll(/[.!?]\s+/g)];
    if (sentenceMatches.length > 0) {
      const last = sentenceMatches[sentenceMatches.length - 1];
      if (last.index !== undefined && last.index >= Math.floor(maxLen * 0.35)) {
        cut = last.index + 1;
      }
    }

    if (cut === -1) {
      const pauseMatches = [...windowStr.matchAll(/[,;:—–-]\s+/g)];
      if (pauseMatches.length > 0) {
        const last = pauseMatches[pauseMatches.length - 1];
        if (last.index !== undefined && last.index >= Math.floor(maxLen * 0.35)) {
          cut = last.index + 1;
        }
      }
    }

    if (cut === -1) {
      const spaceIdx = windowStr.lastIndexOf(" ");
      cut = spaceIdx > 0 ? spaceIdx : maxLen;
    }

    const head = remaining.slice(0, cut).trim();
    if (head) chunks.push(head);
    remaining = remaining.slice(cut).trim();
  }

  if (remaining) {
    chunks.push(remaining);
  }
  return chunks;
}

export function buildGeminiStylePrompt(
  engine: "gemini-hd" | "gemini-studio",
  accent: TtsAccent,
  text: string
): string {
  const accentDesc =
    accent === "en-GB"
      ? "natural modern British English (RP)"
      : "natural contemporary American English";
  const wordCount = text.split(/\s+/).filter(Boolean).length;

  if (engine === "gemini-studio") {
    if (wordCount <= 3) {
      return `Expressive, crystal-clear ${accentDesc} native pronunciation, warm studio tone, natural syllable stress`;
    }
    return `Warm, expressive ${accentDesc} conversational speaker with lifelike rhythm, natural phrasing, and subtle real-life intonation`;
  }

  if (wordCount <= 3) {
    return `Crisp, clear ${accentDesc} native dictionary pronunciation with natural stress`;
  }
  return `Clear, natural ${accentDesc} everyday conversational speech, relaxed and articulate`;
}

async function synthesizeWithGemini(
  req: NormalizedTtsRequest
): Promise<{ audio: Buffer; mimeType: "audio/wav" }> {
  const ttsAi = getTtsAiClient();
  const model =
    req.engine === "gemini-studio"
      ? "gemini-3.8-flash-tts"
      : "gemini-3.8-flash-lite-tts";

  const isMultiSpeakerDialogue =
    req.engine === "gemini-studio" &&
    Array.isArray(req.dialogue) &&
    req.dialogue.length >= 2;

  try {
    let response;

    if (isMultiSpeakerDialogue && req.dialogue) {
      const partnerVoice = pickDialoguePartnerVoice(req.voice);
      const accentDesc =
        req.accent === "en-GB"
          ? "natural modern British English"
          : "natural everyday American English";

      const parts = req.dialogue.map((turn, idx) => {
        const speakerId = idx % 2 === 0 ? "SpeakerA" : "SpeakerB";
        return {
          text: `${speakerId}: ${turn.text}`,
          speechMetadata: {
            speaker: speakerId,
            style:
              idx % 2 === 0
                ? `Warm, curious ${accentDesc} conversational tone`
                : `Natural, friendly ${accentDesc} everyday response`,
          },
        };
      });

      response = await ttsAi.models.generateContent({
        model,
        contents: [{ role: "user", parts }],
        config: {
          responseModalities: ["AUDIO"],
          speechConfig: {
            multiSpeakerVoiceConfig: {
              speakerVoiceConfigs: [
                {
                  speaker: "SpeakerA",
                  voiceConfig: {
                    prebuiltVoiceConfig: { voiceName: req.voice },
                  },
                },
                {
                  speaker: "SpeakerB",
                  voiceConfig: {
                    prebuiltVoiceConfig: { voiceName: partnerVoice },
                  },
                },
              ],
            },
          },
        },
      });
    } else {
      const style = buildGeminiStylePrompt(
        req.engine === "gemini-studio" ? "gemini-studio" : "gemini-hd",
        req.accent,
        req.text
      );

      response = await ttsAi.models.generateContent({
        model,
        contents: [
          {
            role: "user",
            parts: [
              {
                text: req.text,
                speechMetadata: { style },
              },
            ],
          },
        ],
        config: {
          responseModalities: ["AUDIO"],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: req.voice },
            },
          },
        },
      });
    }

    const base64Audio =
      response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (!base64Audio) {
      throw new TtsServiceError(
        502,
        "Gemini ses yanıtı boş döndü. Lütfen tekrar dene."
      );
    }

    return {
      audio: Buffer.from(base64Audio, "base64"),
      mimeType: "audio/wav",
    };
  } catch (err: unknown) {
    if (err instanceof TtsServiceError) {
      throw err;
    }
    const status =
      typeof (err as { status?: unknown })?.status === "number"
        ? ((err as { status: number }).status as number)
        : 502;
    if (status === 429) {
      throw new TtsServiceError(
        429,
        "Gemini ses kotası anlık olarak yoğun. Birkaç saniye sonra tekrar dene veya Google Doğal motorunu seç."
      );
    }
    const message =
      err instanceof Error && err.message
        ? err.message
        : "Gemini ses üretimi başarısız oldu.";
    throw new TtsServiceError(status >= 400 && status < 600 ? status : 502, message);
  }
}

async function synthesizeWithGoogleNeural(
  req: NormalizedTtsRequest
): Promise<{ audio: Buffer; mimeType: "audio/mpeg" }> {
  const tl = req.voice === "auto" ? req.accent : req.voice;
  const chunks = splitTextForGoogleTts(req.text);
  if (chunks.length === 0) {
    throw new TtsServiceError(400, "Seslendirilecek metin boş.");
  }

  const buffers: Buffer[] = [];
  for (const chunk of chunks) {
    const url =
      `https://translate.googleapis.com/translate_tts?ie=UTF-8&client=tw-ob` +
      `&tl=${encodeURIComponent(tl)}&q=${encodeURIComponent(chunk)}`;

    const res = await fetch(url, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
      },
      signal: AbortSignal.timeout(8000),
    });

    if (!res.ok) {
      throw new TtsServiceError(
        res.status === 429 ? 429 : 502,
        `Google Doğal ses servisi yanıt vermedi (${res.status}).`
      );
    }

    const buf = Buffer.from(await res.arrayBuffer());
    if (buf.length < 128) {
      throw new TtsServiceError(502, "Google Doğal ses verisi eksik döndü.");
    }
    buffers.push(buf);
  }

  return {
    audio: Buffer.concat(buffers),
    mimeType: "audio/mpeg",
  };
}

interface CacheEntry {
  audio: Buffer;
  mimeType: "audio/wav" | "audio/mpeg";
  engine: ServerTtsEngineId;
  voice: string;
}

const audioCache = new Map<string, CacheEntry>();
let totalCacheBytes = 0;
const inFlightRequests = new Map<string, Promise<CacheEntry>>();

function readFromCache(key: string): CacheEntry | undefined {
  const existing = audioCache.get(key);
  if (!existing) return undefined;
  audioCache.delete(key);
  audioCache.set(key, existing);
  return existing;
}

function writeToCache(key: string, entry: CacheEntry): void {
  if (entry.audio.length > MAX_CACHE_BYTES / 4) return;
  const prev = audioCache.get(key);
  if (prev) {
    totalCacheBytes -= prev.audio.length;
    audioCache.delete(key);
  }
  audioCache.set(key, entry);
  totalCacheBytes += entry.audio.length;

  while (audioCache.size > MAX_CACHE_ENTRIES || totalCacheBytes > MAX_CACHE_BYTES) {
    const oldestKey = audioCache.keys().next().value;
    if (oldestKey === undefined) break;
    const oldest = audioCache.get(oldestKey);
    if (oldest) {
      totalCacheBytes -= oldest.audio.length;
    }
    audioCache.delete(oldestKey);
  }
}

export async function synthesizeSpeech(
  req: NormalizedTtsRequest
): Promise<TtsAudioResult> {
  const cacheKey = buildTtsCacheKey(req);
  const cached = readFromCache(cacheKey);
  if (cached) {
    return {
      ...cached,
      cacheHit: true,
    };
  }

  let pending = inFlightRequests.get(cacheKey);
  if (!pending) {
    pending = (async () => {
      const produced =
        req.engine === "google-neural"
          ? await synthesizeWithGoogleNeural(req)
          : await synthesizeWithGemini(req);

      const entry: CacheEntry = {
        audio: produced.audio,
        mimeType: produced.mimeType,
        engine: req.engine,
        voice: req.voice,
      };
      writeToCache(cacheKey, entry);
      return entry;
    })();

    inFlightRequests.set(cacheKey, pending);
    void pending.finally(() => {
      inFlightRequests.delete(cacheKey);
    });
  }

  const resolved = await pending;
  return {
    ...resolved,
    cacheHit: false,
  };
}
