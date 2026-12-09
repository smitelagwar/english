import type { TtsSpeechLang } from "./tts-catalog";

export type UtteranceKind =
  | "ultra-short-word"
  | "word"
  | "short-phrase"
  | "sentence";

export interface VitsScalePlanInput {
  baseNoiseScale: number;
  baseLengthScale: number;
  baseNoiseW: number;
  utteranceKind: UtteranceKind;
  phonemeCount: number;
  requestedRate: number;
  lang: TtsSpeechLang;
}

export interface VitsScalePlan {
  noiseScale: number;
  lengthScale: number;
  noiseW: number;
}

export interface AudioMasterOptions {
  leadSilenceMs?: number;
  tailSilenceMs?: number;
  targetRms?: number;
  maxGain?: number;
}

export interface AudioMasterResult {
  wavBuffer: ArrayBuffer;
  totalDurationMs: number;
  voicedDurationMs: number;
  leadSilenceMs: number;
  tailSilenceMs: number;
  appliedGain: number;
  peakAfter: number;
}

export interface BrowserSpeechPlan {
  text: string;
  rate: number;
  utteranceKind: UtteranceKind;
}

const TERMINAL_PUNCT_RE = /[.!?…]$/;
const SENTENCE_INTERNAL_PUNCT_RE = /[,;:]/;
const VOWEL_PHONEMES = new Set([
  "a",
  "e",
  "i",
  "o",
  "u",
  "æ",
  "ɑ",
  "ɒ",
  "ɔ",
  "ə",
  "ɚ",
  "ɛ",
  "ɜ",
  "ɪ",
  "ʊ",
  "ʌ",
]);

/**
 * Tek başına okunduğunda eSpeak-ng'nin yanlış veya zayıf bağlam formuyla
 * fonemleştirdiği İngilizce kelimeler için doğrulanmış öğretmen telaffuzları.
 *
 * Örneğin "ow" kelimesini eSpeak "/oʊ/" ("oh") olarak çıkarır; oysa İngilizce'de
 * acı ünlemi "ow" ("cow"/"now" ile uyaklı) baskılı "/ˈaːʊ/" şeklinde okunur.
 */
const STANDALONE_ENGLISH_PHONEME_OVERRIDES: Record<
  string,
  (lang: TtsSpeechLang) => readonly string[]
> = {
  ow: () => ["ˈ", "a", "ː", "ʊ", "."],
  the: () => ["ð", "ˈ", "i", "ː", "."],
  "'re": (lang) =>
    lang === "en-GB" ? ["ˈ", "ɑ", "ː", "."] : ["ˈ", "ɑ", "ː", "ɹ", "."],
  "'m": () => ["ˈ", "æ", "m", "."],
  "'s": () => ["ˈ", "ɪ", "z", "."],
};

function stripEdgeQuotesAndPunct(token: string): string {
  return token
    .replace(/^[\s"'“”‘’()[\]{}]+|[\s"'“”‘’()[\]{}.,!?;:…]+$/g, "")
    .trim();
}

/**
 * Metni öğretim bağlamına göre sınıflandırır: çok kısa tek kelime ("ow", "at", "go"),
 * tek kelime ("abound"), kısa kalıp ("let out") veya tam cümle.
 */
export function classifyUtterance(rawText: string): UtteranceKind {
  const clean = rawText.replace(/\s+/g, " ").trim();
  if (!clean) return "word";

  const tokens = clean.split(" ").filter(Boolean);
  if (
    tokens.length >= 4 ||
    TERMINAL_PUNCT_RE.test(clean) ||
    SENTENCE_INTERNAL_PUNCT_RE.test(clean)
  ) {
    return "sentence";
  }

  if (tokens.length >= 2) {
    return "short-phrase";
  }

  const core = stripEdgeQuotesAndPunct(tokens[0]);
  const letters = core.replace(/[^a-zA-ZçğıöşüÇĞİÖŞÜ]/g, "");
  if (letters.length > 0 && letters.length <= 3) {
    return "ultra-short-word";
  }
  return "word";
}

/**
 * eSpeak fonemleştiricisine gidecek metni hazırlar: tekil kelime ve kısa
 * kalıplarda düşen öğretmen entonasyonu için gerekiyorsa nokta ekler.
 */
export function prepareTextForPhonemizer(
  rawText: string,
  utteranceKind: UtteranceKind
): string {
  const clean = rawText.replace(/\s+/g, " ").trim();
  if (!clean) return "";
  if (utteranceKind === "sentence") {
    return clean;
  }
  if (TERMINAL_PUNCT_RE.test(clean)) {
    return clean;
  }
  return `${clean}.`;
}

/**
 * Tek başına okunan İngilizce kelimelerde:
 * 1) eSpeak'in yanlış okuduğu özel kelimeleri ("ow" -> /ˈaːʊ/, "the" -> /ðˈiː/ vb.) düzeltir.
 * 2) Vurgusuz bırakılmış edat/zamir/yardımcı fiillere ("at", "of", "he", "for", "was"...)
 *    birincil sözlük vurgusu ("ˈ") kazandırır ki yutulmuş milisaniyelik ses çıkmasın.
 * 3) Tekil kelime/kısa kalıp sonuna düşen entonasyon noktası (".") ekler.
 */
export function refinePhonemesForTeaching(
  rawText: string,
  lang: TtsSpeechLang,
  rawPhonemes: readonly string[],
  utteranceKind: UtteranceKind
): string[] {
  const clean = rawText.replace(/\s+/g, " ").trim();

  if (
    lang !== "tr-TR" &&
    (utteranceKind === "ultra-short-word" || utteranceKind === "word")
  ) {
    const lookupKey = clean
      .replace(/^[“”"()[\]{}]+|[“”"()[\]{}.,!?;:…]+$/g, "")
      .replace(/’/g, "'")
      .toLowerCase();
    const override = STANDALONE_ENGLISH_PHONEME_OVERRIDES[lookupKey];
    if (override) {
      return [...override(lang)];
    }
  }

  const result = [...rawPhonemes];

  // Tek başına okunan İngilizce kelimede birincil vurgu (ˈ) hiç yoksa ekle.
  if (
    lang !== "tr-TR" &&
    (utteranceKind === "ultra-short-word" || utteranceKind === "word") &&
    !result.includes("ˈ")
  ) {
    const secondaryIdx = result.indexOf("ˌ");
    if (secondaryIdx !== -1) {
      result[secondaryIdx] = "ˈ";
    } else {
      const firstVowelIdx = result.findIndex((p) => VOWEL_PHONEMES.has(p));
      if (firstVowelIdx !== -1) {
        result.splice(firstVowelIdx, 0, "ˈ");
      }
    }
  }

  // Tekil kelime veya kısa kalıpta son düşüş entonasyonu (".") yoksa ekle.
  if (utteranceKind !== "sentence" && result.length > 0) {
    const last = result[result.length - 1];
    if (last !== "." && last !== "!" && last !== "?") {
      result.push(".");
    }
  }

  return result;
}

/**
 * Fonem dizisini Piper VITS modelinin phoneme_id_map sözlüğüyle BOS/PAD/EOS
 * çerçeveli int64 indeks dizisine dönüştürür.
 */
export function encodePhonemesToIds(
  phonemes: readonly string[],
  phonemeIdMap: Readonly<Record<string, readonly number[]>>
): number[] {
  const bos = phonemeIdMap["^"] ?? [1];
  const pad = phonemeIdMap["_"] ?? [0];
  const eos = phonemeIdMap["$"] ?? [2];

  const ids: number[] = [...bos, ...pad];
  for (const symbol of phonemes) {
    const mapped = phonemeIdMap[symbol];
    if (!mapped || mapped.length === 0) {
      continue;
    }
    ids.push(...mapped, ...pad);
  }
  ids.push(...eos);
  return ids;
}

/**
 * VITS sinir ağının kendi süre (length_scale) ve telaffuz kararlılığı (noise_w)
 * ölçeklerini hesaplar. Böylece:
 * - Kısa kelimeler ("ow", "at", "go") hızlıca yutulmaz, öğretmen gibi tane tane okunur.
 * - Yavaş telaffuz (2. tıklama) tarayıcı zaman-germe bozulması olmadan doğrudan
 *   yapay zekâ modelinin içinden doğal olarak üretilir.
 */
export function planVitsScales(input: VitsScalePlanInput): VitsScalePlan {
  const baseLength =
    Number.isFinite(input.baseLengthScale) && input.baseLengthScale > 0
      ? input.baseLengthScale
      : 1;
  const baseNoise =
    Number.isFinite(input.baseNoiseScale) && input.baseNoiseScale > 0
      ? input.baseNoiseScale
      : 0.667;
  const baseNoiseW =
    Number.isFinite(input.baseNoiseW) && input.baseNoiseW > 0
      ? input.baseNoiseW
      : 0.8;

  const isTurkish = input.lang === "tr-TR";
  const effectiveKind: UtteranceKind =
    input.utteranceKind === "word" && input.phonemeCount <= 4
      ? "ultra-short-word"
      : input.utteranceKind;

  let citationBoost = 1;
  if (effectiveKind === "ultra-short-word") {
    citationBoost = isTurkish ? 1.22 : 1.44;
  } else if (effectiveKind === "word") {
    citationBoost = isTurkish ? 1.08 : 1.16;
  } else if (effectiveKind === "short-phrase") {
    citationBoost = isTurkish ? 1.05 : 1.1;
  }

  const clampedRate = Math.max(0.55, Math.min(1.35, input.requestedRate || 1));
  // İstenen hız 1.0'dan düşükse (ör. yavaş 0.68× veya dinleme 0.75×), modelin
  // kendi süre ölçeğini yumuşak biçimde artır; doğal üst sınırı aşma.
  let rateScale = 1;
  if (clampedRate < 0.99) {
    const slowness = (1 - clampedRate) / 0.32; // 0.68 -> 1.0, 0.75 -> 0.78
    const extraStep =
      effectiveKind === "ultra-short-word"
        ? 0.42
        : effectiveKind === "word"
          ? 0.42
          : effectiveKind === "short-phrase"
            ? 0.4
            : 0.4;
    rateScale = 1 + slowness * extraStep;
  } else if (clampedRate > 1.01) {
    rateScale = 1 / clampedRate;
  }

  const maxLengthScale =
    effectiveKind === "ultra-short-word" ? 1.94 : 1.72;
  const lengthScale = Math.round(
    Math.max(0.75, Math.min(maxLengthScale, baseLength * citationBoost * rateScale)) *
      100
  ) / 100;

  // Tekil kelimelerde süre varyansını hafifçe daraltarak daha kararlı ve net
  // öğretmen tonu elde et.
  const noiseW =
    effectiveKind === "ultra-short-word" || effectiveKind === "word"
      ? Math.round(baseNoiseW * 0.85 * 1000) / 1000
      : baseNoiseW;

  return {
    noiseScale: baseNoise,
    lengthScale,
    noiseW,
  };
}

/**
 * Cihaz Sesi (Web Speech API) kullanıldığında da kısa kelimelerin milisaniyede
 * kesilmesini önler; örneğin "ow" için ünlem vurgulu "Ow!" ve dengeli hız üretir.
 */
export function prepareBrowserSpeech(
  rawText: string,
  lang: TtsSpeechLang,
  requestedRate: number
): BrowserSpeechPlan {
  const clean = rawText.replace(/\s+/g, " ").trim();
  const utteranceKind = classifyUtterance(clean);
  const clampedRate = Math.max(0.5, Math.min(1.5, requestedRate || 1));

  if (lang === "tr-TR" || utteranceKind === "sentence") {
    return { text: clean, rate: clampedRate, utteranceKind };
  }

  const lowerCore = stripEdgeQuotesAndPunct(clean).toLowerCase();

  let preparedText = clean;
  if (lowerCore === "ow") {
    preparedText = "Ow!";
  } else if (!TERMINAL_PUNCT_RE.test(clean)) {
    preparedText = `${clean}.`;
  }

  let effectiveRate = clampedRate;
  if (utteranceKind === "ultra-short-word") {
    effectiveRate = clampedRate < 0.8 ? 0.58 : Math.min(clampedRate, 0.82);
  } else if (utteranceKind === "word") {
    effectiveRate = clampedRate < 0.8 ? 0.64 : Math.min(clampedRate, 0.92);
  }

  return {
    text: preparedText,
    rate: Math.round(effectiveRate * 100) / 100,
    utteranceKind,
  };
}

function encodeMonoInt16Wav(
  samples: Float32Array,
  sampleRate: number
): ArrayBuffer {
  const headerLength = 44;
  const dataBytes = samples.length * 2;
  const buffer = new ArrayBuffer(headerLength + dataBytes);
  const view = new DataView(buffer);

  // "RIFF"
  view.setUint32(0, 0x46464952, true);
  view.setUint32(4, buffer.byteLength - 8, true);
  // "WAVE"
  view.setUint32(8, 0x45564157, true);
  // "fmt "
  view.setUint32(12, 0x20746d66, true);
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true); // PCM
  view.setUint16(22, 1, true); // Mono
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  // "data"
  view.setUint32(36, 0x61746164, true);
  view.setUint32(40, dataBytes, true);

  let offset = headerLength;
  for (let i = 0; i < samples.length; i += 1) {
    const v = samples[i];
    const clamped = v >= 1 ? 1 : v <= -1 ? -1 : v;
    const int16 =
      clamped < 0 ? Math.round(clamped * 32768) : Math.round(clamped * 32767);
    view.setInt16(offset, int16, true);
    offset += 2;
  }

  return buffer;
}

/**
 * Sinir ağından çıkan ham Float32 PCM verisini stüdyo kalitesinde işler:
 * 1) Aşırı başlangıç/bitiş ölü sessizliğini temizler,
 * 2) Kısa kelimelerin dolgun ve net duyulması için yumuşak RMS normalizasyonu
 *    ve tanh yumuşak sınırlayıcı (soft-limiter) uygular,
 * 3) Tıklama önleyici yumuşak giriş/çıkış (fade-in/out) ekler,
 * 4) Hoparlör/Bluetooth/tarayıcı açılış gecikmesinin ilk heceyi yutmaması için
 *    başa 95 ms ve sona 175 ms temiz sessizlik yastığı ekler.
 */
export function masterPcmToWav(
  rawPcm: Float32Array,
  sampleRate: number,
  options: AudioMasterOptions = {}
): AudioMasterResult {
  const safeRate = Math.max(8000, Math.round(sampleRate || 22050));
  const leadSilenceMs = options.leadSilenceMs ?? 95;
  const tailSilenceMs = options.tailSilenceMs ?? 175;
  const targetRms = options.targetRms ?? 0.19;
  const maxGain = options.maxGain ?? 2.6;

  // 1) Etkin ses bölgesini bul (-44 dBFS eşiği)
  const silenceThreshold = 0.006;
  let firstActive = -1;
  let lastActive = -1;
  for (let i = 0; i < rawPcm.length; i += 1) {
    if (Math.abs(rawPcm[i]) >= silenceThreshold) {
      if (firstActive === -1) firstActive = i;
      lastActive = i;
    }
  }

  const preKeepSamples = Math.round((15 / 1000) * safeRate);
  const postKeepSamples = Math.round((30 / 1000) * safeRate);
  const trimStart =
    firstActive === -1 ? 0 : Math.max(0, firstActive - preKeepSamples);
  const trimEnd =
    lastActive === -1
      ? rawPcm.length
      : Math.min(rawPcm.length, lastActive + 1 + postKeepSamples);

  const voicedLen = Math.max(0, trimEnd - trimStart);

  // 2) Etkin RMS ses yüksekliğini hesapla
  let sumSq = 0;
  let activeCount = 0;
  for (let i = trimStart; i < trimEnd; i += 1) {
    const s = rawPcm[i];
    if (Math.abs(s) >= silenceThreshold) {
      sumSq += s * s;
      activeCount += 1;
    }
  }
  const rms = activeCount > 0 ? Math.sqrt(sumSq / activeCount) : 0;
  const appliedGain =
    rms > 0.002
      ? Math.max(0.75, Math.min(maxGain, targetRms / rms))
      : 1;

  // 3) Baş/son sessizlik yastığı + yumuşak sınırlayıcı + fade
  const leadSamples = Math.round((leadSilenceMs / 1000) * safeRate);
  const tailSamples = Math.round((tailSilenceMs / 1000) * safeRate);
  const output = new Float32Array(leadSamples + voicedLen + tailSamples);

  const fadeInSamples = Math.min(
    Math.round((4 / 1000) * safeRate),
    Math.floor(voicedLen / 4)
  );
  const fadeOutSamples = Math.min(
    Math.round((14 / 1000) * safeRate),
    Math.floor(voicedLen / 3)
  );

  let peakAfter = 0;
  const knee = 0.84;
  const headroom = 0.95 - knee;

  for (let i = 0; i < voicedLen; i += 1) {
    let v = rawPcm[trimStart + i] * appliedGain;

    // Yumuşak tanh sınırlayıcı (dijital kırpma olmadan dolgun ses)
    const absV = Math.abs(v);
    if (absV > knee) {
      const shaped = knee + headroom * Math.tanh((absV - knee) / headroom);
      v = v < 0 ? -shaped : shaped;
    }

    // Tıklama önleyici yumuşak giriş/çıkış
    if (fadeInSamples > 0 && i < fadeInSamples) {
      v *= i / fadeInSamples;
    }
    const distFromEnd = voicedLen - 1 - i;
    if (fadeOutSamples > 0 && distFromEnd < fadeOutSamples) {
      v *= distFromEnd / fadeOutSamples;
    }

    const finalAbs = Math.abs(v);
    if (finalAbs > peakAfter) {
      peakAfter = finalAbs;
    }
    output[leadSamples + i] = v;
  }

  const wavBuffer = encodeMonoInt16Wav(output, safeRate);
  return {
    wavBuffer,
    totalDurationMs: Math.round((output.length / safeRate) * 1000),
    voicedDurationMs: Math.round((voicedLen / safeRate) * 1000),
    leadSilenceMs,
    tailSilenceMs,
    appliedGain: Math.round(appliedGain * 100) / 100,
    peakAfter: Math.round(peakAfter * 1000) / 1000,
  };
}
