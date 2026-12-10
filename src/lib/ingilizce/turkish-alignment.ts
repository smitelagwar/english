import type { SentenceChunkSpan } from "./phrase-chunks";
import type { ImportantWordTone } from "./sentence-tracker";
import { EXTRA_SENSES, SUPPLEMENTAL_GLOSSARY } from "./supplemental-glossary";
import type { LexiconBundle, LexiconItem } from "./types";
import type { WordLookupResult } from "./word-lookup";

export type TurkishAlignmentTone = "target" | ImportantWordTone | "default";

export interface TurkishSentenceToken {
  text: string;
  isWord: boolean;
  /** 0-tabanlı kelime indeksi; noktalama/boşluk için -1 */
  wordIndex: number;
  charStart: number;
  charEnd: number;
  /** Türkçe kurallara uygun küçük harfli biçim */
  normalized: string;
  /** Kesme işareti varsa öncesindeki gövde (örn. "türkiye'de" -> "türkiye") */
  stemBeforeApostrophe: string;
  /** ASCII katlanmış biçim (ç->c, ğ->g, ı->i, ö->o, ş->s, ü->u) */
  folded: string;
}

export interface TurkishAlignmentResult {
  /** Eşleşen Türkçe kelimelerin 0-tabanlı `wordIndex` listesi (artan sırada) */
  matchedWordIndices: number[];
  /** 0..1 arası güven skoru */
  confidence: number;
  /** Eşleşen Türkçe ifade (test ve hata ayıklama için) */
  matchedPhrase?: string;
}

export interface AlignSelectionParams {
  turkish: string;
  result: WordLookupResult;
  bundle: LexiconBundle | null;
  englishSentence?: string;
  wordIndex?: number;
  isHighlighted?: boolean;
  contextItem?: LexiconItem;
  chunk?: SentenceChunkSpan;
}

/**
 * Türkçe I/İ kurallarını bozmadan küçük harfe çevirir.
 */
export function normalizeTurkish(raw: string): string {
  return raw
    .replace(/İ/g, "i")
    .replace(/I/g, "ı")
    .toLowerCase()
    .replace(/['’]/g, "'");
}

/**
 * Türkçe diakritikleri ASCII karşılıklarına katlar (ikincil güvenli karşılaştırma).
 */
export function foldTurkishAscii(raw: string): string {
  return normalizeTurkish(raw)
    .replace(/ç/g, "c")
    .replace(/ğ/g, "g")
    .replace(/ı/g, "i")
    .replace(/ö/g, "o")
    .replace(/ş/g, "s")
    .replace(/ü/g, "u");
}

const TURKISH_TOKEN_RE =
  /([A-Za-zÇĞİÖŞÜçğıöşü0-9]+(?:['’][A-Za-zÇĞİÖŞÜçğıöşü0-9]+)*)/g;

/**
 * Türkçe cümleyi noktalama ve boşlukları koruyarak kelime tokenlarına ayırır.
 */
export function tokenizeTurkishSentence(
  turkish: string
): TurkishSentenceToken[] {
  const tokens: TurkishSentenceToken[] = [];
  let cursor = 0;
  let wordIndex = 0;

  TURKISH_TOKEN_RE.lastIndex = 0;
  let match: RegExpExecArray | null;
  while ((match = TURKISH_TOKEN_RE.exec(turkish)) !== null) {
    if (match.index > cursor) {
      const sep = turkish.slice(cursor, match.index);
      tokens.push({
        text: sep,
        isWord: false,
        wordIndex: -1,
        charStart: cursor,
        charEnd: match.index,
        normalized: sep,
        stemBeforeApostrophe: sep,
        folded: sep,
      });
    }

    const rawWord = match[0];
    const normalized = normalizeTurkish(rawWord);
    const apoIdx = normalized.indexOf("'");
    const stemBeforeApostrophe =
      apoIdx > 0 ? normalized.slice(0, apoIdx) : normalized;

    tokens.push({
      text: rawWord,
      isWord: true,
      wordIndex,
      charStart: match.index,
      charEnd: match.index + rawWord.length,
      normalized,
      stemBeforeApostrophe,
      folded: foldTurkishAscii(stemBeforeApostrophe),
    });

    wordIndex += 1;
    cursor = match.index + rawWord.length;
  }

  if (cursor < turkish.length) {
    const tail = turkish.slice(cursor);
    tokens.push({
      text: tail,
      isWord: false,
      wordIndex: -1,
      charStart: cursor,
      charEnd: turkish.length,
      normalized: tail,
      stemBeforeApostrophe: tail,
      folded: tail,
    });
  }

  return tokens;
}

// ============================================================================
// Türkçe Morfoloji, Kök İndirgeme ve Ek Zinciri Doğrulayıcı
// ============================================================================

const VOICELESS_CONSONANTS = new Set(["f", "s", "t", "k", "ç", "ş", "h", "p"]);
const BACK_VOWELS = new Set(["a", "ı", "o", "u"]);
const FRONT_VOWELS = new Set(["e", "i", "ö", "ü"]);
const ALL_VOWELS = new Set(["a", "e", "ı", "i", "o", "ö", "u", "ü"]);

const TURKISH_VOWEL_DROP_STEMS: Record<string, string> = {
  ağız: "ağz",
  akıl: "akl",
  alın: "aln",
  asır: "asr",
  bağır: "bağr",
  beniz: "benz",
  beyin: "beyn",
  boyun: "boyn",
  burun: "burn",
  devir: "devr",
  emir: "emr",
  fikir: "fikr",
  geniz: "genz",
  göğüs: "göğs",
  gönül: "gönl",
  hüküm: "hükm",
  isim: "ism",
  izin: "izn",
  kabir: "kabr",
  karın: "karn",
  kayıp: "kayb",
  kayıt: "kayd",
  keşif: "keşf",
  kısım: "kısm",
  koyun: "koyn",
  metin: "metn",
  nakit: "nakd",
  nehir: "nehr",
  nesil: "nesl",
  oğul: "oğl",
  omuz: "omz",
  ömür: "ömr",
  resim: "resm",
  sabır: "sabr",
  seyir: "seyr",
  şehir: "şehr",
  şekil: "şekl",
  tavır: "tavr",
  vakit: "vakt",
  zehir: "zehr",
  zihin: "zihn",
  zulüm: "zulm",
};

const SPECIAL_VERB_STEMS: Record<string, readonly string[]> = {
  git: ["gid"],
  et: ["ed"],
  tat: ["tad"],
  güt: ["güd"],
  ye: ["yi"],
  de: ["di"],
  su: ["suy"],
};

const NOMINAL_INFLECTION_CHUNKS: readonly string[] = [
  "leriniz",
  "larınız",
  "lerimiz",
  "larımız",
  "lerden",
  "lardan",
  "lerine",
  "larına",
  "lerini",
  "larını",
  "lerinde",
  "larında",
  "lerinden",
  "larından",
  "lerin",
  "ların",
  "lerde",
  "larda",
  "lere",
  "lara",
  "leri",
  "ları",
  "lerle",
  "larla",
  "siniz",
  "sınız",
  "sunuz",
  "sünüz",
  "imiz",
  "ımız",
  "umuz",
  "ümüz",
  "iniz",
  "ınız",
  "unuz",
  "ünüz",
  "nden",
  "ndan",
  "ymiş",
  "ymış",
  "ymuş",
  "ymüş",
  "yken",
  "ler",
  "lar",
  "miz",
  "mız",
  "muz",
  "müz",
  "niz",
  "nız",
  "nuz",
  "nüz",
  "den",
  "dan",
  "ten",
  "tan",
  "nde",
  "nda",
  "nin",
  "nın",
  "nun",
  "nün",
  "yle",
  "yla",
  "dir",
  "dır",
  "dur",
  "dür",
  "tir",
  "tır",
  "tur",
  "tür",
  "miş",
  "mış",
  "muş",
  "müş",
  "ydi",
  "ydı",
  "ydu",
  "ydü",
  "yse",
  "ysa",
  "yim",
  "yım",
  "yum",
  "yüm",
  "yiz",
  "yız",
  "yuz",
  "yüz",
  "sin",
  "sın",
  "sun",
  "sün",
  "ken",
  "de",
  "da",
  "te",
  "ta",
  "ye",
  "ya",
  "ne",
  "na",
  "ni",
  "nı",
  "nu",
  "nü",
  "yi",
  "yı",
  "yu",
  "yü",
  "si",
  "sı",
  "su",
  "sü",
  "le",
  "la",
  "im",
  "ım",
  "um",
  "üm",
  "in",
  "ın",
  "un",
  "ün",
  "iz",
  "ız",
  "uz",
  "üz",
  "di",
  "dı",
  "du",
  "dü",
  "ti",
  "tı",
  "tu",
  "tü",
  "se",
  "sa",
  "ki",
  "kü",
  "e",
  "a",
  "i",
  "ı",
  "u",
  "ü",
  "m",
  "n",
];

// İsimden isim/sıfat/fiil yapım ekleri (-laş/-leş, -lan/-len, -le/-la dahil!)
const NOMINAL_DERIVATIONAL_CHUNKS: readonly string[] = [
  "laştır",
  "leştir",
  "landir",
  "landır",
  "lendir",
  "laş",
  "leş",
  "lan",
  "len",
  "lik",
  "lık",
  "luk",
  "lük",
  "liğ",
  "lığ",
  "luğ",
  "lüğ",
  "siz",
  "sız",
  "suz",
  "süz",
  "sel",
  "sal",
  "daş",
  "taş",
  "li",
  "lı",
  "lu",
  "lü",
  "ci",
  "cı",
  "cu",
  "cü",
  "çi",
  "çı",
  "çu",
  "çü",
  "ce",
  "ca",
  "çe",
  "ça",
  "le",
  "la",
];

const VERBAL_CHUNKS: readonly string[] = [
  "yebil",
  "yabil",
  "yeceğ",
  "yacağ",
  "yecek",
  "yacak",
  "yerek",
  "yarak",
  "yince",
  "yınca",
  "yunca",
  "yünce",
  "meden",
  "madan",
  "yelim",
  "yalım",
  "yeyim",
  "yayım",
  "ebil",
  "abil",
  "eceğ",
  "acağ",
  "ecek",
  "acak",
  "iyor",
  "ıyor",
  "uyor",
  "üyor",
  "erek",
  "arak",
  "ince",
  "ınca",
  "unca",
  "ünce",
  "meli",
  "malı",
  "elim",
  "alım",
  "eyim",
  "ayım",
  "yeme",
  "yama",
  "yemi",
  "yamı",
  "yor",
  "eme",
  "ama",
  "emi",
  "amı",
  "miş",
  "mış",
  "muş",
  "müş",
  "dik",
  "dık",
  "duk",
  "dük",
  "tik",
  "tık",
  "tuk",
  "tük",
  "diğ",
  "dığ",
  "duğ",
  "düğ",
  "tiğ",
  "tığ",
  "tuğ",
  "tüğ",
  "dir",
  "dır",
  "dur",
  "dür",
  "tir",
  "tır",
  "tur",
  "tür",
  "mez",
  "maz",
  "mek",
  "mak",
  "yen",
  "yan",
  "yip",
  "yıp",
  "yup",
  "yüp",
  "yiş",
  "yış",
  "yuş",
  "yüş",
  "yıcı",
  "yici",
  "yucu",
  "yücü",
  "yıver",
  "yiver",
  "yuver",
  "yüver",
  "ıver",
  "iver",
  "uver",
  "üver",
  "esi",
  "ası",
  "ici",
  "ıcı",
  "ucu",
  "ücü",
  "il",
  "ıl",
  "ul",
  "ül",
  "in",
  "ın",
  "un",
  "ün",
  "iş",
  "ış",
  "uş",
  "üş",
  "ir",
  "ır",
  "ur",
  "ür",
  "er",
  "ar",
  "it",
  "ıt",
  "ut",
  "üt",
  "en",
  "an",
  "ip",
  "ıp",
  "up",
  "üp",
  "me",
  "ma",
  "mi",
  "mı",
  "mu",
  "mü",
  "di",
  "dı",
  "du",
  "dü",
  "ti",
  "tı",
  "tu",
  "tü",
  "se",
  "sa",
  "n",
  "l",
  "ş",
  "t",
  "r",
  "k",
  "z",
];

// Fıstıkçı Şahap: sert ünsüz sonrası gelen t/ç başlangıçlı ekler
const REQUIRES_VOICELESS_FIRST = new Set([
  "te",
  "ta",
  "ten",
  "tan",
  "tir",
  "tır",
  "tur",
  "tür",
  "ti",
  "tı",
  "tu",
  "tü",
  "tik",
  "tık",
  "tuk",
  "tük",
  "tiğ",
  "tığ",
  "tuğ",
  "tüğ",
  "çi",
  "çı",
  "çu",
  "çü",
  "çe",
  "ça",
  "taş",
]);

function lastVowelOf(word: string): string | null {
  for (let i = word.length - 1; i >= 0; i -= 1) {
    const ch = word[i];
    if (ALL_VOWELS.has(ch)) return ch;
  }
  return null;
}

function firstVowelOf(word: string): string | null {
  for (let i = 0; i < word.length; i += 1) {
    const ch = word[i];
    if (ALL_VOWELS.has(ch)) return ch;
  }
  return null;
}

function isVowelHarmonyCompatible(stem: string, suffix: string): boolean {
  const stemV = lastVowelOf(stem);
  const sufV = firstVowelOf(suffix);
  if (!stemV || !sufV) return true;
  if (
    suffix.startsWith("yor") ||
    suffix.startsWith("ken") ||
    suffix.startsWith("ki")
  ) {
    return true;
  }
  if (BACK_VOWELS.has(stemV) && FRONT_VOWELS.has(sufV)) {
    return stem.length >= 4;
  }
  if (FRONT_VOWELS.has(stemV) && BACK_VOWELS.has(sufV)) {
    return false;
  }
  return true;
}

/**
 * Bir Türkçe gövdeden sonra gelen ek zincirinin gerçekten geçerli Türkçe çekim/yapım
 * eklerinden oluşup oluşmadığını doğrular. Böylece "el" -> "elektrik", "ara" -> "araba",
 * "al" -> "altın", "ön" -> "önce" gibi yanlış önek çakışmaları tamamen engellenir.
 */
export function isValidTurkishSuffixChain(
  stem: string,
  remainder: string,
  options: { isVerb: boolean; allowDerivational: boolean }
): boolean {
  if (!remainder) return true;
  if (remainder.length > 16) return false;

  const cleanRem = remainder.startsWith("'") ? remainder.slice(1) : remainder;
  if (!cleanRem) return true;

  const lastChar = stem[stem.length - 1] ?? "";

  if (stem.length <= 3 && !isVowelHarmonyCompatible(stem, cleanRem)) {
    return false;
  }

  // İsimden fiil yapım eki (-laş/-leş/-lan/-len/-le/-la) geldiğinde ardından fiil çekim ekleri de gelebilir
  // (örn. kolay + laştır + ır = kolaylaştırır, hızlı + lan + dı = hızlandı)
  const baseChunks: readonly string[] = options.isVerb
    ? [
        ...VERBAL_CHUNKS,
        ...NOMINAL_INFLECTION_CHUNKS,
        ...(options.allowDerivational ? NOMINAL_DERIVATIONAL_CHUNKS : []),
      ]
    : [
        ...NOMINAL_INFLECTION_CHUNKS,
        ...(options.allowDerivational ? NOMINAL_DERIVATIONAL_CHUNKS : []),
      ];

  const verbalBridgeChunks: readonly string[] = [
    ...VERBAL_CHUNKS,
    ...NOMINAL_INFLECTION_CHUNKS,
  ];

  const memo = new Map<string, boolean>();

  const DERIVATIONAL_SET = new Set(NOMINAL_DERIVATIONAL_CHUNKS);
  const POSSESSIVE_INFLECTION_STOP = new Set([
    "m",
    "n",
    "im",
    "ım",
    "um",
    "üm",
    "in",
    "ın",
    "un",
    "ün",
    "miz",
    "mız",
    "muz",
    "müz",
    "niz",
    "nız",
    "nuz",
    "nüz",
    "imiz",
    "ımız",
    "umuz",
    "ümüz",
    "iniz",
    "ınız",
    "unuz",
    "ünüz",
  ]);

  const dfs = (
    offset: number,
    depth: number,
    prevChar: string,
    isFirst: boolean,
    inVerbMode: boolean,
    prevChunk: string,
    hasPossessive: boolean
  ): boolean => {
    if (offset === cleanRem.length) return true;
    if (depth >= 6) return false;
    const key = `${offset}:${prevChar}:${isFirst ? 1 : 0}:${inVerbMode ? 1 : 0}:${prevChunk === "me" || prevChunk === "ma" ? 1 : 0}:${hasPossessive ? 1 : 0}`;
    const cached = memo.get(key);
    if (cached !== undefined) return cached;

    const prevVoiceless = VOICELESS_CONSONANTS.has(prevChar);
    const activeChunks = inVerbMode ? verbalBridgeChunks : baseChunks;

    for (const chunk of activeChunks) {
      if (!cleanRem.startsWith(chunk, offset)) continue;

      if (chunk.length === 1 && !inVerbMode && depth >= 3) continue;

      // Türkçede iyelik ekinden (-m, -n, -im, -in) sonra sıfat/isim yapım eki (-lı/-li/-lu/-lü/-lik/-sız/-cı) gelmez!
      // Böylece "soru" + "m" + "lu" -> "sorumlu" gibi sahte eşleşmeler kökten engellenir.
      if (hasPossessive && !inVerbMode && DERIVATIONAL_SET.has(chunk)) {
        continue;
      }

      // Kalıplaşmış -mece/-maca isimleri fiil çekimi sanılmasın (çek -> çekmece, bil -> bilmece, bul -> bulmaca)
      if (
        (prevChunk === "me" || prevChunk === "ma") &&
        (chunk === "ce" || chunk === "ca")
      ) {
        continue;
      }

      // Fıstıkçı Şahap kuralı
      if (isFirst && REQUIRES_VOICELESS_FIRST.has(chunk) && !prevVoiceless) {
        continue;
      }

      // Türkçe tek harfli ettirgen -t eki yalnızca çok heceli (4+ harfli) ve ünlü/l/r ile biten fiil köklerine gelir
      if (
        isFirst &&
        chunk === "t" &&
        (stem.length < 4 ||
          (!ALL_VOWELS.has(prevChar) && prevChar !== "l" && prevChar !== "r"))
      ) {
        continue;
      }

      // 2 harfli isim köklerinde rastgele tek ünsüz ek reddi
      if (
        isFirst &&
        stem.length <= 2 &&
        chunk.length === 1 &&
        !inVerbMode &&
        !ALL_VOWELS.has(chunk) &&
        chunk !== "m" &&
        chunk !== "n"
      ) {
        continue;
      }

      // Ünlüyle biten isim kökü sonrası kaynaştırmasız tek ünlü gelmez
      if (
        isFirst &&
        ALL_VOWELS.has(prevChar) &&
        chunk.length === 1 &&
        ALL_VOWELS.has(chunk) &&
        !inVerbMode
      ) {
        continue;
      }

      const nextOffset = offset + chunk.length;
      const nextPrevChar = cleanRem[nextOffset - 1] ?? prevChar;
      const enteredVerb =
        inVerbMode ||
        chunk === "laştır" ||
        chunk === "leştir" ||
        chunk === "landır" ||
        chunk === "lendir" ||
        chunk === "laş" ||
        chunk === "leş" ||
        chunk === "lan" ||
        chunk === "len" ||
        (stem.length >= 4 && (chunk === "le" || chunk === "la"));
      const nextHasPoss =
        hasPossessive || (!inVerbMode && POSSESSIVE_INFLECTION_STOP.has(chunk));

      if (
        dfs(
          nextOffset,
          depth + 1,
          nextPrevChar,
          false,
          enteredVerb,
          chunk,
          nextHasPoss
        )
      ) {
        memo.set(key, true);
        return true;
      }
    }

    memo.set(key, false);
    return false;
  };

  return dfs(0, 0, lastChar, true, options.isVerb, "", false);
}

interface TurkishStemVariant {
  stem: string;
  isVerb: boolean;
  narrowedOnly?: boolean;
  /** Türetilmiş ikincil kök (birincil kökten düşük puanlı) */
  isDerived?: boolean;
}

/**
 * Tek bir Türkçe sözlük kelimesinden olası çekim ve türetme gövdelerini üretir:
 * mastar (-mek/-mak), ettirgen soyma (geciktirmek->gecik), ünsüz yumuşaması,
 * ünlü düşmesi, ünlü daralması, sıfat-fiil soyma (olgunlaşmış->olgunlaş),
 * ters iyelik/yumuşama (ayçiçeği->ayçiçek, işçiliği->işçilik->işçi->iş).
 */
function extractTurkishStemVariants(rawWord: string): TurkishStemVariant[] {
  const word = normalizeTurkish(rawWord).replace(
    /^[^a-zçğıöşü0-9]+|[^a-zçğıöşü0-9]+$/g,
    ""
  );
  if (!word) return [];

  const variants: TurkishStemVariant[] = [];
  const seen = new Set<string>();
  const add = (v: TurkishStemVariant) => {
    if (!v.stem) return;
    const key = `${v.stem}|${v.isVerb ? 1 : 0}|${v.narrowedOnly ? 1 : 0}|${v.isDerived ? 1 : 0}`;
    if (seen.has(key)) return;
    seen.add(key);
    variants.push(v);
  };

  const isInfinitive =
    word.length >= 5 && (word.endsWith("mek") || word.endsWith("mak"));
  const base = isInfinitive ? word.slice(0, -3) : word;

  add({ stem: word, isVerb: false });
  if (isInfinitive && base.length >= 2) {
    add({ stem: base, isVerb: true });

    const specials = SPECIAL_VERB_STEMS[base];
    if (specials) {
      for (const sp of specials) {
        add({ stem: sp, isVerb: true });
      }
    }

    // Ünlü daralması (başla->başlıyor, yenile->yeniliyor, bekle->bekliyor)
    if (base.length >= 3 && (base.endsWith("a") || base.endsWith("e"))) {
      add({
        stem: base.slice(0, -1),
        isVerb: true,
        narrowedOnly: true,
      });
    }

    // Ettirgen fiil kökünü çöz (geciktirmek->gecik, kolaylaştırmak->kolaylaş, değiştirmek->değiş, geliştirmek->geliş)
    for (const caus of ["tir", "tır", "tur", "tür", "dir", "dır", "dur", "dür"]) {
      if (base.endsWith(caus) && base.length - caus.length >= 4) {
        const inner = base.slice(0, -caus.length);
        add({ stem: inner, isVerb: true, isDerived: true });
        break;
      }
    }
    if (
      base.length >= 6 &&
      base.endsWith("t") &&
      (ALL_VOWELS.has(base[base.length - 2]) ||
        base[base.length - 2] === "l" ||
        base[base.length - 2] === "r")
    ) {
      add({ stem: base.slice(0, -1), isVerb: true, isDerived: true });
    }

    // Fiilden isim/sıfat ortak kökü (dengelemek -> denge, hızlanmak -> hız)
    for (const vMaker of ["laş", "leş", "lan", "len", "le", "la"]) {
      if (base.endsWith(vMaker) && base.length - vMaker.length >= 4) {
        add({
          stem: base.slice(0, -vMaker.length),
          isVerb: false,
          isDerived: true,
        });
        break;
      }
    }
  }

  // Ünsüz yumuşaması
  const softenTarget = isInfinitive ? base : word;
  if (softenTarget.length >= 3) {
    if (softenTarget.endsWith("nk")) {
      add({
        stem: `${softenTarget.slice(0, -2)}ng`,
        isVerb: isInfinitive,
      });
    } else if (softenTarget.endsWith("p")) {
      add({
        stem: `${softenTarget.slice(0, -1)}b`,
        isVerb: isInfinitive,
      });
    } else if (softenTarget.endsWith("ç")) {
      add({
        stem: `${softenTarget.slice(0, -1)}c`,
        isVerb: isInfinitive,
      });
    } else if (softenTarget.endsWith("t")) {
      add({
        stem: `${softenTarget.slice(0, -1)}d`,
        isVerb: isInfinitive,
      });
    } else if (softenTarget.endsWith("k") && !isInfinitive) {
      add({
        stem: `${softenTarget.slice(0, -1)}ğ`,
        isVerb: false,
      });
    }
  }

  // Ünlü düşmesi
  const dropped = TURKISH_VOWEL_DROP_STEMS[word];
  if (dropped) {
    add({ stem: dropped, isVerb: false });
  }

  // Sıfat-fiil (-miş/-mış/-muş/-müş, -ici/-ıcı/-ucu/-ücü, edilgen -ilen/-ılan/-ulen/-ülen) ve isim-fiil (-ma/-me)
  if (!isInfinitive && word.length >= 6) {
    for (const part of [
      "ilen",
      "ılan",
      "ulen",
      "ülen",
      "miş",
      "mış",
      "muş",
      "müş",
      "ici",
      "ıcı",
      "ucu",
      "ücü",
    ]) {
      if (word.endsWith(part) && word.length - part.length >= 3) {
        add({ stem: word.slice(0, -part.length), isVerb: true });
        break;
      }
    }
    if (word.endsWith("ma") || word.endsWith("me")) {
      const vnBase = word.slice(0, -2);
      if (vnBase.length >= 4) {
        add({ stem: vnBase, isVerb: true });
        for (const caus of ["tir", "tır", "tur", "tür", "dir", "dır", "dur", "dür"]) {
          if (vnBase.endsWith(caus) && vnBase.length - caus.length >= 4) {
            add({ stem: vnBase.slice(0, -caus.length), isVerb: true, isDerived: true });
            break;
          }
        }
      }
    }
  }

  // Vasıta eki (-le/-la/-yle/-yla: sesle->ses, hızla->hız, suyla->su)
  if (!isInfinitive && word.length >= 5) {
    for (const inst of ["yle", "yla", "le", "la"]) {
      if (word.endsWith(inst) && word.length - inst.length >= 3) {
        add({ stem: word.slice(0, -inst.length), isVerb: false, isDerived: true });
        break;
      }
    }
  }

  // İyelik + hâl eki soyma (altında->alt, arasında->ara, üzerinde->üzer, içinde->iç, yanında->yan, önünde->ön, arkasında->arka, azından->az)
  if (!isInfinitive && word.length >= 5) {
    const locCaseSuffixes = [
      "sından",
      "sinden",
      "sundan",
      "sünden",
      "sında",
      "sinde",
      "sunda",
      "sünde",
      "sına",
      "sine",
      "suna",
      "süne",
      "ından",
      "inden",
      "undan",
      "ünden",
      "ında",
      "inde",
      "unda",
      "ünde",
      "ına",
      "ine",
      "una",
      "üne",
    ];
    for (const lc of locCaseSuffixes) {
      if (word.endsWith(lc)) {
        const stem = word.slice(0, -lc.length);
        if (
          stem.length >= 3 ||
          stem === "iç" ||
          stem === "ön" ||
          stem === "az"
        ) {
          add({ stem, isVerb: false });
          break;
        }
      }
    }

    // Çoğul + hâl eki soyma (kuşlara->kuş, kuşlarla->kuş, kardeşler->kardeş)
    const pluralCaseSuffixes = [
      "larıyla",
      "leriyle",
      "larından",
      "lerinden",
      "larında",
      "lerinde",
      "larına",
      "lerine",
      "larını",
      "lerini",
      "larla",
      "lerle",
      "lara",
      "lere",
      "ları",
      "leri",
      "lar",
      "ler",
    ];
    for (const pl of pluralCaseSuffixes) {
      if (word.endsWith(pl) && word.length - pl.length >= 3) {
        add({ stem: word.slice(0, -pl.length), isVerb: false });
        break;
      }
    }
  }

  // İsim tamlaması iyelik eki ve ters ünsüz yumuşaması + zincirli yapım eki çözümü
  // Örn: "işçiliği" -> "işçilik" -> "işçi" -> "iş" (ahşap işçiliği <-> ahşap işleri!)
  // Örn: "ayçiçeği" -> "ayçiçek" -> "ayçiçekleri", "yürüyüşçüsü" -> "yürüyüşçü" -> "yürüyüşçüler"
  if (!isInfinitive && word.length >= 5) {
    const chainSeeds: string[] = [word];
    let possBase: string | null = null;
    if (/(si|sı|su|sü)$/.test(word) && word.length >= 5) {
      possBase = word.slice(0, -2);
    } else if (/[iıuü]$/.test(word) && word.length >= 5) {
      possBase = word.slice(0, -1);
    }
    if (possBase && possBase.length >= 3) {
      add({ stem: possBase, isVerb: false });
      chainSeeds.push(possBase);
      if (possBase.endsWith("ğ")) {
        const hard = `${possBase.slice(0, -1)}k`;
        add({ stem: hard, isVerb: false });
        chainSeeds.push(hard);
      } else if (possBase.endsWith("c")) {
        const hard = `${possBase.slice(0, -1)}ç`;
        add({ stem: hard, isVerb: false });
        chainSeeds.push(hard);
      } else if (possBase.endsWith("b")) {
        const hard = `${possBase.slice(0, -1)}p`;
        add({ stem: hard, isVerb: false });
        chainSeeds.push(hard);
      } else if (possBase.endsWith("d")) {
        const hard = `${possBase.slice(0, -1)}t`;
        add({ stem: hard, isVerb: false });
        chainSeeds.push(hard);
      }
    }

    // Zincirli yapım eki soyma (en fazla 2 adım): işçilik -> işçi -> iş, emeklilik -> emekli
    const derivSuffixes = [
      "lik",
      "lık",
      "luk",
      "lük",
      "liğ",
      "lığ",
      "luğ",
      "lüğ",
      "siz",
      "sız",
      "suz",
      "süz",
      "sel",
      "sal",
      "ci",
      "cı",
      "cu",
      "cü",
      "çi",
      "çı",
      "çu",
      "çü",
      "li",
      "lı",
      "lu",
      "lü",
    ];
    const visited = new Set<string>(chainSeeds);
    const queue: Array<{ form: string; depth: number }> = chainSeeds.map(
      (f) => ({ form: f, depth: 0 })
    );
    while (queue.length > 0) {
      const cur = queue.shift()!;
      if (cur.depth >= 2) continue;
      for (const suf of derivSuffixes) {
        if (cur.form.endsWith(suf)) {
          const reduced = cur.form.slice(0, -suf.length);
          // "işçi" -> "iş" gibi 2 harfli gerçek kökleri yalnızca -çi/-ci/-lik soyarken (depth >= 1 veya len >= 4) izin ver
          const minLen =
            suf === "çi" || suf === "ci" || suf === "çı" || suf === "cı"
              ? 2
              : 4;
          if (reduced.length >= minLen && !visited.has(reduced)) {
            visited.add(reduced);
            add({ stem: reduced, isVerb: false, isDerived: true });
            queue.push({ form: reduced, depth: cur.depth + 1 });
          }
        }
      }
    }
  }

  return variants;
}

/**
 * Tek bir Türkçe aday kelimesinin cümledeki belirli bir Türkçe token ile eşleşme
 * puanını (0..1) hesaplar. 0 = eşleşme yok.
 */
function scoreSingleWordMatch(
  candidateWord: string,
  token: TurkishSentenceToken
): number {
  const candNorm = normalizeTurkish(candidateWord).replace(
    /^[^a-zçğıöşü0-9]+|[^a-zçğıöşü0-9]+$/g,
    ""
  );
  if (!candNorm) return 0;

  const tokNorm = token.stemBeforeApostrophe;
  const tokFull = token.normalized;

  // 1. Birebir tam eşleşme
  if (tokNorm === candNorm || tokFull === candNorm) {
    return 1.0;
  }

  // 2. ASCII katlanmış tam eşleşme (örn. "hala" <-> "hâlâ")
  const candFolded = foldTurkishAscii(candNorm);
  if (candFolded.length >= 3 && token.folded === candFolded) {
    return 0.97;
  }

  // 3. Morfolojik gövde + doğrulanmış Türkçe ek zinciri eşleşmesi
  const variants = extractTurkishStemVariants(candNorm);
  let best = 0;

  for (const variant of variants) {
    const stem = variant.stem;
    if (stem.length < 2) continue;

    if (variant.narrowedOnly) {
      if (tokNorm.startsWith(stem)) {
        const rem = tokNorm.slice(stem.length);
        if (/^[iıuü]yor/.test(rem)) {
          best = Math.max(best, 0.91);
        }
      }
      continue;
    }

    if (tokNorm === stem) {
      best = Math.max(best, variant.isDerived ? 0.82 : 0.95);
      continue;
    }

    if (tokNorm.startsWith(stem)) {
      const rem = tokNorm.slice(stem.length);
      const allowDerivational = stem.length >= 3;
      if (
        isValidTurkishSuffixChain(stem, rem, {
          isVerb: variant.isVerb,
          allowDerivational,
        })
      ) {
        const baseScore = variant.isDerived
          ? 0.78
          : stem.length >= 3
            ? 0.92
            : 0.87;
        const penalty = Math.min(0.08, rem.length * 0.008);
        best = Math.max(best, baseScore - penalty);
      }
      continue;
    }

    // Ters yön: cümledeki kelime yalın, sözlükteki kelime ekli olabilir (örn. sözlük "yapımı", cümle "yapım")
    if (
      !variant.isDerived &&
      tokNorm.length >= 4 &&
      stem.startsWith(tokNorm)
    ) {
      const rem = stem.slice(tokNorm.length);
      if (
        isValidTurkishSuffixChain(tokNorm, rem, {
          isVerb: variant.isVerb,
          allowDerivational: true,
        })
      ) {
        best = Math.max(best, 0.85);
      }
    }
  }

  return best;
}

// ============================================================================
// Türkçe Eşanlamlı Ağı (Synonym Thesaurus) + İki Dilli Köprü + Bağlamsal Eşdizim
// ============================================================================

const TURKISH_SYNONYM_GROUPS: readonly (readonly string[])[] = [
  ["stüdyo", "atölye"],
  ["topluluk", "toplum", "mahalle", "semt", "camia"],
  ["ahşap", "tahta", "odun"],
  ["yolculuk", "seyahat", "gezi"],
  ["olasılık", "ihtimal"],
  ["muhalefet", "tepki"],
  ["büyükanne", "anneanne", "babaanne", "nine"],
  ["büyükbaba", "dede"],
  ["taze", "temiz", "ferah"],
  ["sebze", "bitkisel"],
  ["terminal", "iskele", "istasyon", "durak"],
  ["feribot", "vapur"],
  ["zaman", "vakit", "süre", "dönem", "sefer", "kez", "defa"],
  ["sorun", "problem", "mesele", "sıkıntı", "dert"],
  ["cevap", "yanıt"],
  ["neden", "sebep", "gerekçe"],
  ["sonuç", "netice"],
  ["amaç", "hedef", "gaye"],
  ["etki", "tesir"],
  ["örnek", "misal"],
  ["şirket", "firma", "kuruluş"],
  ["şehir", "kent"],
  ["doktor", "hekim"],
  ["öğretmen", "hoca", "eğitmen"],
  ["arkadaş", "dost"],
  ["fırsat", "imkan", "olanak"],
  ["deneyim", "tecrübe"],
  ["yetenek", "beceri", "kabiliyet"],
  ["fikir", "düşünce", "görüş", "kanı"],
  ["duygu", "his"],
  ["kalite", "nitelik"],
  ["seviye", "düzey"],
  ["hızlı", "çabuk", "süratli", "seri"],
  ["büyük", "kocaman", "dev", "iri", "geniş"],
  ["küçük", "ufak", "minik"],
  ["zor", "güç", "çetin"],
  ["kolay", "basit"],
  ["önemli", "mühim", "kritik", "başlıca"],
  ["farklı", "değişik", "çeşitli"],
  ["yeni", "taze", "güncel", "modern", "çağdaş"],
  ["eski", "kadim", "antik"],
  ["güzel", "hoş", "harika", "muhteşem", "şahane"],
  ["mutlu", "sevinçli", "neşeli"],
  ["üzgün", "kederli", "mutsuz"],
  ["kızgın", "öfkeli", "sinirli"],
  ["yorgun", "bitkin", "halsiz"],
  ["güçlü", "kuvvetli", "sağlam"],
  ["zayıf", "güçsüz", "cılız"],
  ["doğru", "gerçek", "hakiki", "isabetli"],
  ["yanlış", "hatalı"],
  ["hata", "kusur", "yanlış"],
  ["tehlike", "risk"],
  ["güven", "emniyet", "itimat"],
  ["yardım", "destek", "katkı"],
  ["görev", "vazife", "sorumluluk"],
  ["üretim", "yapım", "imalat"],
  ["ürün", "mal", "eşya"],
  ["yıl", "sene"],
  ["yüzyıl", "asır"],
  ["bölge", "yöre", "alan", "saha"],
  ["yer", "mekan", "konum"],
  ["çevre", "ortam", "etraf"],
  ["doğa", "tabiat"],
  ["yasa", "kanun", "kural"],
  ["araç", "araba", "otomobil", "taşıt"],
  ["ev", "konut", "yuva"],
  ["gıda", "besin", "yiyecek", "yemek"],
  ["fiyat", "bedel", "ücret", "tutar"],
  ["para", "nakit", "bütçe"],
  ["çarpık", "yamuk", "yamulmak", "eğik", "eğilmiş", "bükülmüş"],
  ["çukur", "oyuk", "delik"],
  ["yoğun", "kalın", "ağır", "sık", "şiddetli"],
  ["sıcak", "ılık", "şifalı"],
  ["özgüvenli", "emin"],
  ["korkmak", "ürkmek", "dehşet"],
  ["bitirmek", "tamamlamak", "sonlandırmak"],
  ["anlamak", "kavramak"],
  ["göstermek", "sergilemek"],
  ["söylemek", "demek", "belirtmek", "ifade etmek"],
  ["kullanmak", "yararlanmak", "faydalanmak"],
  ["bulmak", "keşfetmek", "rastlamak"],
  ["değişmek", "dönüşmek"],
  ["artmak", "yükselmek", "büyümek", "çoğalmak"],
  ["azalmak", "düşmek", "gerilemek"],
  ["soğuk algınlığı", "üşütmek", "nezle"],
  ["keyif almak", "tadını çıkarmak", "zevk almak", "hoşlanmak"],
  ["kısa süre", "birazdan", "yakında", "az sonra"],
  ["misafir", "davetli", "konuk"],
  ["kıyı", "sahil", "deniz kenarı"],
  ["nazik", "yumuşak", "hafif", "hafifçe", "yavaşça"],
  ["sızmak", "akmak", "damlamak"],
  ["kaybolmak", "kaybolmuş", "kayıp"],
  ["metre", "sayaç", "ölçer"],
  ["sevmek", "bayılmak", "hoşlanmak"],
  ["yerleşmek", "çökmek", "oturmak", "dinmek"],
  ["eklemek", "kazandırmak", "katmak"],
  ["vermek", "katmak", "sağlamak"],
  ["artış", "ivme", "destek", "yükseliş"],
  ["sessiz", "sakin", "huzurlu"],
  ["sonbahar", "güz"],
  ["kargolamak", "taşımak", "nakletmek", "sevk etmek"],
  ["personel", "çalışan", "kadro", "ekip"],
  ["fark edilir", "gözle görülür", "belirgin", "bariz"],
  ["uygun", "düzgün", "doğru", "yerinde"],
  ["parıltı", "parlak", "ışıltı", "parlamak"],
  ["şeffaf", "saydam", "açık", "apaçık", "bariz"],
  ["endişelenmek", "kaygılanmak", "merak etmek"],
  ["inceleme", "değerlendirme", "yorum", "eleştiri"],
  ["son", "bitiş", "final"],
  ["yönetici", "amir", "müdür", "idareci"],
  ["duyuru", "bildirim", "haber"],
  ["eşya", "dekor", "malzeme", "aksesuar"],
  ["ulus", "ülke", "millet"],
  ["çanta", "torba", "poşet"],
  ["uyanmak", "kalkmak"],
  ["halletmek", "çözmek", "düzene sokmak"],
  ["toparlamak", "kapatmak", "bitirmek", "sonlandırmak"],
  ["dönüştürmek", "uyarlamak", "çevirmek"],
  ["geçirmek", "yaşamak"],
  ["taşınmak", "dönmek"],
  ["birikmek", "sıkışmak", "yoğunlaşmak", "artmak"],
  ["geciktirmek", "takılmak", "alıkoymak"],
  ["toplamak", "biriktirmek", "almak"],
  ["uzaklaşmak", "kaçmak"],
  ["kırmak", "çatlatmak"],
  ["kalmak", "sürdürmek", "devam etmek"],
  ["gerekmek", "ihtiyaç", "lazım"],
  ["yukarıda", "üzerinde", "üstünde"],
  ["sarı", "sararmak"],
  ["yeşil", "yeşermek"],
  ["kızıl", "kızarmak"],
  ["kara", "kararmak"],
  ["ithal", "ithalat"],
  ["ihraç", "ihracat"],
  ["inşa", "inşaat"],
  ["kısa", "kısaltmak"],
  ["derin", "derinleştirmek"],
  ["geniş", "genişletmek"],
  ["zayıf", "zayıflatmak"],
  ["güç", "güçlendirmek"],
  ["en azından", "en az"],
  ["adım atmak", "çıkmak"],
  ["sevmek", "beğenmek", "bayılmak", "hoşlanmak"],
  ["fırçalamak", "taramak"],
  ["ayrılmak", "çıkmak"],
  ["zemin", "yer", "kat"],
  ["mutlu", "sevinçli", "sevinmek", "neşeli"],
  ["iyi", "güzel", "hoş"],
  ["duş", "sağanak"],
  ["tatlı", "nazik", "nazikçe", "hoş"],
  ["havalimanı", "havaalanı"],
  ["aptal", "budala", "akılsız", "ahmak"],
  ["açık", "anlaşılır", "berrak", "net"],
  ["sıçratmak", "çarpmak", "serpmek"],
  ["sadece", "yalnızca", "tek", "ancak"],
  ["benzer", "benzemek"],
  ["süre", "sürmek"],
];

const TURKISH_SYNONYM_MAP: Map<string, string[]> = (() => {
  const map = new Map<string, string[]>();
  for (const group of TURKISH_SYNONYM_GROUPS) {
    for (const term of group) {
      const key = normalizeTurkish(term);
      const others = group.filter((g) => normalizeTurkish(g) !== key);
      const existing = map.get(key);
      if (existing) {
        for (const o of others) {
          if (!existing.includes(o)) existing.push(o);
        }
      } else {
        map.set(key, [...others]);
      }
    }
  }
  return map;
})();

/**
 * Bağlamsal İngilizce eşdizim çevirileri: tek başına sözlükte farklı çevrilen ama
 * yanındaki kelimeyle kalıplaşmış doğal Türkçe karşılığı olan ikililer.
 */
const CONTEXTUAL_PAIR_BRIDGES: Record<string, Record<string, readonly string[]>> = {
  civil: {
    engineering: ["inşaat"],
    engineer: ["inşaat"],
    war: ["iç"],
    servant: ["devlet", "kamu"],
    rights: ["medeni", "vatandaşlık", "insan"],
  },
  heavy: {
    snow: ["yoğun", "şiddetli"],
    rain: ["şiddetli", "yoğun", "sağanak"],
    traffic: ["yoğun", "sıkışık"],
    fog: ["yoğun"],
    accent: ["ağır", "belirgin", "koyu"],
  },
  thick: {
    fog: ["yoğun", "kalın"],
    smoke: ["yoğun", "kalın"],
    accent: ["koyu", "ağır"],
  },
  fresh: {
    water: ["temiz", "tatlı", "taze"],
    air: ["temiz", "taze", "serin"],
    start: ["yeni", "temiz"],
  },
  vegetable: {
    oil: ["bitkisel", "sıvı"],
  },
  cold: {
    have: ["üşütmek", "soğuk algınlığı", "nezle"],
    catch: ["üşütmek", "soğuk algınlığı"],
  },
  shortly: {
    after: ["kısa süre"],
    before: ["kısa süre"],
  },
  fine: {
    layer: ["ince"],
    sand: ["ince"],
    dust: ["ince"],
    powder: ["ince"],
    mist: ["ince"],
    rain: ["ince", "çiseleyen"],
    line: ["ince"],
    ash: ["ince"],
  },
  paper: {
    newspaper: ["basılı", "kâğıt"],
    book: ["basılı", "kâğıt"],
    edition: ["basılı", "kâğıt"],
    copy: ["basılı", "kâğıt"],
  },
  floor: {
    dance: ["pist"],
  },
  date: {
    palm: ["hurma"],
    palms: ["hurma"],
  },
  just: {
    before: ["hemen", "tam"],
    after: ["hemen", "tam"],
    now: ["az önce", "şimdi"],
  },
  bear: {
    with: ["sabretmek", "sabır", "katlanmak"],
  },
};

const TURKISH_GLOSS_META_WORDS = new Set([
  "tanımlık",
  "belirli",
  "belirsiz",
  "kısaltma",
  "kısaltması",
  "çekimi",
  "çekimli",
  "hâli",
  "hali",
  "konuşma",
  "erkek",
  "kadın",
  "cansız",
  "hayvan",
  "durum",
  "tekil",
  "çoğul",
  "ünlü",
  "önünde",
  "olumsuz",
  "renkte",
  "birini",
  "birine",
  "birinin",
  "birinden",
  "bir şeyden",
  "bir şeyi",
  "bir şeye",
  "bir yerde",
  "bir yere",
  "bir yerden",
  "kimseyi",
  "kimseye",
  "vs",
  "vb",
  "sb",
  "sth",
  "mec",
  "argo",
  "resmi",
  "fiil",
  "isim",
  "sıfat",
  "zarf",
  "zamir",
  "edat",
  "bağlaç",
]);

/**
 * Çok kelimeli Türkçe adaylarda *yalnızca tek başına parça olarak koparıldığında*
 * sahte eşleşme yaratabilecek zayıf bağlayıcılar.
 * NOT: Tekil sözlük karşılığı olarak doğrudan gelen fiiller ("yapmak", "almak", "olmak" vb.)
 * burada asla engellenmez — yalnızca çok kelimeli deyim/kalıptan koparılırken süzülür!
 */
const TURKISH_WEAK_SUBWORDS = new Set([
  "bir",
  "ve",
  "ile",
  "da",
  "de",
  "ki",
  "mi",
  "mı",
  "mu",
  "mü",
  "bu",
  "şu",
  "o",
  "için",
  "gibi",
  "kadar",
  "olan",
  "olarak",
  "kişi",
  "kimse",
  "şey",
  "renkte",
  "uçağı",
  "haline",
  "hale",
  "şekilde",
  "biçimde",
  "açıdan",
  "yönden",
  "tarafından",
  "üzerine",
  "üzerinde",
  "hakkında",
  "hemen",
  "daha",
  "en",
  "çok",
  "etmek",
  "olmak",
  "yapmak",
  "vermek",
  "almak",
  "gelmek",
  "kalmak",
  "çıkmak",
  "girmek",
  "tutmak",
  "durmak",
  "et",
  "ol",
  "yap",
]);

/**
 * Tekil aday olarak eşleştirilirken yalnızca tam (veya neredeyse tam) eşleşmeye
 * izin verilen çok kısa Türkçe işlev kelimeleri.
 */
const TURKISH_EXACT_ONLY_STOPWORDS = new Set([
  "bir",
  "ve",
  "ile",
  "da",
  "de",
  "ki",
  "mi",
  "mı",
  "mu",
  "mü",
  "bu",
  "şu",
  "o",
  "ne",
  "en",
  "az",
  "çok",
  "daha",
  "için",
  "gibi",
  "kadar",
  "olarak",
  "olan",
]);

/**
 * Doğal Türkçe çeviride sıkça ayrı bir kelime karşılığı bulunmayan saf İngilizce
 * dilbilgisi parçacıkları.
 */
const STRICT_GRAMMAR_PARTICLES = new Set([
  "the",
  "of",
  "am",
  "is",
  "are",
  "was",
  "were",
  "will",
  "would",
  "shall",
  "to",
  "in",
  "on",
  "at",
  "from",
  "by",
  "don't",
  "doesn't",
  "didn't",
  "won't",
  "wouldn't",
  "can't",
  "couldn't",
  "shouldn't",
  "mustn't",
  "isn't",
  "aren't",
  "wasn't",
  "weren't",
  "haven't",
  "hasn't",
  "hadn't",
  "i'm",
  "you're",
  "he's",
  "she's",
  "it's",
  "we're",
  "they're",
  "i've",
  "you've",
  "we've",
  "they've",
  "i'll",
  "you'll",
  "he'll",
  "she'll",
  "it'll",
  "we'll",
  "they'll",
  "i'd",
  "you'd",
  "he'd",
  "she'd",
  "we'd",
  "they'd",
  "there's",
  "gonna",
]);

/**
 * İngilizce yüksek frekanslı sözcükler ve işlev kelimeleri için doğal Türkçe eşdeğerler.
 */
const BILINGUAL_BRIDGE: Record<string, readonly string[]> = {
  "isn't": ["değil"],
  "aren't": ["değil"],
  "wasn't": ["değil"],
  "weren't": ["değil"],
  "i'm": ["ben"],
  "i've": ["ben"],
  "i'll": ["ben"],
  "i'd": ["ben"],
  "you're": ["sen", "siz"],
  "you've": ["sen", "siz"],
  "you'll": ["sen", "siz"],
  "you'd": ["sen", "siz"],
  "we're": ["biz"],
  "we've": ["biz"],
  "we'll": ["biz"],
  "we'd": ["biz"],
  "they're": ["onlar"],
  "they've": ["onlar"],
  "they'll": ["onlar"],
  "they'd": ["onlar"],
  "there's": ["var"],
  a: ["bir"],
  an: ["bir"],
  the: [],
  of: [],
  am: [],
  is: ["vardır", "var"],
  are: ["vardır", "var"],
  was: ["idi", "vardı", "oldu"],
  were: ["idiler", "vardı", "oldular"],
  have: ["sahip", "var"],
  has: ["sahip", "var"],
  had: ["sahipti", "vardı"],
  do: ["yapmak"],
  does: ["yapmak"],
  did: ["yapmak"],
  done: ["yapmak", "tamamlamak", "bitirmek"],
  doing: ["yapmak"],
  make: ["yapmak", "etmek", "kılmak", "sağlamak", "üretmek"],
  makes: ["yapmak", "etmek", "kılmak", "sağlamak"],
  made: ["yapmak", "etmek", "kılmak", "üretmek"],
  making: ["yapmak", "etmek"],
  get: ["almak", "olmak", "ulaşmak", "elde etmek", "haline gelmek", "kalkmak"],
  got: ["almak", "olmak", "ulaşmak", "elde etmek", "haline gelmek", "kalkmak"],
  getting: ["almak", "olmak", "haline gelmek"],
  buy: ["satın almak", "almak"],
  buying: ["satın almak", "almak"],
  bought: ["satın almak", "almak"],
  stand: ["ayakta durmak", "durmak", "dikilmek", "katlanmak"],
  stood: ["ayakta durmak", "durmak", "dikilmek"],
  let: ["izin vermek", "bırakmak", "sağlamak"],
  hit: ["vurmak", "çarpmak", "girmek"],
  hitting: ["vurmak", "çarpmak", "girmek"],
  to: ["kadar"],
  from: ["itibaren", "beri"],
  in: ["içinde", "içerisinde"],
  on: ["üzerinde", "üstünde"],
  at: [],
  by: ["tarafından", "ile", "yanında", "kadar"],
  with: ["ile", "birlikte", "beraber"],
  for: ["için", "boyunca", "adına"],
  and: ["ve", "ile"],
  or: ["veya", "ya da", "yoksa"],
  but: ["ama", "fakat", "ancak", "lakin", "oysa"],
  not: ["değil", "yok", "hayır"],
  never: ["asla", "hiç", "hiçbir zaman"],
  no: ["hayır", "hiç", "hiçbir", "yok"],
  many: ["pek çok", "birçok", "çok", "sayısız"],
  much: ["çok", "fazla", "pek"],
  several: ["birkaç", "çeşitli", "pek çok"],
  numerous: ["sayısız", "pek çok", "çok sayıda", "birçok"],
  very: ["çok", "son derece", "oldukça", "pek"],
  really: ["gerçekten", "çok", "hakikaten"],
  quite: ["oldukça", "epey", "tamamen", "hayli"],
  also: ["ayrıca", "üstelik", "de", "da"],
  too: ["de", "da", "fazla", "aşırı", "ayrıca"],
  still: ["hâlâ", "hala", "yine de", "henüz"],
  already: ["zaten", "çoktan", "şimdiden", "artık"],
  yet: ["henüz", "hâlâ", "yine de", "ancak"],
  even: ["bile", "hatta", "dahi"],
  only: ["sadece", "yalnızca", "tek", "sırf"],
  just: ["sadece", "yalnızca", "az önce", "tam", "yeni"],
  until: ["kadar", "dek"],
  till: ["kadar", "dek"],
  during: ["boyunca", "sırasında", "esnasında"],
  through: ["aracılığıyla", "boyunca", "içinden", "üzerinden", "sayesinde"],
  because: ["çünkü", "için", "nedeniyle", "dolayı", "yüzünden"],
  since: ["beri", "çünkü", "için", "dolayı"],
  although: ["rağmen", "karşın", "olsa da", "gerçi"],
  though: ["rağmen", "karşın", "olsa da", "gerçi"],
  despite: ["rağmen", "karşın"],
  however: ["ancak", "ama", "fakat", "yine de", "oysa"],
  therefore: ["bu yüzden", "bu nedenle", "dolayısıyla", "bu sebeple"],
  thus: ["böylece", "bu yüzden", "dolayısıyla"],
  so: ["bu yüzden", "bu nedenle", "o kadar", "çok", "öyle"],
  between: ["arasında", "arası"],
  among: ["arasında", "içinde"],
  without: ["olmadan", "olmaksızın"],
  within: ["içinde", "içerisinde", "zarfında"],
  about: ["hakkında", "yaklaşık", "konusunda", "civarında"],
  around: ["etrafında", "çevresinde", "yaklaşık", "civarında"],
  across: ["karşısında", "boyunca", "genelinde", "çapında", "üzerinde"],
  against: ["karşı", "aleyhine"],
  before: ["önce", "evvel"],
  after: ["sonra", "ardından", "peşinden"],
  while: ["iken", "sırada", "halde", "oysa"],
  whenever: ["ne zaman", "her ne zaman"],
  both: ["her ikisi", "hem", "ikisi"],
  each: ["her", "her bir"],
  every: ["her"],
  most: ["çoğu", "en", "pek çok", "çoğunluk"],
  more: ["daha", "daha fazla", "fazla"],
  less: ["daha az", "az"],
  few: ["az", "birkaç"],
  some: ["bazı", "biraz", "birkaç", "kimi"],
  any: ["herhangi", "hiç", "hiçbir"],
  all: ["tüm", "bütün", "hepsi", "her"],
  other: ["diğer", "başka", "öteki", "öbür"],
  another: ["başka", "diğer", "bir başka"],
  such: ["böyle", "bu tür", "öyle", "gibi"],
  same: ["aynı"],
  own: ["kendi", "sahip"],
  become: ["haline gelmek", "olmak", "dönüşmek"],
  became: ["haline gelmek", "olmak", "dönüşmek"],
  becoming: ["haline gelmek", "olmak", "dönüşmek"],
  upper: ["üst", "yukarı"],
  lower: ["alt", "aşağı", "düşük"],
  front: ["ön", "cephe"],
  back: ["arka", "geri", "sırt", "tekrar"],
  centerpiece: ["odak noktası", "merkez", "ana parça", "baş köşe"],
  aerial: ["hava", "havadan", "havada"],
  contemporary: ["çağdaş", "güncel", "modern", "günümüz"],
  production: ["yapım", "üretim", "prodüksiyon"],
  productions: ["yapım", "üretim", "prodüksiyon"],
  renovate: ["yenilemek", "onarmak", "restore etmek"],
  renovated: ["yenilenen", "yenilenmiş", "yenilemek", "onarmak"],
  theater: ["tiyatro", "sinema"],
  theatre: ["tiyatro", "sinema"],
  row: ["sıra", "dizi", "kürek çekmek"],
  balcony: ["balkon"],
  balanced: ["dengeli", "dengelemek"],
  stage: ["sahne", "aşama", "evre"],
  always: ["her zaman", "daima", "hep", "sürekli"],
  often: ["sık sık", "çoğunlukla", "genellikle"],
  sometimes: ["bazen", "kimi zaman", "ara sıra"],
  usually: ["genellikle", "çoğunlukla", "normalde"],
  again: ["tekrar", "yeniden", "yine", "bir daha"],
  early: ["erken", "ilk", "başlarında"],
  late: ["geç", "sonlarında"],
  quick: ["hızlı", "çabuk", "süratli"],
  quickly: ["hızlıca", "hızla", "hızlı", "çabuk"],
  slowly: ["yavaşça", "yavaş"],
  earth: ["dünya", "yeryüzü", "toprak"],
  something: ["bir şey"],
  pothole: ["çukur", "yol çukuru"],
  woodworking: ["ahşap işleri", "ahşap işçiliği", "marangozluk"],
  reusable: ["tekrar kullanılabilen", "yeniden kullanılabilir"],
  cashpoint: ["bankamatik", "atm"],
  shortly: ["kısa süre", "yakında", "birazdan"],
  accounting: ["muhasebe", "hesap"],
  router: ["modem", "yönlendirici"],
  skylight: ["tavan penceresi", "çatı penceresi", "tavan arası penceresi", "pencere"],
  overhead: ["havai", "üstteki", "yukarıdaki", "tavan"],
  sibling: ["kardeş"],
  siblings: ["kardeş"],
  chore: ["ev işi", "iş"],
  chores: ["ev işleri", "ev işi"],
  simmer: ["kısık ateşte", "pişmek", "kaynamak"],
  parsley: ["maydanoz"],
  sway: ["sallanmak", "salınmak"],
  swayed: ["sallanmak", "salınmak"],
  hummingbird: ["sinek kuşu"],
  molten: ["erimiş", "ergimiş"],
  arid: ["kurak", "çorak"],
  desalination: ["tuzdan arındırma"],
  resentment: ["kırgınlık", "içerleme", "kin"],
  ascend: ["tırmanmak", "yükselmek"],
  ascending: ["tırmanmak", "yükselmek"],
  levy: ["vergi", "harç", "vergi koymak"],
  levied: ["vergi", "vergi koymak"],
  bristle: ["rahatsız olmak", "dikleşmek"],
  bristled: ["rahatsız olmak", "dikleşmek"],
  clearance: ["izin", "onay", "temizleme"],
  intentional: ["kasıtlı", "bilinçli"],
  need: ["gerekmek", "ihtiyaç", "lazım"],
  above: ["üzerinde", "üstünde", "yukarıda"],
  this: ["bu"],
  that: ["şu", "o", "bu"],
  these: ["bunlar"],
  those: ["şunlar", "o", "şu"],
  one: ["bir", "tek", "biri"],
  best: ["en iyi", "en çok"],
  throw: ["atmak", "fırlatmak", "atış"],
  threw: ["atmak", "fırlatmak"],
  thrown: ["atmak", "fırlatmak"],
  throwing: ["atmak", "fırlatmak"],
  erase: ["silmek"],
  erased: ["silmek"],
  erasing: ["silmek"],
  "how long": ["ne kadar sürer", "ne kadar süre", "ne kadar"],
};

interface TurkishCandidate {
  words: string[];
  weight: number;
  allowStopwordOnly: boolean;
  /** Çok kelimeli bir gloss'tan türetilmiş tekil alt-aday mı */
  isSubword?: boolean;
  /** Eşanlamlı ağından genişletilmiş ikincil aday mı */
  isSynonym?: boolean;
}

/**
 * Türkçe sözlük açıklamasını parantez, etiket ("nineteenth:", "olumsuz:") ve
 * metalanguage'dan arındırıp hem tam ifadeleri hem de güvenli çekirdek alt-adayları üretir.
 */
function parseTurkishGlossIntoCandidates(
  gloss: string,
  weight: number,
  allowStopwordOnly: boolean,
  expandSynonyms: boolean
): TurkishCandidate[] {
  if (!gloss) return [];

  const withoutParens = gloss
    .replace(/\([^)]*\)/g, " ")
    .replace(/\[[^\]]*\]/g, " ");

  // 1) Önce büyük ayırıcılara böl (; · — – |) ve her parçanın başındaki "yapan kişi/araç:", "aşırı / üst:", "nineteenth:" gibi etiketleri temizle
  // Böylece "/" içeren etiketler ("aşırı / üst: ...") yanlışlıkla "aşırı" diye sızmaz!
  const majorParts = withoutParens.split(/[;·—–|]+/);
  const segments: string[] = [];
  for (const part of majorParts) {
    const strippedPrefix = part.replace(/^\s*[^:]{2,36}:\s*/, "");
    for (const sub of strippedPrefix.split(/[,/+]+/)) {
      const t = sub.trim();
      if (t) segments.push(t);
    }
  }

  const out: TurkishCandidate[] = [];
  const seenKey = new Set<string>();

  const pushCand = (cand: TurkishCandidate) => {
    const key = `${cand.words.join(" ")}|${cand.isSubword ? 1 : 0}|${cand.isSynonym ? 1 : 0}`;
    if (seenKey.has(key)) return;
    seenKey.add(key);
    out.push(cand);
  };

  for (const rawSeg of segments) {
    // Kalan tek-kelime etiketleri ("olumsuz: okumak"), üç-nokta şablonlarını ("… işlevi görmek", "…nın üstüne")
    // VE başındaki Türkçe hâl eki yer tutucularını ("-e benzer" -> "benzer", "-den beri" -> "beri", "-e rağmen" -> "rağmen") temizle!
    const withoutLabel = rawSeg
      .replace(/^\s*[^:]{2,24}:\s*/, "")
      .replace(/^(?:…|\.{2,3})(?:['’]?[A-Za-zÇĞİÖŞÜçğıöşü]{0,5})?\s*/, "")
      .replace(/^-[a-zçğıöşü]{1,4}\s+/i, "");
    const trimmed = withoutLabel.trim();
    if (!trimmed) continue;

    // Yalnızca tek başına saf ek tanımları ("-ecek", "-meli", "...-im") gerçek kelime adayı değildir
    if (/^-[a-zçğıöşü]+$/i.test(trimmed) || /\.\.\.-/.test(trimmed)) continue;

    const normSeg = normalizeTurkish(trimmed);

    const subSegs = /\b(veya|ya da)\b/.test(normSeg)
      ? [normSeg, ...normSeg.split(/\b(?:veya|ya da)\b/)]
      : [normSeg];

    for (const sub of subSegs) {
      const strippedMeta = sub
        .replace(/\byardımcı fiil\b/g, " ")
        .replace(
          /\b(birini|birine|birinin|birinden|bir şeyden|bir şeyi|bir şeye|bir yerde|bir yere|bir yerden|kimseyi|kimseye|kendini|kendine)\b/g,
          " "
        );
      const cleaned = (
        strippedMeta.trim() === "bir şey"
          ? strippedMeta
          : strippedMeta.replace(/\bbir şey\b/g, " ")
      )
        .replace(/[^a-zçğıöşü0-9\s']/g, " ")
        .replace(/\s+/g, " ")
        .trim();

      if (!cleaned) continue;

      const words = cleaned
        .split(" ")
        .filter((w) => w.length > 0 && !TURKISH_GLOSS_META_WORDS.has(w));

      if (words.length === 0) continue;

      // 1–6 kelimelik gerçek Türkçe ifadeleri (örn. "vakti geldi de geçiyor bile", "sakıncası var mı") koru
      if (words.length <= 6) {
        pushCand({ words, weight, allowStopwordOnly });

        // 3–6 kelimelik ifadelerden 3 kelimelik ve 2 kelimelik bitişik alt-kalıpları üret
        if (words.length >= 4) {
          for (let start = 0; start <= words.length - 3; start += 1) {
            const tri = [words[start], words[start + 1], words[start + 2]];
            if (tri.some((w) => w.length >= 3 && !TURKISH_WEAK_SUBWORDS.has(w))) {
              pushCand({
                words: tri,
                weight: weight * 0.92,
                allowStopwordOnly: false,
                isSubword: true,
              });
            }
          }
        }
        if (words.length >= 3) {
          for (let start = 0; start <= words.length - 2; start += 1) {
            const pair = [words[start], words[start + 1]];
            if (
              pair.some(
                (w) => w.length >= 3 && !TURKISH_WEAK_SUBWORDS.has(w)
              )
            ) {
              pushCand({
                words: pair,
                weight: weight * 0.89,
                allowStopwordOnly: false,
                isSubword: true,
              });
            }
          }
        }

        // Çok kelimeli adaydaki her anlamlı güçlü kelimeyi yedek tekil aday olarak ekle
        if (words.length >= 2) {
          for (let wi = 0; wi < words.length; wi += 1) {
            const w = words[wi];
            if (w.length < 3) continue;
            if (TURKISH_WEAK_SUBWORDS.has(w)) {
              if (
                words.length === 2 &&
                wi === 1 &&
                (w === "almak" || w === "durmak")
              ) {
                pushCand({
                  words: [w],
                  weight: weight * 0.78,
                  allowStopwordOnly: false,
                  isSubword: true,
                });
              }
              continue;
            }
            pushCand({
              words: [w],
              weight: weight * 0.84,
              allowStopwordOnly: false,
              isSubword: true,
            });
          }
        }
      }

      // Eşanlamlı ağı genişletme (kontrollü düşük ağırlık ve isSynonym işaretiyle)
      if (expandSynonyms) {
        const phraseKey = words.join(" ");
        const phraseSyns = TURKISH_SYNONYM_MAP.get(phraseKey);
        if (phraseSyns) {
          for (const syn of phraseSyns) {
            const synWords = normalizeTurkish(syn).split(/\s+/).filter(Boolean);
            if (synWords.length > 0) {
              pushCand({
                words: synWords,
                weight: weight * 0.82,
                allowStopwordOnly: false,
                isSynonym: true,
              });
            }
          }
        }
        if (words.length === 1) {
          const wSyns = TURKISH_SYNONYM_MAP.get(words[0]);
          if (wSyns) {
            for (const syn of wSyns) {
              const synWords = normalizeTurkish(syn)
                .split(/\s+/)
                .filter(Boolean);
              if (synWords.length > 0) {
                pushCand({
                  words: synWords,
                  weight: weight * 0.82,
                  allowStopwordOnly: false,
                  isSynonym: true,
                });
              }
            }
          }
        } else if (words.length >= 2 && words.length <= 4) {
          // Çok kelimeli tamlama/fiildeki güçlü tekil kelimelerin eşanlamlıları (örn. "sahne eşyası" -> "dekor", "yere bırakmak" -> ...)
          for (const w of words) {
            if (w.length < 4 || TURKISH_WEAK_SUBWORDS.has(w)) continue;
            const wSyns = TURKISH_SYNONYM_MAP.get(w);
            if (!wSyns) continue;
            for (const syn of wSyns) {
              const synWords = normalizeTurkish(syn)
                .split(/\s+/)
                .filter(Boolean);
              if (synWords.length > 0) {
                pushCand({
                  words: synWords,
                  weight: weight * 0.78,
                  allowStopwordOnly: false,
                  isSubword: true,
                  isSynonym: true,
                });
              }
            }
          }
        }
      }
    }
  }

  return out;
}

function deriveEnglishBaseForms(raw: string): string[] {
  const lower = raw.toLowerCase().replace(/[^a-z'-]/g, "");
  if (lower.length < 4) return [];

  const bases = new Set<string>();
  const add = (candidate: string) => {
    if (candidate.length >= 3 && candidate !== lower) {
      bases.add(candidate);
    }
  };

  // Tireli bileşikler (nineteenth-century -> nineteenth, century)
  if (lower.includes("-")) {
    for (const part of lower.split("-")) {
      if (part.length >= 3) add(part);
    }
  }

  // İngilizce ön ekler (reusable -> usable/use, unread -> read, unfair -> fair)
  for (const pref of [
    "under",
    "over",
    "anti",
    "semi",
    "multi",
    "inter",
    "non",
    "pre",
    "mis",
    "sub",
    "dis",
    "out",
    "re",
    "un",
  ]) {
    if (lower.startsWith(pref) && lower.length - pref.length >= 4) {
      add(lower.slice(pref.length));
    }
  }

  if (lower.endsWith("ically")) add(lower.slice(0, -4));
  if (lower.endsWith("ical")) {
    add(lower.slice(0, -2));
    add(`${lower.slice(0, -2)}s`);
    add(lower.slice(0, -4));
  }
  if (lower.endsWith("ily")) add(`${lower.slice(0, -3)}y`);
  if (lower.endsWith("ly")) add(lower.slice(0, -2));
  if (lower.endsWith("iest")) add(`${lower.slice(0, -4)}y`);
  if (lower.endsWith("est")) {
    add(lower.slice(0, -3));
    add(lower.slice(0, -2));
  }
  if (lower.endsWith("ier")) add(`${lower.slice(0, -3)}y`);
  if (lower.endsWith("er")) {
    add(lower.slice(0, -2));
    add(lower.slice(0, -1));
  }
  if (lower.endsWith("ied")) add(`${lower.slice(0, -3)}y`);
  if (lower.endsWith("ened")) add(lower.slice(0, -4));
  if (lower.endsWith("ening")) add(lower.slice(0, -5));
  if (lower.endsWith("ens")) add(lower.slice(0, -3));
  if (lower.endsWith("en") && lower.length >= 6) add(lower.slice(0, -2));
  if (lower.endsWith("ed")) {
    add(lower.slice(0, -2));
    add(lower.slice(0, -1));
  }
  if (lower.endsWith("ing")) {
    add(lower.slice(0, -3));
    add(`${lower.slice(0, -3)}e`);
  }
  if (lower.endsWith("ations")) add(`${lower.slice(0, -5)}e`);
  if (lower.endsWith("ation")) {
    add(`${lower.slice(0, -5)}e`);
    add(lower.slice(0, -5));
  }
  if (lower.endsWith("tions")) {
    add(lower.slice(0, -1));
    add(`${lower.slice(0, -5)}e`);
  }
  if (lower.endsWith("tion")) {
    add(`${lower.slice(0, -4)}e`);
    add(lower.slice(0, -3));
  }
  if (lower.endsWith("ness")) add(lower.slice(0, -4));
  if (lower.endsWith("ment")) add(lower.slice(0, -4));
  if (lower.endsWith("ments")) add(lower.slice(0, -5));
  if (lower.endsWith("ance")) {
    add(lower.slice(0, -4));
    add(`${lower.slice(0, -4)}e`);
  }
  if (lower.endsWith("ence")) {
    add(lower.slice(0, -4));
    add(`${lower.slice(0, -4)}e`);
  }
  if (lower.endsWith("ial")) {
    add(lower.slice(0, -3));
    add(`${lower.slice(0, -3)}y`);
  }
  if (lower.endsWith("al") && lower.length >= 6) {
    add(lower.slice(0, -2));
    add(`${lower.slice(0, -2)}e`);
  }
  if (lower.endsWith("ic") && lower.length >= 6) {
    add(lower.slice(0, -2));
    add(`${lower.slice(0, -2)}e`);
    add(`${lower.slice(0, -2)}y`);
    add(`${lower.slice(0, -2)}o`);
  }
  if (lower.endsWith("ious")) {
    add(`${lower.slice(0, -4)}y`);
    add(lower.slice(0, -4));
  }
  if (lower.endsWith("ous")) {
    add(lower.slice(0, -3));
    add(`${lower.slice(0, -3)}e`);
  }
  if (lower.endsWith("ive")) {
    add(lower.slice(0, -3));
    add(`${lower.slice(0, -3)}e`);
  }
  if (lower.endsWith("ies")) add(`${lower.slice(0, -3)}y`);
  if (lower.endsWith("es")) add(lower.slice(0, -2));
  if (lower.endsWith("s")) add(lower.slice(0, -1));
  if (lower.endsWith("ful")) add(lower.slice(0, -3));
  if (lower.endsWith("less")) add(lower.slice(0, -4));
  if (lower.endsWith("able")) {
    add(lower.slice(0, -4));
    add(`${lower.slice(0, -4)}e`);
  }
  if (lower.endsWith("ible")) {
    add(lower.slice(0, -4));
    add(`${lower.slice(0, -4)}e`);
  }

  return Array.from(bases);
}

/**
 * Bileşik İngilizce kelimeleri (örn. "woodworking" -> ["wood", "working"],
 * "sunflower" -> ["sun", "flower"], "handmade" -> ["hand", "made"]) sözlük
 * parçalarına bölerek ek Türkçe adaylar çıkarır.
 */
function splitEnglishCompoundWord(
  raw: string,
  index: Map<string, LexiconItem[]> | null
): [string, string] | null {
  if (!index) return null;
  const lower = raw.toLowerCase().replace(/[^a-z]/g, "");
  if (lower.length < 7) return null;

  for (let cut = 3; cut <= lower.length - 3; cut += 1) {
    const left = lower.slice(0, cut);
    const right = lower.slice(cut);
    const hasLeft = index.has(left) || left in SUPPLEMENTAL_GLOSSARY;
    if (!hasLeft) continue;

    const rightForms = [right, ...deriveEnglishBaseForms(right)];
    const matchedRight = rightForms.find(
      (rf) => rf.length >= 3 && (index.has(rf) || rf in SUPPLEMENTAL_GLOSSARY)
    );
    if (matchedRight) {
      return [left, matchedRight];
    }
  }
  return null;
}

const bundleIndexCache = new WeakMap<
  LexiconBundle,
  Map<string, LexiconItem[]>
>();

function getBundleWordIndex(
  bundle: LexiconBundle | null
): Map<string, LexiconItem[]> | null {
  if (!bundle) return null;
  let map = bundleIndexCache.get(bundle);
  if (map) return map;

  map = new Map<string, LexiconItem[]>();
  for (const item of bundle.items) {
    const key = item.w.trim().toLowerCase();
    const list = map.get(key);
    if (list) {
      list.push(item);
    } else {
      map.set(key, [item]);
    }
  }
  bundleIndexCache.set(bundle, map);
  return map;
}

function getNeighborEnglishWords(
  englishSentence: string | undefined,
  wordIndex: number | undefined
): string[] {
  if (!englishSentence || typeof wordIndex !== "number" || wordIndex < 0) {
    return [];
  }
  const enWords = englishSentence.match(/[A-Za-z]+(?:['’][A-Za-z]+)*/g);
  if (!enWords) return [];
  const neighbors: string[] = [];
  if (wordIndex > 0) neighbors.push(enWords[wordIndex - 1].toLowerCase());
  if (wordIndex + 1 < enWords.length) {
    neighbors.push(enWords[wordIndex + 1].toLowerCase());
  }
  return neighbors;
}

function collectCandidates(params: AlignSelectionParams): TurkishCandidate[] {
  const { result, bundle, isHighlighted, contextItem, englishSentence, wordIndex } =
    params;
  const surfaceLower = result.surface.trim().toLowerCase().replace(/’/g, "'");
  const lemmaLower = result.lemma.trim().toLowerCase().replace(/’/g, "'");
  const surfaceNoPos = surfaceLower.replace(/'s$/, "");

  const isStrictGrammar =
    !result.isPhrase &&
    (STRICT_GRAMMAR_PARTICLES.has(surfaceLower) ||
      STRICT_GRAMMAR_PARTICLES.has(lemmaLower));

  const candidates: TurkishCandidate[] = [];

  // Bağlamsal ikili eşdizim köprüsü (örn. "civil" + "engineering" -> "inşaat", "heavy" + "snow" -> "yoğun")
  const neighbors = getNeighborEnglishWords(englishSentence, wordIndex);
  for (const key of [surfaceNoPos, lemmaLower]) {
    const pairMap = CONTEXTUAL_PAIR_BRIDGES[key];
    if (!pairMap) continue;
    for (const nb of neighbors) {
      const nbBases = [nb, ...deriveEnglishBaseForms(nb)];
      for (const nKey of nbBases) {
        const pairTrs = pairMap[nKey];
        if (pairTrs) {
          for (const tr of pairTrs) {
            candidates.push(
              ...parseTurkishGlossIntoCandidates(tr, 1.04, true, false)
            );
          }
        }
      }
    }
  }

  // Saf İngilizce dilbilgisi parçacıkları ("the", "is", "of", "from", "don't" vb.)
  // Olumsuz/kısaltma biçimleri ("don't", "didn't", "haven't" vb.) asla olumlu köke ("do" -> "yapmak") düşmemeli!
  if (isStrictGrammar) {
    const bridge =
      surfaceLower in BILINGUAL_BRIDGE
        ? BILINGUAL_BRIDGE[surfaceLower]
        : !surfaceLower.includes("'") && lemmaLower in BILINGUAL_BRIDGE
          ? BILINGUAL_BRIDGE[lemmaLower]
          : [];
    for (const tr of bridge) {
      candidates.push(...parseTurkishGlossIntoCandidates(tr, 0.92, true, false));
    }
    return candidates;
  }

  const allowStopwordOnly =
    !result.isPhrase &&
    (surfaceLower in BILINGUAL_BRIDGE ||
      lemmaLower in BILINGUAL_BRIDGE ||
      result.pos === "bağlaç" ||
      result.pos === "edat" ||
      result.pos === "zamir" ||
      result.pos === "iyelik" ||
      result.pos === "tanımlık" ||
      result.pos === "işaret" ||
      result.pos === "belirleyici" ||
      result.pos === "belirteç" ||
      result.pos === "soru");

  // Katman 1: Doğrudan sözlük sonucu + kartın kendi hedef anlamı
  // Ayrılabilir çok kelimeli kalıbın ("put it on", "bring you down", "set those bags down") içindeki
  // nesne zamiri veya sıradan kelimeler hedef kalıbın bütün anlamını miras almamalı!
  const canUseContextTargetTr = (() => {
    if (!isHighlighted || !contextItem?.tr) return false;
    if (result.isPhrase) return true;
    const targetHead = contextItem.w.trim().toLowerCase();
    if (!targetHead.includes(" ")) return true;
    const headWords = new Set(
      targetHead
        .replace(/[^a-z\s'-]/g, " ")
        .split(/\s+/)
        .filter(Boolean)
    );
    return headWords.has(surfaceNoPos) || headWords.has(lemmaLower);
  })();

  if (canUseContextTargetTr && contextItem?.tr) {
    candidates.push(
      ...parseTurkishGlossIntoCandidates(
        contextItem.tr,
        1.03,
        allowStopwordOnly,
        true
      )
    );
  }
  if (result.found && result.tr) {
    candidates.push(
      ...parseTurkishGlossIntoCandidates(
        result.tr,
        1.0,
        allowStopwordOnly,
        true
      )
    );
  }
  if (result.phraseContext?.tr && canUseContextTargetTr) {
    candidates.push(
      ...parseTurkishGlossIntoCandidates(
        result.phraseContext.tr,
        0.96,
        allowStopwordOnly,
        true
      )
    );
  }

  // Katman 2: İkincil anlamlar
  for (const alt of result.alternatives) {
    candidates.push(
      ...parseTurkishGlossIntoCandidates(alt.tr, 0.91, allowStopwordOnly, true)
    );
  }

  // Katman 3: İki dilli yüksek frekanslı köprü sözlüğü
  const bridgeEntries = new Set<string>([
    ...(BILINGUAL_BRIDGE[surfaceNoPos] ?? []),
    ...(BILINGUAL_BRIDGE[lemmaLower] ?? []),
  ]);
  for (const tr of bridgeEntries) {
    candidates.push(
      ...parseTurkishGlossIntoCandidates(tr, 0.95, allowStopwordOnly, false)
    );
  }

  // Katman 4: Bundle + ek sözlük üzerinden aynı kök/yüzey ve 3-kelimeli PV tabanı
  const index = getBundleWordIndex(bundle);
  const lookupKeys = new Set<string>([surfaceNoPos, lemmaLower]);
  if (result.isPhrase) {
    const lemmaParts = lemmaLower.split(/\s+/).filter(Boolean);
    if (lemmaParts.length >= 3) {
      lookupKeys.add(lemmaParts.slice(0, 2).join(" "));
    }
  }
  for (const key of lookupKeys) {
    const items = index?.get(key);
    if (items) {
      for (const it of items) {
        candidates.push(
          ...parseTurkishGlossIntoCandidates(it.tr, 0.9, allowStopwordOnly, true)
        );
      }
    }
    const supp = SUPPLEMENTAL_GLOSSARY[key];
    if (supp) {
      candidates.push(
        ...parseTurkishGlossIntoCandidates(supp.tr, 0.89, allowStopwordOnly, true)
      );
    }
    const extra = EXTRA_SENSES[key];
    if (extra) {
      for (const s of extra) {
        candidates.push(
          ...parseTurkishGlossIntoCandidates(s.tr, 0.87, allowStopwordOnly, false)
        );
      }
    }
  }

  // Katman 5: Türetilmiş İngilizce kökler (acoustically->acoustic, reusable->use, warmest->warm)
  if (!result.isPhrase) {
    const derivedBases = new Set<string>([
      ...deriveEnglishBaseForms(surfaceNoPos),
      ...deriveEnglishBaseForms(lemmaLower),
    ]);
    for (const base of derivedBases) {
      const items = index?.get(base);
      if (items) {
        for (const it of items) {
          candidates.push(
            ...parseTurkishGlossIntoCandidates(it.tr, 0.81, false, true)
          );
        }
      }
      const supp = SUPPLEMENTAL_GLOSSARY[base];
      if (supp) {
        candidates.push(
          ...parseTurkishGlossIntoCandidates(supp.tr, 0.8, false, false)
        );
      }
      const bridge = BILINGUAL_BRIDGE[base];
      if (bridge) {
        for (const tr of bridge) {
          candidates.push(
            ...parseTurkishGlossIntoCandidates(tr, 0.81, false, false)
          );
        }
      }
    }
  }

  return candidates;
}

// ============================================================================
// Özel İsim + İngilizce ↔ Türkçe Fonetik Kök / Alıntı (Cognate) Eşleştirici
// ============================================================================

function toTurkishPhoneticSkeleton(englishWord: string): string {
  let s = englishWord.toLowerCase().replace(/[^a-z]/g, "");
  // Bilimsel/akademik alıntılar: cardiologist->kardiyolog, allergy->alerji, ecology->ekoloji
  s = s.replace(/gists?$/, "log").replace(/gy$/, "ji");
  s = s.replace(
    /(ically|ical|ally|tion|sion|ment|ness|ity|ism|ist|ics|ize|ise|ous|ive|ble|al|ic|ed|ly|es|s)$/,
    ""
  );
  if (s.length < 3) {
    s = englishWord.toLowerCase().replace(/[^a-z]/g, "");
  }
  return s
    .replace(/ph/g, "f")
    .replace(/sh/g, "s")
    .replace(/ch/g, "c")
    .replace(/th/g, "t")
    .replace(/ck/g, "k")
    .replace(/qu/g, "kv")
    .replace(/x/g, "ks")
    .replace(/c(?=[eiy])/g, "s")
    .replace(/c/g, "k")
    .replace(/w/g, "v")
    .replace(/y/g, "i")
    .replace(/([a-z])\1+/g, "$1");
}

function levenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  const dp = new Array<number>(n + 1);
  for (let j = 0; j <= n; j += 1) dp[j] = j;
  for (let i = 1; i <= m; i += 1) {
    let prev = dp[0];
    dp[0] = i;
    for (let j = 1; j <= n; j += 1) {
      const temp = dp[j];
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[j] = Math.min(dp[j] + 1, dp[j - 1] + 1, prev + cost);
      prev = temp;
    }
  }
  return dp[n];
}

function commonPrefixLen(a: string, b: string): number {
  const len = Math.min(a.length, b.length);
  let i = 0;
  while (i < len && a[i] === b[i]) i += 1;
  return i;
}

function findDirectSurfaceOrProperNounMatch(
  englishWord: string,
  wordTokens: TurkishSentenceToken[]
): { wordIndex: number; score: number } | null {
  const cleanEn = englishWord
    .replace(/['’]s$/i, "")
    .replace(/[^A-Za-z0-9]/g, "");
  // Tek büyük harf (örn. "Gate B" -> "B Kapısı", "Plan B" -> "B planı") tam büyük harf eşleşmesi
  if (cleanEn.length === 1 && /^[B-HJ-Z]$/.test(cleanEn)) {
    for (const tok of wordTokens) {
      if (tok.text === cleanEn) {
        return { wordIndex: tok.wordIndex, score: 0.94 };
      }
    }
    return null;
  }
  if (cleanEn.length < 2) return null;
  const lower = cleanEn.toLowerCase();
  if (STRICT_GRAMMAR_PARTICLES.has(lower)) return null;

  for (const tok of wordTokens) {
    if (tok.stemBeforeApostrophe === lower || tok.folded === lower) {
      return { wordIndex: tok.wordIndex, score: 0.96 };
    }
    if (lower.length >= 3 && tok.stemBeforeApostrophe.startsWith(lower)) {
      const rem = tok.stemBeforeApostrophe.slice(lower.length);
      if (
        isValidTurkishSuffixChain(lower, rem, {
          isVerb: false,
          allowDerivational: false,
        })
      ) {
        return { wordIndex: tok.wordIndex, score: 0.9 };
      }
    }
  }
  return null;
}

function findCognateMatch(
  englishWord: string,
  wordTokens: TurkishSentenceToken[]
): { wordIndex: number; score: number } | null {
  const direct = findDirectSurfaceOrProperNounMatch(englishWord, wordTokens);
  if (direct) return direct;

  const cleanEn = englishWord.toLowerCase().replace(/[^a-z]/g, "");
  if (cleanEn.length < 4 || STRICT_GRAMMAR_PARTICLES.has(cleanEn)) return null;

  const skel = toTurkishPhoneticSkeleton(cleanEn);
  if (skel.length < 4) return null;

  let best: { wordIndex: number; score: number } | null = null;

  for (const tok of wordTokens) {
    if (tok.folded.length < 4) continue;
    if (tok.folded[0] !== skel[0]) continue;

    const compareLen = Math.min(tok.folded.length, skel.length + 1);
    const tokSlice = tok.folded.slice(0, compareLen);
    const lcp = commonPrefixLen(skel, tokSlice);
    const dist = levenshtein(skel, tokSlice);
    const maxLen = Math.max(skel.length, tokSlice.length);
    const sim = 1 - dist / maxLen;

    if ((lcp >= 4 && sim >= 0.65) || (skel.length >= 5 && sim >= 0.76)) {
      const score = 0.68 + Math.min(0.16, sim * 0.16);
      if (!best || score > best.score) {
        best = { wordIndex: tok.wordIndex, score };
      }
    }
  }

  return best;
}

// ============================================================================
// Ana Eşleştirme Motoru
// ============================================================================

interface MatchCandidateHit {
  wordIndices: number[];
  score: number;
  isSubword: boolean;
  isSynonym: boolean;
  isDerived?: boolean;
  isGapped?: boolean;
}

/**
 * Cümledeki diğer İngilizce kelimelerin hangi Türkçe tokenları *doğrudan ve güçlü*
 * (alt-parça/eşanlamlı olmadan, >= 0.90) sahiplendiğini hızlıca hesaplar ve önbellekler.
 * Böylece "runway" ("uçak pisti") "plane"'e ait "Uçak"ı değil "piste"yi, "prop" ("sahne eşyası")
 * "stage"'e ait "Sahne"yi değil "dekor"u, "housemaster" "müdürü"nü seçer!
 */
interface StrongClaim {
  enWordIndex: number;
  score: number;
}

const sentenceClaimsCache = new Map<string, Map<number, StrongClaim[]>>();
const SENTENCE_CLAIMS_CACHE_LIMIT = 128;

function getStrongSentenceClaims(
  englishSentence: string | undefined,
  turkish: string,
  wordTokens: TurkishSentenceToken[],
  bundle: LexiconBundle | null
): Map<number, StrongClaim[]> {
  const empty = new Map<number, StrongClaim[]>();
  if (!englishSentence || !bundle || wordTokens.length === 0) return empty;

  const cacheKey = `${englishSentence}\0${turkish}`;
  const cached = sentenceClaimsCache.get(cacheKey);
  if (cached) return cached;

  const index = getBundleWordIndex(bundle);
  if (!index) return empty;

  const claims = new Map<number, StrongClaim[]>();
  const enWords = englishSentence.match(/[A-Za-z]+(?:['’-][A-Za-z]+)*/g);
  if (!enWords || enWords.length === 0) return empty;

  const addClaim = (trWordIdx: number, enWordIndex: number, score: number) => {
    let arr = claims.get(trWordIdx);
    if (!arr) {
      arr = [];
      claims.set(trWordIdx, arr);
    }
    const existing = arr.find((c) => c.enWordIndex === enWordIndex);
    if (existing) {
      if (score > existing.score) existing.score = score;
    } else {
      arr.push({ enWordIndex, score });
    }
  };

  for (let enIdx = 0; enIdx < enWords.length; enIdx += 1) {
    const raw = enWords[enIdx].toLowerCase().replace(/['’]s$/, "");
    if (raw.length < 3 || STRICT_GRAMMAR_PARTICLES.has(raw)) continue;

    // Bu İngilizce kelimenin doğrudan (alt-parçasız, eşanlamsız) 1. dereceden Türkçe karşılıklarını topla
    const forms = [raw, ...deriveEnglishBaseForms(raw).slice(0, 3)];
    const directGlosses: string[] = [];
    for (const f of forms) {
      const items = index.get(f);
      if (items) {
        for (const it of items) directGlosses.push(it.tr);
      }
      const supp = SUPPLEMENTAL_GLOSSARY[f];
      if (supp) directGlosses.push(supp.tr);
      const bridge = BILINGUAL_BRIDGE[f];
      if (bridge) {
        for (const b of bridge) directGlosses.push(b);
      }
      if (directGlosses.length > 0) break;
    }

    for (const gloss of directGlosses) {
      const directCands = parseTurkishGlossIntoCandidates(
        gloss,
        1.0,
        false,
        false
      ).filter((c) => !c.isSubword && !c.isSynonym && c.words.length <= 2);

      for (const cand of directCands) {
        if (cand.words.length === 1) {
          const w = cand.words[0];
          if (TURKISH_EXACT_ONLY_STOPWORDS.has(w)) continue;
          for (const tok of wordTokens) {
            const sc = scoreSingleWordMatch(w, tok);
            if (sc >= 0.9) {
              addClaim(tok.wordIndex, enIdx, sc);
            }
          }
        } else if (cand.words.length === 2 && wordTokens.length >= 2) {
          for (let i = 0; i <= wordTokens.length - 2; i += 1) {
            const s1 = scoreSingleWordMatch(cand.words[0], wordTokens[i]);
            if (s1 < 0.85) continue;
            const s2 = scoreSingleWordMatch(cand.words[1], wordTokens[i + 1]);
            if (s2 < 0.85) continue;
            const avg = (s1 + s2) / 2;
            addClaim(wordTokens[i].wordIndex, enIdx, Math.min(1, avg + 0.05));
            addClaim(wordTokens[i + 1].wordIndex, enIdx, Math.min(1, avg + 0.05));
          }
        }
      }
    }
  }

  if (sentenceClaimsCache.size >= SENTENCE_CLAIMS_CACHE_LIMIT) {
    const firstKey = sentenceClaimsCache.keys().next().value;
    if (firstKey !== undefined) sentenceClaimsCache.delete(firstKey);
  }
  sentenceClaimsCache.set(cacheKey, claims);
  return claims;
}

function matchCandidateAllHits(
  cand: TurkishCandidate,
  wordTokens: TurkishSentenceToken[],
  expectedRatio: number | null
): MatchCandidateHit[] {
  const m = cand.words.length;
  const n = wordTokens.length;
  if (m === 0 || n === 0) return [];

  const hits: MatchCandidateHit[] = [];
  const isSubword = Boolean(cand.isSubword);
  const isSynonym = Boolean(cand.isSynonym);

  if (m === 1) {
    const w = cand.words[0];
    const isExactOnlyStop = TURKISH_EXACT_ONLY_STOPWORDS.has(w);
    if (isExactOnlyStop && !cand.allowStopwordOnly) return [];

    for (let i = 0; i < n; i += 1) {
      const tok = wordTokens[i];
      const wordScore = scoreSingleWordMatch(w, tok);
      if (wordScore < 0.74) continue;

      if (isExactOnlyStop && wordScore < 0.96) continue;

      let posBonus = 0;
      if (expectedRatio !== null && n > 1) {
        const tokRatio = i / (n - 1);
        posBonus = (1 - Math.abs(tokRatio - expectedRatio)) * 0.03;
      }

      hits.push({
        wordIndices: [tok.wordIndex],
        score: wordScore * cand.weight + posBonus,
        isSubword,
        isSynonym,
      });
    }
    return hits;
  }

  // Çok kelimeli aday (2–6 kelime): bitişik tam sıra eşleşmesi
  if (m <= n) {
    for (let start = 0; start <= n - m; start += 1) {
      let sum = 0;
      let allMatched = true;
      for (let k = 0; k < m; k += 1) {
        const sc = scoreSingleWordMatch(cand.words[k], wordTokens[start + k]);
        if (sc < 0.72) {
          allMatched = false;
          break;
        }
        sum += sc;
      }
      if (!allMatched) continue;

      const avg = sum / m;
      const multiWordBonus = 0.14 + Math.min(0.16, (m - 2) * 0.045);
      let posBonus = 0;
      if (expectedRatio !== null && n > 1) {
        const midRatio = (start + (m - 1) / 2) / (n - 1);
        posBonus = (1 - Math.abs(midRatio - expectedRatio)) * 0.025;
      }
      hits.push({
        wordIndices: Array.from(
          { length: m },
          (_, k) => wordTokens[start + k].wordIndex
        ),
        score: avg * cand.weight + multiWordBonus + posBonus,
        isSubword,
        isSynonym,
      });
    }
  }

  // 2 kelimeli Türkçe deyim/birleşik fiil için 1 kelimelik araya girme desteği
  if (m === 2 && hits.length === 0 && n >= 3) {
    for (let i = 0; i <= n - 3; i += 1) {
      const s1 = scoreSingleWordMatch(cand.words[0], wordTokens[i]);
      if (s1 < 0.76) continue;
      const s2 = scoreSingleWordMatch(cand.words[1], wordTokens[i + 2]);
      if (s2 < 0.76) continue;

      const avg = (s1 + s2) / 2;
      hits.push({
        wordIndices: [wordTokens[i].wordIndex, wordTokens[i + 2].wordIndex],
        score: avg * cand.weight + 0.08,
        isSubword,
        isSynonym,
        isGapped: true,
      });
    }
  }

  return hits;
}

function applyClaimCompetitionPenalty(
  hit: MatchCandidateHit,
  claims: Map<number, StrongClaim[]>,
  ownWordIndices: Set<number>
): number {
  if (claims.size === 0 || ownWordIndices.size === 0) return hit.score;

  let claimedTokens = 0;
  let maxOtherScore = 0;

  for (const wi of hit.wordIndices) {
    const tokenClaims = claims.get(wi);
    if (!tokenClaims) continue;
    let strongOther = 0;
    for (const c of tokenClaims) {
      if (!ownWordIndices.has(c.enWordIndex) && c.score > strongOther) {
        strongOther = c.score;
      }
    }
    if (strongOther >= 0.9) {
      claimedTokens += 1;
      if (strongOther > maxOtherScore) maxOtherScore = strongOther;
    }
  }

  if (claimedTokens === 0) return hit.score;

  const ratioClaimed = claimedTokens / hit.wordIndices.length;

  // Arada başka kelime bulunan 2 kelimeli bir eşleşme ("Uçak [ıslak] piste"), başka bir
  // İngilizce kelimenin ("plane") doğrudan sahiplendiği sözcüğü köprüleyemez!
  if (hit.isGapped) {
    return hit.score - 0.45;
  }

  // Alt-parça ("uçak pisti" -> "uçak", "sahne eşyası" -> "sahne") veya eşanlamlı aday,
  // cümledeki başka bir kelimenin doğrudan sahiplendiği Türkçe kelimeyi ASLA çalmamalı!
  if (hit.isSubword || hit.isSynonym || hit.isDerived) {
    return hit.score - (0.34 + 0.1 * maxOtherScore) * ratioClaimed;
  }

  // Doğrudan tekil/çoklu aday bile olsa, başka bir kelime tam 1.00 sahipleniyorsa ve bizim
  // adayımızın ham gücü daha düşükse hafifçe geri çek
  if (hit.score < maxOtherScore - 0.02) {
    return hit.score - 0.2 * ratioClaimed;
  }

  return hit.score;
}

/**
 * Seçilen İngilizce kelime veya çok kelimeli kalıbın, hemen altındaki Türkçe
 * çeviri cümlesindeki karşılık gelen kelime(ler)ini çevrimdışı olarak bulur.
 */
export function alignSelectionToTurkish(
  params: AlignSelectionParams
): TurkishAlignmentResult {
  const { turkish, result, bundle, englishSentence, wordIndex, chunk } = params;
  if (!turkish || !turkish.trim()) {
    return { matchedWordIndices: [], confidence: 0 };
  }

  const tokens = tokenizeTurkishSentence(turkish);
  const wordTokens = tokens.filter((t) => t.isWord);
  if (wordTokens.length === 0) {
    return { matchedWordIndices: [], confidence: 0 };
  }

  let expectedRatio: number | null = null;
  if (englishSentence && typeof wordIndex === "number" && wordIndex >= 0) {
    const enWords = englishSentence.match(/[A-Za-z]+(?:['’-][A-Za-z]+)*/g);
    if (enWords && enWords.length > 1) {
      expectedRatio = Math.max(
        0,
        Math.min(1, wordIndex / (enWords.length - 1))
      );
    }
  }

  const ownWordIndices = new Set<number>();
  if (chunk?.wordIndices && chunk.wordIndices.length > 0) {
    for (const idx of chunk.wordIndices) ownWordIndices.add(idx);
  } else if (typeof wordIndex === "number" && wordIndex >= 0) {
    ownWordIndices.add(wordIndex);
  }

  const claims = getStrongSentenceClaims(
    englishSentence,
    turkish,
    wordTokens,
    bundle
  );

  const candidates = collectCandidates(params);
  let bestHit: MatchCandidateHit | null = null;
  let bestEffectiveScore = 0;

  for (const cand of candidates) {
    const hits = matchCandidateAllHits(cand, wordTokens, expectedRatio);
    for (const hit of hits) {
      const eff = applyClaimCompetitionPenalty(hit, claims, ownWordIndices);
      if (eff > bestEffectiveScore) {
        bestEffectiveScore = eff;
        bestHit = { ...hit, score: eff };
      }
    }
  }

  // Çok kelimeli kalıpta doğrudan tek bir aday tüm parçaları kapsamadıysa bileşenleri birleştir
  if (
    (!bestHit || bestHit.score < 0.72) &&
    result.isPhrase &&
    result.components &&
    result.components.length > 0
  ) {
    const unionSet = new Set<number>();
    let totalConf = 0;
    let matchedCompCount = 0;

    for (const comp of result.components) {
      const compLower = comp.lemma.toLowerCase();
      if (STRICT_GRAMMAR_PARTICLES.has(compLower)) continue;
      const compCands = parseTurkishGlossIntoCandidates(
        comp.tr,
        0.86,
        false,
        true
      );
      let compBest: MatchCandidateHit | null = null;
      for (const cc of compCands) {
        const hits = matchCandidateAllHits(cc, wordTokens, expectedRatio);
        for (const h of hits) {
          const eff = applyClaimCompetitionPenalty(h, claims, ownWordIndices);
          if (!compBest || eff > compBest.score) {
            compBest = { ...h, score: eff };
          }
        }
      }
      if (compBest && compBest.score >= 0.68) {
        for (const wi of compBest.wordIndices) unionSet.add(wi);
        totalConf += compBest.score;
        matchedCompCount += 1;
      }
    }

    if (unionSet.size > 0 && matchedCompCount > 0) {
      const sorted = Array.from(unionSet).sort((a, b) => a - b);
      const matchedPhrase = sorted
        .map((wi) => wordTokens[wi]?.text ?? "")
        .filter(Boolean)
        .join(" ");
      return {
        matchedWordIndices: sorted,
        confidence: Math.min(1, totalConf / matchedCompCount),
        matchedPhrase,
      };
    }
  }

  // Tireli bileşik kelimeler (örn. "nineteenth-century", "Over-rehearsing") veya
  // İngilizce bileşik kelimeler (örn. "woodworking" -> "wood" + "working")
  if (!result.isPhrase && (!bestHit || bestHit.score < 0.72)) {
    const index = getBundleWordIndex(bundle);
    const surfaceLower = result.surface.trim().toLowerCase();
    let compoundParts: string[] | null = null;

    if (surfaceLower.includes("-")) {
      compoundParts = surfaceLower.split("-").filter((p) => p.length >= 3);
    } else {
      const split = splitEnglishCompoundWord(surfaceLower, index);
      if (split) compoundParts = [split[0], split[1]];
    }

    if (compoundParts && compoundParts.length >= 2) {
      const unionSet = new Set<number>();
      let scoreSum = 0;
      let hitParts = 0;

      for (const part of compoundParts) {
        const partCands: TurkishCandidate[] = [];
        const partForms = [part, ...deriveEnglishBaseForms(part)];
        for (const pf of partForms) {
          const items = index?.get(pf);
          if (items) {
            for (const it of items) {
              partCands.push(
                ...parseTurkishGlossIntoCandidates(it.tr, 0.82, false, true)
              );
            }
          }
          const supp = SUPPLEMENTAL_GLOSSARY[pf];
          if (supp) {
            partCands.push(
              ...parseTurkishGlossIntoCandidates(supp.tr, 0.81, false, true)
            );
          }
          const bridge = BILINGUAL_BRIDGE[pf];
          if (bridge) {
            for (const b of bridge) {
              partCands.push(
                ...parseTurkishGlossIntoCandidates(b, 0.82, false, false)
              );
            }
          }
        }
        let partBest: MatchCandidateHit | null = null;
        for (const pc of partCands) {
          const hits = matchCandidateAllHits(pc, wordTokens, expectedRatio);
          for (const h of hits) {
            const eff = applyClaimCompetitionPenalty(h, claims, ownWordIndices);
            if (!partBest || eff > partBest.score) {
              partBest = { ...h, score: eff };
            }
          }
        }
        if (partBest && partBest.score >= 0.66) {
          for (const wi of partBest.wordIndices) unionSet.add(wi);
          scoreSum += partBest.score;
          hitParts += 1;
        }
      }

      if (unionSet.size > 0 && hitParts > 0) {
        const avg = scoreSum / hitParts + (hitParts >= 2 ? 0.1 : 0);
        if (!bestHit || avg > bestHit.score) {
          bestHit = {
            wordIndices: Array.from(unionSet),
            score: avg,
            isSubword: false,
            isSynonym: false,
          };
        }
      }
    }
  }

  // Özel isim / doğrudan yüzey / fonetik alıntı (cognate) yedeği (örn. Mars->Mars'ta, helicopter->helikopter)
  if ((!bestHit || bestHit.score < 0.66) && !result.isPhrase) {
    const cogSurface = findCognateMatch(result.surface, wordTokens);
    const cogLemma =
      result.lemma && result.lemma.toLowerCase() !== result.surface.toLowerCase()
        ? findCognateMatch(result.lemma, wordTokens)
        : null;
    const cog =
      cogSurface && cogLemma
        ? cogSurface.score >= cogLemma.score
          ? cogSurface
          : cogLemma
        : cogSurface ?? cogLemma;
    if (cog) {
      const cogHit: MatchCandidateHit = {
        wordIndices: [cog.wordIndex],
        score: cog.score,
        isSubword: false,
        isSynonym: false,
        isDerived: true,
      };
      const eff = applyClaimCompetitionPenalty(cogHit, claims, ownWordIndices);
      if (!bestHit || eff > bestHit.score) {
        bestHit = { ...cogHit, score: eff };
      }
    }
  }

  if (!bestHit || bestHit.score < 0.66) {
    return { matchedWordIndices: [], confidence: 0 };
  }

  const sorted = Array.from(new Set(bestHit.wordIndices)).sort((a, b) => a - b);
  const matchedPhrase = sorted
    .map((wi) => wordTokens[wi]?.text ?? "")
    .filter(Boolean)
    .join(" ");

  return {
    matchedWordIndices: sorted,
    confidence: Math.min(1, bestHit.score),
    matchedPhrase,
  };
}
