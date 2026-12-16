import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  LISTENING_LEVEL_ORDER,
  LISTENING_PASSAGES,
  LISTENING_SKILL_LABELS,
} from "../../src/lib/ingilizce/listening-comprehension-data";
import {
  LISTENING_PLAYBACK_MODES,
  computeListeningStats,
  countPassagesByLevel,
  createEmptyListeningProgress,
  evaluateListeningChoice,
  filterListeningPassages,
  getListeningPlaybackMode,
  getNextListeningPlaybackSpeed,
  joinPassageEnglish,
  parseListeningProgress,
  splitSentenceWithEvidence,
} from "../../src/lib/ingilizce/listening-comprehension";
import {
  applyArticulatedPhonemeBreaths,
  applyThoughtGroupPhonemeBreaths,
  formatArticulatedBrowserSentence,
  formatThoughtGroupsForSpeech,
  planVitsScales,
  prepareBrowserSpeech,
} from "../../src/lib/ingilizce/speech-pronunciation";
import { buildClientCacheKey } from "../../src/lib/ingilizce/speech";

describe("Dinle ve Anla (20 Parça) — İçerik & Pedagojik Bütünlük", () => {
  it("contains 20 unique, well-structured multi-sentence passages across A2–C1", () => {
    assert.equal(LISTENING_PASSAGES.length, 20);

    const counts = countPassagesByLevel();
    assert.equal(counts.ALL, 20);
    assert.equal(counts.A2, 4);
    assert.equal(counts.B1, 6);
    assert.equal(counts.B2, 6);
    assert.equal(counts.C1, 4);

    const ids = new Set<string>();
    const correctDistribution = [0, 0, 0];

    for (const p of LISTENING_PASSAGES) {
      assert.ok(!ids.has(p.id), `Tekrarlanan parça ID: ${p.id}`);
      ids.add(p.id);

      assert.ok(
        LISTENING_LEVEL_ORDER.includes(p.level),
        `Geçersiz seviye (${p.id}): ${p.level}`
      );
      assert.ok(
        LISTENING_SKILL_LABELS[p.skill],
        `Geçersiz beceri etiketi (${p.id}): ${p.skill}`
      );
      assert.ok(p.topicTr.trim().length >= 5, `Kısa konu başlığı: ${p.id}`);
      assert.ok(
        p.listeningLensTr.trim().length >= 25,
        `Kısa dinleme ipucu: ${p.id}`
      );
      assert.ok(
        p.teacherNoteTr.trim().length >= 30,
        `Kısa öğretmen notu: ${p.id}`
      );

      // Her parça 3 bağlantılı İngilizce cümle ve doğal Türkçe çeviri içermeli
      assert.equal(
        p.sentences.length,
        3,
        `3 cümle bekleniyordu (${p.id}), bulunan: ${p.sentences.length}`
      );
      for (const s of p.sentences) {
        assert.ok(s.en.trim().length >= 20, `Kısa İngilizce cümle: ${p.id}`);
        assert.ok(s.tr.trim().length >= 20, `Kısa Türkçe çeviri: ${p.id}`);
        assert.ok(
          /[.!?]$/.test(s.en.trim()),
          `İngilizce cümle noktalama ile bitmeli (${p.id}): ${s.en}`
        );
      }

      // Kritik kanıt parçası gerçekten cümlelerden birinde birebir geçmeli
      const hasEvidenceMatch = p.sentences.some((s) =>
        splitSentenceWithEvidence(s.en, p.keyEvidenceEn).some(
          (seg) => seg.highlighted
        )
      );
      assert.ok(
        hasEvidenceMatch,
        `keyEvidenceEn cümlelerden birinde eşleşmiyor (${p.id}): "${p.keyEvidenceEn}"`
      );
      assert.ok(
        joinPassageEnglish(p)
          .toLowerCase()
          .includes(p.keyEvidenceEn.trim().toLowerCase()),
        `keyEvidenceEn birleşik metinde yok (${p.id})`
      );

      // Tam olarak 3 seçenek, özgün metinler, dengeli uzunluklar (uzunluk ipucu yok!)
      assert.equal(p.options.length, 3);
      const optionTexts = new Set(p.options.map((o) => o.textTr.trim()));
      assert.equal(optionTexts.size, 3, `Tekrarlanan seçenek (${p.id})`);

      const lengths = p.options.map((o) => o.textTr.trim().length);
      const minLen = Math.min(...lengths);
      const maxLen = Math.max(...lengths);
      assert.ok(
        maxLen <= minLen * 1.9,
        `Seçenek uzunlukları dengesiz (${p.id}): ${JSON.stringify(lengths)}`
      );

      for (const opt of p.options) {
        assert.ok(
          opt.whyTr.trim().length >= 25,
          `Seçenek öğretmen açıklaması yetersiz (${p.id})`
        );
      }

      assert.ok(
        p.correctIndex === 0 || p.correctIndex === 1 || p.correctIndex === 2
      );
      correctDistribution[p.correctIndex] += 1;
    }

    // Doğru şık dağılımı dengeli olmalı (A/B/C her biri 6–7 kez)
    assert.deepEqual(correctDistribution, [7, 7, 6]);
  });
});

describe("Dinle ve Anla — Değerlendirme, Filtreleme ve Depolama", () => {
  it("evaluates choices accurately and highlights evidence cleanly", () => {
    const first = LISTENING_PASSAGES[0]; // correctIndex === 1
    const right = evaluateListeningChoice(first, 1);
    assert.equal(right.isCorrect, true);
    assert.equal(right.correctIndex, 1);
    assert.ok(right.correctWhyTr.includes("Doğru"));

    const wrong = evaluateListeningChoice(first, 0);
    assert.equal(wrong.isCorrect, false);
    assert.notEqual(wrong.selectedWhyTr, wrong.correctWhyTr);

    const highlighted = splitSentenceWithEvidence(
      first.sentences[2].en,
      first.keyEvidenceEn
    );
    assert.equal(highlighted.filter((s) => s.highlighted).length, 1);
    assert.equal(
      highlighted.map((s) => s.text).join(""),
      first.sentences[2].en
    );
  });

  it("filters by level, parses/sanitizes persisted progress, and computes stats", () => {
    assert.equal(filterListeningPassages("ALL").length, 20);
    assert.equal(filterListeningPassages("A2").length, 4);
    assert.equal(filterListeningPassages("B1").length, 6);
    assert.equal(filterListeningPassages("B2").length, 6);
    assert.equal(filterListeningPassages("C1").length, 4);

    const empty = createEmptyListeningProgress();
    const emptyStats = computeListeningStats(empty);
    assert.equal(emptyStats.totalPassages, 20);
    assert.equal(emptyStats.answeredCount, 0);
    assert.equal(emptyStats.accuracyPct, null);

    const parsed = parseListeningProgress(
      JSON.stringify({
        version: 1,
        records: {
          "lc-01": {
            firstTryCorrect: true,
            lastChoice: 1,
            mastered: true,
            attempts: 1,
            updatedAt: 1700000000000,
          },
          "lc-02": {
            firstTryCorrect: false,
            lastChoice: 0,
            mastered: true,
            attempts: 2,
            updatedAt: 1700000001000,
          },
          "non-existent-id": {
            firstTryCorrect: true,
            lastChoice: 0,
            mastered: true,
            attempts: 1,
            updatedAt: 1700000002000,
          },
          "lc-03": {
            firstTryCorrect: true,
            lastChoice: 99,
            mastered: true,
            attempts: 1,
          },
        },
      })
    );

    assert.deepEqual(Object.keys(parsed.records), ["lc-01", "lc-02"]);
    const stats = computeListeningStats(parsed);
    assert.equal(stats.answeredCount, 2);
    assert.equal(stats.masteredCount, 2);
    assert.equal(stats.firstTryCorrectCount, 1);
    assert.equal(stats.accuracyPct, 50);

    // Bozuk JSON güvenli biçimde boş duruma dönmeli
    assert.equal(
      computeListeningStats(parseListeningProgress("{broken-json")).answeredCount,
      0
    );
  });
});

describe("Dinle ve Anla — 3. Okuma Modu (Tane tane / Thought Groups)", () => {
  it("exposes three calibrated playback modes, Tane tane label, and deterministic single-button cycling", () => {
    assert.deepEqual(
      LISTENING_PLAYBACK_MODES.map((m) => m.id),
      ["normal", "slow", "articulated"]
    );

    const normal = getListeningPlaybackMode("normal");
    const slow = getListeningPlaybackMode("slow");
    const articulated = getListeningPlaybackMode("articulated");

    assert.equal(normal.label, "Normal 1.0×");
    assert.equal(slow.label, "Yavaş 0.78×");
    assert.equal(articulated.label, "Tane tane");
    assert.equal(normal.rate, 1);
    assert.equal(normal.delivery, "natural");
    assert.equal(slow.rate, 0.78);
    assert.equal(slow.delivery, "natural");
    assert.equal(articulated.delivery, "articulated");
    // Tane tane mod kelime içi hız olarak yavaş 0.78× kadar sürüklenmez, normalden sakin kalır
    assert.ok(articulated.rate > slow.rate && articulated.rate < normal.rate);
    assert.ok(articulated.betweenSentencePauseMs > slow.betweenSentencePauseMs);

    // Tek tuş döngüsü: Normal 1.0× -> Yavaş 0.78× -> Tane tane -> Normal 1.0×
    assert.equal(getNextListeningPlaybackSpeed("normal"), "slow");
    assert.equal(getNextListeningPlaybackSpeed("slow"), "articulated");
    assert.equal(getNextListeningPlaybackSpeed("articulated"), "normal");
  });

  it("adds subtle Piper VITS micro-breaths and weak-word clarity without robotic periods", () => {
    const phonemeIdMap: Record<string, readonly number[]> = {
      "^": [1],
      _: [0],
      $: [2],
      " ": [3],
      ",": [4],
      ".": [5],
      "ˈ": [120],
      "ˌ": [121],
      w: [30],
      i: [21],
      "ː": [122],
      "ɜ": [60],
      k: [23],
      "ɪ": [74],
      "ŋ": [80],
      a: [14],
      "ʊ": [105],
      t: [32],
    };

    // "We were working out." -> we ve were vurgusuz zayıf kelimeler
    const input = [
      "w",
      "i",
      "ː",
      " ",
      "w",
      "ɜ",
      "ː",
      " ",
      "w",
      "ˈ",
      "ɜ",
      "ː",
      "k",
      "ɪ",
      "ŋ",
      " ",
      "ˈ",
      "a",
      "ʊ",
      "t",
      ".",
    ];

    const out = applyArticulatedPhonemeBreaths(input, phonemeIdMap, "en-US");

    // Kelime aralarına yapay düşen nokta veya liste virgülü ASLA eklenmemeli
    assert.equal(out.filter((p) => p === ".").length, 1);
    assert.equal(out[out.length - 1], ".");
    assert.equal(out.filter((p) => p === ",").length, 0);

    // 3 kelime arası boşluğun her biri 3× boşluk nefesine genişlemeli (toplam 9 boşluk)
    assert.equal(out.filter((p) => p === " ").length, 9);

    // Zayıf "we" ve "were" kelimelerine yumuşak ikincil vurgu (ˌ) kazandırılmalı, ana vurgular (ˈ) korunmalı
    assert.equal(out.filter((p) => p === "ˌ").length, 2);
    assert.equal(out.filter((p) => p === "ˈ").length, 2);

    // Mevcut noktalama sınırında (ör. ", ") boşluk çiftlenmemeli
    const withComma = ["w", "i", "ː", ",", " ", "w", "ˈ", "ɜ", "ː", "k", "."];
    const commaOut = applyArticulatedPhonemeBreaths(
      withComma,
      phonemeIdMap,
      "en-US"
    );
    assert.equal(commaOut.filter((p) => p === " ").length, 1);

    // Türkçe metin değiştirilmeden geçmeli
    assert.deepEqual(
      applyArticulatedPhonemeBreaths(input, phonemeIdMap, "tr-TR"),
      input
    );
  });

  it("calibrates VITS scales for articulated delivery between normal and slow with crisper articulation", () => {
    const base = {
      baseNoiseScale: 0.667,
      baseLengthScale: 1,
      baseNoiseW: 0.8,
      utteranceKind: "sentence" as const,
      phonemeCount: 48,
      lang: "en-US" as const,
    };

    const normalScales = planVitsScales({
      ...base,
      requestedRate: 1,
      delivery: "natural",
    });
    const slowScales = planVitsScales({
      ...base,
      requestedRate: 0.78,
      delivery: "natural",
    });
    const articulatedScales = planVitsScales({
      ...base,
      requestedRate: 0.86,
      delivery: "articulated",
    });

    assert.ok(articulatedScales.lengthScale > normalScales.lengthScale);
    assert.ok(articulatedScales.lengthScale < slowScales.lengthScale);
    assert.ok(articulatedScales.noiseW < normalScales.noiseW);
    assert.ok(articulatedScales.noiseScale < normalScales.noiseScale);
  });

  it("formats browser articulated speech into natural micro-breath chunks across all 60 listening sentences", () => {
    const example = formatArticulatedBrowserSentence(
      "We were working out at the gym before it started raining."
    );
    assert.ok(example.includes(", "));
    // Tüm kelimeler eksiksiz ve aynı sırada korunmalı
    const stripPunct = (s: string) =>
      s
        .replace(/[,.;:!?]/g, "")
        .replace(/\s+/g, " ")
        .trim();
    assert.equal(
      stripPunct(example),
      stripPunct("We were working out at the gym before it started raining.")
    );
    // Artikel/edat ("the,", "at,") öbek sonunda asılı bırakılmamalı
    assert.ok(!/\b(the|a|an|to|of|at|in|on|for|with),/i.test(example));

    const plan = prepareBrowserSpeech(
      "We were planning to hike along the coast early on Saturday morning.",
      "en-US",
      0.86,
      "articulated"
    );
    assert.ok(plan.rate >= 0.8 && plan.rate <= 0.92);
    assert.ok(plan.text.includes(", "));

    // 3 kelimelik edat öbekleri ("of heavy wind") sıfat ile isim arasından bölünmemeli
    const prepCheck = formatArticulatedBrowserSentence(
      "However, the forecast just warned of heavy wind and rain until late afternoon."
    );
    assert.ok(
      prepCheck.includes("of heavy wind"),
      `Edat öbeği bölündü: ${prepCheck}`
    );

    // 20 parçadaki 60 cümlenin tamamında kelime kaybı veya çift virgül olmamalı
    for (const passage of LISTENING_PASSAGES) {
      for (const sent of passage.sentences) {
        const formatted = formatArticulatedBrowserSentence(sent.en);
        assert.equal(
          stripPunct(formatted),
          stripPunct(sent.en),
          `Kelime bütünlüğü bozuldu (${passage.id}): ${formatted}`
        );
        assert.ok(
          !formatted.includes(",,"),
          `Çift virgül oluştu (${passage.id}): ${formatted}`
        );
        assert.ok(
          !/\b(the|a|an|to|of|my|our|their),/i.test(formatted),
          `Asılı artikel/edat virgülü (${passage.id}): ${formatted}`
        );
      }
    }
  });

  it("enforces hand-crafted native English Thought Groups (breathGroups) across all 60 sentences", () => {
    const stripPunct = (s: string) =>
      s
        .replace(/[,.;:!?]/g, "")
        .replace(/\s+/g, " ")
        .trim();

    let totalSentences = 0;
    for (const passage of LISTENING_PASSAGES) {
      for (const sent of passage.sentences) {
        totalSentences += 1;
        assert.ok(
          Array.isArray(sent.breathGroups),
          `breathGroups eksik (${passage.id}): ${sent.en}`
        );
        assert.ok(
          sent.breathGroups.length >= 2 && sent.breathGroups.length <= 7,
          `Öbek sayısı 2–7 aralığında olmalı (${passage.id}): ${sent.breathGroups.length}`
        );

        // Öbeklerin boşlukla birleşimi orijinal cümleyle HARFİYEN eşleşmeli
        const rejoined = sent.breathGroups.map((g) => g.trim()).join(" ");
        assert.equal(
          rejoined,
          sent.en.trim(),
          `breathGroups orijinal cümleyle birebir örtüşmüyor (${passage.id}):\n  rejoined: ${rejoined}\n  en:       ${sent.en}`
        );

        for (const group of sent.breathGroups) {
          const cleanGroup = group.trim();
          assert.ok(cleanGroup.length > 0, `Boş nefes öbeği (${passage.id})`);
          // Öbek sonunda asılı artikel veya iyelik zamiri bırakılmamalı
          assert.ok(
            !/\b(the|a|an|my|our|their)$/i.test(cleanGroup),
            `Öbek sonunda asılı artikel/iyelik (${passage.id}): "${cleanGroup}"`
          );
        }

        const spoken = formatThoughtGroupsForSpeech(sent.breathGroups);
        assert.equal(
          stripPunct(spoken),
          stripPunct(sent.en),
          `formatThoughtGroupsForSpeech kelime kaybı (${passage.id}): ${spoken}`
        );
        assert.ok(
          !spoken.includes(",,") &&
            !spoken.includes(":,") &&
            !spoken.includes(";,"),
          `Çift/bozuk noktalama (${passage.id}): ${spoken}`
        );
      }
    }

    assert.equal(totalSentences, 60);

    // Örnek cümlede mevcut noktalama (ör. "However," / "Good news:") çiftlenmemeli
    const lc01Sent2 = LISTENING_PASSAGES[0].sentences[1];
    assert.equal(
      formatThoughtGroupsForSpeech(lc01Sent2.breathGroups),
      "However, the forecast just warned, of heavy wind and rain, until late afternoon."
    );
    const lc08Sent1 = LISTENING_PASSAGES[7].sentences[0];
    assert.ok(
      formatThoughtGroupsForSpeech(lc08Sent1.breathGroups).startsWith(
        "Good news: the X-ray confirmed,"
      )
    );
  });

  it("applies Thought-Group phoneme breaths only at phrase boundaries without breaking within-group flow", () => {
    const phonemeIdMap: Record<string, readonly number[]> = {
      "^": [1],
      _: [0],
      $: [2],
      " ": [3],
      ",": [4],
      ":": [6],
      ".": [5],
      w: [30],
      i: [21],
      "ː": [122],
      h: [19],
      a: [14],
      ɪ: [74],
      k: [23],
      t: [32],
      u: [35],
    };

    // "We were, to hike." -> Öbek içi tek boşluk korunur, öbek sınırı (", ") nefes genişler (",  ")
    const input = ["w", "i", "ː", " ", "w", "i", ",", " ", "t", "u", " ", "h", "a", "ɪ", "k", "."];
    const out = applyThoughtGroupPhonemeBreaths(input, phonemeIdMap, "en-US");

    // Öbek içi iki boşluk aynen tek boşluk kalır + virgül sonrası 1 ekstra boşluk = toplam 4 boşluk
    assert.equal(out.filter((p) => p === " ").length, 4);
    assert.equal(out.filter((p) => p === ".").length, 1);
    assert.equal(out.filter((p) => p === ",").length, 1);

    // Türkçe metin değiştirilmeden geçmeli
    assert.deepEqual(
      applyThoughtGroupPhonemeBreaths(input, phonemeIdMap, "tr-TR"),
      input
    );
  });

  it("uses explicit hand-crafted breathGroups in prepareBrowserSpeech when provided", () => {
    const firstSentence = LISTENING_PASSAGES[0].sentences[0];
    const plan = prepareBrowserSpeech(
      firstSentence.en,
      "en-US",
      0.85,
      "articulated",
      firstSentence.breathGroups
    );
    assert.equal(plan.rate, 0.85);
    assert.equal(
      plan.text,
      "We were planning, to hike along the coast, early on Saturday morning."
    );
  });

  it("isolates audio cache keys between natural, generic articulated, and Thought-Group deliveries", () => {
    const naturalKey = buildClientCacheKey(
      "en_US-lessac-medium",
      "en-US",
      0.85,
      "We were planning to hike along the coast early on Saturday morning.",
      undefined,
      "natural"
    );
    const defaultKey = buildClientCacheKey(
      "en_US-lessac-medium",
      "en-US",
      0.85,
      "We were planning to hike along the coast early on Saturday morning."
    );
    const articulatedGenericKey = buildClientCacheKey(
      "en_US-lessac-medium",
      "en-US",
      0.85,
      "We were planning to hike along the coast early on Saturday morning.",
      undefined,
      "articulated"
    );
    const thoughtGroupKey = buildClientCacheKey(
      "en_US-lessac-medium",
      "en-US",
      0.85,
      "We were planning to hike along the coast early on Saturday morning.",
      undefined,
      "articulated",
      LISTENING_PASSAGES[0].sentences[0].breathGroups
    );

    assert.equal(naturalKey, defaultKey);
    assert.notEqual(naturalKey, articulatedGenericKey);
    assert.notEqual(articulatedGenericKey, thoughtGroupKey);
    assert.ok(articulatedGenericKey.includes("::darticulated-v2::"));
    assert.ok(thoughtGroupKey.includes("::darticulated-v2::tg3-5-4::"));
  });
});

