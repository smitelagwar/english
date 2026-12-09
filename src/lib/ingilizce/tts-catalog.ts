export type TtsEngineId =
  | "gemini-hd"
  | "gemini-studio"
  | "google-neural"
  | "browser";

export type TtsAccent = "en-US" | "en-GB";

export interface TtsEngineOption {
  id: TtsEngineId;
  label: string;
  shortBadge: string;
  description: string;
  requiresNetwork: boolean;
}

export interface TtsVoiceOption {
  id: string;
  label: string;
  tone: string;
  gender?: "F" | "M";
  /** Google Doğal motorunda aksan kodu (ör. en-US, en-GB, en-AU) */
  lang?: string;
}

export interface TtsDialogueTurn {
  speaker: string;
  text: string;
}

export const TTS_ENGINE_IDS: readonly TtsEngineId[] = [
  "gemini-hd",
  "gemini-studio",
  "google-neural",
  "browser",
];

export const DEFAULT_TTS_ENGINE: TtsEngineId = "gemini-hd";
export const DEFAULT_TTS_VOICE = "Kore";

export const TTS_ENGINES: readonly TtsEngineOption[] = [
  {
    id: "gemini-hd",
    label: "Gemini HD",
    shortBadge: "24 kHz WAV",
    description: "Stüdyo kalitesinde doğal, net telaffuz",
    requiresNetwork: true,
  },
  {
    id: "gemini-studio",
    label: "Gemini Stüdyo",
    shortBadge: "Çift ses",
    description: "Canlı vurgu ve 2 konuşmacılı diyalog",
    requiresNetwork: true,
  },
  {
    id: "google-neural",
    label: "Google Doğal",
    shortBadge: "Çok hızlı",
    description: "Düşük gecikmeli akıcı MP3 (US/UK/AU)",
    requiresNetwork: true,
  },
  {
    id: "browser",
    label: "Cihaz Sesi",
    shortBadge: "Çevrimdışı",
    description: "Telefon/tarayıcı sesleri · İnternetsiz",
    requiresNetwork: false,
  },
];

export const GEMINI_VOICES: readonly TtsVoiceOption[] = [
  { id: "Kore", label: "Kore", tone: "Net ve doğal", gender: "F" },
  { id: "Puck", label: "Puck", tone: "Canlı ve akıcı", gender: "M" },
  { id: "Zephyr", label: "Zephyr", tone: "Sıcak ve yumuşak", gender: "F" },
  { id: "Fenrir", label: "Fenrir", tone: "Tok ve kendinden emin", gender: "M" },
  { id: "Aoede", label: "Aoede", tone: "Berrak ve sakin", gender: "F" },
  { id: "Charon", label: "Charon", tone: "Derin ve dengeli", gender: "M" },
  { id: "Orus", label: "Orus", tone: "Modern ve dinamik", gender: "M" },
  { id: "Gacrux", label: "Gacrux", tone: "Olgun ve anlaşılır", gender: "F" },
];

export const GOOGLE_NEURAL_VOICES: readonly TtsVoiceOption[] = [
  { id: "auto", label: "Otomatik", tone: "Seçili aksana göre (US / UK)" },
  { id: "en-US", label: "Amerikan", tone: "Doğal US aksanı", lang: "en-US" },
  { id: "en-GB", label: "İngiliz", tone: "Doğal UK aksanı", lang: "en-GB" },
  { id: "en-AU", label: "Avustralya", tone: "Doğal AU aksanı", lang: "en-AU" },
  { id: "en-CA", label: "Kanada", tone: "Doğal CA aksanı", lang: "en-CA" },
  { id: "en-IN", label: "Hint", tone: "Akıcı IN aksanı", lang: "en-IN" },
];

export const TTS_PREVIEW_SINGLE_TEXT =
  "I'm burned out — I really need to get away for a few days.";

export const TTS_PREVIEW_DIALOGUE: readonly TtsDialogueTurn[] = [
  {
    speaker: "A",
    text: "Are you still coming tonight?",
  },
  {
    speaker: "B",
    text: "Honestly, I'm burned out — let's catch up over coffee tomorrow.",
  },
];

export function isTtsEngineId(value: unknown): value is TtsEngineId {
  return (
    value === "gemini-hd" ||
    value === "gemini-studio" ||
    value === "google-neural" ||
    value === "browser"
  );
}

export function getPresetVoicesForEngine(
  engine: TtsEngineId
): readonly TtsVoiceOption[] {
  if (engine === "gemini-hd" || engine === "gemini-studio") {
    return GEMINI_VOICES;
  }
  if (engine === "google-neural") {
    return GOOGLE_NEURAL_VOICES;
  }
  return [];
}

export function getDefaultVoiceForEngine(engine: TtsEngineId): string {
  if (engine === "gemini-hd" || engine === "gemini-studio") {
    return DEFAULT_TTS_VOICE;
  }
  return "auto";
}

export function resolveVoiceForEngine(
  engine: TtsEngineId,
  voice: string | undefined
): string {
  const clean = typeof voice === "string" ? voice.trim() : "";
  if (engine === "gemini-hd" || engine === "gemini-studio") {
    const match = GEMINI_VOICES.find((v) => v.id === clean);
    return match ? match.id : DEFAULT_TTS_VOICE;
  }
  if (engine === "google-neural") {
    const match = GOOGLE_NEURAL_VOICES.find((v) => v.id === clean);
    return match ? match.id : "auto";
  }
  return clean || "auto";
}

/**
 * Gemini Stüdyo çift konuşmacılı diyaloglar için birincil sesin karşısına
 * zıt tonda/cinsiyette doğal bir ikinci konuşmacı seçer.
 */
export function pickDialoguePartnerVoice(primaryVoice: string): string {
  const resolved = resolveVoiceForEngine("gemini-studio", primaryVoice);
  const current = GEMINI_VOICES.find((v) => v.id === resolved);
  if (current?.gender === "F") {
    return resolved === "Zephyr" ? "Fenrir" : "Puck";
  }
  return resolved === "Fenrir" ? "Zephyr" : "Kore";
}
