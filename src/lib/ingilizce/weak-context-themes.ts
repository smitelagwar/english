import {
  PASSAGE_TRANSITIONS,
  WEAK_CONTEXT_CATEGORIES,
  WEAK_CONTEXT_CATEGORY_BY_ID,
  hasLeadingFramePhrase,
  type PassageTransition,
  type WeakContextBilingualLine,
  type WeakContextCategory,
  type WeakContextCategoryId,
  type WeakContextLeadIn,
  type WeakContextPassageLength,
  type WeakContextScenarioRegister,
  type WeakContextThemeProfile,
  type WeakContextTopicFilter,
  type WeakContextTopicId,
} from "./weak-context-scenario-types";
import { WEAK_CONTEXT_SCENARIOS_1 } from "./weak-context-scenarios-1";
import { WEAK_CONTEXT_SCENARIOS_2 } from "./weak-context-scenarios-2";
import { WEAK_CONTEXT_SCENARIOS_3 } from "./weak-context-scenarios-3";
import { WEAK_CONTEXT_SCENARIOS_4 } from "./weak-context-scenarios-4";

export {
  PASSAGE_TRANSITIONS,
  WEAK_CONTEXT_CATEGORIES,
  WEAK_CONTEXT_CATEGORY_BY_ID,
  hasLeadingFramePhrase,
};

export type {
  PassageTransition,
  WeakContextBilingualLine,
  WeakContextCategory,
  WeakContextCategoryId,
  WeakContextLeadIn,
  WeakContextPassageLength,
  WeakContextScenarioRegister,
  WeakContextThemeProfile,
  WeakContextTopicFilter,
  WeakContextTopicId,
};

/**
 * 12 kategori × 9 gerçek hayat senaryosu = 108 özgün Amerikan İngilizcesi (US English)
 * B1–C1 düzeyinde bağlam yazısı senaryosu.
 */
export const WEAK_CONTEXT_THEMES: readonly WeakContextThemeProfile[] = [
  ...WEAK_CONTEXT_SCENARIOS_1,
  ...WEAK_CONTEXT_SCENARIOS_2,
  ...WEAK_CONTEXT_SCENARIOS_3,
  ...WEAK_CONTEXT_SCENARIOS_4,
];

export const WEAK_CONTEXT_SCENARIOS = WEAK_CONTEXT_THEMES;

export const WEAK_CONTEXT_THEME_BY_ID: Readonly<
  Record<WeakContextTopicId, WeakContextThemeProfile>
> = Object.fromEntries(
  WEAK_CONTEXT_THEMES.map((theme) => [theme.id, theme])
) as unknown as Record<WeakContextTopicId, WeakContextThemeProfile>;

export const WEAK_CONTEXT_THEME_KEYWORD_SETS: Readonly<
  Record<WeakContextTopicId, ReadonlySet<string>>
> = Object.fromEntries(
  WEAK_CONTEXT_THEMES.map((theme) => [
    theme.id,
    new Set(theme.keywords.map((kw) => kw.toLowerCase())),
  ])
) as unknown as Record<WeakContextTopicId, ReadonlySet<string>>;

export const WEAK_CONTEXT_SCENARIOS_BY_CATEGORY: Readonly<
  Record<WeakContextCategoryId, readonly WeakContextThemeProfile[]>
> = Object.fromEntries(
  WEAK_CONTEXT_CATEGORIES.map((category) => [
    category.id,
    WEAK_CONTEXT_THEMES.filter((theme) => theme.categoryId === category.id),
  ])
) as unknown as Record<WeakContextCategoryId, readonly WeakContextThemeProfile[]>;

/**
 * Önceki 12 konuluk sürümden kalan kayıtlı topicFilter değerlerini
 * geriye dönük uyumlu biçimde yeni 108 senaryo / 12 kategori sistemine eşler.
 */
export const LEGACY_TOPIC_FILTER_MAP: Readonly<Record<string, WeakContextTopicFilter>> = {
  "new-york": "sc-central-park-day",
  "weather-seasons": "sc-weather-seasons",
  "work-career": "cat:work-career",
  "tech-future": "sc-ai-privacy-news",
  "science-nature": "cat:us-places-nature",
  "society-law": "cat:news-world",
  "health-mind": "cat:health-emergency",
  "travel-places": "cat:transport-city",
  "culture-media": "cat:culture-digital",
  "economy-money": "cat:banking-housing",
  "people-life": "cat:social-life",
  "education-ideas": "cat:campus-bureaucracy",
};

const CATEGORY_ID_SET = new Set<string>(WEAK_CONTEXT_CATEGORIES.map((c) => c.id));

/**
 * Ham topicFilter değerini doğrular ve eski 12 tema ID'lerini şeffafça yükseltir.
 */
export function normalizeWeakContextTopicFilter(raw: unknown): WeakContextTopicFilter {
  if (typeof raw !== "string") return "auto";
  const trimmed = raw.trim();
  if (!trimmed || trimmed === "auto") return "auto";
  if (trimmed in WEAK_CONTEXT_THEME_BY_ID) {
    return trimmed;
  }
  if (trimmed.startsWith("cat:")) {
    const catId = trimmed.slice(4);
    if (CATEGORY_ID_SET.has(catId)) {
      return `cat:${catId as WeakContextCategoryId}`;
    }
  }
  if (trimmed in LEGACY_TOPIC_FILTER_MAP) {
    return LEGACY_TOPIC_FILTER_MAP[trimmed];
  }
  return "auto";
}

/**
 * Aktif topicFilter için aday senaryo havuzunu döndürür.
 * - "auto" -> 108 senaryonun tamamı
 * - "cat:<categoryId>" -> o kategorideki 9 senaryo
 * - "sc-..." -> ilgili tek senaryo
 */
export function getMatchingThemesForFilter(
  filter: WeakContextTopicFilter
): readonly WeakContextThemeProfile[] {
  const normalized = normalizeWeakContextTopicFilter(filter);
  if (normalized === "auto") {
    return WEAK_CONTEXT_THEMES;
  }
  if (normalized.startsWith("cat:")) {
    const catId = normalized.slice(4) as WeakContextCategoryId;
    return WEAK_CONTEXT_SCENARIOS_BY_CATEGORY[catId] ?? WEAK_CONTEXT_THEMES;
  }
  const exact = WEAK_CONTEXT_THEME_BY_ID[normalized];
  return exact ? [exact] : WEAK_CONTEXT_THEMES;
}

/**
 * Seçili filtrenin kullanıcıya gösterilecek kısa Türkçe etiketi.
 */
export function getTopicFilterLabelTr(filter: WeakContextTopicFilter): string {
  const normalized = normalizeWeakContextTopicFilter(filter);
  if (normalized === "auto") return `${WEAK_CONTEXT_THEMES.length} senaryo`;
  if (normalized.startsWith("cat:")) {
    const catId = normalized.slice(4) as WeakContextCategoryId;
    return WEAK_CONTEXT_CATEGORY_BY_ID[catId]?.shortLabelTr ?? `${WEAK_CONTEXT_THEMES.length} senaryo`;
  }
  return WEAK_CONTEXT_THEME_BY_ID[normalized]?.shortLabelTr ?? `${WEAK_CONTEXT_THEMES.length} senaryo`;
}
