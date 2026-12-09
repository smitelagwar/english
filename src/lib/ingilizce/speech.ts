import {
  DEFAULT_TTS_ENGINE,
  DEFAULT_TTS_VOICE,
  resolveVoiceForEngine,
  type TtsAccent,
  type TtsDialogueTurn,
  type TtsEngineId,
} from "./tts-catalog";

export interface SpeakOptions {
  accent: TtsAccent;
  rate: number;
  engine?: TtsEngineId;
  voice?: string;
  dialogue?: readonly TtsDialogueTurn[];
  onLoading?: () => void;
  onStart?: () => void;
  onEnd?: () => void;
  onError?: (message: string) => void;
}

export interface BrowserVoiceInfo {
  name: string;
  lang: string;
  localService: boolean;
  isNatural: boolean;
}

interface SpeechPreferences {
  engine: TtsEngineId;
  voice: string;
}

const CLIENT_CACHE_NAME = "ingilizce-hd-tts-v1";
const MAX_OBJECT_URL_CACHE = 150;

let activePrefs: SpeechPreferences = {
  engine: DEFAULT_TTS_ENGINE,
  voice: DEFAULT_TTS_VOICE,
};

let cachedVoices: SpeechSynthesisVoice[] = [];
let voicesListenerAttached = false;
let activeUtterance: SpeechSynthesisUtterance | null = null;
const voiceSubscribers = new Set<() => void>();

let sharedAudio: HTMLAudioElement | null = null;
let activeAbortController: AbortController | null = null;
let activeSessionId = 0;

const memoryAudioCache = new Map<string, string>();
const inFlightClientFetches = new Map<string, Promise<Blob>>();

export function configureSpeechPreferences(prefs: Partial<SpeechPreferences>): void {
  const nextEngine = prefs.engine ?? activePrefs.engine;
  const nextVoice = resolveVoiceForEngine(
    nextEngine,
    prefs.voice ?? activePrefs.voice
  );
  activePrefs = {
    engine: nextEngine,
    voice: nextVoice,
  };
}

export function getSpeechPreferences(): SpeechPreferences {
  return { ...activePrefs };
}

export function isSpeechSupported(): boolean {
  return (
    typeof window !== "undefined" &&
    typeof window.speechSynthesis !== "undefined" &&
    typeof window.SpeechSynthesisUtterance !== "undefined"
  );
}

export function isAudioPlaybackSupported(): boolean {
  return typeof window !== "undefined" && typeof Audio !== "undefined";
}

export function normalizeSpeechLang(lang: string): string {
  return lang.replace(/_/g, "-").toLowerCase();
}

function readVoicesSafe(): SpeechSynthesisVoice[] {
  if (!isSpeechSupported()) return [];
  try {
    const list = window.speechSynthesis.getVoices();
    if (list && list.length > 0) {
      cachedVoices = list;
    }
    return cachedVoices;
  } catch {
    return [];
  }
}

function ensureVoicesListener(): void {
  if (voicesListenerAttached || !isSpeechSupported()) return;
  voicesListenerAttached = true;
  readVoicesSafe();
  try {
    const synth = window.speechSynthesis;
    const handleVoicesChanged = () => {
      readVoicesSafe();
      for (const listener of voiceSubscribers) {
        try {
          listener();
        } catch {
          // Abone hatası diğerlerini etkilemesin.
        }
      }
    };
    if (typeof synth.addEventListener === "function") {
      synth.addEventListener("voiceschanged", handleVoicesChanged);
    } else {
      synth.onvoiceschanged = handleVoicesChanged;
    }
  } catch {
    // Bazı gömülü WebView ortamlarında voiceschanged desteklenmeyebilir.
  }
}

export function subscribeSpeechVoices(listener: () => void): () => void {
  ensureVoicesListener();
  voiceSubscribers.add(listener);
  return () => {
    voiceSubscribers.delete(listener);
  };
}

function scoreVoice(
  voice: SpeechSynthesisVoice,
  targetAccent: TtsAccent
): number {
  const targetLang = normalizeSpeechLang(targetAccent);
  const voiceLang = normalizeSpeechLang(voice.lang || "");
  const nameLower = (voice.name || "").toLowerCase();

  let score = 0;

  if (voiceLang === targetLang) {
    score += 120;
  } else if (voiceLang.startsWith(targetLang)) {
    score += 105;
  } else if (voiceLang.startsWith("en-")) {
    score += 45;
  } else if (voiceLang === "en") {
    score += 35;
  } else {
    return -1000;
  }

  if (
    nameLower.includes("natural") ||
    nameLower.includes("neural") ||
    nameLower.includes("online") ||
    nameLower.includes("premium") ||
    nameLower.includes("enhanced")
  ) {
    score += 38;
  }
  if (
    nameLower.includes("google") ||
    nameLower.includes("siri") ||
    nameLower.includes("samantha") ||
    nameLower.includes("daniel") ||
    nameLower.includes("aria") ||
    nameLower.includes("jenny") ||
    nameLower.includes("guy") ||
    nameLower.includes("serena") ||
    nameLower.includes("karen") ||
    nameLower.includes("moira") ||
    nameLower.includes("ava") ||
    nameLower.includes("allison")
  ) {
    score += 24;
  }
  if (
    nameLower.includes("compact") ||
    nameLower.includes("espeak") ||
    nameLower.includes("novelty") ||
    nameLower.includes("bad news") ||
    nameLower.includes("bells") ||
    nameLower.includes("zarvox")
  ) {
    score -= 40;
  }
  if (voice.localService) {
    score += 6;
  }
  if (voice.default) {
    score += 4;
  }

  return score;
}

export function selectBestVoice(
  voices: readonly SpeechSynthesisVoice[],
  accent: TtsAccent,
  preferredName?: string
): SpeechSynthesisVoice | null {
  if (!voices || voices.length === 0) return null;

  if (preferredName && preferredName !== "auto") {
    const exact = voices.find((v) => v.name === preferredName);
    if (exact) return exact;
  }

  let best: SpeechSynthesisVoice | null = null;
  let bestScore = -Infinity;

  for (const voice of voices) {
    const score = scoreVoice(voice, accent);
    if (score > bestScore) {
      bestScore = score;
      best = voice;
    }
  }

  return bestScore > 0 ? best : null;
}

export function listBrowserEnglishVoices(
  accent: TtsAccent = "en-US"
): BrowserVoiceInfo[] {
  ensureVoicesListener();
  const voices = readVoicesSafe();
  const seen = new Set<string>();

  return voices
    .filter((v) => {
      const lang = normalizeSpeechLang(v.lang || "");
      return lang === "en" || lang.startsWith("en-");
    })
    .sort((a, b) => scoreVoice(b, accent) - scoreVoice(a, accent))
    .filter((v) => {
      if (seen.has(v.name)) return false;
      seen.add(v.name);
      return true;
    })
    .map((v) => {
      const lower = v.name.toLowerCase();
      return {
        name: v.name,
        lang: v.lang,
        localService: v.localService,
        isNatural:
          lower.includes("natural") ||
          lower.includes("neural") ||
          lower.includes("google") ||
          lower.includes("enhanced") ||
          lower.includes("premium") ||
          lower.includes("siri"),
      };
    });
}

function getSharedAudioElement(): HTMLAudioElement | null {
  if (!isAudioPlaybackSupported()) return null;
  if (!sharedAudio) {
    sharedAudio = new Audio();
    sharedAudio.preload = "auto";
    sharedAudio.setAttribute("playsinline", "true");
  }
  return sharedAudio;
}

export function unlockAudioPlayback(): void {
  if (isSpeechSupported()) {
    try {
      window.speechSynthesis.resume();
    } catch {
      // Sessiz geçilir.
    }
  }
  const audio = getSharedAudioElement();
  if (audio && audio.paused && !audio.src) {
    try {
      audio.load();
    } catch {
      // Sessiz geçilir.
    }
  }
}

function clearAudioHandlers(audio: HTMLAudioElement): void {
  audio.onplaying = null;
  audio.onended = null;
  audio.onerror = null;
}

export function stopSpeech(): void {
  activeSessionId += 1;
  if (activeAbortController) {
    activeAbortController.abort();
    activeAbortController = null;
  }

  if (sharedAudio) {
    clearAudioHandlers(sharedAudio);
    try {
      sharedAudio.pause();
      sharedAudio.currentTime = 0;
    } catch {
      // Sessiz geçilir.
    }
  }

  activeUtterance = null;
  if (!isSpeechSupported()) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // Sessiz geçilir.
  }
}

function buildClientCacheKey(
  engine: Exclude<TtsEngineId, "browser">,
  voice: string,
  accent: TtsAccent,
  text: string,
  dialogue?: readonly TtsDialogueTurn[]
): string {
  const dialogueSig =
    engine === "gemini-studio" && dialogue && dialogue.length >= 2
      ? dialogue.map((t) => `${t.speaker}:${t.text}`).join("|")
      : "";
  return `${engine}::${voice}::${accent}::${dialogueSig || text}`;
}

function rememberObjectUrl(key: string, url: string): void {
  const existing = memoryAudioCache.get(key);
  if (existing && existing !== url) {
    URL.revokeObjectURL(existing);
    memoryAudioCache.delete(key);
  }
  memoryAudioCache.set(key, url);

  while (memoryAudioCache.size > MAX_OBJECT_URL_CACHE) {
    const oldestKey = memoryAudioCache.keys().next().value;
    if (oldestKey === undefined) break;
    const oldestUrl = memoryAudioCache.get(oldestKey);
    memoryAudioCache.delete(oldestKey);
    if (oldestUrl) {
      URL.revokeObjectURL(oldestUrl);
    }
  }
}

async function toCacheRequestUrl(cacheKey: string): Promise<string> {
  const origin =
    typeof window !== "undefined" && window.location?.origin
      ? window.location.origin
      : "https://local.tts";
  if (typeof crypto !== "undefined" && crypto.subtle) {
    const encoded = new TextEncoder().encode(cacheKey);
    const hashBuf = await crypto.subtle.digest("SHA-256", encoded);
    const hex = Array.from(new Uint8Array(hashBuf))
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");
    return `${origin}/__tts-cache/${hex}`;
  }
  return `${origin}/__tts-cache/${encodeURIComponent(cacheKey.slice(0, 180))}`;
}

async function readPersistentAudioBlob(cacheKey: string): Promise<Blob | null> {
  if (typeof caches === "undefined") return null;
  try {
    const cache = await caches.open(CLIENT_CACHE_NAME);
    const reqUrl = await toCacheRequestUrl(cacheKey);
    const match = await cache.match(reqUrl);
    if (!match) return null;
    const blob = await match.blob();
    return blob.size > 64 ? blob : null;
  } catch {
    return null;
  }
}

async function writePersistentAudioBlob(
  cacheKey: string,
  blob: Blob
): Promise<void> {
  if (typeof caches === "undefined" || blob.size < 64) return;
  try {
    const cache = await caches.open(CLIENT_CACHE_NAME);
    const reqUrl = await toCacheRequestUrl(cacheKey);
    await cache.put(
      reqUrl,
      new Response(blob, {
        headers: {
          "Content-Type": blob.type || "audio/wav",
        },
      })
    );
  } catch {
    // Depolama kotası veya gizli sekme kısıtında bellek önbelleği yeterlidir.
  }
}

async function fetchServerAudioUrl(
  params: {
    engine: Exclude<TtsEngineId, "browser">;
    voice: string;
    accent: TtsAccent;
    text: string;
    dialogue?: readonly TtsDialogueTurn[];
  },
  signal: AbortSignal
): Promise<{ url: string; fromCache: boolean }> {
  const cacheKey = buildClientCacheKey(
    params.engine,
    params.voice,
    params.accent,
    params.text,
    params.dialogue
  );

  const memHit = memoryAudioCache.get(cacheKey);
  if (memHit) {
    memoryAudioCache.delete(cacheKey);
    memoryAudioCache.set(cacheKey, memHit);
    return { url: memHit, fromCache: true };
  }

  const persistentBlob = await readPersistentAudioBlob(cacheKey);
  if (persistentBlob) {
    const url = URL.createObjectURL(persistentBlob);
    rememberObjectUrl(cacheKey, url);
    return { url, fromCache: true };
  }

  let pending = inFlightClientFetches.get(cacheKey);
  if (!pending) {
    pending = (async () => {
      const response = await fetch("/api/tts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: params.text,
          engine: params.engine,
          voice: params.voice,
          accent: params.accent,
          ...(params.dialogue && params.dialogue.length >= 2
            ? { dialogue: params.dialogue }
            : {}),
        }),
        signal,
      });

      if (!response.ok) {
        let errMessage = `Ses sunucusu yanıt vermedi (${response.status}).`;
        try {
          const data = (await response.json()) as { error?: string };
          if (typeof data?.error === "string" && data.error.trim()) {
            errMessage = data.error;
          }
        } catch {
          // JSON değilse varsayılan hata mesajı korunur.
        }
        throw new Error(errMessage);
      }

      const blob = await response.blob();
      if (blob.size < 64) {
        throw new Error("Sunucudan boş ses verisi döndü.");
      }
      void writePersistentAudioBlob(cacheKey, blob);
      return blob;
    })();

    inFlightClientFetches.set(cacheKey, pending);
    void pending.finally(() => {
      inFlightClientFetches.delete(cacheKey);
    });
  }

  const blob = await pending;
  const url = URL.createObjectURL(blob);
  rememberObjectUrl(cacheKey, url);
  return { url, fromCache: false };
}

function speakWithBrowser(
  cleanText: string,
  opts: SpeakOptions,
  voiceName: string,
  sessionId: number
): boolean {
  if (!isSpeechSupported()) {
    opts.onError?.("Bu tarayıcı cihaz seslendirmesini desteklemiyor.");
    opts.onEnd?.();
    return false;
  }

  ensureVoicesListener();

  try {
    const synth = window.speechSynthesis;
    const utterance = new SpeechSynthesisUtterance(cleanText);
    const voices = readVoicesSafe();
    const bestVoice = selectBestVoice(voices, opts.accent, voiceName);

    utterance.lang = bestVoice?.lang || opts.accent;
    if (bestVoice) {
      utterance.voice = bestVoice;
    }
    utterance.rate = Math.max(0.5, Math.min(1.5, opts.rate));
    utterance.pitch = 1;
    utterance.volume = 1;

    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      if (activeUtterance === utterance) {
        activeUtterance = null;
      }
      if (sessionId === activeSessionId) {
        opts.onEnd?.();
      }
    };

    utterance.onstart = () => {
      if (sessionId === activeSessionId) {
        opts.onStart?.();
      }
    };
    utterance.onend = finish;
    utterance.onerror = () => finish();

    activeUtterance = utterance;
    synth.speak(utterance);
    if (synth.paused) {
      synth.resume();
    }
    return true;
  } catch {
    activeUtterance = null;
    opts.onError?.("Cihaz sesi başlatılamadı.");
    opts.onEnd?.();
    return false;
  }
}

export function speakText(text: string, opts: SpeakOptions): boolean {
  const cleanText = text.replace(/\s+/g, " ").trim();
  if (!cleanText) {
    return false;
  }

  const engine = opts.engine ?? activePrefs.engine;
  const voice = resolveVoiceForEngine(
    engine,
    opts.voice ?? (opts.engine ? undefined : activePrefs.voice)
  );

  stopSpeech();
  const sessionId = activeSessionId;

  if (engine === "browser") {
    return speakWithBrowser(cleanText, opts, voice, sessionId);
  }

  const audio = getSharedAudioElement();
  if (!audio) {
    return false;
  }

  const controller = new AbortController();
  activeAbortController = controller;

  const cacheKey = buildClientCacheKey(
    engine,
    voice,
    opts.accent,
    cleanText,
    opts.dialogue
  );
  if (!memoryAudioCache.has(cacheKey)) {
    opts.onLoading?.();
  }

  void (async () => {
    try {
      const { url } = await fetchServerAudioUrl(
        {
          engine,
          voice,
          accent: opts.accent,
          text: cleanText,
          dialogue: opts.dialogue,
        },
        controller.signal
      );

      if (sessionId !== activeSessionId || controller.signal.aborted) {
        return;
      }

      clearAudioHandlers(audio);
      audio.src = url;
      const safeRate = Math.max(0.5, Math.min(1.5, opts.rate));
      audio.defaultPlaybackRate = safeRate;
      audio.playbackRate = safeRate;
      const pitchedAudio = audio as HTMLAudioElement & {
        preservesPitch?: boolean;
        mozPreservesPitch?: boolean;
        webkitPreservesPitch?: boolean;
      };
      if ("preservesPitch" in pitchedAudio) {
        pitchedAudio.preservesPitch = true;
      }
      if ("mozPreservesPitch" in pitchedAudio) {
        pitchedAudio.mozPreservesPitch = true;
      }
      if ("webkitPreservesPitch" in pitchedAudio) {
        pitchedAudio.webkitPreservesPitch = true;
      }

      let ended = false;
      const finish = () => {
        if (ended) return;
        ended = true;
        clearAudioHandlers(audio);
        if (sessionId === activeSessionId) {
          opts.onEnd?.();
        }
      };

      audio.onplaying = () => {
        if (sessionId === activeSessionId) {
          opts.onStart?.();
        }
      };
      audio.onended = finish;
      audio.onerror = () => {
        if (sessionId === activeSessionId) {
          opts.onError?.("Ses dosyası oynatılamadı.");
        }
        finish();
      };

      await audio.play();
    } catch (err: unknown) {
      if (sessionId !== activeSessionId || controller.signal.aborted) {
        return;
      }
      if (err instanceof DOMException && err.name === "AbortError") {
        return;
      }
      const message =
        err instanceof Error && err.message
          ? err.message
          : "HD ses servisine ulaşılamadı.";
      opts.onError?.(message);
      opts.onEnd?.();
    }
  })();

  return true;
}
