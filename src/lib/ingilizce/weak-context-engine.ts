import { GRADED_READINGS } from "./graded-readings";
import { splitHighlightedExample } from "./highlight";
import { LISTENING_PASSAGES } from "./listening-comprehension";
import { customWeakWordToLexiconItem } from "./lookup-weak-words";
import {
  LEXICON_TRACKS,
  type CustomWeakWord,
  type ExampleKind,
  type LexiconBundle,
  type LexiconItem,
  type LexiconTrack,
  type ProgressRecord,
} from "./types";
import {
  PASSAGE_TRANSITIONS,
  WEAK_CONTEXT_CATEGORIES,
  WEAK_CONTEXT_CATEGORY_BY_ID,
  WEAK_CONTEXT_SCENARIOS,
  WEAK_CONTEXT_SCENARIOS_BY_CATEGORY,
  WEAK_CONTEXT_THEMES,
  WEAK_CONTEXT_THEME_BY_ID,
  WEAK_CONTEXT_THEME_KEYWORD_SETS,
  getMatchingThemesForFilter,
  getTopicFilterLabelTr,
  hasLeadingFramePhrase,
  normalizeWeakContextTopicFilter,
  type PassageTransition,
  type WeakContextCategory,
  type WeakContextCategoryId,
  type WeakContextPassageLength,
  type WeakContextScenarioRegister,
  type WeakContextThemeProfile,
  type WeakContextTopicFilter,
  type WeakContextTopicId,
} from "./weak-context-themes";

export {
  WEAK_CONTEXT_CATEGORIES,
  WEAK_CONTEXT_CATEGORY_BY_ID,
  WEAK_CONTEXT_SCENARIOS,
  WEAK_CONTEXT_SCENARIOS_BY_CATEGORY,
  WEAK_CONTEXT_THEMES,
  WEAK_CONTEXT_THEME_BY_ID,
  getMatchingThemesForFilter,
  getTopicFilterLabelTr,
  normalizeWeakContextTopicFilter,
  type WeakContextCategory,
  type WeakContextCategoryId,
  type WeakContextPassageLength,
  type WeakContextScenarioRegister,
  type WeakContextThemeProfile,
  type WeakContextTopicFilter,
  type WeakContextTopicId,
};

export type WeakContextScope = "ALL" | LexiconTrack;
export type WeakContextSentencesPerWord = 2 | 3 | 4;
export type WeakContextTargetDensity = 2 | 3 | 4 | 5 | "mix";
export type WeakContextOrderMode = "interleaved" | "focused";
export type WeakContextStudyMode = "read" | "cloze";
export type WeakContextSourceKind =
  | "curated-passage"
  | "thematic-passage"
  | "corpus-multi"
  | "composed"
  | "corpus-single-fallback";

export type ConnectorCategory =
  | "contrast"
  | "condition"
  | "cause"
  | "time"
  | "addition";

export interface ConnectorDefinition {
  id: string;
  label: string;
  category: ConnectorCategory;
  categoryTr: string;
  meaningTr: string;
  tipTr: string;
  pattern: RegExp;
}

export interface DetectedConnector {
  id: string;
  label: string;
  category: ConnectorCategory;
  categoryTr: string;
  meaningTr: string;
  tipTr: string;
}

export const COMPLEX_CONNECTORS: readonly ConnectorDefinition[] = [
  // Zıtlık & Karşıtlık
  {
    id: "even-though",
    label: "even though",
    category: "contrast",
    categoryTr: "Zıtlık",
    meaningTr: "-e rağmen, olsa bile",
    tipTr: "Gerçek bir duruma rağmen beklenmedik bir sonuç doğduğunu vurgular; arkasından tam cümle gelir.",
    pattern: /\beven though\b/i,
  },
  {
    id: "although",
    label: "although",
    category: "contrast",
    categoryTr: "Zıtlık",
    meaningTr: "-e rağmen, her ne kadar",
    tipTr: "İki yargı arasında güçlü bir karşıtlık kurar; arkasından özne + fiil gelir.",
    pattern: /\balthough\b/i,
  },
  {
    id: "in-spite-of",
    label: "in spite of",
    category: "contrast",
    categoryTr: "Zıtlık",
    meaningTr: "-e rağmen",
    tipTr: "Arkasından tam cümle değil, isim veya -ing yapısı alır.",
    pattern: /\bin spite of\b/i,
  },
  {
    id: "despite",
    label: "despite",
    category: "contrast",
    categoryTr: "Zıtlık",
    meaningTr: "-e rağmen",
    tipTr: "Arkasından 'of' gelmez; doğrudan isim, zamir veya -ing alır.",
    pattern: /\bdespite\b/i,
  },
  {
    id: "whereas",
    label: "whereas",
    category: "contrast",
    categoryTr: "Karşıtlık",
    meaningTr: "oysa, -e karşılık",
    tipTr: "İki kişi, durum veya fikri doğrudan yan yana karşılaştırır.",
    pattern: /\bwhereas\b/i,
  },
  {
    id: "nevertheless",
    label: "nevertheless",
    category: "contrast",
    categoryTr: "Zıtlık",
    meaningTr: "yine de, buna rağmen",
    tipTr: "Önceki engeli kabul edip ana yargıyı güçlü biçimde bağlar.",
    pattern: /\bnevertheless\b/i,
  },
  {
    id: "nonetheless",
    label: "nonetheless",
    category: "contrast",
    categoryTr: "Zıtlık",
    meaningTr: "yine de, her şeye rağmen",
    tipTr: "Önceki zorluğa rağmen sonucun değişmediğini gösterir.",
    pattern: /\bnonetheless\b/i,
  },
  {
    id: "however",
    label: "however",
    category: "contrast",
    categoryTr: "Zıtlık",
    meaningTr: "ancak, bununla birlikte",
    tipTr: "Cümle akışının yönünü tersine çevirir; genelde noktalı virgül veya virgülle ayrılır.",
    pattern: /\bhowever\b/i,
  },
  {
    id: "rather-than",
    label: "rather than",
    category: "contrast",
    categoryTr: "Tercih",
    meaningTr: "-maktansa, yerine",
    tipTr: "Bir seçeneği diğerine tercih ettiğini keskin biçimde belirtir.",
    pattern: /\brather than\b/i,
  },
  {
    id: "instead-of",
    label: "instead of",
    category: "contrast",
    categoryTr: "Tercih",
    meaningTr: "yerine",
    tipTr: "Yapılmayan alternatifi gösterir; arkasından isim veya -ing alır.",
    pattern: /\binstead of\b/i,
  },
  {
    id: "on-the-other-hand",
    label: "on the other hand",
    category: "contrast",
    categoryTr: "Karşıtlık",
    meaningTr: "öte yandan",
    tipTr: "Konunun ikinci, zıt yüzüne geçiş yapar.",
    pattern: /\bon the other hand\b/i,
  },
  {
    id: "while",
    label: "while",
    category: "contrast",
    categoryTr: "Zıtlık / Zaman",
    meaningTr: "iken; oysa",
    tipTr: "Aynı anda olan iki eylemi veya iki zıt durumu tek cümlede birleştirir.",
    pattern: /\bwhile\b/i,
  },
  {
    id: "though",
    label: "though",
    category: "contrast",
    categoryTr: "Zıtlık",
    meaningTr: "gerçi, -se de, yine de",
    tipTr: "Cümle başında 'although' gibi, cümle sonunda 'yine de' tadında kullanılır.",
    pattern: /\bthough\b/i,
  },
  // Koşul
  {
    id: "provided-that",
    label: "provided that",
    category: "condition",
    categoryTr: "Koşul",
    meaningTr: "şartıyla, koşuluyla",
    tipTr: "Anlaşmanın veya sonucun gerçekleşmesi için net şart koyar.",
    pattern: /\bprovided(?:\s+that)?\b/i,
  },
  {
    id: "as-long-as",
    label: "as long as",
    category: "condition",
    categoryTr: "Koşul",
    meaningTr: "-dığı sürece, yeter ki",
    tipTr: "Bir koşul devam ettiği sürece sonucun geçerli kalacağını belirtir.",
    pattern: /\bas long as\b/i,
  },
  {
    id: "unless",
    label: "unless",
    category: "condition",
    categoryTr: "Koşul",
    meaningTr: "-medikçe, -mazsa",
    tipTr: "'if ... not' anlamı taşır; arkasından olumlu fiil gelir.",
    pattern: /\bunless\b/i,
  },
  {
    id: "even-if",
    label: "even if",
    category: "condition",
    categoryTr: "Koşul",
    meaningTr: "-se bile",
    tipTr: "Varsayımsal bir durum gerçekleşse bile sonucun değişmeyeceğini vurgular.",
    pattern: /\beven if\b/i,
  },
  {
    id: "whether",
    label: "whether",
    category: "condition",
    categoryTr: "Seçenek",
    meaningTr: "-ip -mediği; ister ... ister",
    tipTr: "İki olasılık veya belirsizlik arasında karar/durum bildirir.",
    pattern: /\bwhether\b/i,
  },
  {
    id: "otherwise",
    label: "otherwise",
    category: "condition",
    categoryTr: "Koşul",
    meaningTr: "aksi takdirde, yoksa",
    tipTr: "Önceki öneri yapılmazsa ortaya çıkacak sonucu gösterir.",
    pattern: /\botherwise\b/i,
  },
  {
    id: "in-case",
    label: "in case",
    category: "condition",
    categoryTr: "Önlem",
    meaningTr: "olur da, ihtimaline karşı",
    tipTr: "Olası bir duruma karşı önceden alınan tedbiri bağlar.",
    pattern: /\bin case\b/i,
  },
  // Sebep & Sonuç
  {
    id: "therefore",
    label: "therefore",
    category: "cause",
    categoryTr: "Sonuç",
    meaningTr: "bu nedenle, dolayısıyla",
    tipTr: "Önceki gerekçeden mantıksal sonuca geçiş yapar.",
    pattern: /\btherefore\b/i,
  },
  {
    id: "consequently",
    label: "consequently",
    category: "cause",
    categoryTr: "Sonuç",
    meaningTr: "sonuç olarak, bunun sonucunda",
    tipTr: "Doğrudan neden-sonuç zincirini resmî ve net biçimde kurar.",
    pattern: /\bconsequently\b/i,
  },
  {
    id: "as-a-result",
    label: "as a result",
    category: "cause",
    categoryTr: "Sonuç",
    meaningTr: "sonuç olarak",
    tipTr: "Önceki olayın somut çıktısını öne çıkarır.",
    pattern: /\bas a result\b/i,
  },
  {
    id: "so-that",
    label: "so that",
    category: "cause",
    categoryTr: "Amaç",
    meaningTr: "-sın diye, amacıyla",
    tipTr: "Bir eylemin hangi hedefle yapıldığını bağlar.",
    pattern: /\bso that\b/i,
  },
  {
    id: "due-to",
    label: "due to",
    category: "cause",
    categoryTr: "Sebep",
    meaningTr: "-den dolayı, nedeniyle",
    tipTr: "Arkasından cümle değil, isim öbeği alır.",
    pattern: /\bdue to\b/i,
  },
  {
    id: "because",
    label: "because",
    category: "cause",
    categoryTr: "Sebep",
    meaningTr: "çünkü, -dığı için",
    tipTr: "Doğrudan sebep bildiren yan cümle kurar.",
    pattern: /\bbecause\b/i,
  },
  {
    id: "since",
    label: "since",
    category: "cause",
    categoryTr: "Sebep / Zaman",
    meaningTr: "-dığı için; -den beri",
    tipTr: "Cümle başında çoğunlukla 'mademki / -dığı için' gerekçesi kurar.",
    pattern: /\bsince\b/i,
  },
  // Zaman & Akış
  {
    id: "meanwhile",
    label: "meanwhile",
    category: "time",
    categoryTr: "Zaman",
    meaningTr: "bu arada, o esnada",
    tipTr: "Paralel yürüyen ikinci olaya geçiş yapar.",
    pattern: /\bmeanwhile\b/i,
  },
  {
    id: "whenever",
    label: "whenever",
    category: "time",
    categoryTr: "Zaman",
    meaningTr: "her ne zaman, -dıkça",
    tipTr: "Tekrarlanan bir tetikleyici anı ana eyleme bağlar.",
    pattern: /\bwhenever\b/i,
  },
  {
    id: "until",
    label: "until",
    category: "time",
    categoryTr: "Zaman",
    meaningTr: "-e kadar, -inceye dek",
    tipTr: "Eylemin ne zamana kadar sürdüğünü veya beklediğini sınırlar.",
    pattern: /\buntil\b/i,
  },
  {
    id: "once",
    label: "once",
    category: "time",
    categoryTr: "Zaman",
    meaningTr: "-ince, bir kez ... -dığında",
    tipTr: "İlk aşama tamamlanır tamamlanmaz ikinci adımın başlayacağını bildirir.",
    pattern: /\bonce\b/i,
  },
  // Ekleme & Pekiştirme
  {
    id: "furthermore",
    label: "furthermore",
    category: "addition",
    categoryTr: "Ekleme",
    meaningTr: "dahası, ayrıca",
    tipTr: "Mevcut argümanı güçlendiren yeni bir kanıt ekler.",
    pattern: /\bfurthermore\b/i,
  },
  {
    id: "moreover",
    label: "moreover",
    category: "addition",
    categoryTr: "Ekleme",
    meaningTr: "üstelik, buna ek olarak",
    tipTr: "Önceki noktaya ek ağırlık katan ikinci bir bilgi sunar.",
    pattern: /\bmoreover\b/i,
  },
];

/**
 * Cümlede yer alan karmaşık bağlaçları (zıtlık, koşul, sebep, zaman, ekleme)
 * yinelenmeden tespit eder; `even though` bulunduğunda `though`'ı tekrar saymaz.
 */
export function detectSentenceConnectors(sentence: string): DetectedConnector[] {
  if (!sentence) return [];
  const found: DetectedConnector[] = [];
  const seenIds = new Set<string>();

  for (const def of COMPLEX_CONNECTORS) {
    if (def.id === "though" && seenIds.has("even-though")) continue;
    if (def.pattern.test(sentence)) {
      seenIds.add(def.id);
      found.push({
        id: def.id,
        label: def.label,
        category: def.category,
        categoryTr: def.categoryTr,
        meaningTr: def.meaningTr,
        tipTr: def.tipTr,
      });
    }
  }
  return found;
}

const TRACK_RANK: Record<LexiconTrack, number> = {
  A1: 1,
  A2: 2,
  B1: 3,
  B2: 4,
  C1: 5,
  C2: 6,
  PV: 4,
  GK: 3,
  ED: 4,
};

const FUNCTION_WORDS = new Set([
  "a", "an", "the", "and", "or", "but", "so", "for", "nor", "yet",
  "in", "on", "at", "to", "from", "of", "by", "with", "about", "into",
  "over", "under", "after", "before", "between", "through", "during", "without",
  "i", "me", "my", "mine", "myself", "you", "your", "yours", "yourself",
  "he", "him", "his", "himself", "she", "her", "hers", "herself",
  "it", "its", "itself", "we", "us", "our", "ours", "ourselves",
  "they", "them", "their", "theirs", "themselves",
  "this", "that", "these", "those", "there", "here",
  "am", "is", "are", "was", "were", "be", "been", "being",
  "do", "does", "did", "done", "doing", "have", "has", "had", "having",
  "can", "could", "will", "would", "shall", "should", "may", "might", "must",
  "not", "no", "yes", "if", "when", "where", "why", "how", "who", "whom",
  "whose", "which", "what", "all", "some", "any", "every", "each",
  "more", "most", "very", "too", "also", "just", "only", "still", "even",
  "then", "than", "as", "up", "out", "off", "down", "back", "now", "well",
  "don't", "doesn't", "didn't", "can't", "couldn't", "won't", "wouldn't",
  "shouldn't", "isn't", "aren't", "wasn't", "weren't", "haven't", "hasn't",
  "hadn't", "i'm", "you're", "he's", "she's", "it's", "we're", "they're",
  "i've", "you've", "we've", "they've", "i'll", "you'll", "he'll", "she'll",
  "we'll", "they'll", "i'd", "you'd", "he'd", "she'd", "we'd", "they'd",
  "that's", "there's", "let's", "one", "two", "three", "four", "five",
  "many", "few", "several", "most", "both", "neither", "either", "everyone",
  "someone", "anyone", "nobody", "everything", "nothing", "something",
]);

/**
 * İngilizce ve Türkçe cümle başında özel isim / kişi adı / yer adı olup
 * küçük harfe çevrilmemesi gereken sözcükler.
 */
const PROPER_NOUN_STARTERS = new Set([
  // Kişi adları (sözlükteki cins isimlerle çakışabilecekler dahil)
  "mark", "bill", "will", "jack", "john", "mary", "sarah", "tom", "anna",
  "david", "emily", "alex", "lisa", "emma", "james", "daniel", "michael",
  "rachel", "claire", "grace", "rose", "paul", "peter", "chris", "kevin",
  "laura", "maria", "sophia", "lucas", "noah", "liam", "olivia", "elena",
  "maya", "ethan", "sam", "ben", "kate", "jake", "ryan", "max", "leo",
  "nina", "hannah", "adam", "eric", "nick", "owen", "chloe", "henry",
  "george", "frank", "helen", "julia", "alice", "robert", "thomas",
  "william", "richard", "charles", "joseph", "andrew", "brian", "jason",
  "justin", "nathan", "patrick", "samuel", "stephen", "timothy", "victor",
  "walter", "arthur", "edward", "martin", "philip", "simon", "albert",
  "roger", "alan", "carl", "gary", "greg", "jeff", "keith", "larry",
  "scott", "terry", "wayne", "bruce", "craig", "derek", "dylan", "aaron",
  "austin", "caleb", "colin", "evan", "gavin", "grant", "ian", "isaac",
  "jared", "joel", "kyle", "logan", "mason", "miles", "nolan", "oscar",
  "sean", "seth", "shane", "todd", "tyler", "wyatt", "amy", "beth", "cara",
  "dana", "dawn", "erin", "gina", "gwen", "jade", "jane", "jean", "jill",
  "joan", "jodi", "judy", "june", "kara", "kim", "leah", "lily", "lori",
  "lucy", "lynn", "meg", "mona", "nora", "pam", "rita", "rosa", "ruby",
  "ruth", "sara", "tara", "tina", "vera", "zoe", "marcus", "elizabeth",
  "jennifer", "jessica", "amanda", "melissa", "rebecca", "stephanie",
  "nicole", "megan", "natalie", "victoria", "catherine", "christine",
  "diana", "diane", "donna", "susan", "karen", "nancy", "betty", "linda",
  "barbara", "patricia", "margaret", "sandra", "ashley", "kimberly",
  "emre", "ahmet", "mehmet", "ayşe", "fatma", "elif", "can", "deniz",
  "zeynep", "selin", "burak", "kerem", "murat", "ali", "veli", "kemal",
  // Günler, aylar, diller, milletler, kıtalar, ülkeler, şehirler
  "monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday",
  "january", "february", "march", "april", "may", "july", "august",
  "september", "october", "november", "december",
  "pazartesi", "salı", "çarşamba", "perşembe", "cuma", "cumartesi", "pazar",
  "ocak", "şubat", "mart", "nisan", "mayıs", "haziran", "temmuz",
  "ağustos", "eylül", "ekim", "kasım", "aralık",
  "english", "turkish", "american", "british", "european", "asian", "african",
  "french", "german", "spanish", "italian", "japanese", "chinese", "korean",
  "russian", "arabic", "greek", "indian", "canadian", "australian", "mexican",
  "brazilian", "dutch", "swedish", "norwegian", "polish", "swiss",
  "ingilizce", "türkçe", "almanca", "fransızca", "ispanyolca", "japonca",
  "çince", "rusça", "arapça", "italyanca", "korece", "türk", "amerikan",
  "avrupa", "asya", "afrika", "amerika", "avustralya", "türkiye", "almanya",
  "fransa", "ingiltere", "italya", "ispanya", "japonya", "çin", "kanada",
  "rusya", "yunanistan", "hollanda", "isviçre", "brezilya", "meksika",
  "london", "paris", "boston", "chicago", "seattle", "miami", "berlin",
  "madrid", "rome", "tokyo", "seoul", "beijing", "sydney", "toronto",
  "vancouver", "dublin", "vienna", "prague", "athens", "istanbul", "ankara",
  "izmir", "california", "texas", "florida", "washington", "manhattan",
  "brooklyn", "harvard", "oxford", "cambridge", "stanford", "nasa", "unesco",
  "google", "apple", "amazon", "microsoft", "earth", "mars", "jupiter",
  "christmas", "thanksgiving", "easter", "ramadan",
]);

const IRREGULAR_TO_BASE: Record<string, string> = {
  arose: "arise", arisen: "arise",
  ate: "eat", eaten: "eat",
  became: "become",
  began: "begin", begun: "begin",
  bent: "bend",
  blew: "blow", blown: "blow",
  bought: "buy",
  bound: "bind",
  broke: "break", broken: "break",
  brought: "bring",
  built: "build",
  caught: "catch",
  chose: "choose", chosen: "choose",
  came: "come",
  dealt: "deal",
  drew: "draw", drawn: "draw",
  drank: "drink", drunk: "drink",
  drove: "drive", driven: "drive",
  dug: "dig",
  fell: "fall", fallen: "fall",
  fed: "feed",
  felt: "feel",
  fled: "flee",
  flew: "fly", flown: "fly",
  forbade: "forbid", forbidden: "forbid",
  foresaw: "foresee", foreseen: "foresee",
  forgot: "forget", forgotten: "forget",
  forgave: "forgive", forgiven: "forgive",
  fought: "fight",
  found: "find",
  froze: "freeze", frozen: "freeze",
  gave: "give", given: "give",
  got: "get", gotten: "get",
  grew: "grow", grown: "grow",
  heard: "hear",
  held: "hold",
  hid: "hide", hidden: "hide",
  hung: "hang",
  kept: "keep",
  knew: "know", known: "know",
  laid: "lay",
  led: "lead",
  left: "leave",
  lent: "lend",
  lit: "light",
  lost: "lose",
  made: "make",
  meant: "mean",
  met: "meet",
  misled: "mislead",
  misunderstood: "misunderstand",
  overcame: "overcome",
  overheard: "overhear",
  oversaw: "oversee", overseen: "oversee",
  overtook: "overtake", overtaken: "overtake",
  paid: "pay",
  ran: "run",
  rang: "ring", rung: "ring",
  rebuilt: "rebuild",
  repaid: "repay",
  rewrote: "rewrite", rewritten: "rewrite",
  rode: "ride", ridden: "ride",
  rose: "rise", risen: "rise",
  said: "say",
  sang: "sing", sung: "sing",
  sank: "sink", sunk: "sink",
  sat: "sit",
  saw: "see", seen: "see",
  sent: "send",
  shook: "shake", shaken: "shake",
  shot: "shoot",
  shown: "show",
  shrank: "shrink", shrunk: "shrink",
  slept: "sleep",
  slid: "slide",
  sold: "sell",
  sought: "seek",
  spent: "spend",
  spoke: "speak", spoken: "speak",
  sprang: "spring", sprung: "spring",
  stole: "steal", stolen: "steal",
  stood: "stand",
  strove: "strive", striven: "strive",
  struck: "strike",
  stuck: "stick",
  swam: "swim", swum: "swim",
  swept: "sweep",
  swore: "swear", sworn: "swear",
  swung: "swing",
  taught: "teach",
  thought: "think",
  threw: "throw", thrown: "throw",
  told: "tell",
  took: "take", taken: "take",
  tore: "tear", torn: "tear",
  understood: "understand",
  undertook: "undertake", undertaken: "undertake",
  underwent: "undergo", undergone: "undergo",
  went: "go", gone: "go",
  wept: "weep",
  withdrew: "withdraw", withdrawn: "withdraw",
  withstood: "withstand",
  woke: "wake", woken: "wake",
  won: "win",
  wore: "wear", worn: "wear",
  wound: "wind",
  wove: "weave", woven: "weave",
  wrote: "write", written: "write",
  children: "child",
  men: "man",
  women: "woman",
  people: "person",
  feet: "foot",
  teeth: "tooth",
  mice: "mouse",
  crises: "crisis",
  analyses: "analysis",
  hypotheses: "hypothesis",
  phenomena: "phenomenon",
  criteria: "criterion",
  better: "good",
  best: "good",
  worse: "bad",
  worst: "bad",
};

const TOKEN_RE = /[a-z]+(?:['’-][a-z]+)*/gi;

/**
 * Bir İngilizce kelime token'ını tekil kök adayı dizisine indirger
 * (sözlük anahtarlarıyla hızlı O(1) eşleşme için).
 */
export function getTokenBaseCandidates(rawToken: string): string[] {
  const lower = rawToken.toLowerCase().replace(/’/g, "'").replace(/^'+|'+$/g, "");
  if (!lower || lower.length < 2) return [];
  const out: string[] = [lower];

  const strippedPossessive = lower.endsWith("'s") ? lower.slice(0, -2) : lower;
  if (strippedPossessive !== lower && strippedPossessive.length >= 2) {
    out.push(strippedPossessive);
  }

  const base = strippedPossessive;
  const irr = IRREGULAR_TO_BASE[base];
  if (irr && !out.includes(irr)) out.push(irr);

  if (base.length > 4 && base.endsWith("ies")) {
    out.push(base.slice(0, -3) + "y");
  } else if (base.length > 4 && base.endsWith("ves")) {
    out.push(base.slice(0, -3) + "f");
    out.push(base.slice(0, -3) + "fe");
  } else if (base.length > 4 && base.endsWith("es")) {
    out.push(base.slice(0, -2));
    out.push(base.slice(0, -1));
  } else if (
    base.length > 3 &&
    base.endsWith("s") &&
    !base.endsWith("ss") &&
    !base.endsWith("us") &&
    !base.endsWith("is")
  ) {
    out.push(base.slice(0, -1));
  }

  if (base.length > 5 && base.endsWith("ied")) {
    out.push(base.slice(0, -3) + "y");
  } else if (base.length > 4 && base.endsWith("ed")) {
    const stem = base.slice(0, -2);
    out.push(stem);
    out.push(stem + "e");
    if (stem.length >= 3 && stem[stem.length - 1] === stem[stem.length - 2]) {
      out.push(stem.slice(0, -1));
    }
  }

  if (base.length > 5 && base.endsWith("ing")) {
    const stem = base.slice(0, -3);
    out.push(stem);
    out.push(stem + "e");
    if (stem.length >= 3 && stem[stem.length - 1] === stem[stem.length - 2]) {
      out.push(stem.slice(0, -1));
    }
    if (stem.endsWith("y") && stem.length >= 2) {
      out.push(stem.slice(0, -1) + "ie");
    }
  }

  if (base.length > 5 && base.endsWith("ier")) {
    out.push(base.slice(0, -3) + "y");
  } else if (base.length > 5 && base.endsWith("iest")) {
    out.push(base.slice(0, -4) + "y");
  } else if (base.length > 4 && base.endsWith("ly")) {
    const stem = base.slice(0, -2);
    if (stem.endsWith("i")) {
      out.push(stem.slice(0, -1) + "y");
    } else {
      out.push(stem);
    }
  }

  return out;
}

export function normalizeHeadwordKey(word: string): string {
  return word
    .toLowerCase()
    .replace(/’/g, "'")
    .replace(/\([^)]*\)/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function extractHeadwordLookupKeys(word: string): string[] {
  const cleaned = normalizeHeadwordKey(word)
    .replace(/\s*\+\s*.*$/, "")
    .replace(/[?!]+$/g, "")
    .trim();
  if (!cleaned) return [];
  const parts = cleaned.split(/\s*\/\s*/).filter(Boolean);
  const keys: string[] = [];
  for (const part of parts) {
    const p = part.trim();
    if (p && !keys.includes(p)) keys.push(p);
  }
  return keys;
}

export interface CorpusSentenceEntry {
  sentenceId: string;
  en: string;
  tr: string;
  kind: ExampleKind;
  sourceItemId: string;
  sourceTrack: LexiconTrack;
  sourceWord: string;
  wordCount: number;
  contentKeys: string[];
  tokenSet?: Set<string>;
  connectors?: DetectedConnector[];
}

function getEntryTokenSet(entry: CorpusSentenceEntry): Set<string> {
  if (entry.tokenSet === undefined) {
    const raw = entry.en.match(TOKEN_RE);
    const set = new Set<string>();
    if (raw) {
      for (let i = 0; i < raw.length; i += 1) {
        set.add(raw[i].toLowerCase().replace(/’/g, "'"));
      }
    }
    entry.tokenSet = set;
  }
  return entry.tokenSet;
}

function getEntryConnectors(entry: CorpusSentenceEntry): DetectedConnector[] {
  if (entry.connectors === undefined) {
    entry.connectors = detectSentenceConnectors(entry.en);
  }
  return entry.connectors;
}

export interface CuratedPassageEntry {
  passageId: string;
  source: "graded-reading" | "listening" | "scenario-story";
  topicId: WeakContextTopicId;
  topicTitleTr: string;
  topicTitleEn: string;
  level: LexiconTrack;
  sentences: { en: string; tr: string }[];
  fullEn: string;
  fullTr: string;
  contentKeys: string[];
}

export interface WeakContextCorpusIndex {
  sentences: CorpusSentenceEntry[];
  curatedPassages: CuratedPassageEntry[];
  wordToSentenceIds: Map<string, number[]>;
  wordToCuratedPassageIds: Map<string, number[]>;
  itemOwnSentenceIds: Map<string, number[]>;
  lemmaToItemIds: Map<string, string[]>;
  lemmaMinRank: Map<string, number>;
  itemById: Map<string, LexiconItem>;
}

const corpusIndexCache = new WeakMap<LexiconBundle, WeakContextCorpusIndex>();

const ABBREV_PROTECT_RE = /\b(Mr|Mrs|Ms|Dr|Prof|St|U\.S|e\.g|i\.e|a\.m|p\.m)\./g;

function splitParagraphSentencesSafe(text: string): string[] {
  const placeholder = "\u0000";
  const protectedText = text.trim().replace(ABBREV_PROTECT_RE, `$1${placeholder}`);
  const parts = protectedText
    .split(/(?<=[.!?])\s+(?=[A-ZÇĞİÖŞÜ"“])/)
    .map((s) => s.replaceAll(placeholder, ".").trim())
    .filter(Boolean);
  return parts.length > 0 ? parts : [text.trim()];
}

function matchesTopicFilter(
  topicId: WeakContextTopicId,
  filter: WeakContextTopicFilter
): boolean {
  if (filter === "auto") return true;
  if (filter.startsWith("cat:")) {
    const catId = filter.slice(4);
    return WEAK_CONTEXT_THEME_BY_ID[topicId]?.categoryId === catId;
  }
  return topicId === filter;
}

function getCategoryMetaForTopic(topicId: WeakContextTopicId): {
  categoryId: WeakContextCategoryId;
  categoryTitleTr: string;
} {
  const theme = WEAK_CONTEXT_THEME_BY_ID[topicId] ?? WEAK_CONTEXT_THEMES[0];
  const cat = WEAK_CONTEXT_CATEGORY_BY_ID[theme.categoryId];
  return {
    categoryId: theme.categoryId,
    categoryTitleTr: cat?.shortLabelTr ?? cat?.titleTr ?? "Genel",
  };
}

function classifyBestThemeFromContentKeys(
  contentKeys: readonly string[],
  fallbackText = ""
): WeakContextTopicId {
  let bestId: WeakContextTopicId = WEAK_CONTEXT_THEMES[0].id;
  let bestHits = -1;
  const lowerFallback = fallbackText.toLowerCase();

  for (let t = 0; t < WEAK_CONTEXT_THEMES.length; t += 1) {
    const theme = WEAK_CONTEXT_THEMES[t];
    const kwSet = WEAK_CONTEXT_THEME_KEYWORD_SETS[theme.id];
    let hits = 0;
    for (let i = 0; i < contentKeys.length; i += 1) {
      if (kwSet.has(contentKeys[i])) hits += 2;
    }
    if (lowerFallback) {
      if (
        theme.id === "sc-central-park-day" &&
        /\b(?:new york|manhattan|brooklyn|central park|soho|hudson|broadway)\b/.test(lowerFallback)
      ) {
        hits += 8;
      } else if (
        theme.id === "sc-weather-seasons" &&
        /\b(?:weather|rain|sunlight|forecast|snow|breeze|storm|autumn|spring|summer|winter)\b/.test(lowerFallback)
      ) {
        hits += 6;
      } else if (
        theme.id === "sc-uber-driver" &&
        /\b(?:uber|lyft|rideshare|pickup|driver|traffic)\b/.test(lowerFallback)
      ) {
        hits += 6;
      } else if (
        theme.id === "sc-bank-account" &&
        /\b(?:checking|savings|banker|overdraft|routing|teller)\b/.test(lowerFallback)
      ) {
        hits += 6;
      } else if (
        theme.id === "sc-mcdonalds-drive-thru" &&
        /\b(?:drive-thru|mcdonald|combo|fries|ketchup|napkin)\b/.test(lowerFallback)
      ) {
        hits += 6;
      }
    }
    if (hits > bestHits) {
      bestHits = hits;
      bestId = theme.id;
    }
  }
  return bestId;
}

/**
 * 34.048 cümlelik tüm US English sözlük korpusu + 186 gerçek okuma/dinleme yazısı üzerinde
 * tek seferlik, WeakMap önbellekli ters kelime indeksi kurar.
 */
export function getWeakContextCorpusIndex(
  bundle: LexiconBundle
): WeakContextCorpusIndex {
  const cached = corpusIndexCache.get(bundle);
  if (cached) return cached;

  const itemById = new Map<string, LexiconItem>();
  const lemmaToItemIds = new Map<string, string[]>();
  const lemmaMinRank = new Map<string, number>();

  for (let i = 0; i < bundle.items.length; i += 1) {
    const item = bundle.items[i];
    itemById.set(item.id, item);
    const keys = extractHeadwordLookupKeys(item.w);
    const rank = TRACK_RANK[item.t];
    for (const key of keys) {
      if (key.includes(" ")) continue;
      let ids = lemmaToItemIds.get(key);
      if (!ids) {
        ids = [];
        lemmaToItemIds.set(key, ids);
      }
      ids.push(item.id);

      const prevRank = lemmaMinRank.get(key);
      if (prevRank === undefined || rank < prevRank) {
        lemmaMinRank.set(key, rank);
      }
    }
  }

  const extractContentKeys = (text: string): { keys: string[]; wordCount: number } => {
    const rawTokens = text.match(TOKEN_RE);
    if (!rawTokens) return { keys: [], wordCount: 0 };
    const keys: string[] = [];
    const seenKeys = new Set<string>();
    for (let t = 0; t < rawTokens.length; t += 1) {
      const lowerTok = rawTokens[t].toLowerCase().replace(/’/g, "'");
      if (FUNCTION_WORDS.has(lowerTok)) continue;
      const candidates = getTokenBaseCandidates(lowerTok);
      let matchedKey: string | null = null;
      for (let c = 0; c < candidates.length; c += 1) {
        const cand = candidates[c];
        if (lemmaToItemIds.has(cand)) {
          matchedKey = cand;
          break;
        }
      }
      const indexKey = matchedKey ?? lowerTok;
      if (!seenKeys.has(indexKey)) {
        seenKeys.add(indexKey);
        keys.push(indexKey);
      }
    }
    return { keys, wordCount: rawTokens.length };
  };

  const sentences: CorpusSentenceEntry[] = [];
  const wordToSentenceIds = new Map<string, number[]>();
  const itemOwnSentenceIds = new Map<string, number[]>();
  const seenEnLower = new Set<string>();

  const addSentence = (
    item: LexiconItem,
    sIdx: number,
    kind: ExampleKind,
    rawEn: string | undefined,
    rawTr: string | undefined,
    ownIds: number[]
  ) => {
    if (kind === "warn" || !rawEn || !rawTr) return;
    const en = rawEn.trim();
    const tr = rawTr.trim();
    if (en.length < 18 || !tr) return;

    const dedupeKey = en.toLowerCase();
    if (seenEnLower.has(dedupeKey)) return;
    seenEnLower.add(dedupeKey);

    const { keys: contentKeys, wordCount } = extractContentKeys(en);
    if (wordCount < 4) return;

    const sentIdx = sentences.length;
    for (let k = 0; k < contentKeys.length; k += 1) {
      const indexKey = contentKeys[k];
      let list = wordToSentenceIds.get(indexKey);
      if (!list) {
        list = [];
        wordToSentenceIds.set(indexKey, list);
      }
      list.push(sentIdx);
    }

    sentences.push({
      sentenceId: `${item.id}#${sIdx}`,
      en,
      tr,
      kind,
      sourceItemId: item.id,
      sourceTrack: item.t,
      sourceWord: item.w,
      wordCount,
      contentKeys,
    });

    ownIds.push(sentIdx);
  };

  for (let i = 0; i < bundle.items.length; i += 1) {
    const item = bundle.items[i];
    const ownIds: number[] = [];
    addSentence(item, 0, "ex", item.ex, item.ext, ownIds);
    const exs = item.exs;
    if (exs && exs.length > 0) {
      for (let eIdx = 0; eIdx < exs.length; eIdx += 1) {
        const ex = exs[eIdx];
        addSentence(item, eIdx + 1, ex.k, ex.en, ex.tr, ownIds);
      }
    }
    if (ownIds.length > 0) {
      itemOwnSentenceIds.set(item.id, ownIds);
    }
  }

  // Çok cümleli gerçek okuma & dinleme yazılarını da ters indekse ekle
  const curatedPassages: CuratedPassageEntry[] = [];
  const wordToCuratedPassageIds = new Map<string, number[]>();

  const registerCuratedPassage = (
    entry: Omit<CuratedPassageEntry, "contentKeys" | "topicId"> & {
      explicitTopicId?: WeakContextTopicId;
    }
  ) => {
    if (entry.sentences.length < 2 || entry.sentences.length > 6) return;
    const { keys } = extractContentKeys(entry.fullEn);
    if (keys.length < 5) return;
    const topicId =
      entry.explicitTopicId ??
      classifyBestThemeFromContentKeys(
        keys,
        `${entry.topicTitleEn} ${entry.fullEn}`
      );
    const pIdx = curatedPassages.length;
    curatedPassages.push({
      passageId: entry.passageId,
      source: entry.source,
      topicId,
      topicTitleTr: entry.topicTitleTr,
      topicTitleEn: entry.topicTitleEn,
      level: entry.level,
      sentences: entry.sentences,
      fullEn: entry.fullEn,
      fullTr: entry.fullTr,
      contentKeys: keys,
    });
    for (let k = 0; k < keys.length; k += 1) {
      const key = keys[k];
      let list = wordToCuratedPassageIds.get(key);
      if (!list) {
        list = [];
        wordToCuratedPassageIds.set(key, list);
      }
      list.push(pIdx);
    }
  };

  // 108 elle hazırlanmış gerçekçi Amerikan İngilizcesi senaryo hikayelerini de ters indekse ekle
  for (let i = 0; i < WEAK_CONTEXT_THEMES.length; i += 1) {
    const theme = WEAK_CONTEXT_THEMES[i];
    if (
      theme.openers.length >= 1 &&
      theme.storyBeats.length >= 2 &&
      theme.closings.length >= 1
    ) {
      const storyA = [
        theme.openers[0],
        theme.storyBeats[0],
        theme.storyBeats[1],
        theme.closings[0],
      ];
      registerCuratedPassage({
        passageId: `sc-story::${theme.id}::a`,
        source: "scenario-story",
        explicitTopicId: theme.id,
        topicTitleTr: theme.titleTr,
        topicTitleEn: theme.titleEn,
        level: "B2",
        sentences: storyA.map((s) => ({ en: s.en.trim(), tr: s.tr.trim() })),
        fullEn: storyA.map((s) => s.en.trim()).join(" "),
        fullTr: storyA.map((s) => s.tr.trim()).join(" "),
      });
      if (theme.openers.length >= 2 && theme.closings.length >= 2) {
        const storyB = [
          theme.openers[1],
          theme.storyBeats[1],
          theme.storyBeats[0],
          theme.closings[1],
        ];
        registerCuratedPassage({
          passageId: `sc-story::${theme.id}::b`,
          source: "scenario-story",
          explicitTopicId: theme.id,
          topicTitleTr: theme.titleTr,
          topicTitleEn: theme.titleEn,
          level: "B2",
          sentences: storyB.map((s) => ({ en: s.en.trim(), tr: s.tr.trim() })),
          fullEn: storyB.map((s) => s.en.trim()).join(" "),
          fullTr: storyB.map((s) => s.tr.trim()).join(" "),
        });
      }
    }
  }

  for (let i = 0; i < LISTENING_PASSAGES.length; i += 1) {
    const lp = LISTENING_PASSAGES[i];
    const sents = lp.sentences.map((s) => ({
      en: s.en.trim(),
      tr: s.tr.trim(),
    }));
    registerCuratedPassage({
      passageId: `lp::${lp.id}`,
      source: "listening",
      topicTitleTr: lp.topicTr,
      topicTitleEn: lp.topicTr,
      level: lp.level,
      sentences: sents,
      fullEn: sents.map((s) => s.en).join(" "),
      fullTr: sents.map((s) => s.tr).join(" "),
    });
  }

  for (let i = 0; i < GRADED_READINGS.length; i += 1) {
    const gr = GRADED_READINGS[i];
    for (let p = 0; p < gr.paragraphs.length; p += 1) {
      const para = gr.paragraphs[p];
      const enParts = splitParagraphSentencesSafe(para.en);
      const trParts = splitParagraphSentencesSafe(para.tr);
      const sents =
        enParts.length === trParts.length && enParts.length >= 2 && enParts.length <= 6
          ? enParts.map((en, idx) => ({ en, tr: trParts[idx] }))
          : null;
      if (sents) {
        registerCuratedPassage({
          passageId: `gr::${gr.id}::${para.id}`,
          source: "graded-reading",
          topicTitleTr: gr.titleTr,
          topicTitleEn: gr.titleEn,
          level: gr.level,
          sentences: sents,
          fullEn: sents.map((s) => s.en).join(" "),
          fullTr: sents.map((s) => s.tr).join(" "),
        });
      }
    }
  }

  const built: WeakContextCorpusIndex = {
    sentences,
    curatedPassages,
    wordToSentenceIds,
    wordToCuratedPassageIds,
    itemOwnSentenceIds,
    lemmaToItemIds,
    lemmaMinRank,
    itemById,
  };
  corpusIndexCache.set(bundle, built);
  return built;
}

export interface WeakTrackSummary {
  scope: WeakContextScope;
  label: string;
  weakCount: number;
  knownCount: number;
}

export function computeWeakTrackSummaries(
  bundle: LexiconBundle,
  progress: Record<string, ProgressRecord>,
  customWeakWords?: Record<string, CustomWeakWord>
): {
  totalWeak: number;
  totalKnown: number;
  tracks: WeakTrackSummary[];
  recommendedScope: WeakContextScope;
} {
  const byTrackWeak: Record<LexiconTrack, number> = {
    A1: 0,
    A2: 0,
    B1: 0,
    B2: 0,
    C1: 0,
    C2: 0,
    PV: 0,
    GK: 0,
    ED: 0,
  };
  const byTrackKnown: Record<LexiconTrack, number> = {
    A1: 0,
    A2: 0,
    B1: 0,
    B2: 0,
    C1: 0,
    C2: 0,
    PV: 0,
    GK: 0,
    ED: 0,
  };

  let totalWeak = 0;
  let totalKnown = 0;

  for (let i = 0; i < bundle.items.length; i += 1) {
    const it = bundle.items[i];
    const st = progress[it.id]?.status;
    if (st === "bilmiyorum") {
      byTrackWeak[it.t] += 1;
      totalWeak += 1;
    } else if (st === "biliyorum") {
      byTrackKnown[it.t] += 1;
      totalKnown += 1;
    }
  }

  if (customWeakWords) {
    for (const cw of Object.values(customWeakWords)) {
      if (progress[cw.id]?.status === "bilmiyorum") {
        totalWeak += 1;
      }
    }
  }

  const tracks: WeakTrackSummary[] = LEXICON_TRACKS.map((track) => ({
    scope: track,
    label: track,
    weakCount: byTrackWeak[track],
    knownCount: byTrackKnown[track],
  }));

  let recommendedScope: WeakContextScope = "ALL";
  let bestCount = 0;
  for (const t of tracks) {
    if (t.weakCount > bestCount) {
      bestCount = t.weakCount;
      recommendedScope = t.scope;
    }
  }
  if (bestCount === 0) {
    recommendedScope = "B2";
  }

  return { totalWeak, totalKnown, tracks, recommendedScope };
}

export interface WeakContextTargetMatch {
  item: LexiconItem;
  matchedSurface: string;
  startIndex: number;
  endIndex: number;
}

export type WeakContextPassageSentenceRole =
  | "scene"
  | "body"
  | "closing";

export interface WeakContextPassageSentence {
  index: number;
  en: string;
  tr: string;
  role: WeakContextPassageSentenceRole;
  targets: WeakContextTargetMatch[];
  connectors: DetectedConnector[];
}

export interface WeakContextSentenceCard {
  id: string;
  /** Senaryonun ait olduğu üst kategori (12 kategoriden biri) */
  categoryId: WeakContextCategoryId;
  categoryTitleTr: string;
  /** Konulu yazı başlığı (ör. "Uber / Lyft Sürücüsüyle Sohbet", "Bankada Hesap Açma") */
  topicId: WeakContextTopicId;
  topicTitleTr: string;
  topicTitleEn: string;
  /** Yazıdaki toplam cümle sayısı (1..6) */
  sentenceCount: number;
  /** Cümle cümle tam metin, Türkçe çeviri ve her cümlenin kendi bilinmeyen kelimeleri */
  sentences: WeakContextPassageSentence[];
  /** Bu yazıda bir arada geçen TÜM benzersiz hedef bilinmeyen kelimeler (en az 2; tek kelime kaldıysa 1) */
  targets: WeakContextTargetMatch[];
  /** Yazıdaki hedeflenen benzersiz bilinmeyen kelime sayısı (targets.length) */
  unknownCount: number;
  /** Birincil hedef kelime (targets[0].item — geriye dönük kolay erişim) */
  targetItem: LexiconItem;
  /** Birincil hedef kelimenin yazıdaki yüzeyi */
  matchedSurface: string;
  /** Kartın oturum içi sıra bilgisi */
  occurrenceIndex: number;
  occurrenceTotal: number;
  en: string;
  tr: string;
  kind: ExampleKind;
  /** Yazı kaynağı: küratörlü gerçek parça, tematik 1–6 cümleli yazı, doğal çoklu korpus, birleşik cümle, tek kelime */
  sourceKind: WeakContextSourceKind;
  isCrossCorpus: boolean;
  sourceWord: string;
  sourceTrack: LexiconTrack;
  /** Hedefler dışında kalan ek "bilmiyorum" kelimeleri */
  otherWeakWords: string[];
  isStrictIPlusOne: boolean;
  /** Kullanıcının "biliyorum" olarak işaretlediği ve bu yazıda geçen kelimeler */
  knownMatchWords: string[];
  familiarityPct: number;
  connectors: DetectedConnector[];
  score: number;
}

export interface WeakContextSessionOptions {
  scope: WeakContextScope;
  /** Yazı uzunluğu aralığı: "mix" (1–6 cümle rastgele), "1-4", "1-2", "3-4" veya "5-6" */
  passageLength?: WeakContextPassageLength;
  /** Konu filtresi: "auto" (konular arası otomatik çeşitlilik) veya belirli bir tema (ör. "new-york") */
  topicFilter?: WeakContextTopicFilter;
  /** Yazı başına hedef bilinmeyen kelime yoğunluğu: 2, 3, 4, 5 veya "mix" */
  targetDensity?: WeakContextTargetDensity;
  /** Yeni tematik/bağlaçlı cümle türetici aktif mi (varsayılan true) */
  allowComposedSentences?: boolean;
  /** Oturum derinliği (2 = Kısa, 3 = Dengeli, 4 = Yoğun) */
  sentencesPerWord: WeakContextSentencesPerWord;
  orderMode: WeakContextOrderMode;
  preferConnectors: boolean;
  /** Eski alan — geriye dönük uyumluluk için opsiyonel tutulur */
  strictSingleUnknown?: boolean;
  maxWords?: number;
  seed?: number;
}

export interface WeakContextSessionResult {
  scope: WeakContextScope;
  targetWords: LexiconItem[];
  cards: WeakContextSentenceCard[];
  stats: {
    targetWordCount: number;
    totalCards: number;
    multiUnknownCardCount: number;
    thematicPassageCount: number;
    composedCardCount: number;
    corpusMultiCardCount: number;
    avgUnknownsPerCard: number;
    avgSentencesPerCard: number;
    strictIPlusOneCount: number;
    crossCorpusCount: number;
    connectorCardCount: number;
    knownScaffoldHits: number;
  };
}

function hashSeedOffset(str: string, seed: number): number {
  let h = (seed ^ 0x811c9dc5) >>> 0;
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return (h % 1000) / 1000;
}

function jaccardSimilarity(a: Set<string>, b: Set<string>): number {
  if (a.size === 0 || b.size === 0) return 0;
  let inter = 0;
  const [small, big] = a.size <= b.size ? [a, b] : [b, a];
  for (const tok of small) {
    if (big.has(tok)) inter += 1;
  }
  const union = a.size + b.size - inter;
  return union === 0 ? 0 : inter / union;
}

/**
 * Bir cümle içindeki tüm hedef kelimelerin çakışmayan tam konumlarını bulur
 * ve cümle içi geçiş sırasına göre sıralar.
 */
export function findMultiTargetMatches(
  sentence: string,
  items: readonly LexiconItem[]
): WeakContextTargetMatch[] {
  const rawMatches: WeakContextTargetMatch[] = [];
  const seenItemIds = new Set<string>();

  for (const item of items) {
    if (seenItemIds.has(item.id)) continue;
    const hit = splitHighlightedExample(sentence, item.w);
    if (!hit) continue;
    seenItemIds.add(item.id);
    const startIndex = hit.before.length;
    const endIndex = startIndex + hit.match.length;
    rawMatches.push({
      item,
      matchedSurface: hit.match,
      startIndex,
      endIndex,
    });
  }

  rawMatches.sort((a, b) => a.startIndex - b.startIndex || b.endIndex - a.endIndex);

  const nonOverlapping: WeakContextTargetMatch[] = [];
  let cursor = -1;
  for (const m of rawMatches) {
    if (m.startIndex >= cursor) {
      nonOverlapping.push(m);
      cursor = m.endIndex;
    }
  }
  return nonOverlapping;
}

// ---------------------------------------------------------------------------
// Çevrimdışı Dilbilgisel Açıdan Kusursuz Çoklu-Bilinmeyen Bağlaçlı Cümle Üretici
// ---------------------------------------------------------------------------

const EN_LEADING_DISCOURSE_RE =
  /^(?:however|although|though|even though|whereas|while|because|since|unless|until|once|therefore|moreover|furthermore|meanwhile|nevertheless|nonetheless|consequently|otherwise|instead|despite|in spite|and|but|so|or|yet|well|yes|no|actually|honestly|basically|anyway|besides|finally|still|also|for example|in fact|as a result|on the other hand|oh|hey|hi|hello|please|sorry|thanks|thank you|excuse me|look|listen|wait)\b/i;

const TR_LEADING_DISCOURSE_RE =
  /^(?:ancak|fakat|ama|oysa|çünkü|buna rağmen|buna karşın|buna karşılık|yine de|üstelik|ayrıca|dolayısıyla|bu nedenle|sonuç olarak|bu arada|bu sırada|dahası|öte yandan|her ne kadar|gerçi|evet|hayır|aslında|açıkçası|lütfen|merhaba|selam|pardon|teşekkür|bak|dinle|bekle)\b/i;

const EN_STRIPPABLE_INTRO_RE = /^(?:Actually|Honestly|Basically|In fact|Well),\s+/;
const TR_STRIPPABLE_INTRO_RE = /^(?:Aslında|Açıkçası|Doğrusu|Gerçekte),\s+/;

function cleanDeclarativePair(
  rawEn: string,
  rawTr: string
): { en: string; tr: string } | null {
  let en = rawEn.trim().replace(/\s+/g, " ");
  let tr = rawTr.trim().replace(/\s+/g, " ");

  // Yumuşak konuşma girişlerini temizleyebiliyorsak temizle
  if (EN_STRIPPABLE_INTRO_RE.test(en)) {
    en = en.replace(EN_STRIPPABLE_INTRO_RE, "");
    en = en.charAt(0).toUpperCase() + en.slice(1);
    if (TR_STRIPPABLE_INTRO_RE.test(tr)) {
      tr = tr.replace(TR_STRIPPABLE_INTRO_RE, "");
      tr = tr.charAt(0).toLocaleUpperCase("tr-TR") + tr.slice(1);
    }
  }

  // Yalnızca düz, bitmiş bildirme cümleleri (soru/ünlem/diyalog/tırnak/noktalı virgül yok)
  if (!en.endsWith(".") || en.endsWith("...")) return null;
  if (/[?!"“”();:]/.test(en)) return null;
  if (/[?!"“”();:]/.test(tr)) return null;
  if (en.includes(" — ") || en.includes(" - ")) return null;

  // Birden fazla cümle içeriyorsa tek yan cümle olarak kullanma
  const innerPeriods = en.slice(0, -1).replace(/\b(?:Mr|Mrs|Ms|Dr|Prof|St|U\.S|e\.g|i\.e)\./g, "");
  if (innerPeriods.includes(".")) return null;

  if (!/^[A-Z]/.test(en)) return null;
  if (EN_LEADING_DISCOURSE_RE.test(en)) return null;
  if (TR_LEADING_DISCOURSE_RE.test(tr)) return null;

  // Türkçe son noktayı garanti et
  if (!tr.endsWith(".")) {
    tr = `${tr}.`;
  }
  if (tr.endsWith("..")) {
    tr = tr.replace(/\.+$/, ".");
  }

  return { en, tr };
}

function stripTrailingPeriod(text: string): string {
  return text.trim().replace(/\.+$/, "").trim();
}

const COMMON_EN_DERIVATIONAL_SUFFIX_RE =
  /(?:ive|al|als|ic|ics|ous|ful|less|ables?|ibles?|tions?|sions?|ments?|ness|ity|ities|ists?|isms?|ants?|ents?|ships?|hoods?|ary|ory|ery|ate|ify|ize|ise|ings?|ed|ly|ers|ors|arians?)$/i;

const COMMON_EN_PREFIX_RE =
  /^(?:un|re|pre|non|sub|anti|over|under|out|mis|ultra|multi|semi|inter|super|micro|macro|auto|co)(.+)$/i;

/**
 * Bir İngilizce yan cümleyi bağlaç sonrasına eklerken ilk harfi akıllıca küçültür;
 * "I", "I'm", kısaltmalar (NASA, CEO, B1) ve özel isimleri (Boston, Sarah, Mark, Monday) ASLA küçültmez.
 */
export function lowercaseEnglishClauseStart(
  clauseWithOrWithoutPeriod: string,
  lemmaToItemIds: Map<string, string[]>
): string {
  const s = stripTrailingPeriod(clauseWithOrWithoutPeriod);
  if (!s) return s;

  const firstSpace = s.search(/[\s,]/);
  const rawFirstWord = firstSpace === -1 ? s : s.slice(0, firstSpace);
  const firstWord = rawFirstWord.replace(/[?!:;]+$/, "");
  if (!firstWord) return s;

  // "I", "I'm", "I've", "I'll", "I'd"
  if (firstWord === "I" || /^I['’]/.test(firstWord)) return s;

  // Tamamı büyük kısaltma (NASA, US, UK, AI, TV), seviye/kod (B1, C2) veya ünvan (Mr., Dr.)
  if (
    /^[A-Z]{2,}$/.test(firstWord) ||
    /\d/.test(firstWord) ||
    /^(?:Mr|Mrs|Ms|Dr|Prof)\.$/.test(firstWord)
  ) {
    return s;
  }

  const cleanLower = firstWord.toLowerCase().replace(/’/g, "'");
  if (PROPER_NOUN_STARTERS.has(cleanLower)) return s;

  // İkinci karakter büyükse (ör. iPhone, McDonald's) koru
  if (firstWord.length > 1 && /[A-Z]/.test(firstWord[1])) return s;

  // Tireli bileşik kelimeler (ör. "Human-rights", "Pre-exam", "Sixteenth-century")
  const hyphenParts = cleanLower.includes("-") ? cleanLower.split("-") : [cleanLower];
  const firstPart = hyphenParts[0];
  const secondPart = hyphenParts.length > 1 ? hyphenParts[1] : "";
  if (PROPER_NOUN_STARTERS.has(firstPart)) return s;

  const hasLexiconMatch = (token: string): boolean =>
    token.length >= 2 &&
    getTokenBaseCandidates(token).some((cand) => lemmaToItemIds.has(cand));

  // Standart İngilizce önekli sözlük kelimesi (ör. "Unread", "Reuse", "Restart", "Ultrasound")
  const prefixMatch = firstPart.match(COMMON_EN_PREFIX_RE);
  const hasPrefixedLexiconMatch = Boolean(
    prefixMatch &&
      prefixMatch[1].length >= 3 &&
      !PROPER_NOUN_STARTERS.has(prefixMatch[1]) &&
      hasLexiconMatch(prefixMatch[1])
  );

  // Genel İngilizce işlev kelimesi, 9.700 kelimelik sözlük veya tipik İngilizce türetim eki varsa küçült
  const isKnownCommon =
    FUNCTION_WORDS.has(cleanLower) ||
    FUNCTION_WORDS.has(firstPart) ||
    hasLexiconMatch(cleanLower) ||
    (firstPart !== cleanLower && hasLexiconMatch(firstPart)) ||
    (secondPart.length >= 3 &&
      !PROPER_NOUN_STARTERS.has(secondPart) &&
      hasLexiconMatch(secondPart)) ||
    hasPrefixedLexiconMatch ||
    (firstPart.length >= 6 && COMMON_EN_DERIVATIONAL_SUFFIX_RE.test(firstPart));

  if (!isKnownCommon) {
    // Sözlükte olmayan büyük harfli ilk kelime muhtemelen özel isimdir (ör. "Thompson", "Kyoto")
    return s;
  }

  return s.charAt(0).toLowerCase() + s.slice(1);
}

/**
 * Bir Türkçe yan cümleyi noktalı virgüllü/bağlaçlı yapıya eklerken ilk harfi
 * Türkçe kurallarına (İ→i, I→ı) uygun küçültür; özel isimleri (kesme işaretli veya bilinen) korur.
 */
export function lowercaseTurkishClauseStart(clauseWithOrWithoutPeriod: string): string {
  const s = stripTrailingPeriod(clauseWithOrWithoutPeriod);
  if (!s) return s;

  const firstSpace = s.search(/[\s,]/);
  const firstWord = firstSpace === -1 ? s : s.slice(0, firstSpace);

  // Türkçe'de ilk sözcükte kesme işareti varsa özel isimdir (İstanbul'da, Sarah'nın, ABD'de)
  if (firstWord.includes("'") || firstWord.includes("’")) return s;
  // Tamamı büyük kısaltma (ABD, AB, BM, NASA)
  if (/^[A-ZÇĞİÖŞÜ]{2,}$/.test(firstWord)) return s;

  const lowerTr = firstWord.toLocaleLowerCase("tr-TR");
  if (PROPER_NOUN_STARTERS.has(lowerTr)) return s;

  return s.charAt(0).toLocaleLowerCase("tr-TR") + s.slice(1);
}

function capitalizeEnglishStart(clause: string): string {
  const s = stripTrailingPeriod(clause);
  if (!s) return s;
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function capitalizeTurkishStart(clause: string): string {
  const s = stripTrailingPeriod(clause);
  if (!s) return s;
  return s.charAt(0).toLocaleUpperCase("tr-TR") + s.slice(1);
}

interface ComposableClause {
  entry: CorpusSentenceEntry;
  cleanEn: string;
  cleanTr: string;
  wordCount: number;
  knownHits: string[];
  score: number;
}

interface ComposeTemplate {
  id: string;
  arity: 2 | 3 | 4 | 5;
  renderEn: (
    clauses: string[],
    low: (s: string) => string
  ) => string;
  renderTr: (
    clauses: string[],
    lowTr: (s: string) => string
  ) => string;
}

const COMPOSE_TEMPLATES: readonly ComposeTemplate[] = [
  // ---- 2 Bilinmeyen Kelimeli Karmaşık Bağlaçlı Cümleler ----
  {
    id: "2-although",
    arity: 2,
    renderEn: ([c1, c2], low) => `Although ${low(c1)}, ${low(c2)}.`,
    renderTr: ([t1, t2], lowTr) => `${capitalizeTurkishStart(t1)}; buna rağmen ${lowTr(t2)}.`,
  },
  {
    id: "2-even-though",
    arity: 2,
    renderEn: ([c1, c2], low) => `Even though ${low(c1)}, ${low(c2)}.`,
    renderTr: ([t1, t2], lowTr) => `${capitalizeTurkishStart(t1)}; yine de ${lowTr(t2)}.`,
  },
  {
    id: "2-whereas",
    arity: 2,
    renderEn: ([c1, c2], low) => `Whereas ${low(c1)}, ${low(c2)}.`,
    renderTr: ([t1, t2], lowTr) => `${capitalizeTurkishStart(t1)}; buna karşılık ${lowTr(t2)}.`,
  },
  {
    id: "2-while",
    arity: 2,
    renderEn: ([c1, c2], low) => `While ${low(c1)}, ${low(c2)}.`,
    renderTr: ([t1, t2], lowTr) => `${capitalizeTurkishStart(t1)}; öte yandan ${lowTr(t2)}.`,
  },
  {
    id: "2-however",
    arity: 2,
    renderEn: ([c1, c2], low) => `${capitalizeEnglishStart(c1)}; however, ${low(c2)}.`,
    renderTr: ([t1, t2], lowTr) => `${capitalizeTurkishStart(t1)}; ancak ${lowTr(t2)}.`,
  },
  {
    id: "2-moreover",
    arity: 2,
    renderEn: ([c1, c2], low) => `${capitalizeEnglishStart(c1)}; moreover, ${low(c2)}.`,
    renderTr: ([t1, t2], lowTr) => `${capitalizeTurkishStart(t1)}; üstelik ${lowTr(t2)}.`,
  },
  {
    id: "2-meanwhile",
    arity: 2,
    renderEn: ([c1, c2], low) => `${capitalizeEnglishStart(c1)}; meanwhile, ${low(c2)}.`,
    renderTr: ([t1, t2], lowTr) => `${capitalizeTurkishStart(t1)}; bu sırada ${lowTr(t2)}.`,
  },
  {
    id: "2-nevertheless",
    arity: 2,
    renderEn: ([c1, c2], low) => `${capitalizeEnglishStart(c1)}; nevertheless, ${low(c2)}.`,
    renderTr: ([t1, t2], lowTr) => `${capitalizeTurkishStart(t1)}; buna karşın ${lowTr(t2)}.`,
  },
  {
    id: "2-furthermore",
    arity: 2,
    renderEn: ([c1, c2], low) => `${capitalizeEnglishStart(c1)}; furthermore, ${low(c2)}.`,
    renderTr: ([t1, t2], lowTr) => `${capitalizeTurkishStart(t1)}; dahası ${lowTr(t2)}.`,
  },

  // ---- 3 Bilinmeyen Kelimeli Çoklu-Bağlaçlı Cümleler ----
  {
    id: "3-although-moreover",
    arity: 3,
    renderEn: ([c1, c2, c3], low) =>
      `Although ${low(c1)}, ${low(c2)}; moreover, ${low(c3)}.`,
    renderTr: ([t1, t2, t3], lowTr) =>
      `${capitalizeTurkishStart(t1)}; buna rağmen ${lowTr(t2)}; üstelik ${lowTr(t3)}.`,
  },
  {
    id: "3-while-however",
    arity: 3,
    renderEn: ([c1, c2, c3], low) =>
      `While ${low(c1)}, ${low(c2)}; however, ${low(c3)}.`,
    renderTr: ([t1, t2, t3], lowTr) =>
      `${capitalizeTurkishStart(t1)}; öte yandan ${lowTr(t2)}; ancak ${lowTr(t3)}.`,
  },
  {
    id: "3-even-though-meanwhile",
    arity: 3,
    renderEn: ([c1, c2, c3], low) =>
      `Even though ${low(c1)}, ${low(c2)}; meanwhile, ${low(c3)}.`,
    renderTr: ([t1, t2, t3], lowTr) =>
      `${capitalizeTurkishStart(t1)}; yine de ${lowTr(t2)}; bu sırada ${lowTr(t3)}.`,
  },
  {
    id: "3-whereas-nevertheless",
    arity: 3,
    renderEn: ([c1, c2, c3], low) =>
      `Whereas ${low(c1)}, ${low(c2)}; nevertheless, ${low(c3)}.`,
    renderTr: ([t1, t2, t3], lowTr) =>
      `${capitalizeTurkishStart(t1)}; buna karşılık ${lowTr(t2)}; buna karşın ${lowTr(t3)}.`,
  },
  {
    id: "3-furthermore-however",
    arity: 3,
    renderEn: ([c1, c2, c3], low) =>
      `${capitalizeEnglishStart(c1)}; furthermore, ${low(c2)}; however, ${low(c3)}.`,
    renderTr: ([t1, t2, t3], lowTr) =>
      `${capitalizeTurkishStart(t1)}; dahası ${lowTr(t2)}; ancak ${lowTr(t3)}.`,
  },

  // ---- 4 Bilinmeyen Kelimeli İki Cümlelik Bağlaçlı Bloklar ----
  {
    id: "4-although-meanwhile-moreover",
    arity: 4,
    renderEn: ([c1, c2, c3, c4], low) =>
      `Although ${low(c1)}, ${low(c2)}. Meanwhile, ${low(c3)}; moreover, ${low(c4)}.`,
    renderTr: ([t1, t2, t3, t4], lowTr) =>
      `${capitalizeTurkishStart(t1)}; buna rağmen ${lowTr(t2)}. Bu sırada ${lowTr(t3)}; üstelik ${lowTr(t4)}.`,
  },
  {
    id: "4-while-however-whereas",
    arity: 4,
    renderEn: ([c1, c2, c3, c4], low) =>
      `While ${low(c1)}, ${low(c2)}. However, ${low(c3)}, whereas ${low(c4)}.`,
    renderTr: ([t1, t2, t3, t4], lowTr) =>
      `${capitalizeTurkishStart(t1)}; öte yandan ${lowTr(t2)}. Ancak ${lowTr(t3)}; buna karşılık ${lowTr(t4)}.`,
  },
  {
    id: "4-even-though-furthermore-nevertheless",
    arity: 4,
    renderEn: ([c1, c2, c3, c4], low) =>
      `Even though ${low(c1)}, ${low(c2)}. Furthermore, ${low(c3)}; nevertheless, ${low(c4)}.`,
    renderTr: ([t1, t2, t3, t4], lowTr) =>
      `${capitalizeTurkishStart(t1)}; yine de ${lowTr(t2)}. Dahası ${lowTr(t3)}; buna karşın ${lowTr(t4)}.`,
  },

  // ---- 5 Bilinmeyen Kelimeli İki Cümlelik Bağlaçlı Bloklar ----
  {
    id: "5-although-moreover-meanwhile-whereas",
    arity: 5,
    renderEn: ([c1, c2, c3, c4, c5], low) =>
      `Although ${low(c1)}, ${low(c2)}; moreover, ${low(c3)}. Meanwhile, ${low(c4)}, whereas ${low(c5)}.`,
    renderTr: ([t1, t2, t3, t4, t5], lowTr) =>
      `${capitalizeTurkishStart(t1)}; buna rağmen ${lowTr(t2)}; üstelik ${lowTr(t3)}. Bu sırada ${lowTr(t4)}; buna karşılık ${lowTr(t5)}.`,
  },
  {
    id: "5-while-however-furthermore-nevertheless",
    arity: 5,
    renderEn: ([c1, c2, c3, c4, c5], low) =>
      `While ${low(c1)}, ${low(c2)}; however, ${low(c3)}. Furthermore, ${low(c4)}; nevertheless, ${low(c5)}.`,
    renderTr: ([t1, t2, t3, t4, t5], lowTr) =>
      `${capitalizeTurkishStart(t1)}; öte yandan ${lowTr(t2)}; ancak ${lowTr(t3)}. Dahası ${lowTr(t4)}; buna karşın ${lowTr(t5)}.`,
  },
  {
    id: "5-even-though-meanwhile-other-hand-nonetheless",
    arity: 5,
    renderEn: ([c1, c2, c3, c4, c5], low) =>
      `Even though ${low(c1)}, ${low(c2)}; meanwhile, ${low(c3)}. On the other hand, ${low(c4)}; nonetheless, ${low(c5)}.`,
    renderTr: ([t1, t2, t3, t4, t5], lowTr) =>
      `${capitalizeTurkishStart(t1)}; yine de ${lowTr(t2)}; bu sırada ${lowTr(t3)}. Öte yandan ${lowTr(t4)}; her şeye rağmen ${lowTr(t5)}.`,
  },
];

function collectComposableClausesForWord(
  target: LexiconItem,
  index: WeakContextCorpusIndex,
  allKnownKeys: Set<string>,
  seed: number
): ComposableClause[] {
  const targetKeys = new Set(extractHeadwordLookupKeys(target.w));
  const candidateIdxSet = new Set<number>();

  const ownIds = index.itemOwnSentenceIds.get(target.id);
  if (ownIds) {
    for (const idx of ownIds) candidateIdxSet.add(idx);
  }

  for (const key of targetKeys) {
    if (!key.includes(" ")) {
      const hits = index.wordToSentenceIds.get(key);
      if (hits) {
        const step = hits.length > 160 ? Math.ceil(hits.length / 160) : 1;
        for (let h = 0; h < hits.length; h += step) {
          candidateIdxSet.add(hits[h]);
        }
      }
    }
  }

  const strictPool: ComposableClause[] = [];
  const relaxedPool: ComposableClause[] = [];

  const pushEntry = (entry: CorpusSentenceEntry) => {
    const cleaned = cleanDeclarativePair(entry.en, entry.tr);
    if (!cleaned) return;
    if (!splitHighlightedExample(cleaned.en, target.w)) return;

    const knownHits: string[] = [];
    for (let c = 0; c < entry.contentKeys.length; c += 1) {
      const k = entry.contentKeys[c];
      if (!targetKeys.has(k) && allKnownKeys.has(k)) {
        knownHits.push(k);
      }
    }

    const isCross = entry.sourceItemId !== target.id;
    const trackRank = TRACK_RANK[entry.sourceTrack] ?? 3;
    const clauseConnectors = getEntryConnectors(entry);
    let score = 0;
    // Gerçekçi, yetişkin B1–C1/C2 Amerikan İngilizcesi cümlelerini öne çıkar; aşırı kısa A1 kalıplarını geriye al
    if (entry.wordCount >= 8 && entry.wordCount <= 16) score += 98;
    else if (entry.wordCount >= 6 && entry.wordCount <= 18) score += 52;
    else if (entry.wordCount <= 5) score -= 35;
    else score -= 22;

    if (trackRank >= 4) score += 58;
    else if (trackRank === 3) score += 36;
    else if (trackRank === 1) score -= 45;

    if (clauseConnectors.length > 0) score += 28;

    score += knownHits.length * 28;
    if (isCross) score += 24;
    if (seed > 1) score += hashSeedOffset(entry.sentenceId, seed) * 24;

    const clauseObj: ComposableClause = {
      entry,
      cleanEn: cleaned.en,
      cleanTr: cleaned.tr,
      wordCount: entry.wordCount,
      knownHits,
      score,
    };

    if (entry.wordCount <= 16) {
      strictPool.push(clauseObj);
    } else if (entry.wordCount <= 22) {
      relaxedPool.push(clauseObj);
    }
  };

  for (const sentIdx of candidateIdxSet) {
    const entry = index.sentences[sentIdx];
    if (entry) pushEntry(entry);
  }

  // Özel (custom) kelime yalnızca kendi örneğine sahipse
  if (strictPool.length === 0 && relaxedPool.length === 0 && target.ex && target.ext) {
    const cleaned = cleanDeclarativePair(target.ex, target.ext);
    if (cleaned && splitHighlightedExample(cleaned.en, target.w)) {
      const rawToks = cleaned.en.match(TOKEN_RE) ?? [];
      strictPool.push({
        entry: {
          sentenceId: `${target.id}#custom`,
          en: cleaned.en,
          tr: cleaned.tr,
          kind: "ex",
          sourceItemId: target.id,
          sourceTrack: target.t,
          sourceWord: target.w,
          wordCount: rawToks.length,
          contentKeys: [],
        },
        cleanEn: cleaned.en,
        cleanTr: cleaned.tr,
        wordCount: rawToks.length,
        knownHits: [],
        score: 80,
      });
    }
  }

  const combined =
    strictPool.length >= 2 ? strictPool : [...strictPool, ...relaxedPool];
  combined.sort((a, b) => b.score - a.score);
  return combined.slice(0, 24);
}

/**
 * İki yan cümle arasında anlamsal/özne yakınlığı puanlar (ör. ortak özne zamiri veya ortak kavramlar).
 */
function clauseCohesionBonus(a: CorpusSentenceEntry, b: CorpusSentenceEntry): number {
  const sim = jaccardSimilarity(getEntryTokenSet(a), getEntryTokenSet(b));
  // Aynı cümle olmasın ama 0.08..0.38 arası hafif ortak kelime/özne bağı kurması çok doğal durur
  if (sim >= 0.06 && sim <= 0.42) {
    return Math.round(sim * 95);
  }
  if (sim > 0.55) {
    return -80;
  }
  return 0;
}

function getPassageLengthBounds(
  passageLength: WeakContextPassageLength
): [number, number] {
  switch (passageLength) {
    case "1-2":
      return [1, 2];
    case "3-4":
      return [3, 4];
    case "5-6":
      return [5, 6];
    case "1-4":
      return [1, 4];
    case "mix":
    default:
      return [1, 6];
  }
}

function getSentenceCountForSlot(
  passageLength: WeakContextPassageLength,
  slot: number,
  seed: number
): number {
  const offset = seed > 1 ? seed - 1 : 0;
  let cycle: readonly number[];
  switch (passageLength) {
    case "1-2":
      cycle = [2, 1, 2, 2, 1, 2];
      break;
    case "3-4":
      cycle = [3, 4, 3, 4, 4, 3];
      break;
    case "5-6":
      cycle = [5, 6, 5, 6, 6, 5];
      break;
    case "1-4":
      cycle = [2, 3, 4, 1, 3, 4, 2, 1];
      break;
    case "mix":
    default:
      cycle = [3, 2, 4, 1, 5, 3, 6, 4, 2, 5, 1, 4];
      break;
  }
  return cycle[(slot + offset) % cycle.length];
}

function scoreClauseForTheme(
  entry: CorpusSentenceEntry,
  themeId: WeakContextTopicId
): number {
  const kwSet = WEAK_CONTEXT_THEME_KEYWORD_SETS[themeId];
  if (!kwSet) return 0;
  let score = 0;
  for (let i = 0; i < entry.contentKeys.length; i += 1) {
    if (kwSet.has(entry.contentKeys[i])) score += 34;
  }
  const lower = entry.en.toLowerCase();
  if (
    themeId === "sc-central-park-day" &&
    /\b(?:new york|manhattan|brooklyn|central park|subway|city|downtown|avenue|street|commute|apartment)\b/.test(
      lower
    )
  ) {
    score += 48;
  } else if (
    themeId === "sc-weather-seasons" &&
    /\b(?:weather|rain|sun|snow|wind|storm|sky|breeze|season|spring|summer|autumn|fall|winter|cold|warm)\b/.test(
      lower
    )
  ) {
    score += 48;
  } else if (
    themeId === "sc-evening-news" &&
    /\b(?:news|report|headline|policy|lawmaker|public|official|economic|market|statement)\b/.test(
      lower
    )
  ) {
    score += 42;
  } else if (
    themeId === "sc-bank-account" &&
    /\b(?:bank|account|deposit|fee|balance|credit|transfer|loan|mortgage|payment)\b/.test(
      lower
    )
  ) {
    score += 42;
  }
  return Math.min(180, score);
}

function pickThemeForSlot(
  topicFilter: WeakContextTopicFilter,
  words: readonly LexiconItem[],
  clausesByWordId: Map<string, ComposableClause[]>,
  usedThemeCounts: Map<WeakContextTopicId, number>,
  usedCategoryCounts: Map<WeakContextCategoryId, number>,
  slot: number,
  seed: number
): WeakContextThemeProfile {
  const candidates = getMatchingThemesForFilter(topicFilter);
  if (candidates.length === 1) {
    return candidates[0];
  }

  let bestTheme = candidates[0];
  let bestScore = -Infinity;
  const sampleWords = words.slice(0, 6);

  for (let tIdx = 0; tIdx < candidates.length; tIdx += 1) {
    const theme = candidates[tIdx];
    const usedTheme = usedThemeCounts.get(theme.id) ?? 0;
    const usedCat = usedCategoryCounts.get(theme.categoryId) ?? 0;

    let affinity = 0;
    for (let wi = 0; wi < sampleWords.length; wi += 1) {
      const pool = clausesByWordId.get(sampleWords[wi].id);
      if (!pool || pool.length === 0) continue;
      let maxClauseAffinity = 0;
      const limit = Math.min(pool.length, 4);
      for (let ci = 0; ci < limit; ci += 1) {
        const sc = scoreClauseForTheme(pool[ci].entry, theme.id);
        if (sc > maxClauseAffinity) maxClauseAffinity = sc;
      }
      affinity += maxClauseAffinity;
    }

    // 108 senaryo ve 12 kategori arasında zengin, tekrarsız rotasyon
    const rotationPenalty = usedTheme * 380 + (topicFilter === "auto" ? usedCat * 210 : 0);
    const jitter = hashSeedOffset(`${theme.id}#${slot}`, seed) * 75;
    const total = affinity * 0.42 - rotationPenalty + jitter;

    if (total > bestScore) {
      bestScore = total;
      bestTheme = theme;
    }
  }

  return bestTheme;
}

const STARTS_WITH_CONNECTOR_RE =
  /^(?:However|Meanwhile|Moreover|Furthermore|Nevertheless|Nonetheless|Therefore|Consequently|Still|Although|Though|Even though|While|Whereas|Because|Since|Unless|Yet|Instead|Overall|Eventually|As a result|In addition|On the other hand|At the same time|Before long|In fact|After all|Besides)\b/i;

function sanitizePunctuationSpacing(text: string): string {
  return text
    .replace(/\s+/g, " ")
    .replace(/\.{2,}/g, ".")
    .replace(/,\s*,/g, ",")
    .replace(/;\s*,/g, ";")
    .replace(/\s+([.,!?;:])/g, "$1")
    .trim();
}

function ensureTerminalPunctuation(text: string): string {
  const clean = sanitizePunctuationSpacing(text);
  if (!clean) return clean;
  return /[.!?]["'”’)]*$/.test(clean) ? clean : `${clean}.`;
}

const CAUSAL_TRANSITION_IDS = new Set([
  "tr-as-a-result",
  "tr-consequently",
  "tr-therefore",
]);

function pickPassageTransition(
  position: "mid" | "final",
  usedTransitionIds: Set<string>,
  preferConnectors: boolean,
  allowCausal: boolean,
  slot: number,
  sentIdx: number,
  seed: number
): PassageTransition | null {
  const candidates = PASSAGE_TRANSITIONS.filter((tr) => {
    if (usedTransitionIds.has(tr.id)) return false;
    if (!allowCausal && CAUSAL_TRANSITION_IDS.has(tr.id)) return false;
    if (position === "final") {
      return tr.position === "final" || tr.position === "any";
    }
    return tr.position === "mid" || tr.position === "any";
  });
  if (candidates.length === 0) return null;

  const sorted = candidates.slice().sort((a, b) => {
    const connA = preferConnectors && a.connectorId ? 1 : 0;
    const connB = preferConnectors && b.connectorId ? 1 : 0;
    if (connA !== connB) return connB - connA;
    return (
      hashSeedOffset(`${a.id}#${slot}#${sentIdx}`, seed) -
      hashSeedOffset(`${b.id}#${slot}#${sentIdx}`, seed)
    );
  });
  return sorted[0] ?? null;
}

function dedupeConnectors(
  list: readonly DetectedConnector[]
): DetectedConnector[] {
  const seen = new Set<string>();
  const out: DetectedConnector[] = [];
  for (let i = 0; i < list.length; i += 1) {
    const c = list[i];
    if (seen.has(c.id)) continue;
    seen.add(c.id);
    out.push(c);
  }
  return out;
}

function buildPassageSentence(
  index: number,
  enRaw: string,
  trRaw: string,
  role: WeakContextPassageSentenceRole,
  activeWords: readonly LexiconItem[]
): WeakContextPassageSentence {
  const en = ensureTerminalPunctuation(enRaw);
  const tr = ensureTerminalPunctuation(trRaw);
  const targets = findMultiTargetMatches(en, activeWords);
  const connectors = detectSentenceConnectors(en);
  return {
    index,
    en,
    tr,
    role,
    targets,
    connectors,
  };
}

function computeTargetUnknownCount(
  sentenceCount: number,
  requestedDensity: WeakContextTargetDensity,
  eligibleCount: number,
  slot: number,
  seed: number
): number {
  if (eligibleCount < 2) return eligibleCount;
  if (requestedDensity !== "mix") {
    return Math.max(2, Math.min(requestedDensity, eligibleCount));
  }

  let options: readonly number[];
  if (sentenceCount <= 1) {
    options = [2, 3, 2];
  } else if (sentenceCount === 2) {
    options = [2, 3, 2, 3];
  } else if (sentenceCount === 3) {
    options = [3, 4, 3, 2];
  } else if (sentenceCount === 4) {
    options = [4, 5, 3, 4];
  } else if (sentenceCount === 5) {
    options = [5, 6, 4, 5];
  } else {
    options = [6, 7, 5, 8];
  }

  const pick = options[(slot + (seed > 1 ? seed - 1 : 0)) % options.length];
  return Math.max(2, Math.min(8, pick, eligibleCount));
}

/**
 * Kullanıcının "Bilmediklerim" kelimelerini alıp:
 * 1) Öncelik 1: Gerçek çok cümleli okuma/dinleme yazılarından (GRADED_READINGS & LISTENING_PASSAGES)
 *    konuya ve uzunluk aralığına uyan, >= 2 bilmediği kelimeyi doğal olarak barındıran yazıları çıkarır.
 * 2) Öncelik 2: 1 cümleli slotlarda 34.048 cümlelik korpustan doğal >= 2 bilinmeyenli cümleleri
 *    veya 2–3 bilinmeyenli karmaşık bağlaçlı yeni birleşik cümleleri üretir.
 * 3) Öncelik 3: 2–6 cümleli slotlarda 12 gerçekçi Amerikan İngilizcesi temasından biriyle
 *    (New York, Hava ve Mevsimler, İş, Teknoloji, Bilim, Toplum vb.) çoklu bilmediği kelimeyi
 *    (en az 2, uzun yazılarda 3–8'e kadar!) tek bütünlüklü yazıda birleştirir.
 */
export function buildWeakContextSession(
  bundle: LexiconBundle,
  progress: Record<string, ProgressRecord>,
  options: WeakContextSessionOptions,
  customWeakWords?: Record<string, CustomWeakWord>
): WeakContextSessionResult {
  const index = getWeakContextCorpusIndex(bundle);
  const maxWords = options.maxWords ?? 18;
  const seed = options.seed ?? 1;
  const passageLength: WeakContextPassageLength = options.passageLength ?? "mix";
  const topicFilter: WeakContextTopicFilter = normalizeWeakContextTopicFilter(
    options.topicFilter ?? "auto"
  );
  const requestedDensity: WeakContextTargetDensity =
    options.targetDensity ?? "mix";
  const allowComposed = options.allowComposedSentences ?? true;
  const [minSent, maxSent] = getPassageLengthBounds(passageLength);

  // 1. Kullanıcının tüm "bilmiyorum" ve "biliyorum" kümelerini çıkar
  const allWeakKeyToWord = new Map<string, string>();
  const allKnownKeys = new Set<string>();
  const scopedWeakItems: LexiconItem[] = [];

  for (let i = 0; i < bundle.items.length; i += 1) {
    const it = bundle.items[i];
    const st = progress[it.id]?.status;
    if (!st || st === "none") continue;
    const keys = extractHeadwordLookupKeys(it.w);
    if (st === "bilmiyorum") {
      for (const k of keys) {
        if (!k.includes(" ") && !allWeakKeyToWord.has(k)) {
          allWeakKeyToWord.set(k, it.w);
        }
      }
      if (options.scope === "ALL" || it.t === options.scope) {
        scopedWeakItems.push(it);
      }
    } else if (st === "biliyorum") {
      for (const k of keys) {
        if (!k.includes(" ")) allKnownKeys.add(k);
      }
    }
  }

  if (customWeakWords) {
    for (const cw of Object.values(customWeakWords)) {
      if (progress[cw.id]?.status !== "bilmiyorum") continue;
      const key = normalizeHeadwordKey(cw.w);
      if (key && !key.includes(" ") && !allWeakKeyToWord.has(key)) {
        allWeakKeyToWord.set(key, cw.w);
      }
      if (options.scope === "ALL") {
        scopedWeakItems.push(customWeakWordToLexiconItem(cw));
      }
    }
  }

  const orderedWeakItems = scopedWeakItems.slice().sort((a, b) => {
    if (seed > 1) {
      return hashSeedOffset(a.id, seed) - hashSeedOffset(b.id, seed);
    }
    const ta = progress[a.id]?.updatedAt ?? 0;
    const tb = progress[b.id]?.updatedAt ?? 0;
    if (tb !== ta) return tb - ta;
    return a.id.localeCompare(b.id);
  });

  const selectedTargetWords = orderedWeakItems.slice(0, maxWords);

  if (selectedTargetWords.length === 0) {
    return {
      scope: options.scope,
      targetWords: [],
      cards: [],
      stats: {
        targetWordCount: 0,
        totalCards: 0,
        multiUnknownCardCount: 0,
        thematicPassageCount: 0,
        composedCardCount: 0,
        corpusMultiCardCount: 0,
        avgUnknownsPerCard: 0,
        avgSentencesPerCard: 0,
        strictIPlusOneCount: 0,
        crossCorpusCount: 0,
        connectorCardCount: 0,
        knownScaffoldHits: 0,
      },
    };
  }

  // Tek bilinmeyen kelime varsa zarif tek-kelime düşüşü
  if (selectedTargetWords.length === 1) {
    return buildSingleWordFallbackSession(
      selectedTargetWords[0],
      index,
      allWeakKeyToWord,
      allKnownKeys,
      options
    );
  }

  // ---- AŞAMA 1: Küratörlü Çok Cümleli Gerçek Yazılardan (>= 2 bilinmeyen) Madencilik ----
  const passageToMatchedItems = new Map<number, LexiconItem[]>();
  for (const item of selectedTargetWords) {
    const keys = extractHeadwordLookupKeys(item.w);
    const seenPassForItem = new Set<number>();
    for (const key of keys) {
      if (key.includes(" ")) continue;
      const hits = index.wordToCuratedPassageIds.get(key);
      if (!hits) continue;
      for (let h = 0; h < hits.length; h += 1) {
        const pIdx = hits[h];
        if (seenPassForItem.has(pIdx)) continue;
        seenPassForItem.add(pIdx);
        let list = passageToMatchedItems.get(pIdx);
        if (!list) {
          list = [];
          passageToMatchedItems.set(pIdx, list);
        }
        list.push(item);
      }
    }
  }

  interface CuratedPassageCandidate {
    entry: CuratedPassageEntry;
    targets: WeakContextTargetMatch[];
    knownMatchWords: string[];
    otherWeakWords: string[];
    familiarityPct: number;
    connectors: DetectedConnector[];
    score: number;
  }

  const curatedPool: CuratedPassageCandidate[] = [];
  for (const [pIdx, rawItems] of passageToMatchedItems.entries()) {
    if (rawItems.length < 2) continue;
    const entry = index.curatedPassages[pIdx];
    if (!entry) continue;
    if (entry.sentences.length < minSent || entry.sentences.length > maxSent) {
      continue;
    }
    if (!matchesTopicFilter(entry.topicId, topicFilter)) continue;

    const verifiedMatches = findMultiTargetMatches(entry.fullEn, rawItems);
    if (verifiedMatches.length < 2) continue;

    if (
      requestedDensity !== "mix" &&
      verifiedMatches.length < Math.min(requestedDensity, selectedTargetWords.length)
    ) {
      continue;
    }

    const targetKeySet = new Set<string>();
    for (const m of verifiedMatches) {
      for (const k of extractHeadwordLookupKeys(m.item.w)) targetKeySet.add(k);
    }

    const knownMatchWords: string[] = [];
    const otherWeakWords: string[] = [];
    let otherContent = 0;
    for (const k of entry.contentKeys) {
      if (targetKeySet.has(k)) continue;
      otherContent += 1;
      if (allKnownKeys.has(k)) {
        knownMatchWords.push(k);
      } else {
        const wk = allWeakKeyToWord.get(k);
        if (wk) otherWeakWords.push(wk);
      }
    }

    const connectors = detectSentenceConnectors(entry.fullEn);
    const familiarityPct =
      otherContent === 0
        ? 100
        : Math.max(
            30,
            Math.min(
              100,
              Math.round(
                ((knownMatchWords.length * 1.2 +
                  Math.max(0, otherContent - otherWeakWords.length) * 0.65) /
                  Math.max(1, otherContent)) *
                  100
              )
            )
          );

    let score = verifiedMatches.length * 220 + knownMatchWords.length * 32;
    if (connectors.length > 0) {
      score += Math.min(3, connectors.length) * (options.preferConnectors ? 65 : 22);
    }
    score -= otherWeakWords.length * 30;
    if (seed > 1) score += hashSeedOffset(entry.passageId, seed) * 35;

    curatedPool.push({
      entry,
      targets: verifiedMatches.slice(0, 8),
      knownMatchWords,
      otherWeakWords,
      familiarityPct,
      connectors,
      score,
    });
  }
  curatedPool.sort((a, b) => b.score - a.score);

  // ---- AŞAMA 2: 34.048 Cümlelik Korpustan Doğal >= 2 Bilinmeyenli Tek Cümleler ----
  const sentToMatchedItems = new Map<number, LexiconItem[]>();
  for (const item of selectedTargetWords) {
    const keys = extractHeadwordLookupKeys(item.w);
    const seenSentForItem = new Set<number>();
    for (const key of keys) {
      if (key.includes(" ")) continue;
      const hits = index.wordToSentenceIds.get(key);
      if (!hits) continue;
      for (let h = 0; h < hits.length; h += 1) {
        const sIdx = hits[h];
        if (seenSentForItem.has(sIdx)) continue;
        seenSentForItem.add(sIdx);
        let list = sentToMatchedItems.get(sIdx);
        if (!list) {
          list = [];
          sentToMatchedItems.set(sIdx, list);
        }
        list.push(item);
      }
    }
  }

  interface NaturalMultiCandidate {
    entry: CorpusSentenceEntry;
    topicId: WeakContextTopicId;
    targets: WeakContextTargetMatch[];
    knownMatchWords: string[];
    otherWeakWords: string[];
    familiarityPct: number;
    connectors: DetectedConnector[];
    score: number;
  }

  const naturalMultiPool: NaturalMultiCandidate[] = [];
  if (minSent <= 1) {
    for (const [sentIdx, rawItems] of sentToMatchedItems.entries()) {
      if (rawItems.length < 2) continue;
      const entry = index.sentences[sentIdx];
      if (!entry) continue;

      const verifiedMatches = findMultiTargetMatches(entry.en, rawItems);
      if (verifiedMatches.length < 2) continue;

      const topicId = classifyBestThemeFromContentKeys(
        entry.contentKeys,
        entry.en
      );
      if (!matchesTopicFilter(topicId, topicFilter)) continue;

      const targetKeySet = new Set<string>();
      for (const m of verifiedMatches) {
        for (const k of extractHeadwordLookupKeys(m.item.w)) targetKeySet.add(k);
      }

      const knownMatchWords: string[] = [];
      const otherWeakWords: string[] = [];
      let otherContent = 0;
      for (const k of entry.contentKeys) {
        if (targetKeySet.has(k)) continue;
        otherContent += 1;
        if (allKnownKeys.has(k)) {
          knownMatchWords.push(k);
        } else {
          const wk = allWeakKeyToWord.get(k);
          if (wk) otherWeakWords.push(wk);
        }
      }

      const connectors = getEntryConnectors(entry);
      const familiarityPct =
        otherContent === 0
          ? 100
          : Math.max(
              25,
              Math.min(
                100,
                Math.round(
                  ((knownMatchWords.length * 1.2 +
                    Math.max(0, otherContent - otherWeakWords.length) * 0.65) /
                    Math.max(1, otherContent)) *
                    100
                )
              )
            );

      let score = verifiedMatches.length * 180 + knownMatchWords.length * 36;
      if (connectors.length > 0) {
        score += Math.min(2, connectors.length) * (options.preferConnectors ? 70 : 25);
      }
      if (entry.wordCount >= 10 && entry.wordCount <= 26) score += 32;
      score -= otherWeakWords.length * 45;
      if (seed > 1) score += hashSeedOffset(entry.sentenceId, seed) * 28;

      naturalMultiPool.push({
        entry,
        topicId,
        targets: verifiedMatches.slice(0, 5),
        knownMatchWords,
        otherWeakWords,
        familiarityPct,
        connectors,
        score,
      });
    }
    naturalMultiPool.sort((a, b) => b.score - a.score);
  }

  // ---- AŞAMA 3: Her Hedef Kelime İçin Temiz Yan-Cümle Havuzu ----
  const clausesByWordId = new Map<string, ComposableClause[]>();
  for (const item of selectedTargetWords) {
    clausesByWordId.set(
      item.id,
      collectComposableClausesForWord(item, index, allKnownKeys, seed)
    );
  }

  const eligibleWords = selectedTargetWords.filter(
    (w) => (clausesByWordId.get(w.id)?.length ?? 0) > 0
  );

  // Oturum kart sayısı: derinliğe (2=Kısa, 3=Dengeli, 4=Yoğun) ve yazı uzunluğuna göre dengeli
  const baseCardTarget =
    passageLength === "5-6"
      ? options.sentencesPerWord * 2
      : options.sentencesPerWord * 2 + 2;
  const desiredCardCount = Math.max(
    6,
    Math.min(14, Math.max(baseCardTarget, Math.ceil(selectedTargetWords.length * 0.85)))
  );

  const wordExposureCount = new Map<string, number>();
  for (const w of selectedTargetWords) wordExposureCount.set(w.id, 0);

  const usedCuratedIds = new Set<string>();
  const usedNaturalIds = new Set<string>();
  const usedClauseUsageCount = new Map<string, number>();
  const usedSentenceLower = new Set<string>();
  const usedTemplateCounts = new Map<string, number>();
  const usedGroupSignatures = new Set<string>();
  const usedThemeCounts = new Map<WeakContextTopicId, number>();
  const usedCategoryCounts = new Map<WeakContextCategoryId, number>();
  const usedOpenerKeys = new Set<string>();
  const usedStoryBeatKeys = new Set<string>();
  const usedClosingKeys = new Set<string>();

  const recordThemeUsage = (themeId: WeakContextTopicId) => {
    usedThemeCounts.set(themeId, (usedThemeCounts.get(themeId) ?? 0) + 1);
    const catId = WEAK_CONTEXT_THEME_BY_ID[themeId]?.categoryId;
    if (catId) {
      usedCategoryCounts.set(catId, (usedCategoryCounts.get(catId) ?? 0) + 1);
    }
  };

  const finalCards: WeakContextSentenceCard[] = [];

  for (let slot = 0; slot < desiredCardCount; slot += 1) {
    const slotSentenceCount = getSentenceCountForSlot(passageLength, slot, seed);
    const slotTargetUnknowns = computeTargetUnknownCount(
      slotSentenceCount,
      requestedDensity,
      eligibleWords.length,
      slot,
      seed
    );

    // 1) Çok cümleli slotta (2..6) uygun Küratörlü Gerçek Yazı (GRADED_READINGS / LISTENING_PASSAGES) varsa öne çıkar
    if (slotSentenceCount >= 2 && curatedPool.length > 0) {
      let bestCurIdx = -1;
      let bestCurScore = -Infinity;

      for (let i = 0; i < curatedPool.length; i += 1) {
        const cand = curatedPool[i];
        if (usedCuratedIds.has(cand.entry.passageId)) continue;
        if (usedSentenceLower.has(cand.entry.fullEn.toLowerCase())) continue;

        let coverageBonus = 0;
        for (const t of cand.targets) {
          const exp = wordExposureCount.get(t.item.id) ?? 0;
          coverageBonus += Math.max(0, 4 - exp) * 65;
        }
        const lengthDiff = Math.abs(cand.entry.sentences.length - slotSentenceCount);
        const lengthFitBonus = lengthDiff === 0 ? 110 : lengthDiff === 1 ? 45 : 0;
        const themePenalty = (usedThemeCounts.get(cand.entry.topicId) ?? 0) * 85;
        const total = cand.score + coverageBonus + lengthFitBonus - themePenalty;

        if (total > bestCurScore) {
          bestCurScore = total;
          bestCurIdx = i;
        }
      }

      if (bestCurIdx >= 0) {
        const chosen = curatedPool[bestCurIdx];
        usedCuratedIds.add(chosen.entry.passageId);
        usedSentenceLower.add(chosen.entry.fullEn.toLowerCase());
        recordThemeUsage(chosen.entry.topicId);

        const activeItems = chosen.targets.map((t) => t.item);
        const builtSentences: WeakContextPassageSentence[] =
          chosen.entry.sentences.map((s, sIdx) =>
            buildPassageSentence(sIdx, s.en, s.tr, "body", activeItems)
          );
        const fullEn = builtSentences.map((s) => s.en).join(" ");
        const fullTr = builtSentences.map((s) => s.tr).join(" ");
        const finalTargets = findMultiTargetMatches(fullEn, activeItems);

        if (finalTargets.length >= 2) {
          for (const t of finalTargets) {
            wordExposureCount.set(
              t.item.id,
              (wordExposureCount.get(t.item.id) ?? 0) + 1
            );
          }
          const primary = finalTargets[0];
          const themeProfile =
            WEAK_CONTEXT_THEME_BY_ID[chosen.entry.topicId] ?? WEAK_CONTEXT_THEMES[0];
          const catMeta = getCategoryMetaForTopic(themeProfile.id);
          finalCards.push({
            id: `curated::${chosen.entry.passageId}::${slot}`,
            categoryId: catMeta.categoryId,
            categoryTitleTr: catMeta.categoryTitleTr,
            topicId: themeProfile.id,
            topicTitleTr: chosen.entry.topicTitleTr || themeProfile.titleTr,
            topicTitleEn: chosen.entry.topicTitleEn || themeProfile.titleEn,
            sentenceCount: builtSentences.length,
            sentences: builtSentences,
            targets: finalTargets,
            unknownCount: finalTargets.length,
            targetItem: primary.item,
            matchedSurface: primary.matchedSurface,
            occurrenceIndex: slot + 1,
            occurrenceTotal: desiredCardCount,
            en: fullEn,
            tr: fullTr,
            kind: "ex",
            sourceKind: "curated-passage",
            isCrossCorpus: true,
            sourceWord: finalTargets.map((t) => t.item.w).join(" + "),
            sourceTrack: chosen.entry.level,
            otherWeakWords: chosen.otherWeakWords,
            isStrictIPlusOne: false,
            knownMatchWords: chosen.knownMatchWords,
            familiarityPct: chosen.familiarityPct,
            connectors: dedupeConnectors(chosen.connectors),
            score: bestCurScore,
          });
          continue;
        }
      }
    }

    // 2) 1 Cümleli Slot: Doğal >= 2 Bilinmeyenli Korpus Cümlesi veya Karmaşık Bağlaçlı 1 Cümle
    if (slotSentenceCount === 1) {
      let bestNatIdx = -1;
      let bestNatScore = -Infinity;

      for (let i = 0; i < naturalMultiPool.length; i += 1) {
        const cand = naturalMultiPool[i];
        if (usedNaturalIds.has(cand.entry.sentenceId)) continue;
        if (usedSentenceLower.has(cand.entry.en.toLowerCase())) continue;

        if (
          requestedDensity !== "mix" &&
          cand.targets.length < Math.min(requestedDensity, selectedTargetWords.length)
        ) {
          continue;
        }

        let coverageBonus = 0;
        for (const t of cand.targets) {
          const exp = wordExposureCount.get(t.item.id) ?? 0;
          coverageBonus += Math.max(0, 4 - exp) * 55;
        }
        const themePenalty = (usedThemeCounts.get(cand.topicId) ?? 0) * 65;
        const total = cand.score + coverageBonus - themePenalty;
        if (total > bestNatScore) {
          bestNatScore = total;
          bestNatIdx = i;
        }
      }

      if (bestNatIdx >= 0) {
        const chosen = naturalMultiPool[bestNatIdx];
        usedNaturalIds.add(chosen.entry.sentenceId);
        usedSentenceLower.add(chosen.entry.en.toLowerCase());
        recordThemeUsage(chosen.topicId);

        const activeItems = chosen.targets.map((t) => t.item);
        const sent = buildPassageSentence(
          0,
          chosen.entry.en,
          chosen.entry.tr,
          "body",
          activeItems
        );
        const finalTargets = findMultiTargetMatches(sent.en, activeItems);
        if (finalTargets.length >= 2) {
          for (const t of finalTargets) {
            wordExposureCount.set(
              t.item.id,
              (wordExposureCount.get(t.item.id) ?? 0) + 1
            );
          }
          const primary = finalTargets[0];
          const themeProfile =
            WEAK_CONTEXT_THEME_BY_ID[chosen.topicId] ?? WEAK_CONTEXT_THEMES[0];
          const catMeta = getCategoryMetaForTopic(themeProfile.id);
          finalCards.push({
            id: `multi-corpus::${chosen.entry.sentenceId}::${slot}`,
            categoryId: catMeta.categoryId,
            categoryTitleTr: catMeta.categoryTitleTr,
            topicId: themeProfile.id,
            topicTitleTr: themeProfile.titleTr,
            topicTitleEn: themeProfile.titleEn,
            sentenceCount: 1,
            sentences: [sent],
            targets: finalTargets,
            unknownCount: finalTargets.length,
            targetItem: primary.item,
            matchedSurface: primary.matchedSurface,
            occurrenceIndex: slot + 1,
            occurrenceTotal: desiredCardCount,
            en: sent.en,
            tr: sent.tr,
            kind: chosen.entry.kind,
            sourceKind: "corpus-multi",
            isCrossCorpus: true,
            sourceWord: chosen.entry.sourceWord,
            sourceTrack: chosen.entry.sourceTrack,
            otherWeakWords: chosen.otherWeakWords,
            isStrictIPlusOne: false,
            knownMatchWords: chosen.knownMatchWords,
            familiarityPct: chosen.familiarityPct,
            connectors: sent.connectors,
            score: bestNatScore,
          });
          continue;
        }
      }

      if (!allowComposed || eligibleWords.length < 2) continue;

      // 1 cümlelik karmaşık bağlaçlı sentez (2–5 bilinmeyen kelime bir arada)
      const slotTheme = pickThemeForSlot(
        topicFilter,
        eligibleWords,
        clausesByWordId,
        usedThemeCounts,
        usedCategoryCounts,
        slot,
        seed
      );
      const effectiveArity = Math.min(
        5,
        Math.max(2, slotTargetUnknowns),
        eligibleWords.length
      ) as 2 | 3 | 4 | 5;

      const rankedWords = eligibleWords.slice().sort((a, b) => {
        const ea = wordExposureCount.get(a.id) ?? 0;
        const eb = wordExposureCount.get(b.id) ?? 0;
        if (ea !== eb) return ea - eb;
        return (
          hashSeedOffset(`${a.id}#${slot}`, seed) -
          hashSeedOffset(`${b.id}#${slot}`, seed)
        );
      });

      let pickedWords = rankedWords.slice(0, effectiveArity);
      let sig = pickedWords
        .map((w) => w.id)
        .sort()
        .join("|");
      if (usedGroupSignatures.has(sig) && rankedWords.length > effectiveArity) {
        for (let alt = effectiveArity; alt < rankedWords.length; alt += 1) {
          const trial = [
            ...pickedWords.slice(0, effectiveArity - 1),
            rankedWords[alt],
          ];
          const trialSig = trial
            .map((w) => w.id)
            .sort()
            .join("|");
          if (!usedGroupSignatures.has(trialSig)) {
            pickedWords = trial;
            sig = trialSig;
            break;
          }
        }
      }

      const chosenClauses: ComposableClause[] = [];
      const chosenClauseIds = new Set<string>();
      const maxClauseWords = effectiveArity >= 4 ? 12 : 14;

      for (let wi = 0; wi < pickedWords.length; wi += 1) {
        const w = pickedWords[wi];
        const pool = clausesByWordId.get(w.id) ?? [];
        let bestClause: ComposableClause | null = null;
        let bestClauseScore = -Infinity;

        for (const cl of pool) {
          if (chosenClauseIds.has(cl.entry.sentenceId)) continue;
          const uses = usedClauseUsageCount.get(cl.entry.sentenceId) ?? 0;
          let sc =
            cl.score -
            uses * 145 +
            scoreClauseForTheme(cl.entry, slotTheme.id) * 1.1;

          if (cl.wordCount <= maxClauseWords) sc += 36;
          else sc -= (cl.wordCount - maxClauseWords) * 14;

          for (const prev of chosenClauses) {
            sc += clauseCohesionBonus(cl.entry, prev.entry);
          }
          sc += hashSeedOffset(`${cl.entry.sentenceId}#${slot}`, seed) * 24;

          if (sc > bestClauseScore) {
            bestClauseScore = sc;
            bestClause = cl;
          }
        }

        if (bestClause) {
          chosenClauses.push(bestClause);
          chosenClauseIds.add(bestClause.entry.sentenceId);
        }
      }

      if (chosenClauses.length < 2) continue;
      const actualArity = Math.min(5, chosenClauses.length) as 2 | 3 | 4 | 5;
      const activeWords = pickedWords.slice(0, actualArity);
      const activeClauses = chosenClauses.slice(0, actualArity);

      const matchingTemplates = COMPOSE_TEMPLATES.filter(
        (t) => t.arity === actualArity
      );
      matchingTemplates.sort((a, b) => {
        const ca = usedTemplateCounts.get(a.id) ?? 0;
        const cb = usedTemplateCounts.get(b.id) ?? 0;
        if (ca !== cb) return ca - cb;
        return (
          hashSeedOffset(`${a.id}#${slot}`, seed) -
          hashSeedOffset(`${b.id}#${slot}`, seed)
        );
      });
      const template = matchingTemplates[0];
      if (!template) continue;

      const composedEn = ensureTerminalPunctuation(
        template.renderEn(
          activeClauses.map((c) => c.cleanEn),
          (s) => lowercaseEnglishClauseStart(s, index.lemmaToItemIds)
        )
      );
      const composedTr = ensureTerminalPunctuation(
        template.renderTr(
          activeClauses.map((c) => c.cleanTr),
          lowercaseTurkishClauseStart
        )
      );

      if (usedSentenceLower.has(composedEn.toLowerCase())) continue;

      const verifiedTargets = findMultiTargetMatches(composedEn, activeWords);
      if (verifiedTargets.length < 2) continue;

      usedSentenceLower.add(composedEn.toLowerCase());
      usedGroupSignatures.add(sig);
      usedTemplateCounts.set(
        template.id,
        (usedTemplateCounts.get(template.id) ?? 0) + 1
      );
      recordThemeUsage(slotTheme.id);
      for (const cl of activeClauses) {
        usedClauseUsageCount.set(
          cl.entry.sentenceId,
          (usedClauseUsageCount.get(cl.entry.sentenceId) ?? 0) + 1
        );
      }
      for (const t of verifiedTargets) {
        wordExposureCount.set(
          t.item.id,
          (wordExposureCount.get(t.item.id) ?? 0) + 1
        );
      }

      const knownSet = new Set<string>();
      for (const cl of activeClauses) {
        for (const k of cl.knownHits) knownSet.add(k);
      }
      const knownMatchWords = Array.from(knownSet);
      const sent = buildPassageSentence(
        0,
        composedEn,
        composedTr,
        "body",
        activeWords
      );
      const primary = verifiedTargets[0];
      const catMeta = getCategoryMetaForTopic(slotTheme.id);

      finalCards.push({
        id: `composed::${slotTheme.id}::${template.id}::${slot}`,
        categoryId: catMeta.categoryId,
        categoryTitleTr: catMeta.categoryTitleTr,
        topicId: slotTheme.id,
        topicTitleTr: slotTheme.titleTr,
        topicTitleEn: slotTheme.titleEn,
        sentenceCount: 1,
        sentences: [sent],
        targets: verifiedTargets,
        unknownCount: verifiedTargets.length,
        targetItem: primary.item,
        matchedSurface: primary.matchedSurface,
        occurrenceIndex: slot + 1,
        occurrenceTotal: desiredCardCount,
        en: sent.en,
        tr: sent.tr,
        kind: "ex",
        sourceKind: "composed",
        isCrossCorpus: true,
        sourceWord: verifiedTargets.map((t) => t.item.w).join(" + "),
        sourceTrack: primary.item.t,
        otherWeakWords: [],
        isStrictIPlusOne: false,
        knownMatchWords,
        familiarityPct: Math.min(98, 74 + knownMatchWords.length * 5),
        connectors: sent.connectors,
        score: 900 + verifiedTargets.length * 100 + knownMatchWords.length * 30,
      });
      continue;
    }

    // 3) 2–6 Cümleli Konulu Bağlam Yazısı Bestecisi (thematic-passage)
    if (!allowComposed || eligibleWords.length < 2) continue;

    const slotTheme = pickThemeForSlot(
      topicFilter,
      eligibleWords,
      clausesByWordId,
      usedThemeCounts,
      usedCategoryCounts,
      slot,
      seed
    );

    const rankedWords = eligibleWords.slice().sort((a, b) => {
      const ea = wordExposureCount.get(a.id) ?? 0;
      const eb = wordExposureCount.get(b.id) ?? 0;
      if (ea !== eb) return ea - eb;

      // Aynı maruziyet sayısında seçili temayla anlamsal yakınlığı yüksek kelimeleri öne al
      const poolA = clausesByWordId.get(a.id);
      const poolB = clausesByWordId.get(b.id);
      const affA = poolA?.[0] ? scoreClauseForTheme(poolA[0].entry, slotTheme.id) : 0;
      const affB = poolB?.[0] ? scoreClauseForTheme(poolB[0].entry, slotTheme.id) : 0;
      if (Math.abs(affB - affA) >= 30) return affB - affA;

      return (
        hashSeedOffset(`${a.id}#${slot}`, seed) -
        hashSeedOffset(`${b.id}#${slot}`, seed)
      );
    });

    const desiredUnknowns = Math.min(slotTargetUnknowns, rankedWords.length);
    let pickedWords = rankedWords.slice(0, desiredUnknowns);
    let sig = `${slotTheme.id}|${slotSentenceCount}|${pickedWords
      .map((w) => w.id)
      .sort()
      .join("|")}`;

    if (usedGroupSignatures.has(sig) && rankedWords.length > desiredUnknowns) {
      for (let alt = desiredUnknowns; alt < rankedWords.length; alt += 1) {
        const trial = [
          ...pickedWords.slice(0, desiredUnknowns - 1),
          rankedWords[alt],
        ];
        const trialSig = `${slotTheme.id}|${slotSentenceCount}|${trial
          .map((w) => w.id)
          .sort()
          .join("|")}`;
        if (!usedGroupSignatures.has(trialSig)) {
          pickedWords = trial;
          sig = trialSig;
          break;
        }
      }
    }

    // Yazının yapısal iskeleti:
    // - 3..6 cümlede 1. cümle sahneyi kuran doğal B1–C1 senaryo açılışı (scene)
    // - 4..6 cümlede yeterli gövde slotu kalıyorsa orta sahneyi derinleştiren storyBeat (scene)
    // - 5..6 cümlede yeterli gövde slotu kalıyorsa doğal B1–C1 kapanış (closing)
    const useSceneOpener = slotSentenceCount >= 3;
    let remainingSlotsForLayout = slotSentenceCount - (useSceneOpener ? 1 : 0);
    const useClosing =
      slotSentenceCount >= 5 &&
      slotTheme.closings.length > 0 &&
      remainingSlotsForLayout - 1 >= 2 &&
      pickedWords.length <= (remainingSlotsForLayout - 1) * 2;
    if (useClosing) remainingSlotsForLayout -= 1;
    const useStoryBeat =
      slotSentenceCount >= 4 &&
      slotTheme.storyBeats.length > 0 &&
      remainingSlotsForLayout - 1 >= 2 &&
      pickedWords.length <= (remainingSlotsForLayout - 1) * 2;
    if (useStoryBeat) remainingSlotsForLayout -= 1;
    const bodySlots = Math.max(1, remainingSlotsForLayout);

    // Kelimeleri gövde cümlelerine eksiksiz dağıt (1, 2 veya 3 kelime/cümle — hiçbir hedef kelime düşmez!)
    const wordGroups: LexiconItem[][] = [];
    let cursor = 0;
    for (let bIdx = 0; bIdx < bodySlots; bIdx += 1) {
      const remainingSlots = bodySlots - bIdx;
      const remainingWords = pickedWords.length - cursor;

      if (remainingWords > remainingSlots && remainingWords >= 2) {
        const take = Math.min(
          3,
          remainingWords,
          Math.ceil(remainingWords / remainingSlots)
        );
        wordGroups.push(pickedWords.slice(cursor, cursor + take));
        cursor += take;
      } else if (remainingWords > 0) {
        wordGroups.push([pickedWords[cursor]]);
        cursor += 1;
      } else {
        // Kullanıcının yalnızca 2–3 kelimesi varken 4–6 cümlelik yazı istediyse:
        // daha önceki bir hedef kelimenin FARKLI bir ikinci cümlesiyle pekiştir!
        const reinforceWord = pickedWords[bIdx % pickedWords.length];
        wordGroups.push([reinforceWord]);
      }
    }

    const passageChosenClauses: ComposableClause[] = [];
    const passageClauseIds = new Set<string>();
    const usedTransitionIds = new Set<string>();
    const rawSentences: Array<{
      en: string;
      tr: string;
      role: WeakContextPassageSentenceRole;
    }> = [];

    // 3a) Sahne Açılış Cümlesi (3..6 cümleli yazılarda)
    if (useSceneOpener) {
      const openerCandidates = slotTheme.openers
        .map((op, idx) => ({ op, key: `${slotTheme.id}:op:${idx}` }))
        .sort((a, b) => {
          const ua = usedOpenerKeys.has(a.key) ? 1 : 0;
          const ub = usedOpenerKeys.has(b.key) ? 1 : 0;
          if (ua !== ub) return ua - ub;
          return (
            hashSeedOffset(`${a.key}#${slot}`, seed) -
            hashSeedOffset(`${b.key}#${slot}`, seed)
          );
        });
      const chosenOp = openerCandidates[0];
      if (chosenOp) {
        usedOpenerKeys.add(chosenOp.key);
        rawSentences.push({
          en: chosenOp.op.en,
          tr: chosenOp.op.tr,
          role: "scene",
        });
      }
    }

    const pickClauseForWord = (
      word: LexiconItem,
      bIdx: number,
      preferShort: boolean
    ): ComposableClause | null => {
      const pool = clausesByWordId.get(word.id) ?? [];
      let best: ComposableClause | null = null;
      let bestScore = -Infinity;

      for (const cl of pool) {
        if (passageClauseIds.has(cl.entry.sentenceId)) continue;
        const uses = usedClauseUsageCount.get(cl.entry.sentenceId) ?? 0;
        let sc =
          cl.score -
          uses * 150 +
          scoreClauseForTheme(cl.entry, slotTheme.id) * 1.45;

        const maxW = preferShort ? 13 : 17;
        if (cl.wordCount <= maxW) sc += 30;
        else sc -= (cl.wordCount - maxW) * 12;

        for (const prev of passageChosenClauses) {
          sc += clauseCohesionBonus(cl.entry, prev.entry);
        }
        sc += hashSeedOffset(`${cl.entry.sentenceId}#${slot}#${bIdx}`, seed) * 28;

        if (sc > bestScore) {
          bestScore = sc;
          best = cl;
        }
      }

      if (!best && pool.length > 0) {
        // Fallback: bu kelime için farklı cümle tükendiyse en yüksek puanlıyı al
        best = pool.find((cl) => !passageClauseIds.has(cl.entry.sentenceId)) ?? pool[0];
      }
      return best;
    };

    const appendStoryBeatIfNeeded = (bIdx: number) => {
      if (useStoryBeat && bIdx === 0 && rawSentences.length < slotSentenceCount) {
        const beatCandidates = slotTheme.storyBeats
          .map((beat, idx) => ({ beat, key: `${slotTheme.id}:beat:${idx}` }))
          .sort((a, b) => {
            const ua = usedStoryBeatKeys.has(a.key) ? 1 : 0;
            const ub = usedStoryBeatKeys.has(b.key) ? 1 : 0;
            if (ua !== ub) return ua - ub;
            return (
              hashSeedOffset(`${a.key}#${slot}`, seed) -
              hashSeedOffset(`${b.key}#${slot}`, seed)
            );
          });
        const chosenBeat = beatCandidates[0];
        if (chosenBeat) {
          usedStoryBeatKeys.add(chosenBeat.key);
          rawSentences.push({
            en: chosenBeat.beat.en,
            tr: chosenBeat.beat.tr,
            role: "scene",
          });
        }
      }
    };

    // 3b) Gövde Cümleleri
    for (let bIdx = 0; bIdx < wordGroups.length; bIdx += 1) {
      const group = wordGroups[bIdx];
      const isLastBody = bIdx === wordGroups.length - 1;

      if (group.length >= 2) {
        const groupClauses: ComposableClause[] = [];
        for (let gi = 0; gi < group.length; gi += 1) {
          const clItem = pickClauseForWord(group[gi], bIdx * 4 + gi, true);
          if (clItem) {
            passageClauseIds.add(clItem.entry.sentenceId);
            groupClauses.push(clItem);
          }
        }

        if (groupClauses.length >= 2) {
          const groupArity = Math.min(3, groupClauses.length) as 2 | 3;
          const activeGroupClauses = groupClauses.slice(0, groupArity);
          passageChosenClauses.push(...activeGroupClauses);

          const arityTemplates = COMPOSE_TEMPLATES.filter(
            (t) => t.arity === groupArity
          );
          const sortedTemplates = arityTemplates.slice().sort((a, b) => {
            const ca = usedTemplateCounts.get(a.id) ?? 0;
            const cb = usedTemplateCounts.get(b.id) ?? 0;
            if (ca !== cb) return ca - cb;
            return (
              hashSeedOffset(`${a.id}#${slot}#${bIdx}`, seed) -
              hashSeedOffset(`${b.id}#${slot}#${bIdx}`, seed)
            );
          });
          const tpl = sortedTemplates[0];
          if (tpl) {
            usedTemplateCounts.set(
              tpl.id,
              (usedTemplateCounts.get(tpl.id) ?? 0) + 1
            );

            const fusedEn = tpl.renderEn(
              activeGroupClauses.map((c) => c.cleanEn),
              (s) => lowercaseEnglishClauseStart(s, index.lemmaToItemIds)
            );
            const fusedTr = tpl.renderTr(
              activeGroupClauses.map((c) => c.cleanTr),
              lowercaseTurkishClauseStart
            );
            rawSentences.push({ en: fusedEn, tr: fusedTr, role: "body" });
            appendStoryBeatIfNeeded(bIdx);
            continue;
          }
        }
      }

      // Tek bilinmeyenli gövde cümlesi
      const cl = pickClauseForWord(group[0], bIdx, false);
      if (!cl) continue;
      passageClauseIds.add(cl.entry.sentenceId);
      passageChosenClauses.push(cl);

      let sentEn = cl.cleanEn;
      let sentTr = cl.cleanTr;
      const alreadyFramed =
        hasLeadingFramePhrase(sentEn) || STARTS_WITH_CONNECTOR_RE.test(sentEn);

      if (bIdx === 0 && !useSceneOpener && !alreadyFramed && slotTheme.leadIns.length > 0) {
        // 2 cümleli yazının 1. cümlesini temaya zarifçe oturt
        const leadIdx =
          Math.floor(hashSeedOffset(`${slotTheme.id}:lead:${slot}`, seed) * slotTheme.leadIns.length) %
          slotTheme.leadIns.length;
        const lead = slotTheme.leadIns[leadIdx];
        if (lead) {
          sentEn = `${lead.enPrefix}${lowercaseEnglishClauseStart(
            sentEn,
            index.lemmaToItemIds
          )}`;
          sentTr = `${lead.trPrefix}${lowercaseTurkishClauseStart(sentTr)}`;
        }
      } else if (!alreadyFramed && (bIdx >= 1 || (useSceneOpener && bIdx === 0))) {
        // Yazı içi doğal akış geçişi (However, Meanwhile, Moreover, On the other hand vb. — tekrarsız!)
        const shouldAddTransition =
          bIdx >= 1 ||
          hashSeedOffset(`tr-first#${slot}#${slotTheme.id}`, seed) > 0.45;
        if (shouldAddTransition) {
          const prevClause =
            passageChosenClauses.length >= 2
              ? passageChosenClauses[passageChosenClauses.length - 2]
              : null;
          const allowCausal = Boolean(
            prevClause && clauseCohesionBonus(cl.entry, prevClause.entry) > 10
          );
          const transition = pickPassageTransition(
            isLastBody && !useClosing ? "final" : "mid",
            usedTransitionIds,
            options.preferConnectors,
            allowCausal,
            slot,
            bIdx,
            seed
          );
          if (transition) {
            usedTransitionIds.add(transition.id);
            sentEn = `${transition.enPrefix}${
              transition.lowercaseClause
                ? lowercaseEnglishClauseStart(sentEn, index.lemmaToItemIds)
                : sentEn
            }`;
            sentTr = `${transition.trPrefix}${lowercaseTurkishClauseStart(
              sentTr
            )}`;
          }
        }
      }

      rawSentences.push({ en: sentEn, tr: sentTr, role: "body" });
      appendStoryBeatIfNeeded(bIdx);
    }

    // 3c) Kapanış Cümlesi (gerektiğinde 5–6 cümleli yazılarda editoryal final)
    if (useClosing && rawSentences.length < slotSentenceCount) {
      const closingCandidates = slotTheme.closings
        .map((cl, idx) => ({ cl, key: `${slotTheme.id}:cl:${idx}` }))
        .sort((a, b) => {
          const ua = usedClosingKeys.has(a.key) ? 1 : 0;
          const ub = usedClosingKeys.has(b.key) ? 1 : 0;
          if (ua !== ub) return ua - ub;
          return (
            hashSeedOffset(`${a.key}#${slot}`, seed) -
            hashSeedOffset(`${b.key}#${slot}`, seed)
          );
        });
      const chosenCl = closingCandidates[0];
      if (chosenCl) {
        usedClosingKeys.add(chosenCl.key);
        rawSentences.push({
          en: chosenCl.cl.en,
          tr: chosenCl.cl.tr,
          role: "closing",
        });
      }
    }

    if (rawSentences.length < minSent) continue;

    const builtSentences: WeakContextPassageSentence[] = rawSentences
      .slice(0, maxSent)
      .map((rs, idx) =>
        buildPassageSentence(idx, rs.en, rs.tr, rs.role, pickedWords)
      );

    const fullEn = builtSentences.map((s) => s.en).join(" ");
    const fullTr = builtSentences.map((s) => s.tr).join(" ");

    if (usedSentenceLower.has(fullEn.toLowerCase())) continue;

    const verifiedTargets = findMultiTargetMatches(fullEn, pickedWords);
    if (verifiedTargets.length < 2) continue;

    usedSentenceLower.add(fullEn.toLowerCase());
    usedGroupSignatures.add(sig);
    recordThemeUsage(slotTheme.id);
    for (const cl of passageChosenClauses) {
      usedClauseUsageCount.set(
        cl.entry.sentenceId,
        (usedClauseUsageCount.get(cl.entry.sentenceId) ?? 0) + 1
      );
    }
    for (const t of verifiedTargets) {
      wordExposureCount.set(
        t.item.id,
        (wordExposureCount.get(t.item.id) ?? 0) + 1
      );
    }

    const knownSet = new Set<string>();
    for (const cl of passageChosenClauses) {
      for (const k of cl.knownHits) knownSet.add(k);
    }
    const knownMatchWords = Array.from(knownSet);
    const allConnectors = dedupeConnectors(
      builtSentences.flatMap((s) => s.connectors)
    );
    const primary = verifiedTargets[0];
    const catMeta = getCategoryMetaForTopic(slotTheme.id);

    finalCards.push({
      id: `thematic::${slotTheme.id}::${builtSentences.length}s::${slot}`,
      categoryId: catMeta.categoryId,
      categoryTitleTr: catMeta.categoryTitleTr,
      topicId: slotTheme.id,
      topicTitleTr: slotTheme.titleTr,
      topicTitleEn: slotTheme.titleEn,
      sentenceCount: builtSentences.length,
      sentences: builtSentences,
      targets: verifiedTargets,
      unknownCount: verifiedTargets.length,
      targetItem: primary.item,
      matchedSurface: primary.matchedSurface,
      occurrenceIndex: slot + 1,
      occurrenceTotal: desiredCardCount,
      en: fullEn,
      tr: fullTr,
      kind: "ex",
      sourceKind: "thematic-passage",
      isCrossCorpus: true,
      sourceWord: verifiedTargets.map((t) => t.item.w).join(" + "),
      sourceTrack: primary.item.t,
      otherWeakWords: [],
      isStrictIPlusOne: false,
      knownMatchWords,
      familiarityPct: Math.min(98, 75 + knownMatchWords.length * 4),
      connectors: allConnectors,
      score:
        950 +
        verifiedTargets.length * 100 +
        builtSentences.length * 25 +
        knownMatchWords.length * 24,
    });
  }

  // Kart numaralarını nihai uzunluğa göre güncelle
  const totalCards = finalCards.length;
  for (let i = 0; i < totalCards; i += 1) {
    finalCards[i].occurrenceIndex = i + 1;
    finalCards[i].occurrenceTotal = totalCards;
  }

  // İstatistikler
  const coveredWordMap = new Map<string, LexiconItem>();
  let multiUnknownCardCount = 0;
  let thematicPassageCount = 0;
  let composedCardCount = 0;
  let corpusMultiCardCount = 0;
  let totalUnknownSum = 0;
  let totalSentenceSum = 0;
  let strictIPlusOneCount = 0;
  let crossCorpusCount = 0;
  let connectorCardCount = 0;
  let knownScaffoldHits = 0;

  for (const card of finalCards) {
    for (const t of card.targets) {
      coveredWordMap.set(t.item.id, t.item);
    }
    if (card.unknownCount >= 2) multiUnknownCardCount += 1;
    if (
      card.sourceKind === "thematic-passage" ||
      card.sourceKind === "curated-passage"
    ) {
      thematicPassageCount += 1;
    }
    if (card.sourceKind === "composed") composedCardCount += 1;
    if (card.sourceKind === "corpus-multi") corpusMultiCardCount += 1;
    totalUnknownSum += card.unknownCount;
    totalSentenceSum += card.sentenceCount;
    if (card.isStrictIPlusOne) strictIPlusOneCount += 1;
    if (card.isCrossCorpus) crossCorpusCount += 1;
    if (card.connectors.length > 0) connectorCardCount += 1;
    knownScaffoldHits += card.knownMatchWords.length;
  }

  return {
    scope: options.scope,
    targetWords: Array.from(coveredWordMap.values()),
    cards: finalCards,
    stats: {
      targetWordCount: coveredWordMap.size,
      totalCards,
      multiUnknownCardCount,
      thematicPassageCount,
      composedCardCount,
      corpusMultiCardCount,
      avgUnknownsPerCard:
        totalCards > 0 ? Math.round((totalUnknownSum / totalCards) * 10) / 10 : 0,
      avgSentencesPerCard:
        totalCards > 0 ? Math.round((totalSentenceSum / totalCards) * 10) / 10 : 0,
      strictIPlusOneCount,
      crossCorpusCount,
      connectorCardCount,
      knownScaffoldHits,
    },
  };
}

/**
 * Kullanıcının kapsamda yalnızca 1 adet bilmediği kelimesi varsa boş ekran yerine
 * o tek kelime için kaliteli bağlaçlı cümleler sunar (2+ kelime işaretlenince çoklu motor devreye girer).
 */
function buildSingleWordFallbackSession(
  target: LexiconItem,
  index: WeakContextCorpusIndex,
  allWeakKeyToWord: Map<string, string>,
  allKnownKeys: Set<string>,
  options: WeakContextSessionOptions
): WeakContextSessionResult {
  const seed = options.seed ?? 1;
  const targetKeys = new Set(extractHeadwordLookupKeys(target.w));
  const candidateIdxSet = new Set<number>();

  const ownIds = index.itemOwnSentenceIds.get(target.id);
  if (ownIds) {
    for (const idx of ownIds) candidateIdxSet.add(idx);
  }
  for (const key of targetKeys) {
    if (!key.includes(" ")) {
      const hits = index.wordToSentenceIds.get(key);
      if (hits) {
        const step = hits.length > 120 ? Math.ceil(hits.length / 120) : 1;
        for (let h = 0; h < hits.length; h += step) {
          candidateIdxSet.add(hits[h]);
        }
      }
    }
  }

  const cards: WeakContextSentenceCard[] = [];
  const candidates: Array<{
    entry: CorpusSentenceEntry;
    match: WeakContextTargetMatch;
    knownMatchWords: string[];
    connectors: DetectedConnector[];
    score: number;
  }> = [];

  for (const sentIdx of candidateIdxSet) {
    const entry = index.sentences[sentIdx];
    if (!entry) continue;
    const hit = splitHighlightedExample(entry.en, target.w);
    if (!hit) continue;

    const knownMatchWords: string[] = [];
    for (const k of entry.contentKeys) {
      if (!targetKeys.has(k) && allKnownKeys.has(k)) {
        knownMatchWords.push(k);
      }
    }
    const connectors = getEntryConnectors(entry);
    let score = knownMatchWords.length * 40;
    if (connectors.length > 0) score += options.preferConnectors ? 75 : 20;
    if (entry.sourceItemId !== target.id) score += 35;
    if (seed > 1) score += hashSeedOffset(entry.sentenceId, seed) * 25;

    candidates.push({
      entry,
      match: {
        item: target,
        matchedSurface: hit.match,
        startIndex: hit.before.length,
        endIndex: hit.before.length + hit.match.length,
      },
      knownMatchWords,
      connectors,
      score,
    });
  }

  candidates.sort((a, b) => b.score - a.score);
  const picked = candidates.slice(0, options.sentencesPerWord);

  let knownScaffoldHits = 0;
  let connectorCardCount = 0;
  let crossCorpusCount = 0;

  picked.forEach((cand, idx) => {
    const isCross = cand.entry.sourceItemId !== target.id;
    if (isCross) crossCorpusCount += 1;
    if (cand.connectors.length > 0) connectorCardCount += 1;
    knownScaffoldHits += cand.knownMatchWords.length;

    const otherWeak: string[] = [];
    for (const k of cand.entry.contentKeys) {
      if (targetKeys.has(k)) continue;
      const wk = allWeakKeyToWord.get(k);
      if (wk) otherWeak.push(wk);
    }

    const normalizedFallbackFilter = normalizeWeakContextTopicFilter(
      options.topicFilter ?? "auto"
    );
    const filterPool = getMatchingThemesForFilter(normalizedFallbackFilter);
    const fallbackTheme =
      filterPool.length === 1
        ? filterPool[0]
        : normalizedFallbackFilter.startsWith("cat:")
          ? filterPool[idx % filterPool.length]
          : WEAK_CONTEXT_THEME_BY_ID[
              classifyBestThemeFromContentKeys(cand.entry.contentKeys, cand.entry.en)
            ] ?? WEAK_CONTEXT_THEMES[0];
    const catMeta = getCategoryMetaForTopic(fallbackTheme.id);
    const sent = buildPassageSentence(
      0,
      cand.entry.en,
      cand.entry.tr,
      "body",
      [target]
    );

    cards.push({
      id: `single-fallback::${target.id}::${cand.entry.sentenceId}`,
      categoryId: catMeta.categoryId,
      categoryTitleTr: catMeta.categoryTitleTr,
      topicId: fallbackTheme.id,
      topicTitleTr: fallbackTheme.titleTr,
      topicTitleEn: fallbackTheme.titleEn,
      sentenceCount: 1,
      sentences: [sent],
      targets: [cand.match],
      unknownCount: 1,
      targetItem: target,
      matchedSurface: cand.match.matchedSurface,
      occurrenceIndex: idx + 1,
      occurrenceTotal: picked.length,
      en: sent.en,
      tr: sent.tr,
      kind: cand.entry.kind,
      sourceKind: "corpus-single-fallback",
      isCrossCorpus: isCross,
      sourceWord: cand.entry.sourceWord,
      sourceTrack: cand.entry.sourceTrack,
      otherWeakWords: otherWeak,
      isStrictIPlusOne: otherWeak.length === 0,
      knownMatchWords: cand.knownMatchWords,
      familiarityPct: Math.min(100, 75 + cand.knownMatchWords.length * 6),
      connectors: sent.connectors,
      score: cand.score,
    });
  });

  return {
    scope: options.scope,
    targetWords: cards.length > 0 ? [target] : [],
    cards,
    stats: {
      targetWordCount: cards.length > 0 ? 1 : 0,
      totalCards: cards.length,
      multiUnknownCardCount: 0,
      thematicPassageCount: 0,
      composedCardCount: 0,
      corpusMultiCardCount: 0,
      avgUnknownsPerCard: cards.length > 0 ? 1 : 0,
      avgSentencesPerCard: cards.length > 0 ? 1 : 0,
      strictIPlusOneCount: cards.filter((c) => c.isStrictIPlusOne).length,
      crossCorpusCount,
      connectorCardCount,
      knownScaffoldHits,
    },
  };
}

export interface ClozeEvaluationResult {
  verdict: "exact" | "lemma-match" | "close" | "miss";
  expectedSurface: string;
  baseWord: string;
  feedbackTr: string;
}

function cleanAnswerText(input: string): string {
  return input
    .toLowerCase()
    .replace(/’/g, "'")
    .replace(/[^a-z0-9'\s-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function levenshteinDistance(a: string, b: string): number {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  const prev = new Array<number>(b.length + 1);
  const curr = new Array<number>(b.length + 1);
  for (let j = 0; j <= b.length; j += 1) prev[j] = j;
  for (let i = 1; i <= a.length; i += 1) {
    curr[0] = i;
    for (let j = 1; j <= b.length; j += 1) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      curr[j] = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + cost);
    }
    for (let j = 0; j <= b.length; j += 1) prev[j] = curr[j];
  }
  return prev[b.length];
}

export function evaluateClozeAttempt(
  attempt: string,
  expectedSurface: string,
  baseWord: string
): ClozeEvaluationResult {
  const cleanUser = cleanAnswerText(attempt);
  const cleanSurface = cleanAnswerText(expectedSurface);
  const cleanBase = cleanAnswerText(baseWord);

  if (!cleanUser) {
    return {
      verdict: "miss",
      expectedSurface,
      baseWord,
      feedbackTr: `Doğru kullanım: "${expectedSurface}"`,
    };
  }

  if (cleanUser === cleanSurface) {
    return {
      verdict: "exact",
      expectedSurface,
      baseWord,
      feedbackTr: "Tam isabet! Cümle içindeki çekimiyle doğru hatırladın.",
    };
  }

  if (cleanUser === cleanBase) {
    return {
      verdict: "lemma-match",
      expectedSurface,
      baseWord,
      feedbackTr: `Kelimeyi doğru bildin! Bu cümledeki çekimi: "${expectedSurface}".`,
    };
  }

  const distSurface = levenshteinDistance(cleanUser, cleanSurface);
  const distBase = levenshteinDistance(cleanUser, cleanBase);
  const minDist = Math.min(distSurface, distBase);
  const maxAllowed = cleanSurface.length >= 7 ? 2 : 1;

  if (minDist <= maxAllowed && cleanUser.length >= 3) {
    return {
      verdict: "close",
      expectedSurface,
      baseWord,
      feedbackTr: `Çok yaklaştın! Doğru yazımı: "${expectedSurface}".`,
    };
  }

  return {
    verdict: "miss",
    expectedSurface,
    baseWord,
    feedbackTr: `Bu boşluğa "${expectedSurface}" (${baseWord}) gelmeliydi.`,
  };
}

/**
 * Tek kelimeli geriye dönük boşluk bölme yardımcısı.
 */
export function splitClozeSentence(
  sentence: string,
  targetWord: string,
  fallbackSurface?: string
): { before: string; match: string; after: string } | null {
  const hit = splitHighlightedExample(sentence, targetWord);
  if (hit) return hit;
  if (fallbackSurface) {
    return splitHighlightedExample(sentence, fallbackSurface);
  }
  return null;
}

export type MultiClozeSegment =
  | { kind: "text"; text: string }
  | { kind: "blank"; blankIndex: number; target: WeakContextTargetMatch };

/**
 * Bir cümledeki 2–5 hedef bilinmeyen kelimenin TÜMÜNÜ aynı anda sıralı,
 * çakışmasız boşluk segmentlerine ayırır (Çoklu Boşluk Doldurma modu için).
 */
export function splitMultiClozeSentence(
  sentence: string,
  targets: readonly WeakContextTargetMatch[]
): MultiClozeSegment[] {
  if (!sentence || targets.length === 0) {
    return sentence ? [{ kind: "text", text: sentence }] : [];
  }

  // Konumları doğrula; gerekiyorsa yeniden bul
  const validTargets: WeakContextTargetMatch[] = [];
  for (const t of targets) {
    if (
      t.startIndex >= 0 &&
      t.endIndex <= sentence.length &&
      t.endIndex > t.startIndex &&
      sentence.slice(t.startIndex, t.endIndex).toLowerCase() ===
        t.matchedSurface.toLowerCase()
    ) {
      validTargets.push(t);
    } else {
      const hit =
        splitHighlightedExample(sentence, t.item.w) ??
        splitHighlightedExample(sentence, t.matchedSurface);
      if (hit) {
        validTargets.push({
          item: t.item,
          matchedSurface: hit.match,
          startIndex: hit.before.length,
          endIndex: hit.before.length + hit.match.length,
        });
      }
    }
  }

  validTargets.sort((a, b) => a.startIndex - b.startIndex);

  const segments: MultiClozeSegment[] = [];
  let cursor = 0;
  let blankIdx = 0;

  for (const t of validTargets) {
    if (t.startIndex < cursor) continue;
    if (t.startIndex > cursor) {
      segments.push({ kind: "text", text: sentence.slice(cursor, t.startIndex) });
    }
    segments.push({ kind: "blank", blankIndex: blankIdx, target: t });
    blankIdx += 1;
    cursor = t.endIndex;
  }

  if (cursor < sentence.length) {
    segments.push({ kind: "text", text: sentence.slice(cursor) });
  }

  return segments;
}

/**
 * Stüdyo içi Hızlı Kelime Seçici için bir seviyedeki gerçek kelimeleri arar/filtreler.
 */
export function searchTrackWordsForPicker(
  bundle: LexiconBundle,
  track: LexiconTrack,
  query: string,
  progress: Record<string, ProgressRecord>,
  limit = 36
): LexiconItem[] {
  const q = query.trim().toLowerCase();
  const matched: LexiconItem[] = [];

  for (let i = 0; i < bundle.items.length; i += 1) {
    const it = bundle.items[i];
    if (it.t !== track) continue;
    if (q) {
      const hay = `${it.w} ${it.tr}`.toLowerCase();
      if (!hay.includes(q)) continue;
    }
    matched.push(it);
  }

  matched.sort((a, b) => {
    const rankStatus = (id: string) => {
      const st = progress[id]?.status;
      if (st === "bilmiyorum") return 0;
      if (!st || st === "none") return 1;
      return 2;
    };
    const ra = rankStatus(a.id);
    const rb = rankStatus(b.id);
    if (ra !== rb) return ra - rb;
    return a.w.localeCompare(b.w);
  });

  return matched.slice(0, limit);
}
