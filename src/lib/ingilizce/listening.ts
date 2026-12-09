import type {
  CardDirection,
  LexiconItem,
  ListeningPauseSec,
} from "./types";

export type ListeningStep =
  | { type: "speak"; text: string; phase: "word" | "example" }
  | { type: "wait"; ms: number; phase: "think" | "reveal" | "gap" }
  | { type: "reveal" };

export interface ListeningPlanOptions {
  direction: CardDirection;
  revealImmediate: boolean;
  pauseSec: ListeningPauseSec;
  speakExample: boolean;
}

/**
 * Eller serbest dinleme modu için tek bir kartın adım dizisini saf olarak üretir.
 * - EN → TR: kelimeyi oku → bekle (varsayılan 2 sn) → anlamı aç → varsa örneği oku → kısa bekleme
 * - TR → EN: Türkçe ön yüzü gösterip bekle (spoiler yok) → İngilizceyi aç → kelimeyi oku → varsa örneği oku → kısa bekleme
 * - revealImmediate açıksa: kelimeyi oku → varsa örneği oku → bekle
 */
export function buildListeningPlan(
  item: Pick<LexiconItem, "w" | "ex">,
  opts: ListeningPlanOptions
): ListeningStep[] {
  const thinkMs = opts.pauseSec * 1000;
  const exampleText = opts.speakExample ? item.ex?.trim() ?? "" : "";
  const steps: ListeningStep[] = [];

  if (opts.revealImmediate) {
    steps.push({ type: "speak", text: item.w, phase: "word" });
    if (exampleText) {
      steps.push({ type: "wait", ms: 550, phase: "gap" });
      steps.push({ type: "speak", text: exampleText, phase: "example" });
    }
    steps.push({ type: "wait", ms: thinkMs, phase: "reveal" });
    return steps;
  }

  if (opts.direction === "tr-en") {
    // Önce Türkçe yüz görünürken düşünme payı (İngilizce ses spoiler'ı yok)
    steps.push({ type: "wait", ms: thinkMs, phase: "think" });
    steps.push({ type: "reveal" });
    steps.push({ type: "speak", text: item.w, phase: "word" });
    if (exampleText) {
      steps.push({ type: "wait", ms: 500, phase: "gap" });
      steps.push({ type: "speak", text: exampleText, phase: "example" });
    }
    steps.push({ type: "wait", ms: 1600, phase: "reveal" });
    return steps;
  }

  // EN → TR (varsayılan): kelimeyi oku → bekle → anlamı/örneği göster → varsa örneği oku → geç
  steps.push({ type: "speak", text: item.w, phase: "word" });
  steps.push({ type: "wait", ms: thinkMs, phase: "think" });
  steps.push({ type: "reveal" });
  if (exampleText) {
    steps.push({ type: "wait", ms: 350, phase: "gap" });
    steps.push({ type: "speak", text: exampleText, phase: "example" });
    steps.push({ type: "wait", ms: 1600, phase: "reveal" });
  } else {
    steps.push({ type: "wait", ms: 2000, phase: "reveal" });
  }

  return steps;
}

/**
 * Web Speech API desteklenmiyorsa veya ses motoru sessiz düşerse
 * kartın takılı kalmaması için tahmini okuma süresini (ms) hesaplar.
 */
export function estimateSpeechDurationMs(text: string, rate: number): number {
  const safeRate = Math.min(2, Math.max(0.5, rate || 1));
  const wordCount = text
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  const rawMs = Math.round(((Math.max(1, wordCount) / 2.6) * 1000) / safeRate);
  return Math.min(3600, Math.max(900, rawMs));
}

/**
 * Bazı mobil tarayıcılarda `utterance.onend` tetiklenmezse
 * otomatik oynatmanın donmaması için üst zaman aşımı süresi (ms).
 */
export function getSpeechSafetyTimeoutMs(text: string, rate: number): number {
  const est = estimateSpeechDurationMs(text, rate);
  return Math.min(14000, Math.max(4500, est * 3));
}
