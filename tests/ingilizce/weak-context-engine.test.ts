import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { splitHighlightedExample } from "../../src/lib/ingilizce/highlight";
import { analyzeSentenceChunks } from "../../src/lib/ingilizce/phrase-chunks";
import type { LexiconBundle, ProgressRecord } from "../../src/lib/ingilizce/types";
import {
  WEAK_CONTEXT_CATEGORIES,
  WEAK_CONTEXT_SCENARIOS_BY_CATEGORY,
  WEAK_CONTEXT_THEMES,
  buildWeakContextSession,
  computeWeakTrackSummaries,
  detectSentenceConnectors,
  evaluateClozeAttempt,
  getWeakContextCorpusIndex,
  lowercaseEnglishClauseStart,
  lowercaseTurkishClauseStart,
  normalizeWeakContextTopicFilter,
  searchTrackWordsForPicker,
  splitMultiClozeSentence,
  type WeakContextPassageLength,
  type WeakContextTargetDensity,
} from "../../src/lib/ingilizce/weak-context-engine";

const bundlePath = path.resolve(
  process.cwd(),
  "public/data/ingilizce-lexicon.v1.json"
);
const realBundle = JSON.parse(
  fs.readFileSync(bundlePath, "utf8")
) as LexiconBundle;

test("detectSentenceConnectors detects rich connectors without double-counting even though / though", () => {
  const res1 = detectSentenceConnectors(
    "Even though she was reluctant, she agreed to pursue the proposal whereas her partner hesitated."
  );
  const ids1 = res1.map((c) => c.id);
  assert.ok(ids1.includes("even-though"));
  assert.ok(ids1.includes("whereas"));
  assert.equal(ids1.includes("though"), false);

  const res2 = detectSentenceConnectors(
    "Unless we address the flaw immediately, the project will fail despite our substantial budget."
  );
  const ids2 = res2.map((c) => c.id);
  assert.ok(ids2.includes("unless"));
  assert.ok(ids2.includes("despite"));
});

test("getWeakContextCorpusIndex indexes 30,000+ unique sentences and 350+ curated passages (including 216 scenario stories) via WeakMap cache", () => {
  const idx1 = getWeakContextCorpusIndex(realBundle);
  const idx2 = getWeakContextCorpusIndex(realBundle);
  assert.equal(idx1, idx2);
  assert.ok(idx1.sentences.length > 30_000);
  assert.ok(idx1.wordToSentenceIds.size > 15_000);
  assert.ok(
    idx1.curatedPassages.length >= 350,
    `Expected >= 350 curated passages, got ${idx1.curatedPassages.length}`
  );
  const scenarioStories = idx1.curatedPassages.filter((p) => p.source === "scenario-story");
  assert.equal(
    scenarioStories.length,
    216,
    `Expected 216 scenario-story curated passages (108 scenarios x 2), got ${scenarioStories.length}`
  );
});

test("lowercaseEnglishClauseStart and lowercaseTurkishClauseStart preserve I, acronyms, and proper nouns", () => {
  const idx = getWeakContextCorpusIndex(realBundle);
  assert.equal(
    lowercaseEnglishClauseStart("The committee abolished the rule.", idx.lemmaToItemIds),
    "the committee abolished the rule"
  );
  assert.equal(
    lowercaseEnglishClauseStart("I pursued the goal.", idx.lemmaToItemIds),
    "I pursued the goal"
  );
  assert.equal(
    lowercaseEnglishClauseStart("I've abandoned the old plan.", idx.lemmaToItemIds),
    "I've abandoned the old plan"
  );
  assert.equal(
    lowercaseEnglishClauseStart("Sarah wept quietly.", idx.lemmaToItemIds),
    "Sarah wept quietly"
  );
  assert.equal(
    lowercaseEnglishClauseStart("Mark prefers the latter option.", idx.lemmaToItemIds),
    "Mark prefers the latter option"
  );
  assert.equal(
    lowercaseEnglishClauseStart("NASA launched the probe.", idx.lemmaToItemIds),
    "NASA launched the probe"
  );
  assert.equal(
    lowercaseEnglishClauseStart("Boston hosts the conference.", idx.lemmaToItemIds),
    "Boston hosts the conference"
  );
  assert.equal(
    lowercaseEnglishClauseStart("Investigative reporters uncovered the audit.", idx.lemmaToItemIds),
    "investigative reporters uncovered the audit"
  );
  assert.equal(
    lowercaseEnglishClauseStart("Human-rights treaties abolished execution.", idx.lemmaToItemIds),
    "human-rights treaties abolished execution"
  );
  assert.equal(
    lowercaseEnglishClauseStart("Tenants complained that the absentee landlord delayed repairs.", idx.lemmaToItemIds),
    "tenants complained that the absentee landlord delayed repairs"
  );

  // Turkish locale-safe lowercasing + proper noun preservation
  assert.equal(lowercaseTurkishClauseStart("İnsanlar hemen toplandı."), "insanlar hemen toplandı");
  assert.equal(lowercaseTurkishClauseStart("Işık birden söndü."), "ışık birden söndü");
  assert.equal(lowercaseTurkishClauseStart("İstanbul'da yağmur başladı."), "İstanbul'da yağmur başladı");
  assert.equal(lowercaseTurkishClauseStart("Sarah hemen kabul etti."), "Sarah hemen kabul etti");
});

test("buildWeakContextSession guarantees >= 2 unknown words (2, 3, 4, 5, and mix) with clean grammar, multi-highlight, and multi-cloze", () => {
  const b2Items = realBundle.items.filter((it) => it.t === "B2");
  const targetNames = ["abandoned", "pursue", "abolish", "latter", "weep", "reluctant", "substantial"];
  const picked = targetNames
    .map((w) => b2Items.find((it) => it.w.toLowerCase() === w))
    .filter((it): it is NonNullable<typeof it> => Boolean(it));

  assert.ok(picked.length >= 5, `Expected at least 5 real B2 words, found ${picked.length}`);

  const progress: Record<string, ProgressRecord> = {};
  picked.forEach((it, i) => {
    progress[it.id] = {
      id: it.id,
      status: "bilmiyorum",
      updatedAt: 1000 + i * 10,
    };
  });

  // Mark 250 foundational words as "biliyorum" for known-word scaffolding
  for (const k of realBundle.items.filter((it) => it.t === "A1" || it.t === "A2" || it.t === "B1").slice(0, 250)) {
    progress[k.id] = { id: k.id, status: "biliyorum", updatedAt: 500 };
  }

  const densities: WeakContextTargetDensity[] = [2, 3, 4, 5, "mix"];
  for (const density of densities) {
    const session = buildWeakContextSession(realBundle, progress, {
      scope: "B2",
      targetDensity: density,
      allowComposedSentences: true,
      sentencesPerWord: 3,
      orderMode: "interleaved",
      preferConnectors: true,
    });

    assert.ok(
      session.cards.length >= 6,
      `Density ${density}: expected >= 6 cards, got ${session.cards.length}`
    );

    const uniqueEn = new Set(session.cards.map((c) => c.en.toLowerCase()));
    assert.equal(uniqueEn.size, session.cards.length, `Density ${density}: duplicate sentences found`);

    for (const card of session.cards) {
      // Every sentence must contain at least 2 unknown words!
      assert.ok(
        card.unknownCount >= 2,
        `Density ${density}: expected >= 2 unknown words in "${card.en}", got ${card.unknownCount}`
      );
      if (typeof density === "number") {
        assert.equal(
          card.unknownCount,
          density,
          `Density ${density}: expected exact ${density} unknown words in "${card.en}", got ${card.unknownCount}`
        );
      }

      // Clean punctuation & Turkish translation checks
      assert.equal(card.en.includes(".."), false, `Double period in "${card.en}"`);
      assert.equal(card.tr.includes(".."), false, `Double period in "${card.tr}"`);
      assert.equal(card.en.includes(", ,"), false, `Double comma in "${card.en}"`);
      assert.equal(card.en.includes("; ,"), false, `Broken semicolon in "${card.en}"`);
      assert.ok(card.tr.length > 15, `Turkish translation too short: "${card.tr}"`);

      if (card.sourceKind === "composed") {
        assert.ok(
          card.connectors.length >= 1,
          `Composed card must include at least 1 complex connector: "${card.en}"`
        );
      }

      // Every target must actually match inside card.en
      for (const t of card.targets) {
        const hit = splitHighlightedExample(card.en, t.item.w);
        assert.ok(hit !== null, `Target "${t.item.w}" not matched in "${card.en}"`);
      }

      // Multi-target InteractiveSentence chunk analyzer must highlight >= card.unknownCount words
      const analyzed = analyzeSentenceChunks(card.en, realBundle, {
        targetWords: card.targets.map((t) => t.item.w),
      });
      const highlightedTokens = analyzed.tokens.filter((tk) => tk.isWord && tk.isHighlighted);
      assert.ok(
        highlightedTokens.length >= card.unknownCount,
        `Expected >= ${card.unknownCount} highlighted tokens in "${card.en}", got ${highlightedTokens.length}`
      );

      // Multi-blank cloze splitter must produce exact card.unknownCount blanks
      const clozeSegs = splitMultiClozeSentence(card.en, card.targets);
      const blankCount = clozeSegs.filter((s) => s.kind === "blank").length;
      assert.equal(
        blankCount,
        card.unknownCount,
        `Expected ${card.unknownCount} cloze blanks in "${card.en}", got ${blankCount}`
      );
    }

    if (density === "mix") {
      const countsSet = new Set(session.cards.map((c) => c.unknownCount));
      assert.ok(
        countsSet.size >= 3,
        `Mix density should vary across 2, 3, 4, 5 unknowns; got: ${Array.from(countsSet).join(", ")}`
      );
    }
  }
});

test("seed change produces fresh sentence combinations and single-word fallback works gracefully", () => {
  const b2Items = realBundle.items.filter((it) => it.t === "B2");
  const w1 = b2Items.find((it) => it.w.toLowerCase() === "abandoned")!;
  const w2 = b2Items.find((it) => it.w.toLowerCase() === "pursue")!;
  const w3 = b2Items.find((it) => it.w.toLowerCase() === "abolish")!;

  // Single-word graceful fallback
  const singleProgress: Record<string, ProgressRecord> = {
    [w1.id]: { id: w1.id, status: "bilmiyorum", updatedAt: 1000 },
  };
  const singleRes = buildWeakContextSession(realBundle, singleProgress, {
    scope: "B2",
    targetDensity: "mix",
    sentencesPerWord: 3,
    orderMode: "interleaved",
    preferConnectors: true,
  });
  assert.ok(singleRes.cards.length >= 2);
  assert.equal(singleRes.cards[0].sourceKind, "corpus-single-fallback");

  // Multi-word seed variation
  const multiProgress: Record<string, ProgressRecord> = {
    [w1.id]: { id: w1.id, status: "bilmiyorum", updatedAt: 1000 },
    [w2.id]: { id: w2.id, status: "bilmiyorum", updatedAt: 1010 },
    [w3.id]: { id: w3.id, status: "bilmiyorum", updatedAt: 1020 },
  };
  const s1 = buildWeakContextSession(realBundle, multiProgress, {
    scope: "B2",
    targetDensity: 3,
    sentencesPerWord: 2,
    orderMode: "interleaved",
    preferConnectors: true,
    seed: 1,
  });
  const s2 = buildWeakContextSession(realBundle, multiProgress, {
    scope: "B2",
    targetDensity: 3,
    sentencesPerWord: 2,
    orderMode: "interleaved",
    preferConnectors: true,
    seed: 2,
  });
  assert.ok(s1.cards.length >= 4 && s2.cards.length >= 4);
  assert.notEqual(
    s1.cards[0].en,
    s2.cards[0].en,
    "Different seed should produce fresh composed sentence combinations"
  );
});

test("marking words as biliyorum increases knownScaffoldHits", () => {
  const b2Items = realBundle.items.filter((it) => it.t === "B2");
  const w1 = b2Items.find((it) => it.w.toLowerCase() === "abandoned")!;
  const w2 = b2Items.find((it) => it.w.toLowerCase() === "pursue")!;
  const w3 = b2Items.find((it) => it.w.toLowerCase() === "abolish")!;

  const progressOnlyWeak: Record<string, ProgressRecord> = {
    [w1.id]: { id: w1.id, status: "bilmiyorum", updatedAt: 1000 },
    [w2.id]: { id: w2.id, status: "bilmiyorum", updatedAt: 1010 },
    [w3.id]: { id: w3.id, status: "bilmiyorum", updatedAt: 1020 },
  };
  const before = buildWeakContextSession(realBundle, progressOnlyWeak, {
    scope: "B2",
    targetDensity: "mix",
    sentencesPerWord: 3,
    orderMode: "interleaved",
    preferConnectors: true,
  });
  assert.equal(before.stats.knownScaffoldHits, 0);

  const progressWithKnown: Record<string, ProgressRecord> = { ...progressOnlyWeak };
  for (const it of realBundle.items.filter((x) => x.t === "A2" || x.t === "B1" || x.t === "B2").slice(0, 1200)) {
    if (!progressWithKnown[it.id]) {
      progressWithKnown[it.id] = { id: it.id, status: "biliyorum", updatedAt: 900 };
    }
  }
  const after = buildWeakContextSession(realBundle, progressWithKnown, {
    scope: "B2",
    targetDensity: "mix",
    sentencesPerWord: 3,
    orderMode: "interleaved",
    preferConnectors: true,
  });
  assert.ok(after.stats.knownScaffoldHits > before.stats.knownScaffoldHits);
});

test("evaluateClozeAttempt distinguishes exact, lemma-match, close typo, and miss fairly", () => {
  assert.equal(evaluateClozeAttempt("pursued", "pursued", "pursue").verdict, "exact");
  assert.equal(evaluateClozeAttempt("PURSUED.", "pursued", "pursue").verdict, "exact");
  assert.equal(evaluateClozeAttempt("pursue", "pursued", "pursue").verdict, "lemma-match");
  assert.equal(evaluateClozeAttempt("pursud", "pursued", "pursue").verdict, "close");
  assert.equal(evaluateClozeAttempt("completely", "pursued", "pursue").verdict, "miss");
  assert.equal(evaluateClozeAttempt("", "pursued", "pursue").verdict, "miss");
});

test("computeWeakTrackSummaries and searchTrackWordsForPicker prioritize weak words accurately", () => {
  const b2Items = realBundle.items.filter((it) => it.t === "B2");
  const progress: Record<string, ProgressRecord> = {
    [b2Items[0].id]: { id: b2Items[0].id, status: "bilmiyorum", updatedAt: 10 },
    [b2Items[1].id]: { id: b2Items[1].id, status: "bilmiyorum", updatedAt: 20 },
    [b2Items[2].id]: { id: b2Items[2].id, status: "biliyorum", updatedAt: 30 },
  };
  const summary = computeWeakTrackSummaries(realBundle, progress);
  assert.equal(summary.totalWeak, 2);
  assert.equal(summary.totalKnown, 1);
  assert.equal(summary.recommendedScope, "B2");

  const pickerList = searchTrackWordsForPicker(realBundle, "B2", "", progress, 10);
  assert.equal(pickerList.length, 10);
  assert.equal(progress[pickerList[0].id]?.status, "bilmiyorum");
  assert.equal(progress[pickerList[1].id]?.status, "bilmiyorum");
});

test("all 108 real-life scenarios across 12 categories are 100% US English, realistic B1-C1 prose, and support legacy topic migration", () => {
  const ukRe =
    /\b(?:colour|flavour|neighbour|favour|behaviour|organise|realise|analyse|apologise|centre|theatre|travelling|cancelled|cancelling|programme|catalogue|defence|offence|licence|cheque|tyre|lorry|petrol|biscuit|trousers|mobile phone|railway|flatmate|rubbish|grey)\b/i;

  assert.equal(WEAK_CONTEXT_CATEGORIES.length, 12);
  assert.equal(WEAK_CONTEXT_THEMES.length, 108);

  const ids = new Set(WEAK_CONTEXT_THEMES.map((t) => t.id));
  assert.equal(ids.size, 108, "All 108 scenarios must have unique IDs");

  // Verify exact 9 scenarios per category
  for (const cat of WEAK_CONTEXT_CATEGORIES) {
    const list = WEAK_CONTEXT_SCENARIOS_BY_CATEGORY[cat.id];
    assert.equal(
      list.length,
      9,
      `Category ${cat.id} must have exactly 9 scenarios, got ${list.length}`
    );
  }

  // Verify signature requested real-life US English scenarios exist
  for (const requiredId of [
    "sc-where-are-you-from",
    "sc-uber-driver",
    "sc-bank-account",
    "sc-mcdonalds-drive-thru",
    "sc-evening-news",
    "sc-central-park-day",
    "sc-weather-seasons",
    "sc-job-interview",
  ]) {
    assert.ok(ids.has(requiredId), `Missing expected scenario: ${requiredId}`);
  }

  let totalSentences = 0;
  let totalWords = 0;

  for (const theme of WEAK_CONTEXT_THEMES) {
    assert.ok(theme.keywords.length >= 16, `${theme.id} needs >= 16 keywords (got ${theme.keywords.length})`);
    assert.equal(theme.openers.length, 2, `${theme.id} needs 2 openers`);
    assert.equal(theme.storyBeats.length, 2, `${theme.id} needs 2 storyBeats`);
    assert.equal(theme.leadIns.length, 2, `${theme.id} needs 2 leadIns`);
    assert.equal(theme.closings.length, 2, `${theme.id} needs 2 closings`);

    const allSentences = [...theme.openers, ...theme.storyBeats, ...theme.closings];
    for (const sent of allSentences) {
      assert.equal(ukRe.test(sent.en), false, `UK spelling/idiom in ${theme.id}: ${sent.en}`);
      const wc = sent.en.trim().split(/\s+/).length;
      assert.ok(wc >= 10, `Too short / A1-like sentence (${wc}w) in ${theme.id}: ${sent.en}`);
      assert.ok(sent.tr.trim().length > 20, `Turkish translation too short in ${theme.id}: ${sent.tr}`);
      assert.equal(sent.en.includes(".."), false, `Double period in ${theme.id}: ${sent.en}`);
      assert.equal(sent.tr.includes(".."), false, `Double period in TR ${theme.id}: ${sent.tr}`);
      totalSentences += 1;
      totalWords += wc;
    }

    for (const ld of theme.leadIns) {
      assert.equal(ukRe.test(ld.enPrefix), false, `UK spelling in leadIn (${theme.id}): ${ld.enPrefix}`);
      assert.ok(
        ld.enPrefix.endsWith(", "),
        `leadIn enPrefix must end with ", " (${theme.id}): "${ld.enPrefix}"`
      );
      assert.ok(
        ld.trPrefix.endsWith(" "),
        `leadIn trPrefix must end with " " (${theme.id}): "${ld.trPrefix}"`
      );
    }
  }

  assert.equal(totalSentences, 648, "Expected 648 handcrafted scenario sentences (108 x 6)");
  const avgWords = totalWords / totalSentences;
  assert.ok(
    avgWords >= 18,
    `Expected realistic B1-C1 sentence length average >= 18 words, got ${avgWords.toFixed(1)}`
  );

  // Legacy filter normalization
  assert.equal(normalizeWeakContextTopicFilter("new-york"), "sc-central-park-day");
  assert.equal(normalizeWeakContextTopicFilter("weather-seasons"), "sc-weather-seasons");
  assert.equal(normalizeWeakContextTopicFilter("work-career"), "cat:work-career");
  assert.equal(normalizeWeakContextTopicFilter("society-law"), "cat:news-world");
  assert.equal(normalizeWeakContextTopicFilter("cat:news-world"), "cat:news-world");
  assert.equal(normalizeWeakContextTopicFilter("sc-uber-driver"), "sc-uber-driver");
  assert.equal(normalizeWeakContextTopicFilter("nonexistent-topic"), "auto");
});

test("passageLength modes (mix 1-6, 1-4, 1-2, 3-4, 5-6) and topicFilter (auto, category, scenario, legacy) enforce cohesive realistic passages", () => {
  const b2Items = realBundle.items.filter((it) => it.t === "B2");
  const preferredNames = ["abandoned", "pursue", "abolish", "latter", "weep", "reluctant", "substantial"];
  const pickedMap = new Map<string, (typeof b2Items)[number]>();
  for (const w of preferredNames) {
    const found = b2Items.find((it) => it.w.toLowerCase() === w);
    if (found) pickedMap.set(found.id, found);
  }
  for (const it of b2Items) {
    if (pickedMap.size >= 10) break;
    if (!it.w.includes(" ") && it.ex && it.ext) {
      pickedMap.set(it.id, it);
    }
  }
  const picked = Array.from(pickedMap.values());

  assert.equal(picked.length, 10);

  const progress: Record<string, ProgressRecord> = {};
  picked.forEach((it, i) => {
    progress[it.id] = {
      id: it.id,
      status: "bilmiyorum",
      updatedAt: 2000 + i * 10,
    };
  });

  const lengthCases: Array<{
    mode: WeakContextPassageLength;
    min: number;
    max: number;
  }> = [
    { mode: "mix", min: 1, max: 6 },
    { mode: "1-4", min: 1, max: 4 },
    { mode: "1-2", min: 1, max: 2 },
    { mode: "3-4", min: 3, max: 4 },
    { mode: "5-6", min: 5, max: 6 },
  ];

  for (const lc of lengthCases) {
    const res = buildWeakContextSession(realBundle, progress, {
      scope: "B2",
      passageLength: lc.mode,
      topicFilter: "auto",
      targetDensity: "mix",
      allowComposedSentences: true,
      sentencesPerWord: 3,
      orderMode: "interleaved",
      preferConnectors: true,
    });

    assert.ok(
      res.cards.length >= 6,
      `Length ${lc.mode}: expected >= 6 cards, got ${res.cards.length}`
    );

    const distinctLengths = new Set<number>();
    const distinctTopics = new Set<string>();
    const distinctCategories = new Set<string>();

    for (const card of res.cards) {
      distinctLengths.add(card.sentenceCount);
      distinctTopics.add(card.topicId);
      distinctCategories.add(card.categoryId);

      assert.equal(card.sentences.length, card.sentenceCount);
      assert.ok(
        card.sentenceCount >= lc.min && card.sentenceCount <= lc.max,
        `Length ${lc.mode}: card had ${card.sentenceCount} sentences (expected ${lc.min}..${lc.max})`
      );
      assert.equal(card.sentences.map((s) => s.en).join(" "), card.en);
      assert.equal(card.sentences.map((s) => s.tr).join(" "), card.tr);
      assert.ok(card.topicTitleTr.length > 3);
      assert.ok(card.categoryId.length > 2);
      assert.ok(card.categoryTitleTr.length > 3);
      assert.ok(card.unknownCount >= 2);

      // No duplicate leading transition inside a single passage
      const leadingTransitions = card.sentences
        .map((s) => s.en.match(/^([A-Z][a-z]+(?:\s+[a-z]+){0,3}),\s/)?.[1]?.toLowerCase())
        .filter((x): x is string => Boolean(x));
      assert.equal(
        new Set(leadingTransitions).size,
        leadingTransitions.length,
        `Duplicate leading transition inside passage: "${card.en}"`
      );

      // Multi-blank cloze matches exact unknownCount across multi-sentence passages
      const segs = splitMultiClozeSentence(card.en, card.targets);
      assert.equal(
        segs.filter((s) => s.kind === "blank").length,
        card.unknownCount
      );
    }

    if (lc.mode === "mix") {
      assert.ok(
        distinctLengths.size >= 4,
        `mix should vary across 1..6 sentences; got: ${Array.from(distinctLengths).join(", ")}`
      );
      assert.ok(
        distinctTopics.size >= 5,
        `auto topicFilter should rotate across >= 5 scenarios; got: ${Array.from(distinctTopics).join(", ")}`
      );
      assert.ok(
        distinctCategories.size >= 4,
        `auto topicFilter should rotate across >= 4 categories; got: ${Array.from(distinctCategories).join(", ")}`
      );
    }
    if (lc.mode === "5-6") {
      assert.ok(
        res.stats.avgUnknownsPerCard >= 4,
        `5-6 sentence passages should pack rich unknown words; got avg ${res.stats.avgUnknownsPerCard}`
      );
    }
  }

  // Category-level topic filters
  for (const catId of ["news-world", "transport-city"] as const) {
    const res = buildWeakContextSession(realBundle, progress, {
      scope: "B2",
      passageLength: "3-4",
      topicFilter: `cat:${catId}`,
      targetDensity: "mix",
      allowComposedSentences: true,
      sentencesPerWord: 2,
      orderMode: "interleaved",
      preferConnectors: true,
    });
    assert.ok(res.cards.length >= 6);
    const catTopics = new Set<string>();
    for (const card of res.cards) {
      assert.equal(card.categoryId, catId, `Expected category ${catId}, got ${card.categoryId}`);
      catTopics.add(card.topicId);
      assert.ok(card.sentenceCount >= 3 && card.sentenceCount <= 4);
      assert.ok(card.unknownCount >= 2);
    }
    assert.ok(
      catTopics.size >= 3,
      `Category filter cat:${catId} should rotate across >= 3 scenarios in that category; got ${catTopics.size}`
    );
  }

  // Specific scenario locks
  for (const forcedScenario of [
    "sc-uber-driver",
    "sc-bank-account",
    "sc-mcdonalds-drive-thru",
    "sc-evening-news",
  ] as const) {
    const res = buildWeakContextSession(realBundle, progress, {
      scope: "B2",
      passageLength: "5-6",
      topicFilter: forcedScenario,
      targetDensity: "mix",
      allowComposedSentences: true,
      sentencesPerWord: 2,
      orderMode: "interleaved",
      preferConnectors: true,
    });
    assert.ok(res.cards.length >= 5);
    for (const card of res.cards) {
      assert.equal(card.topicId, forcedScenario);
      assert.ok(card.sentenceCount >= 5 && card.sentenceCount <= 6);
      assert.ok(card.unknownCount >= 2);
    }
  }

  // Backward-compatible legacy topicFilter ("new-york" -> "sc-central-park-day")
  const legacyRes = buildWeakContextSession(realBundle, progress, {
    scope: "B2",
    passageLength: "3-4",
    topicFilter: "new-york",
    targetDensity: "mix",
    allowComposedSentences: true,
    sentencesPerWord: 2,
    orderMode: "interleaved",
    preferConnectors: true,
  });
  assert.ok(legacyRes.cards.length >= 5);
  for (const card of legacyRes.cards) {
    assert.equal(card.topicId, "sc-central-park-day");
  }
});

test("ensureTerminalPunctuation never appends a duplicate period after closing quotes (e.g. design.'.)", () => {
  const b2Items = realBundle.items.filter((it) => it.t === "B2" && !it.w.includes(" ")).slice(0, 8);
  const progress: Record<string, ProgressRecord> = {};
  b2Items.forEach((it, idx) => {
    progress[it.id] = { id: it.id, status: "bilmiyorum", updatedAt: 5000 + idx };
  });

  const res = buildWeakContextSession(realBundle, progress, {
    scope: "B2",
    passageLength: "5-6",
    topicFilter: "sc-podcast-documentary-recap",
    targetDensity: "mix",
    allowComposedSentences: true,
    sentencesPerWord: 2,
    orderMode: "interleaved",
    preferConnectors: true,
  });

  assert.ok(res.cards.length >= 1);
  for (const card of res.cards) {
    for (const s of card.sentences) {
      assert.doesNotMatch(
        s.en,
        /[.!?]["'”’)]\.$/,
        `Duplicate period after closing quote in: "${s.en}"`
      );
      assert.doesNotMatch(
        s.tr,
        /[.!?]["'”’)]\.$/,
        `Duplicate period after closing quote in TR: "${s.tr}"`
      );
    }
  }
});

test("lowercaseEnglishClauseStart lowercases plural agent nouns (Taxpayers), prefixed/hyphenated words, and keeps proper nouns/codes intact", () => {
  const index = getWeakContextCorpusIndex(realBundle);
  const { lemmaToItemIds } = index;

  assert.equal(
    lowercaseEnglishClauseStart("Taxpayers grew frustrated by the convoluted rebate form.", lemmaToItemIds),
    "taxpayers grew frustrated by the convoluted rebate form"
  );
  assert.equal(
    lowercaseEnglishClauseStart("Auditors remained mystified by the receipts.", lemmaToItemIds),
    "auditors remained mystified by the receipts"
  );
  assert.equal(
    lowercaseEnglishClauseStart("Commuters made their displeasure clear.", lemmaToItemIds),
    "commuters made their displeasure clear"
  );
  assert.equal(
    lowercaseEnglishClauseStart("Pre-exam nerves made her hands tremble.", lemmaToItemIds),
    "pre-exam nerves made her hands tremble"
  );
  assert.equal(
    lowercaseEnglishClauseStart("Unread newsletters accumulate quickly.", lemmaToItemIds),
    "unread newsletters accumulate quickly"
  );
  assert.equal(
    lowercaseEnglishClauseStart("Look! Gray smoke is rising.", lemmaToItemIds),
    "look! Gray smoke is rising"
  );

  // Özel isimler, zamir "I", kısaltmalar ve seviye kodları korunmalı
  assert.equal(
    lowercaseEnglishClauseStart("B1 marks the intermediate stage.", lemmaToItemIds),
    "B1 marks the intermediate stage"
  );
  assert.equal(
    lowercaseEnglishClauseStart("Boston commuters loved the new train.", lemmaToItemIds),
    "Boston commuters loved the new train"
  );
  assert.equal(
    lowercaseEnglishClauseStart("Thompson arrived early.", lemmaToItemIds),
    "Thompson arrived early"
  );
  assert.equal(
    lowercaseEnglishClauseStart("Mr. Rogers greeted the students.", lemmaToItemIds),
    "Mr. Rogers greeted the students"
  );
  assert.equal(
    lowercaseEnglishClauseStart("I want to check the updates.", lemmaToItemIds),
    "I want to check the updates"
  );
});




