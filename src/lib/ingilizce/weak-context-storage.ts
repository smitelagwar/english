import {
  normalizeWeakContextTopicFilter,
  type WeakContextOrderMode,
  type WeakContextPassageLength,
  type WeakContextScope,
  type WeakContextSentencesPerWord,
  type WeakContextStudyMode,
  type WeakContextTargetDensity,
  type WeakContextTopicFilter,
} from "./weak-context-engine";
import { LEXICON_TRACKS } from "./types";

const STORAGE_KEY = "ingilizce-weak-context-v1";

export interface WeakContextProgressSnapshot {
  passageLength: WeakContextPassageLength;
  topicFilter: WeakContextTopicFilter;
  targetDensity: WeakContextTargetDensity;
  allowComposedSentences: boolean;
  sentencesPerWord: WeakContextSentencesPerWord;
  orderMode: WeakContextOrderMode;
  studyMode: WeakContextStudyMode;
  preferConnectors: boolean;
  /** Geriye dönük uyumluluk için tutulur */
  strictSingleUnknown: boolean;
  lastScope: WeakContextScope;
  practicedSentenceCount: number;
  completedSessions: number;
  masteredFromContextCount: number;
  updatedAt: number;
}

export function createEmptyWeakContextProgress(): WeakContextProgressSnapshot {
  return {
    passageLength: "mix",
    topicFilter: "auto",
    targetDensity: "mix",
    allowComposedSentences: true,
    sentencesPerWord: 3,
    orderMode: "interleaved",
    studyMode: "read",
    preferConnectors: true,
    strictSingleUnknown: false,
    lastScope: "ALL",
    practicedSentenceCount: 0,
    completedSessions: 0,
    masteredFromContextCount: 0,
    updatedAt: 0,
  };
}

function isValidScope(val: unknown): val is WeakContextScope {
  if (val === "ALL") return true;
  return (
    typeof val === "string" &&
    (LEXICON_TRACKS as readonly string[]).includes(val)
  );
}

function isValidDensity(val: unknown): val is WeakContextTargetDensity {
  return val === "mix" || val === 2 || val === 3 || val === 4 || val === 5;
}

function isValidPassageLength(val: unknown): val is WeakContextPassageLength {
  return (
    val === "mix" ||
    val === "1-4" ||
    val === "1-2" ||
    val === "3-4" ||
    val === "5-6"
  );
}

function normalizeSnapshot(raw: unknown): WeakContextProgressSnapshot {
  const base = createEmptyWeakContextProgress();
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return base;
  const r = raw as Record<string, unknown>;
  return {
    passageLength: isValidPassageLength(r.passageLength)
      ? r.passageLength
      : "mix",
    topicFilter: normalizeWeakContextTopicFilter(r.topicFilter),
    targetDensity: isValidDensity(r.targetDensity) ? r.targetDensity : "mix",
    allowComposedSentences:
      typeof r.allowComposedSentences === "boolean"
        ? r.allowComposedSentences
        : true,
    sentencesPerWord:
      r.sentencesPerWord === 2 || r.sentencesPerWord === 4
        ? r.sentencesPerWord
        : 3,
    orderMode: r.orderMode === "focused" ? "focused" : "interleaved",
    studyMode: r.studyMode === "cloze" ? "cloze" : "read",
    preferConnectors:
      typeof r.preferConnectors === "boolean" ? r.preferConnectors : true,
    strictSingleUnknown:
      typeof r.strictSingleUnknown === "boolean"
        ? r.strictSingleUnknown
        : false,
    lastScope: isValidScope(r.lastScope) ? r.lastScope : "ALL",
    practicedSentenceCount:
      typeof r.practicedSentenceCount === "number" &&
      Number.isFinite(r.practicedSentenceCount) &&
      r.practicedSentenceCount >= 0
        ? Math.floor(r.practicedSentenceCount)
        : 0,
    completedSessions:
      typeof r.completedSessions === "number" &&
      Number.isFinite(r.completedSessions) &&
      r.completedSessions >= 0
        ? Math.floor(r.completedSessions)
        : 0,
    masteredFromContextCount:
      typeof r.masteredFromContextCount === "number" &&
      Number.isFinite(r.masteredFromContextCount) &&
      r.masteredFromContextCount >= 0
        ? Math.floor(r.masteredFromContextCount)
        : 0,
    updatedAt:
      typeof r.updatedAt === "number" && Number.isFinite(r.updatedAt)
        ? r.updatedAt
        : 0,
  };
}

const listeners = new Set<() => void>();

function notifyListeners(): void {
  for (const fn of listeners) {
    try {
      fn();
    } catch {
      // yoksay
    }
  }
}

export function subscribeWeakContextProgress(cb: () => void): () => void {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
}

export function loadWeakContextProgress(): WeakContextProgressSnapshot {
  if (typeof window === "undefined") return createEmptyWeakContextProgress();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createEmptyWeakContextProgress();
    return normalizeSnapshot(JSON.parse(raw));
  } catch {
    return createEmptyWeakContextProgress();
  }
}

function saveWeakContextProgress(next: WeakContextProgressSnapshot): void {
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // gizli sekme veya kota sınırında sessizce devam et
    }
  }
  notifyListeners();
}

export function updateWeakContextPreferences(
  patch: Partial<
    Pick<
      WeakContextProgressSnapshot,
      | "passageLength"
      | "topicFilter"
      | "targetDensity"
      | "allowComposedSentences"
      | "sentencesPerWord"
      | "orderMode"
      | "studyMode"
      | "preferConnectors"
      | "strictSingleUnknown"
      | "lastScope"
    >
  >
): WeakContextProgressSnapshot {
  const current = loadWeakContextProgress();
  const next: WeakContextProgressSnapshot = normalizeSnapshot({
    ...current,
    ...patch,
    updatedAt: Date.now(),
  });
  saveWeakContextProgress(next);
  return next;
}

export function recordWeakContextSentencePracticed(): WeakContextProgressSnapshot {
  const current = loadWeakContextProgress();
  const next: WeakContextProgressSnapshot = {
    ...current,
    practicedSentenceCount: current.practicedSentenceCount + 1,
    updatedAt: Date.now(),
  };
  saveWeakContextProgress(next);
  return next;
}

export function recordWeakContextSessionCompleted(): WeakContextProgressSnapshot {
  const current = loadWeakContextProgress();
  const next: WeakContextProgressSnapshot = {
    ...current,
    completedSessions: current.completedSessions + 1,
    updatedAt: Date.now(),
  };
  saveWeakContextProgress(next);
  return next;
}

export function recordWeakContextWordMastered(): WeakContextProgressSnapshot {
  const current = loadWeakContextProgress();
  const next: WeakContextProgressSnapshot = {
    ...current,
    masteredFromContextCount: current.masteredFromContextCount + 1,
    updatedAt: Date.now(),
  };
  saveWeakContextProgress(next);
  return next;
}

export function resetWeakContextProgress(): void {
  if (typeof window !== "undefined") {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // yoksay
    }
  }
  notifyListeners();
}
