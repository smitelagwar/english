import fs from "node:fs";
import path from "node:path";
import { splitHighlightedExample } from "../src/lib/ingilizce/highlight";
import { parseDialogueTurns } from "../src/lib/ingilizce/phrase-drill";
import type { LexiconBundle, LexiconExample } from "../src/lib/ingilizce/types";

interface PhraseBatchEntry {
  ex?: string;
  ext?: string;
  tip?: string;
  exs: LexiconExample[];
}

const ROOT = process.cwd();
const LEXICON_PATH = path.resolve(ROOT, "public/data/ingilizce-lexicon.v1.json");

const TRACK_DIRS: Record<"PV" | "GK" | "ED", string> = {
  PV: path.resolve(ROOT, "data/pv-examples"),
  GK: path.resolve(ROOT, "data/gk-examples"),
  ED: path.resolve(ROOT, "data/ed-examples"),
};

const VALID_KINDS = new Set(["ex", "q", "warn", "sense", "dial"]);
const TERMINAL_PUNCT = /[.!?""”'…]$/;

function loadDirEntries(dir: string): {
  merged: Map<string, PhraseBatchEntry>;
  fileCount: number;
  upgradeCount: number;
} {
  const merged = new Map<string, PhraseBatchEntry>();
  if (!fs.existsSync(dir)) return { merged, fileCount: 0, upgradeCount: 0 };

  const files = fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".json"))
    .sort();

  for (const file of files) {
    const raw = JSON.parse(
      fs.readFileSync(path.join(dir, file), "utf8")
    ) as Record<string, PhraseBatchEntry>;
    for (const [id, entry] of Object.entries(raw)) {
      merged.set(id, entry);
    }
  }

  let upgradeCount = 0;
  const upDir = path.join(dir, "upgrades");
  if (fs.existsSync(upDir)) {
    const upFiles = fs
      .readdirSync(upDir)
      .filter((f) => f.endsWith(".json"))
      .sort();
    for (const file of upFiles) {
      const raw = JSON.parse(
        fs.readFileSync(path.join(upDir, file), "utf8")
      ) as Record<string, PhraseBatchEntry>;
      for (const [id, entry] of Object.entries(raw)) {
        merged.set(id, entry);
        upgradeCount += 1;
      }
    }
  }

  return { merged, fileCount: files.length, upgradeCount };
}

function main() {
  const args = new Set(process.argv.slice(2));
  const shouldWrite = args.has("--write");
  const showMisses = args.has("--misses");
  const onlyTrackArg = [...args].find((a) => a.startsWith("--track="));
  const onlyTrack = onlyTrackArg
    ? (onlyTrackArg.split("=")[1].toUpperCase() as "PV" | "GK" | "ED")
    : null;

  const bundle = JSON.parse(
    fs.readFileSync(LEXICON_PATH, "utf8")
  ) as LexiconBundle;

  const tracksToRun: Array<"PV" | "GK" | "ED"> = onlyTrack
    ? [onlyTrack]
    : ["PV", "GK", "ED"];

  // Diğer destelerdeki tüm cümleler (çapraz kopya kontrolü)
  const otherSentences = new Set<string>();
  for (const item of bundle.items) {
    if (!tracksToRun.includes(item.t as "PV" | "GK" | "ED")) {
      if (item.ex) otherSentences.add(item.ex.trim().toLowerCase());
      if (item.exs) {
        for (const e of item.exs) {
          otherSentences.add(e.en.trim().toLowerCase());
        }
      }
    }
  }

  let totalErrors = 0;
  let totalHighlightMisses = 0;
  const globalSeen = new Set<string>();
  const allLoadedByTrack = new Map<"PV" | "GK" | "ED", Map<string, PhraseBatchEntry>>();

  for (const track of tracksToRun) {
    const { merged, fileCount, upgradeCount } = loadDirEntries(TRACK_DIRS[track]);
    allLoadedByTrack.set(track, merged);
    const trackItems = bundle.items.filter((i) => i.t === track);

    const missingIds: string[] = [];
    const structuralErrors: string[] = [];
    const highlightMisses: Array<{ id: string; w: string; sentence: string }> = [];
    const duplicates: string[] = [];
    const kindCounts: Record<string, number> = {
      ex: 0,
      q: 0,
      warn: 0,
      sense: 0,
      dial: 0,
    };
    let totalSentences = 0;
    let highlighted = 0;
    let badGoodCount = 0;

    for (const item of trackItems) {
      const patch = merged.get(item.id);
      if (!patch) {
        missingIds.push(item.id);
        continue;
      }

      const primaryEx = (patch.ex ?? item.ex ?? "").trim();
      const primaryExt = (patch.ext ?? item.ext ?? "").trim();

      if (!primaryEx || !primaryExt) {
        structuralErrors.push(`${item.id}: missing primary ex/ext`);
      } else {
        const pKey = primaryEx.toLowerCase();
        if (globalSeen.has(pKey) || otherSentences.has(pKey)) {
          duplicates.push(`${item.id} primary dup: ${primaryEx}`);
        }
        globalSeen.add(pKey);
        if (!TERMINAL_PUNCT.test(primaryEx) || !TERMINAL_PUNCT.test(primaryExt)) {
          structuralErrors.push(`${item.id}: primary terminal punct missing`);
        }
        totalSentences += 1;
        if (splitHighlightedExample(primaryEx, item.w)) {
          highlighted += 1;
        } else {
          highlightMisses.push({ id: item.id, w: item.w, sentence: primaryEx });
        }
      }

      if (!Array.isArray(patch.exs) || patch.exs.length < 4) {
        structuralErrors.push(
          `${item.id}: expected >= 4 extra examples (>= 5 total), got ${patch.exs?.length ?? 0}`
        );
        continue;
      }

      let hasDial = false;
      let hasQ = false;
      let hasWarn = false;

      for (let idx = 0; idx < patch.exs.length; idx += 1) {
        const extra = patch.exs[idx];
        if (!VALID_KINDS.has(extra.k)) {
          structuralErrors.push(`${item.id}[${idx}]: invalid kind ${extra.k}`);
          continue;
        }
        kindCounts[extra.k] = (kindCounts[extra.k] ?? 0) + 1;

        const en = (extra.en ?? "").trim();
        const tr = (extra.tr ?? "").trim();
        if (!en || !tr) {
          structuralErrors.push(`${item.id}[${idx}]: empty en/tr`);
          continue;
        }

        const key = en.toLowerCase();
        if (globalSeen.has(key) || otherSentences.has(key)) {
          duplicates.push(`${item.id}[${idx}] dup: ${en}`);
        }
        globalSeen.add(key);

        if (/[()]/.test(en)) {
          structuralErrors.push(`${item.id}[${idx}]: parentheses in en: ${en}`);
        }
        if (!TERMINAL_PUNCT.test(en) || !TERMINAL_PUNCT.test(tr)) {
          structuralErrors.push(`${item.id}[${idx}]: missing terminal punct: ${en}`);
        }

        if (extra.k === "q") {
          hasQ = true;
          if (!en.endsWith("?") || !tr.endsWith("?")) {
            structuralErrors.push(`${item.id}[${idx}]: q must end with '?': ${en}`);
          }
        }
        if (extra.k === "dial") {
          hasDial = true;
          const turns = parseDialogueTurns(en, tr);
          if (!turns) {
            structuralErrors.push(`${item.id}[${idx}]: dial could not parse A/B turns: ${en}`);
          }
        }
        if (extra.k === "warn") {
          hasWarn = true;
          if (!extra.l?.trim() || !extra.n?.trim()) {
            structuralErrors.push(`${item.id}[${idx}]: warn missing l or n`);
          }
          if (extra.bad && extra.good) badGoodCount += 1;
        }
        if (extra.k === "sense" && !extra.l?.trim()) {
          structuralErrors.push(`${item.id}[${idx}]: sense missing l`);
        }

        totalSentences += 1;
        if (splitHighlightedExample(en, item.w)) {
          highlighted += 1;
        } else {
          highlightMisses.push({ id: item.id, w: item.w, sentence: en });
        }
      }

      if (!hasDial) structuralErrors.push(`${item.id}: missing 'dial' mini-dialogue`);
      if (!hasQ) structuralErrors.push(`${item.id}: missing 'q' question`);
      if (!hasWarn) structuralErrors.push(`${item.id}: missing 'warn' note`);
    }

    const pct =
      totalSentences > 0
        ? ((highlighted / totalSentences) * 100).toFixed(2)
        : "0.00";

    console.log(`\n=== ${track} ===`);
    console.log(
      `Batch files: ${fileCount}${upgradeCount ? ` (+${upgradeCount} upgrades)` : ""} | Lexicon: ${trackItems.length} | Loaded: ${merged.size}`
    );
    console.log(
      `Missing IDs: ${missingIds.length} | Structural errors: ${structuralErrors.length} | Duplicates: ${duplicates.length}`
    );
    console.log(
      `Sentences: ${totalSentences} (avg ${(totalSentences / Math.max(1, trackItems.length)).toFixed(2)}/item) | kinds: dial=${kindCounts.dial}, q=${kindCounts.q}, warn=${kindCounts.warn} (bad/good=${badGoodCount}), sense=${kindCounts.sense}, ex=${kindCounts.ex}`
    );
    console.log(
      `Highlight coverage: ${highlighted}/${totalSentences} (${pct}%) — misses=${highlightMisses.length}`
    );

    if (missingIds.length > 0) {
      console.log("Sample missing IDs:", missingIds.slice(0, 10));
    }
    if (structuralErrors.length > 0) {
      console.log("Sample structural errors:", structuralErrors.slice(0, 15));
    }
    if (duplicates.length > 0) {
      console.log("Sample duplicates:", duplicates.slice(0, 15));
    }
    if (showMisses && highlightMisses.length > 0) {
      console.log("Highlight misses:", highlightMisses.slice(0, 30));
    }

    totalErrors += missingIds.length + structuralErrors.length + duplicates.length;
    totalHighlightMisses += highlightMisses.length;
  }

  if (shouldWrite) {
    if (totalErrors > 0 || totalHighlightMisses > 0) {
      console.error(
        `\nRefusing to write: totalErrors=${totalErrors}, totalHighlightMisses=${totalHighlightMisses}`
      );
      process.exit(1);
    }

    let updatedCount = 0;
    for (const item of bundle.items) {
      const trackMap = allLoadedByTrack.get(item.t as "PV" | "GK" | "ED");
      if (!trackMap) continue;
      const patch = trackMap.get(item.id);
      if (!patch) continue;
      if (patch.ex) item.ex = patch.ex.trim();
      if (patch.ext) item.ext = patch.ext.trim();
      if (patch.tip) item.tip = patch.tip.trim();
      item.exs = patch.exs.map((e) => {
        const clean: LexiconExample = {
          k: e.k,
          en: e.en.trim(),
          tr: e.tr.trim(),
        };
        if (e.l?.trim()) clean.l = e.l.trim();
        if (e.n?.trim()) clean.n = e.n.trim();
        if (e.bad?.trim()) clean.bad = e.bad.trim();
        if (e.good?.trim()) clean.good = e.good.trim();
        return clean;
      });
      updatedCount += 1;
    }

    bundle.builtAt = new Date().toISOString();
    fs.writeFileSync(LEXICON_PATH, JSON.stringify(bundle));
    console.log(
      `\nWrote merged lexicon (${bundle.total} total items, ${updatedCount} enriched PV/GK/ED items) to ${LEXICON_PATH}`
    );
  }
}

main();
