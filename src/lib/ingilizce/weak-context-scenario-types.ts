export type WeakContextCategoryId =
  | "social-life"
  | "transport-city"
  | "food-dining"
  | "banking-housing"
  | "shopping-services"
  | "news-world"
  | "work-career"
  | "health-emergency"
  | "campus-bureaucracy"
  | "us-places-nature"
  | "culture-digital"
  | "life-stories";

export type WeakContextScenarioRegister =
  | "spoken"
  | "narrative"
  | "news"
  | "professional";

export type WeakContextTopicId = string;

export type WeakContextTopicFilter = "auto" | `cat:${WeakContextCategoryId}` | string;

export type WeakContextPassageLength = "mix" | "1-4" | "1-2" | "3-4" | "5-6";

export interface WeakContextCategory {
  id: WeakContextCategoryId;
  titleTr: string;
  shortLabelTr: string;
  titleEn: string;
}

export interface WeakContextBilingualLine {
  en: string;
  tr: string;
}

export interface WeakContextLeadIn {
  enPrefix: string;
  trPrefix: string;
}

export interface WeakContextThemeProfile {
  id: WeakContextTopicId;
  categoryId: WeakContextCategoryId;
  titleTr: string;
  titleEn: string;
  shortLabelTr: string;
  register: WeakContextScenarioRegister;
  keywords: readonly string[];
  /** 3–6 cümleli yazılarda sahneyi gerçekçi ve doğal B1–C1 US English ile kuran açılışlar */
  openers: readonly WeakContextBilingualLine[];
  /** Uzun yazılarda senaryoyu derinleştiren orta anlatı/olay cümleleri */
  storyBeats: readonly WeakContextBilingualLine[];
  /** Mevcut yan cümleyi senaryonun içine akıcı biçimde yerleştiren güvenli giriş öbekleri */
  leadIns: readonly WeakContextLeadIn[];
  /** Yazıya gerçekçi ve doyurucu bir son veren kapanış cümleleri */
  closings: readonly WeakContextBilingualLine[];
}

export interface PassageTransition {
  id: string;
  enPrefix: string;
  trPrefix: string;
  lowercaseClause: boolean;
  position: "mid" | "final" | "any";
  connectorId?: string;
}

export const WEAK_CONTEXT_CATEGORIES: readonly WeakContextCategory[] = [
  {
    id: "social-life",
    titleTr: "Tanışma, Sohbet ve Sosyal Hayat",
    shortLabelTr: "Tanışma",
    titleEn: "Social Life & Conversations",
  },
  {
    id: "transport-city",
    titleTr: "Ulaşım, Şehir İçi ve Yolculuk",
    shortLabelTr: "Ulaşım",
    titleEn: "Transit & City Travel",
  },
  {
    id: "food-dining",
    titleTr: "Yeme-İçme, Kafe ve Sipariş",
    shortLabelTr: "Yeme-İçme",
    titleEn: "Food, Coffee & Ordering",
  },
  {
    id: "banking-housing",
    titleTr: "Bankacılık, Finans ve Ev İşleri",
    shortLabelTr: "Banka & Ev",
    titleEn: "Banking, Finance & Housing",
  },
  {
    id: "shopping-services",
    titleTr: "Alışveriş, Hizmetler ve Günlük İşler",
    shortLabelTr: "Alışveriş",
    titleEn: "Shopping & Everyday Errands",
  },
  {
    id: "news-world",
    titleTr: "Haberler, Dünya ve Güncel Olaylar",
    shortLabelTr: "Haberler",
    titleEn: "News & Current Affairs",
  },
  {
    id: "work-career",
    titleTr: "İş Hayatı, Kariyer ve Kurumsal İletişim",
    shortLabelTr: "İş & Kariyer",
    titleEn: "Work & Career",
  },
  {
    id: "health-emergency",
    titleTr: "Sağlık, Spor ve Acil Durumlar",
    shortLabelTr: "Sağlık",
    titleEn: "Health, Fitness & Emergencies",
  },
  {
    id: "campus-bureaucracy",
    titleTr: "Resmi İşler, Kampüs ve Eğitim",
    shortLabelTr: "Kampüs & Resmi",
    titleEn: "Campus & Bureaucracy",
  },
  {
    id: "us-places-nature",
    titleTr: "Amerikan Şehirleri, Doğa ve Gezi",
    shortLabelTr: "ABD & Doğa",
    titleEn: "US Cities, Travel & Nature",
  },
  {
    id: "culture-digital",
    titleTr: "Kültür, Medya, Sanat ve Dijital Yaşam",
    shortLabelTr: "Kültür & Medya",
    titleEn: "Culture, Media & Digital Life",
  },
  {
    id: "life-stories",
    titleTr: "Hayat Kararları, İkilemler ve Anlatılar",
    shortLabelTr: "Hayat",
    titleEn: "Life Decisions & Stories",
  },
];

export const WEAK_CONTEXT_CATEGORY_BY_ID: Readonly<
  Record<WeakContextCategoryId, WeakContextCategory>
> = Object.fromEntries(
  WEAK_CONTEXT_CATEGORIES.map((c) => [c.id, c])
) as unknown as Record<WeakContextCategoryId, WeakContextCategory>;

/**
 * Bir yazının içindeki ardışık cümleleri doğal, tekrarsız akışla bağlayan geçiş öbekleri.
 */
export const PASSAGE_TRANSITIONS: readonly PassageTransition[] = [
  {
    id: "tr-however",
    enPrefix: "However, ",
    trPrefix: "Ancak ",
    lowercaseClause: true,
    position: "any",
    connectorId: "however",
  },
  {
    id: "tr-meanwhile",
    enPrefix: "Meanwhile, ",
    trPrefix: "Bu sırada ",
    lowercaseClause: true,
    position: "mid",
    connectorId: "meanwhile",
  },
  {
    id: "tr-moreover",
    enPrefix: "Moreover, ",
    trPrefix: "Üstelik ",
    lowercaseClause: true,
    position: "mid",
    connectorId: "moreover",
  },
  {
    id: "tr-furthermore",
    enPrefix: "Furthermore, ",
    trPrefix: "Dahası ",
    lowercaseClause: true,
    position: "mid",
    connectorId: "furthermore",
  },
  {
    id: "tr-on-the-other-hand",
    enPrefix: "On the other hand, ",
    trPrefix: "Öte yandan ",
    lowercaseClause: true,
    position: "any",
    connectorId: "on-the-other-hand",
  },
  {
    id: "tr-nevertheless",
    enPrefix: "Nevertheless, ",
    trPrefix: "Yine de ",
    lowercaseClause: true,
    position: "final",
    connectorId: "nevertheless",
  },
  {
    id: "tr-nonetheless",
    enPrefix: "Nonetheless, ",
    trPrefix: "Her şeye rağmen ",
    lowercaseClause: true,
    position: "final",
    connectorId: "nonetheless",
  },
  {
    id: "tr-as-a-result",
    enPrefix: "As a result, ",
    trPrefix: "Sonuç olarak ",
    lowercaseClause: true,
    position: "final",
    connectorId: "as-a-result",
  },
  {
    id: "tr-consequently",
    enPrefix: "Consequently, ",
    trPrefix: "Bunun sonucunda ",
    lowercaseClause: true,
    position: "final",
    connectorId: "consequently",
  },
  {
    id: "tr-therefore",
    enPrefix: "Therefore, ",
    trPrefix: "Bu nedenle ",
    lowercaseClause: true,
    position: "final",
    connectorId: "therefore",
  },
  {
    id: "tr-at-the-same-time",
    enPrefix: "At the same time, ",
    trPrefix: "Aynı zamanda ",
    lowercaseClause: true,
    position: "mid",
  },
  {
    id: "tr-before-long",
    enPrefix: "Before long, ",
    trPrefix: "Çok geçmeden ",
    lowercaseClause: true,
    position: "mid",
  },
  {
    id: "tr-in-addition",
    enPrefix: "In addition, ",
    trPrefix: "Buna ek olarak ",
    lowercaseClause: true,
    position: "mid",
  },
  {
    id: "tr-still",
    enPrefix: "Still, ",
    trPrefix: "Yine de ",
    lowercaseClause: true,
    position: "final",
  },
  {
    id: "tr-even-so",
    enPrefix: "Even so, ",
    trPrefix: "Buna rağmen ",
    lowercaseClause: true,
    position: "final",
  },
  {
    id: "tr-beyond-that",
    enPrefix: "Beyond that, ",
    trPrefix: "Bunun ötesinde ",
    lowercaseClause: true,
    position: "mid",
  },
];

const LEADING_PREPOSITION_FRAME_RE =
  /^(?:in|on|at|during|across|along|under|over|near|behind|inside|outside|before|after|since|until|by|throughout|among|between|within|for|with|according to|as|while|when|whenever|once|halfway|pulling|stepping|standing|sitting|waiting|looking|walking)\b/i;

/**
 * Bir İngilizce yan cümle zaten yer/zaman/bağlam öbeğiyle başlıyorsa
 * üstüne ikinci bir senaryo girişi eklenmesini engeller.
 */
export function hasLeadingFramePhrase(sentence: string): boolean {
  return LEADING_PREPOSITION_FRAME_RE.test(sentence.trim());
}
