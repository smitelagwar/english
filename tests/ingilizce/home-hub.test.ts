import test from "node:test";
import assert from "node:assert/strict";
import {
  buildHomeFeatureSummaries,
  getCompactDeckTitle,
} from "../../src/lib/ingilizce/home-hub";
import { GRAMMAR_UNITS } from "../../src/lib/ingilizce/grammar-curriculum";
import { createEmptyGrammarSnapshot } from "../../src/lib/ingilizce/grammar-storage";
import {
  createEmptyGrammarLabSnapshot,
  recordLabMistake,
} from "../../src/lib/ingilizce/grammar-lab-srs";
import { createEmptyInteractiveLabsProgress } from "../../src/lib/ingilizce/grammar-interactive-storage";
import { createEmptyListeningProgress } from "../../src/lib/ingilizce/listening-comprehension";
import { DECK_IDS } from "../../src/lib/ingilizce/types";

test("buildHomeFeatureSummaries returns 6 clean, honest summaries for a fresh user", () => {
  const items = buildHomeFeatureSummaries({
    grammarSnapshot: createEmptyGrammarSnapshot(),
    grammarLabSnapshot: createEmptyGrammarLabSnapshot(),
    interactiveLabsSnapshot: createEmptyInteractiveLabsProgress(),
    listeningProgress: createEmptyListeningProgress(),
    audioQuizStats: {
      totalAnswered: 0,
      totalCorrect: 0,
      bestStreak: 0,
      lastDeckId: "A1",
    },
    totalLexiconCount: 9528,
  });

  assert.equal(items.length, 6);
  assert.deepEqual(
    items.map((x) => x.id),
    [
      "grammar-roadmap",
      "grammar-studio",
      "grammar-labs",
      "listening-comprehension",
      "audio-quiz",
      "dictionary",
    ]
  );

  for (const item of items) {
    assert.ok(item.title.length > 0 && item.title.length <= 24);
    assert.ok(item.meta.length > 0 && item.meta.length <= 32);
    assert.equal(item.tone, "neutral");
    assert.equal(item.hasProgress, false);
  }

  assert.equal(items[0].meta, "A1–C2 · 30 ünite");
  assert.equal(items[1].meta, "30 modül · SRS");
  assert.equal(items[2].meta, "5 laboratuvar");
  assert.equal(items[3].meta, "120 parça · A1–C2");
  assert.equal(items[4].meta, "4 şık · Sesli test");
  assert.equal(items[5].meta, "9.528 kayıt");
});

test("buildHomeFeatureSummaries reflects live progress and due SRS mistakes accurately", () => {
  const firstUnit = GRAMMAR_UNITS[0];
  const grammarSnapshot = createEmptyGrammarSnapshot();
  grammarSnapshot.units[firstUnit.id] = {
    unitId: firstUnit.id,
    lessonRead: true,
    solvedExerciseIds: firstUnit.exercises.map((ex) => ex.id),
    attempts: firstUnit.exercises.length,
    correctAttempts: firstUnit.exercises.length,
    lastStudiedAt: 1000,
  };

  let grammarLabSnapshot = createEmptyGrammarLabSnapshot();
  grammarLabSnapshot = recordLabMistake(
    grammarLabSnapshot,
    {
      id: "mistake-1",
      sourceMethod: "minimal-pairs",
      category: "article",
      level: "B1",
      unitId: "b1-01",
      ruleTitleTr: "few vs a few",
      originalSentence: "Few people arrived.",
      explanationTr: "Olumsuz azlık bildirir.",
    },
    1 // ancient timestamp so it is due now
  );

  const interactiveLabsSnapshot = createEmptyInteractiveLabsProgress();
  interactiveLabsSnapshot.voiceReflex["vr-1"] = true;
  interactiveLabsSnapshot.xray["xr-1"] = true;

  const listeningProgress = createEmptyListeningProgress();
  listeningProgress.records["lc-01"] = {
    firstTryCorrect: true,
    lastChoice: 1,
    mastered: true,
    attempts: 1,
    updatedAt: 1000,
  };

  const items = buildHomeFeatureSummaries({
    grammarSnapshot,
    grammarLabSnapshot,
    interactiveLabsSnapshot,
    listeningProgress,
    audioQuizStats: {
      totalAnswered: 12,
      totalCorrect: 9,
      bestStreak: 5,
      lastDeckId: "B1",
    },
    totalLexiconCount: 9528,
  });

  const byId = Object.fromEntries(items.map((x) => [x.id, x]));

  assert.equal(byId["grammar-roadmap"].tone, "teal");
  assert.equal(byId["grammar-roadmap"].hasProgress, true);
  assert.match(byId["grammar-roadmap"].meta, /1\/30 ünite|alıştırma/);

  assert.equal(byId["grammar-studio"].tone, "rose");
  assert.equal(byId["grammar-studio"].meta, "1 tekrar · 30 modül");

  assert.equal(byId["grammar-labs"].tone, "teal");
  assert.equal(byId["grammar-labs"].meta, "2 tamamlandı · 5 lab");

  assert.equal(byId["listening-comprehension"].tone, "teal");
  assert.equal(byId["listening-comprehension"].meta, "1/120 kavrandı");

  assert.equal(byId["audio-quiz"].tone, "teal");
  assert.equal(byId["audio-quiz"].meta, "%75 doğruluk · Seri 5");
});

test("getCompactDeckTitle returns crisp non-empty titles for all decks", () => {
  for (const id of DECK_IDS) {
    const title = getCompactDeckTitle(id);
    assert.ok(title.length >= 3 && title.length <= 20, `unexpected title for ${id}: ${title}`);
  }
});
