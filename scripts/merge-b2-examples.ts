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
const batchesDir = path.join(rootDir, "data", "b2-examples");
const upgradesDir = path.join(batchesDir, "upgrades");
const lexiconPath = path.join(rootDir, "public", "data", "ingilizce-lexicon.v1.json");
const shouldWrite = process.argv.includes("--write");
const showHighlightMisses = process.argv.includes("--misses");

const batchFiles = fs.existsSync(batchesDir)
  ? fs
      .readdirSync(batchesDir)
      .filter((name) => name.endsWith(".json"))
      .sort()
  : [];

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
const b2Items = lexicon.items.filter((it) => it.t === "B2");
const b2IdSet = new Set(b2Items.map((it) => it.id));
const otherDeckEx = new Set(
  lexicon.items
    .filter((it) => it.t !== "B2" && it.ex)
    .map((it) => it.ex!.trim().toLowerCase()),
);

for (const id of mergedMap.keys()) {
  if (!b2IdSet.has(id)) {
    structuralErrors.push(`Unknown or non-B2 ID ${id} in ${mergedMap.get(id)!.file}`);
  }
}

const missingIds: string[] = [];
const questionIssues: string[] = [];
const ttsIssues: string[] = [];
const dialogueIssues: string[] = [];
const dupExMap = new Map<string, string[]>();
const globalDupMap = new Map<string, string[]>();
const crossDeckDups: string[] = [];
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

for (const item of b2Items) {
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

    const gList = globalDupMap.get(key) ?? [];
    gList.push(`${item.id}.ex (${item.w})`);
    globalDupMap.set(key, gList);

    if (otherDeckEx.has(key)) {
      crossDeckDups.push(`${item.id} (${item.w}, ${file}): ${entry.ex}`);
    }

    if (/[()]/.test(entry.ex)) {
      ttsIssues.push(`${item.id} (${item.w}, ${file}) ex has parentheses: ${entry.ex}`);
    }
    if (/\?\s*—/.test(entry.ex) || /\?.*\?/.test(entry.ex)) {
      dialogueIssues.push(`${item.id} (${item.w}, ${file}) ex dialogue/double-Q: ${entry.ex}`);
    }
    if (entry.ex.trim().endsWith("?") !== entry.ext.trim().endsWith("?")) {
      questionIssues.push(`${item.id} (${item.w}, ${file}) ex EN/TR '?' mismatch: ${entry.ex} | ${entry.ext}`);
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

    if (extra.en?.trim() && extra.tr?.trim()) {
      const gKey = extra.en.trim().toLowerCase();
      const gList = globalDupMap.get(gKey) ?? [];
      gList.push(`${item.id}.exs[${idx}] (${item.w})`);
      globalDupMap.set(gKey, gList);

      if (/[()]/.test(extra.en)) {
        ttsIssues.push(`${item.id} (${item.w}, ${file}) exs[${idx}] has parentheses: ${extra.en}`);
      }
      if (/\?\s*—/.test(extra.en) || /\?.*\?/.test(extra.en)) {
        dialogueIssues.push(`${item.id} (${item.w}, ${file}) exs[${idx}] dialogue/double-Q: ${extra.en}`);
      }
      if (extra.en.trim().endsWith("?") !== extra.tr.trim().endsWith("?")) {
        questionIssues.push(`${item.id} (${item.w}, ${file}) exs[${idx}] EN/TR '?' mismatch: ${extra.en} | ${extra.tr}`);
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
const globalDups = Array.from(globalDupMap.entries()).filter(([, ids]) => ids.length > 1);

console.log(`Batch files loaded: ${batchFiles.length} (+ ${upgradeFiles.length} upgrade packs, ${upgradedIds.size} upgraded B2 items)`);
console.log(`B2 items in lexicon: ${b2Items.length}`);
console.log(`Merged entries: ${mergedMap.size}`);
console.log(`Missing B2 IDs: ${missingIds.length}`);
console.log(`Structural errors: ${structuralErrors.length}`);
console.log(`Question punctuation/presence issues: ${questionIssues.length}`);
console.log(`TTS parenthetical issues: ${ttsIssues.length}`);
console.log(`Dialogue / double-Q issues: ${dialogueIssues.length}`);
console.log(`Duplicate primary 'ex' sentences: ${duplicates.length} (cross-deck: ${crossDeckDups.length}, global B2 dups: ${globalDups.length})`);
console.log(
  `Extra examples breakdown: q=${countQ}, warn=${countWarn}, sense=${countSense}, ex=${countEx}, total=${countQ + countWarn + countSense + countEx}`,
);
console.log(
  `Highlight coverage: ${highlightedSentences}/${totalSentences} (${((highlightedSentences / Math.max(1, totalSentences)) * 100).toFixed(2)}%) — misses=${highlightMisses.length}`,
);

if (missingIds.length > 0) console.log("\nMissing IDs (first 30):", missingIds.slice(0, 30));
if (structuralErrors.length > 0) console.log("\nStructural errors (first 30):\n" + structuralErrors.slice(0, 30).join("\n"));
if (questionIssues.length > 0) console.log("\nQuestion issues (first 30):\n" + questionIssues.slice(0, 30).join("\n"));
if (ttsIssues.length > 0) console.log("\nTTS parenthetical issues (first 30):\n" + ttsIssues.slice(0, 30).join("\n"));
if (dialogueIssues.length > 0) console.log("\nDialogue issues (first 30):\n" + dialogueIssues.slice(0, 30).join("\n"));
if (duplicates.length > 0) {
  console.log("\nDuplicate primary 'ex' (first 20):");
  duplicates.slice(0, 20).forEach(([ex, ids]) => console.log(`  ${ids.join(", ")} -> ${ex}`));
}
if (globalDups.length > 0) {
  console.log("\nGlobal duplicate sentences inside B2 (first 20):");
  globalDups.slice(0, 20).forEach(([ex, ids]) => console.log(`  ${ids.join(", ")} -> ${ex}`));
}
if (crossDeckDups.length > 0) console.log("\nCross-deck dup 'ex' (first 20):\n" + crossDeckDups.slice(0, 20).join("\n"));
if (showHighlightMisses && highlightMisses.length > 0) {
  console.log("\nHighlight misses (first 40):");
  highlightMisses.slice(0, 40).forEach((m) => console.log(`  ${m.id} (${m.w}, ${m.file}) ${m.loc}: ${m.text}`));
}

const hasFatal =
  missingIds.length > 0 ||
  structuralErrors.length > 0 ||
  questionIssues.length > 0 ||
  ttsIssues.length > 0 ||
  dialogueIssues.length > 0 ||
  duplicates.length > 0 ||
  globalDups.length > 0 ||
  crossDeckDups.length > 0 ||
  highlightMisses.length > 0;

if (shouldWrite) {
  if (hasFatal) {
    console.error("\nRefusing to write lexicon because validation errors exist.");
    process.exit(1);
  }

  const nextItems: LexiconItem[] = lexicon.items.map((it) => {
    if (it.t !== "B2") return it;
    const rec = mergedMap.get(it.id)!;
    const { entry } = rec;
    const cleanExs: LexiconExample[] = entry.exs.map((e) => {
      const obj: LexiconExample = { k: e.k, en: e.en.trim(), tr: e.tr.trim() };
      if (e.l?.trim()) obj.l = e.l.trim();
      if (e.n?.trim()) obj.n = e.n.trim();
      return obj;
    });
    return {
      ...it,
      ex: entry.ex.trim(),
      ext: entry.ext.trim(),
      exs: cleanExs,
    };
  });

  const nextBundle: LexiconBundle = {
    ...lexicon,
    items: nextItems,
  };
  fs.writeFileSync(lexiconPath, JSON.stringify(nextBundle));
  console.log(`\nWrote merged lexicon (${nextItems.length} total items, ${b2Items.length} enriched B2 items) to ${lexiconPath}`);
}
