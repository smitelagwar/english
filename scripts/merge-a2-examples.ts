import fs from "node:fs";
import path from "node:path";
import { splitHighlightedExample } from "../src/lib/ingilizce/highlight.ts";
import type { ExampleKind, LexiconBundle, LexiconExample, LexiconItem } from "../src/lib/ingilizce/types.ts";

interface BatchEntry {
  ex: string;
  ext: string;
  exs: LexiconExample[];
}

const VALID_KINDS = new Set<ExampleKind>(["ex", "q", "warn", "sense"]);

const rootDir = process.cwd();
const batchesDir = path.join(rootDir, "data", "a2-examples");
const upgradesDir = path.join(batchesDir, "upgrades");
const lexiconPath = path.join(rootDir, "public", "data", "ingilizce-lexicon.v1.json");
const shouldWrite = process.argv.includes("--write");
const showHighlightMisses = process.argv.includes("--misses");

const batchFiles = fs
  .readdirSync(batchesDir)
  .filter((name) => name.endsWith(".json"))
  .sort();

const upgradeFiles = fs.existsSync(upgradesDir)
  ? fs
      .readdirSync(upgradesDir)
      .filter((name) => name.endsWith(".json"))
      .sort()
  : [];

const mergedMap = new Map<string, { file: string; entry: BatchEntry }>();
const structuralErrors: string[] = [];

for (const file of batchFiles) {
  const fullPath = path.join(batchesDir, file);
  const raw = fs.readFileSync(fullPath, "utf8");
  let parsed: Record<string, BatchEntry>;
  try {
    parsed = JSON.parse(raw) as Record<string, BatchEntry>;
  } catch (err) {
    structuralErrors.push(`${file}: invalid JSON (${(err as Error).message})`);
    continue;
  }

  for (const [id, entry] of Object.entries(parsed)) {
    if (mergedMap.has(id)) {
      structuralErrors.push(`Duplicate ID ${id} in ${file} (already in ${mergedMap.get(id)!.file})`);
      continue;
    }
    mergedMap.set(id, { file, entry });
  }
}

const upgradedIds = new Set<string>();
for (const file of upgradeFiles) {
  const fullPath = path.join(upgradesDir, file);
  const raw = fs.readFileSync(fullPath, "utf8");
  let parsed: Record<string, BatchEntry>;
  try {
    parsed = JSON.parse(raw) as Record<string, BatchEntry>;
  } catch (err) {
    structuralErrors.push(`upgrades/${file}: invalid JSON (${(err as Error).message})`);
    continue;
  }

  for (const [id, entry] of Object.entries(parsed)) {
    if (upgradedIds.has(id)) {
      structuralErrors.push(`Duplicate upgrade ID ${id} in upgrades/${file}`);
      continue;
    }
    upgradedIds.add(id);
    mergedMap.set(id, { file: `upgrades/${file}`, entry });
  }
}

const lexicon = JSON.parse(fs.readFileSync(lexiconPath, "utf8")) as LexiconBundle;
const a2Items = lexicon.items.filter((it) => it.t === "A2");
const a2IdSet = new Set(a2Items.map((it) => it.id));

for (const id of mergedMap.keys()) {
  if (!a2IdSet.has(id)) {
    structuralErrors.push(`Unknown or non-A2 ID ${id} in ${mergedMap.get(id)!.file}`);
  }
}

const missingIds: string[] = [];
const questionIssues: string[] = [];
const ttsIssues: string[] = [];
const dupExMap = new Map<string, string[]>();
const highlightMisses: Array<{ id: string; w: string; file: string; loc: string; text: string }> = [];

let totalSentences = 0;
let highlightedSentences = 0;
let countQ = 0;
let countWarn = 0;
let countSense = 0;
let countEx = 0;

function hasHighlight(sentence: string, word: string): boolean {
  return splitHighlightedExample(sentence, word) !== null;
}

for (const item of a2Items) {
  const rec = mergedMap.get(item.id);
  if (!rec) {
    missingIds.push(`${item.id} (${item.w})`);
    continue;
  }
  const { file, entry } = rec;

  if (!entry.ex?.trim() || !entry.ext?.trim()) {
    structuralErrors.push(`${item.id} (${file}): missing ex or ext`);
  } else {
    const key = entry.ex.trim().toLowerCase();
    const list = dupExMap.get(key) ?? [];
    list.push(`${item.id} (${item.w})`);
    dupExMap.set(key, list);

    if (/[()]/.test(entry.ex)) {
      ttsIssues.push(`${item.id} (${item.w}, ${file}) ex has parentheses: ${entry.ex}`);
    }

    totalSentences++;
    if (hasHighlight(entry.ex, item.w)) {
      highlightedSentences++;
    } else {
      highlightMisses.push({ id: item.id, w: item.w, file, loc: "ex", text: entry.ex });
    }
  }

  if (!Array.isArray(entry.exs) || entry.exs.length < 2) {
    structuralErrors.push(`${item.id} (${file}): exs must have at least 2 entries`);
    continue;
  }

  let hasQuestion = false;
  entry.exs.forEach((extra, idx) => {
    if (!VALID_KINDS.has(extra.k)) {
      structuralErrors.push(`${item.id} (${file}) exs[${idx}]: invalid kind "${String(extra.k)}"`);
    }
    if (!extra.en?.trim() || !extra.tr?.trim()) {
      structuralErrors.push(`${item.id} (${file}) exs[${idx}]: missing en or tr`);
    }
    if (extra.k === "q") {
      countQ++;
      hasQuestion = true;
      if (!extra.en.includes("?")) {
        questionIssues.push(`${item.id} (${item.w}, ${file}) exs[${idx}] EN missing '?': ${extra.en}`);
      }
      if (!extra.tr.includes("?")) {
        questionIssues.push(`${item.id} (${item.w}, ${file}) exs[${idx}] TR missing '?': ${extra.tr}`);
      }
    } else if (extra.k === "warn") {
      countWarn++;
      if (!extra.n?.trim()) {
        structuralErrors.push(`${item.id} (${file}) exs[${idx}]: warn missing note 'n'`);
      }
    } else if (extra.k === "sense") {
      countSense++;
      if (!extra.l?.trim()) {
        structuralErrors.push(`${item.id} (${file}) exs[${idx}]: sense missing label 'l'`);
      }
    } else if (extra.k === "ex") {
      countEx++;
    }

    if (extra.en?.trim()) {
      if (/[()]/.test(extra.en)) {
        ttsIssues.push(`${item.id} (${item.w}, ${file}) exs[${idx}] has parentheses: ${extra.en}`);
      }
      totalSentences++;
      if (hasHighlight(extra.en, item.w)) {
        highlightedSentences++;
      } else {
        highlightMisses.push({ id: item.id, w: item.w, file, loc: `exs[${idx}](${extra.k})`, text: extra.en });
      }
    }
  });

  if (!hasQuestion) {
    questionIssues.push(`${item.id} (${item.w}, ${file}): has no 'q' question example`);
  }
}

const duplicates = Array.from(dupExMap.entries()).filter(([, ids]) => ids.length > 1);

console.log(`Batch files loaded: ${batchFiles.length} (+ ${upgradeFiles.length} upgrade packs, ${upgradedIds.size} upgraded A2 items)`);
console.log(`A2 items in lexicon: ${a2Items.length}`);
console.log(`Merged entries: ${mergedMap.size}`);
console.log(`Missing A2 IDs: ${missingIds.length}`);
console.log(`Structural errors: ${structuralErrors.length}`);
console.log(`Question punctuation/presence issues: ${questionIssues.length}`);
console.log(`TTS parenthetical issues: ${ttsIssues.length}`);
console.log(`Duplicate primary 'ex' sentences: ${duplicates.length}`);
console.log(
  `Extra examples breakdown: q=${countQ}, warn=${countWarn}, sense=${countSense}, ex=${countEx}, total=${countQ + countWarn + countSense + countEx}`,
);
console.log(
  `Highlight coverage: ${highlightedSentences}/${totalSentences} (${((highlightedSentences / Math.max(1, totalSentences)) * 100).toFixed(2)}%) — misses=${highlightMisses.length}`,
);

if (missingIds.length > 0) {
  console.log("\nMissing IDs:", missingIds.slice(0, 30));
}
if (structuralErrors.length > 0) {
  console.log("\nStructural errors:");
  for (const e of structuralErrors.slice(0, 50)) console.log("  -", e);
}
if (questionIssues.length > 0) {
  console.log("\nQuestion issues:");
  for (const q of questionIssues) console.log("  -", q);
}
if (ttsIssues.length > 0) {
  console.log("\nTTS parenthetical issues:");
  for (const t of ttsIssues) console.log("  -", t);
}
if (duplicates.length > 0) {
  console.log("\nDuplicate primary ex:");
  for (const [sent, ids] of duplicates) console.log("  -", ids.join(", "), "=>", sent);
}
if (showHighlightMisses && highlightMisses.length > 0) {
  console.log("\nHighlight misses:");
  for (const m of highlightMisses) {
    console.log(`  - ${m.id} [${m.w}] (${m.file} ${m.loc}): ${m.text}`);
  }
}

if (shouldWrite) {
  if (
    missingIds.length > 0 ||
    structuralErrors.length > 0 ||
    questionIssues.length > 0 ||
    ttsIssues.length > 0 ||
    duplicates.length > 0 ||
    highlightMisses.length > 0
  ) {
    console.error("\nAborting --write because validation issues exist.");
    process.exit(1);
  }

  const nextItems: LexiconItem[] = lexicon.items.map((item) => {
    if (item.t !== "A2") return item;
    const { entry } = mergedMap.get(item.id)!;
    const cleanedExs: LexiconExample[] = entry.exs.map((e) => {
      const out: LexiconExample = {
        k: e.k,
        en: e.en.trim(),
        tr: e.tr.trim(),
      };
      if (e.l?.trim()) out.l = e.l.trim();
      if (e.n?.trim()) out.n = e.n.trim();
      return out;
    });
    return {
      ...item,
      ex: entry.ex.trim(),
      ext: entry.ext.trim(),
      exs: cleanedExs,
    };
  });

  const nextLexicon: LexiconBundle = {
    ...lexicon,
    items: nextItems,
  };

  fs.writeFileSync(lexiconPath, JSON.stringify(nextLexicon) + "\n", "utf8");
  console.log(`\nWrote merged lexicon (${nextItems.length} total items, ${a2Items.length} enriched A2 items) to ${lexiconPath}`);
}
