import type { AudioQuizStats } from "./audio-quiz";
import { computeGrammarStats, getNextRecommendedUnit } from "./grammar-curriculum";
import {
  countInteractiveLabsProgress,
  type InteractiveLabsProgressSnapshot,
} from "./grammar-interactive-storage";
import { computeLabOverallStats } from "./grammar-lab-srs";
import { GRAMMAR_TOPIC_LABS } from "./grammar-lab-topics";
import type { GrammarLabSnapshot } from "./grammar-lab-types";
import type { GrammarStoreSnapshot } from "./grammar-types";
import {
  computeListeningStats,
  LISTENING_PASSAGES,
  type ListeningComprehensionProgress,
} from "./listening-comprehension";
import type { DeckId } from "./types";

export type HomeFeatureId =
  | "grammar-roadmap"
  | "grammar-studio"
  | "grammar-labs"
  | "listening-comprehension"
  | "audio-quiz"
  | "dictionary";

export type HomeFeatureTone = "neutral" | "teal" | "rose";

export interface HomeFeatureItem {
  id: HomeFeatureId;
  title: string;
  meta: string;
  tone: HomeFeatureTone;
  hasProgress: boolean;
}

export interface HomeHubMetricsInput {
  grammarSnapshot: GrammarStoreSnapshot;
  grammarLabSnapshot: GrammarLabSnapshot;
  interactiveLabsSnapshot: InteractiveLabsProgressSnapshot;
  listeningProgress: ListeningComprehensionProgress;
  audioQuizStats: AudioQuizStats;
  totalLexiconCount: number;
}

const numberFmt = new Intl.NumberFormat("tr-TR");
const STUDIO_MODULE_COUNT = 6 + GRAMMAR_TOPIC_LABS.length;
const INTERACTIVE_LAB_COUNT = 5;

/**
 * Anasayfa hızlı erişim modülleri için tüm canlı yerel verilerden
 * kısa, sıfır gürültülü ve dürüst özet satırları üretir.
 */
export function buildHomeFeatureSummaries(
  input: HomeHubMetricsInput
): HomeFeatureItem[] {
  const grammarStats = computeGrammarStats(input.grammarSnapshot);
  const nextGrammar = getNextRecommendedUnit(input.grammarSnapshot);
  const labStats = computeLabOverallStats(input.grammarLabSnapshot);
  const interactiveCounts = countInteractiveLabsProgress(
    input.interactiveLabsSnapshot
  );
  const listeningStats = computeListeningStats(input.listeningProgress);

  const audioAccuracy =
    input.audioQuizStats.totalAnswered > 0
      ? Math.round(
          (input.audioQuizStats.totalCorrect /
            input.audioQuizStats.totalAnswered) *
            100
        )
      : null;

  const grammarHasProgress =
    grammarStats.completedUnits > 0 || grammarStats.solvedExercises > 0;
  const grammarMeta =
    grammarStats.completedUnits > 0
      ? `${grammarStats.completedUnits}/${grammarStats.totalUnits} ünite · ${nextGrammar.unit.level}`
      : grammarStats.solvedExercises > 0
        ? `${nextGrammar.unit.level} · ${grammarStats.solvedExercises} alıştırma`
        : `A1–C2 · ${grammarStats.totalUnits} ünite`;

  const studioHasDue = labStats.dueSrsCount > 0;
  const studioHasProgress =
    labStats.totalCompleted > 0 || labStats.activeSrsCount > 0;
  const studioMeta = studioHasDue
    ? `${labStats.dueSrsCount} tekrar · ${STUDIO_MODULE_COUNT} modül`
    : labStats.totalCompleted > 0
      ? `${numberFmt.format(labStats.totalCompleted)} alıştırma · SRS`
      : `${STUDIO_MODULE_COUNT} modül · SRS`;

  const labsHasProgress = interactiveCounts.total > 0;
  const labsMeta = labsHasProgress
    ? `${numberFmt.format(interactiveCounts.total)} tamamlandı · ${INTERACTIVE_LAB_COUNT} lab`
    : `${INTERACTIVE_LAB_COUNT} laboratuvar`;

  const listeningHasProgress = listeningStats.masteredCount > 0;
  const listeningMeta = listeningHasProgress
    ? `${listeningStats.masteredCount}/${LISTENING_PASSAGES.length} kavrandı`
    : `${LISTENING_PASSAGES.length} parça · A2–C1`;

  const audioQuizHasProgress = audioAccuracy !== null;
  const audioQuizMeta =
    audioAccuracy !== null
      ? `%${audioAccuracy} doğruluk · Seri ${input.audioQuizStats.bestStreak}`
      : "4 şık · Sesli test";

  return [
    {
      id: "grammar-roadmap",
      title: "Gramer Yolu",
      meta: grammarMeta,
      tone: grammarHasProgress ? "teal" : "neutral",
      hasProgress: grammarHasProgress,
    },
    {
      id: "grammar-studio",
      title: "Ustalık Atölyesi",
      meta: studioMeta,
      tone: studioHasDue ? "rose" : studioHasProgress ? "teal" : "neutral",
      hasProgress: studioHasProgress,
    },
    {
      id: "grammar-labs",
      title: "İnteraktif Lab",
      meta: labsMeta,
      tone: labsHasProgress ? "teal" : "neutral",
      hasProgress: labsHasProgress,
    },
    {
      id: "listening-comprehension",
      title: "Dinle ve Anla",
      meta: listeningMeta,
      tone: listeningHasProgress ? "teal" : "neutral",
      hasProgress: listeningHasProgress,
    },
    {
      id: "audio-quiz",
      title: "Duy ve Seç",
      meta: audioQuizMeta,
      tone: audioQuizHasProgress ? "teal" : "neutral",
      hasProgress: audioQuizHasProgress,
    },
    {
      id: "dictionary",
      title: "Sözlük",
      meta: `${numberFmt.format(Math.max(0, input.totalLexiconCount))} kayıt`,
      tone: "neutral",
      hasProgress: false,
    },
  ];
}

/**
 * Anasayfa deste ızgarasında tek satırda temiz okunan kısa başlıklar.
 */
export function getCompactDeckTitle(id: DeckId): string {
  switch (id) {
    case "A1":
      return "Temel";
    case "A2":
      return "Günlük";
    case "B1":
      return "Orta";
    case "B2":
      return "Orta-İleri";
    case "C1":
      return "İleri";
    case "C2":
      return "Ustalık";
    case "PV":
      return "Phrasal Verbs";
    case "GK":
      return "Gündelik Kalıplar";
    case "ED":
      return "Eşdizimler";
    case "WEAK":
      return "Bilmediklerim";
  }
}
