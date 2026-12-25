import fs from "node:fs";
import test from "node:test";
import assert from "node:assert/strict";
import {
  REAL_MEDIA_CATALOG,
  clearRealMediaClipCache,
  getCachedRealMediaClip,
  loadRealMediaClip,
} from "../../src/lib/ingilizce/real-media-clips";
import { REAL_MEDIA_DATA_REVISION } from "../../src/lib/ingilizce/real-media-loader";
import {
  REAL_MEDIA_CLIP_COUNT,
  REAL_MEDIA_CLIP_IDS,
} from "../../src/lib/ingilizce/real-media-meta";
import { analyzeSentenceChunks } from "../../src/lib/ingilizce/phrase-chunks";
import { lookupEnglishWord } from "../../src/lib/ingilizce/word-lookup";
import {
  buildDiscoveryCatalogOrder,
  buildYoutubeEmbedUrl,
  clampClipTime,
  computeClipDuration,
  computeClipProgressRatio,
  computeFullscreenOverscanPx,
  computeFullscreenVideoScale,
  computeRealMediaStats,
  computeScrubberMarkerRatios,
  computeWordTimings,
  countRealMediaByCategory,
  countRealMediaByLevel,
  createEmptyRealMediaProgress,
  createMediaSyncClock,
  DEFAULT_YT_LEAD_COMP_SEC,
  detectYoutubeAdPlayback,
  evaluateLockedSegmentLoop,
  extractYoutubeVideoId,
  filterRealMediaCatalog,
  filterRealMediaClips,
  findActiveSegmentAndWord,
  findActiveSegmentIndex,
  findActiveStageCue,
  findActiveWordIndex,
  findActiveWordState,
  formatMediaTimestamp,
  formatRealMediaCardTitle,
  getWordSeekTime,
  getYoutubePosterUrl,
  getYoutubeThumbnailUrl,
  hasReachedClipEnd,
  ingestYoutubeClockSample,
  isPortraitViewport,
  isShortLandscapeViewport,
  isValidYoutubeVideoId,
  loadRealMediaProgress,
  mapSegmentWordIndexToLookupIndex,
  normalizeRealMediaSearchText,
  pauseMediaSyncClock,
  resetRealMediaProgress,
  resolveFullscreenEscapeAction,
  resolveFullscreenHudVisible,
  resolveFullscreenSpeakerLabel,
  resolveInitialResumePosition,
  resolveNextPlayerStatusAfterSeek,
  resolveSubtitleDisplayState,
  resolveSubtitleWordVisualState,
  resolveTtsJumpSegmentIndex,
  resolveVideoOverlayMode,
  sampleMediaSyncClock,
  seekMediaSyncClock,
  setRealMediaSyncOffset,
  shouldAcceptPolledTime,
  shouldAllowWordKaraoke,
  shouldSeekYoutubeOnResume,
  shouldShowFullscreenCaption,
  shouldShowPortraitVideoFullscreenButton,
  shouldShowPosterBackdrop,
  tokenizeSegmentWords,
} from "../../src/lib/ingilizce/real-media-engine";
import {
  describeYoutubeErrorCode,
  mapYoutubeStateToStatus,
} from "../../src/lib/ingilizce/youtube-audio-player";

async function loadAllRealMediaClips() {
  return Promise.all(REAL_MEDIA_CATALOG.map((meta) => loadRealMediaClip(meta)));
}

test("REAL_MEDIA_CATALOG has 59 full-length verified YouTube sequences with lazy JSON hydration, exact segmentCount, monotonic timestamps, and complete TR/EN transcripts", async () => {
  assert.equal(REAL_MEDIA_CATALOG.length, 59);
  assert.equal(REAL_MEDIA_CLIP_COUNT, 59);
  assert.deepEqual(
    [...REAL_MEDIA_CLIP_IDS],
    REAL_MEDIA_CATALOG.map((c) => c.id)
  );

  clearRealMediaClipCache();
  assert.equal(getCachedRealMediaClip(REAL_MEDIA_CATALOG[0].id), null);

  const allClips = await loadAllRealMediaClips();
  assert.equal(allClips.length, 59);
  assert.ok(getCachedRealMediaClip(REAL_MEDIA_CATALOG[0].id) !== null);

  const ids = new Set<string>();
  const ytIds = new Set<string>();
  const segIds = new Set<string>();
  let minDuration = Infinity;
  let maxDuration = 0;

  for (const clip of allClips) {
    assert.ok(!ids.has(clip.id), `duplicate clip id: ${clip.id}`);
    ids.add(clip.id);

    assert.ok(!ytIds.has(clip.youtubeId), `duplicate youtubeId: ${clip.youtubeId}`);
    ytIds.add(clip.youtubeId);

    assert.ok(
      isValidYoutubeVideoId(clip.youtubeId),
      `invalid youtubeId on ${clip.id}: ${clip.youtubeId}`
    );
    assert.ok(clip.titleTr.trim().length > 4);
    assert.ok(clip.titleEn.trim().length > 4);
    assert.ok(clip.sourceName.trim().length > 2);
    const duration = computeClipDuration(clip);
    assert.ok(duration >= 80, `${clip.id} full sequence should be >= 80s, got ${duration}s`);
    minDuration = Math.min(minDuration, duration);
    maxDuration = Math.max(maxDuration, duration);
    assert.equal(
      clip.segments.length,
      clip.segmentCount,
      `${clip.id} segmentCount metadata must match hydrated segments.length`
    );
    assert.ok(clip.segments.length >= 6, `${clip.id} needs >= 6 segments`);
    assert.ok(clip.keyExpressions.length >= 3);

    // İlk cümle sahne başlangıcından önce başlayamaz; 10 sn'den uzun sözsüz açılışta sahne işareti (cue) bulunmalı
    assert.ok(
      clip.segments[0].startSec >= clip.clipStartSec - 0.01,
      `${clip.id} segments[0].startSec (${clip.segments[0].startSec}) must be >= clipStartSec (${clip.clipStartSec})`
    );
    if (clip.segments[0].startSec - clip.clipStartSec > 10) {
      assert.ok(
        Boolean(clip.cues?.some((cue) => cue.startSec < clip.segments[0].startSec)),
        `${clip.id} has a >10s non-verbal intro and must include an opening stage cue`
      );
    }
    assert.equal(
      findActiveSegmentIndex(clip.segments, clip.segments[0].startSec),
      0,
      `${clip.id} must resolve segment 0 at first spoken line`
    );
    assert.equal(
      resolveSubtitleDisplayState(clip.segments, clip.cues, clip.clipStartSec, true).segmentIndex,
      0,
      `${clip.id} subtitle display state must anchor to segment 0 at clipStartSec`
    );

    let prevEnd = clip.clipStartSec;
    for (const seg of clip.segments) {
      assert.ok(!segIds.has(seg.id), `duplicate segment id: ${seg.id}`);
      segIds.add(seg.id);

      assert.ok(seg.en.trim().length >= 2, `too short EN on ${seg.id}`);
      assert.ok(seg.tr.trim().length >= 2, `too short TR on ${seg.id}`);
      assert.ok(
        seg.startSec >= clip.clipStartSec - 0.01,
        `${seg.id} starts before clipStartSec`
      );
      assert.ok(
        seg.endSec <= clip.clipEndSec + 0.01,
        `${seg.id} ends after clipEndSec`
      );
      assert.ok(
        seg.endSec > seg.startSec,
        `${seg.id} endSec must exceed startSec`
      );
      assert.ok(
        seg.startSec >= prevEnd - 0.01,
        `${seg.id} overlaps previous segment`
      );
      prevEnd = seg.endSec;
    }
  }

  assert.ok(minDuration >= 80, `min full sequence duration expected >= 80s, got ${minDuration}`);
  assert.ok(maxDuration >= 840, `max full sequence duration expected >= 14 min (840s), got ${maxDuration}`);

  const counts = countRealMediaByCategory(REAL_MEDIA_CATALOG);
  assert.equal(counts.movie, 21, "expected 21 verified movie sequences");
  assert.equal(counts.series, 10, "expected 10 series sequences");
  assert.equal(counts.animation, 22, "expected 22 animation sequences");
  assert.equal(counts.news, 4, "expected 4 documentary/science sequences");
  assert.equal(counts.talk, 2, "expected 2 iconic talk sequences");
});

test("findActiveSegmentIndex resolves timestamps cleanly across boundaries and short pauses", () => {
  const segs = [
    { startSec: 10, endSec: 15 },
    { startSec: 15.5, endSec: 22 },
    { startSec: 22, endSec: 30 },
  ];

  assert.equal(findActiveSegmentIndex(segs, 5), -1);
  assert.equal(findActiveSegmentIndex(segs, 10), 0);
  assert.equal(findActiveSegmentIndex(segs, 14.9), 0);
  // Short gap between segment 0 and 1 keeps segment 0 steady
  assert.equal(findActiveSegmentIndex(segs, 15.2), 0);
  assert.equal(findActiveSegmentIndex(segs, 15.5), 1);
  assert.equal(findActiveSegmentIndex(segs, 25.4), 2);
  assert.equal(findActiveSegmentIndex(segs, 31), 2);
});

test("shouldAcceptPolledTime blocks stale snap-back, cold 0s spikes, and clip transitions", () => {
  // Transitioning clips always reject polled time
  assert.equal(
    shouldAcceptPolledTime({
      rawSec: 30,
      clipStartSec: 27.03,
      clipEndSec: 81.28,
      nowMs: 1000,
      seekGuardUntilMs: 0,
      seekTargetSec: null,
      isTransitioning: true,
    }),
    false
  );

  // Cold YouTube 0.0s spike on a clip starting at 27.03s must be rejected
  assert.equal(
    shouldAcceptPolledTime({
      rawSec: 0,
      clipStartSec: 27.03,
      clipEndSec: 81.28,
      nowMs: 1000,
      seekGuardUntilMs: 0,
      seekTargetSec: null,
      isTransitioning: false,
    }),
    false
  );

  // During seek guard, stale pre-seek timestamp (30s) is rejected while target is 55s
  assert.equal(
    shouldAcceptPolledTime({
      rawSec: 30,
      clipStartSec: 27.03,
      clipEndSec: 81.28,
      nowMs: 1000,
      seekGuardUntilMs: 1750,
      seekTargetSec: 55,
      isTransitioning: false,
    }),
    false
  );

  // Once YouTube settles near target (55.4s), accept immediately even inside guard window
  assert.equal(
    shouldAcceptPolledTime({
      rawSec: 55.4,
      clipStartSec: 27.03,
      clipEndSec: 81.28,
      nowMs: 1200,
      seekGuardUntilMs: 1750,
      seekTargetSec: 55,
      isTransitioning: false,
    }),
    true
  );

  // Clip starting at 0s accepts 0.2s cleanly
  assert.equal(
    shouldAcceptPolledTime({
      rawSec: 0.2,
      clipStartSec: 0,
      clipEndSec: 46,
      nowMs: 1000,
      seekGuardUntilMs: 0,
      seekTargetSec: null,
      isTransitioning: false,
    }),
    true
  );
});

test("evaluateLockedSegmentLoop keeps locked sentence repeating even if poller slightly overshoots endSec", () => {
  const segs = [
    { startSec: 27.03, endSec: 32.13 },
    { startSec: 35.69, endSec: 45.57 },
  ];

  // Mid-sentence: do not loop
  assert.equal(
    evaluateLockedSegmentLoop({
      segments: segs,
      lockedSegmentIdx: 0,
      adjustedSec: 29.5,
      syncOffsetSec: 0,
    }),
    null
  );

  // Near end of locked segment 0 -> loops back to 27.03
  assert.equal(
    evaluateLockedSegmentLoop({
      segments: segs,
      lockedSegmentIdx: 0,
      adjustedSec: 32.05,
      syncOffsetSec: 0,
    }),
    27.03
  );

  // Even if poller overshot into gap/segment 1 (36.0s), locked segment 0 STILL loops back to 27.03!
  assert.equal(
    evaluateLockedSegmentLoop({
      segments: segs,
      lockedSegmentIdx: 0,
      adjustedSec: 36.0,
      syncOffsetSec: 0,
    }),
    27.03
  );
});

test("hasReachedClipEnd prevents cross-clip stale end race and detects real clip endings", () => {
  assert.equal(
    hasReachedClipEnd({
      rawSec: 50,
      clipStartSec: 27.03,
      clipEndSec: 81.28,
      lastAcceptedSec: 49.5,
    }),
    false
  );
  assert.equal(
    hasReachedClipEnd({
      rawSec: 81.25,
      clipStartSec: 27.03,
      clipEndSec: 81.28,
      lastAcceptedSec: 81.0,
    }),
    true
  );
  // If lastAcceptedSec was never inside clip range (e.g. cold jump), don't falsely end
  assert.equal(
    hasReachedClipEnd({
      rawSec: 81.3,
      clipStartSec: 27.03,
      clipEndSec: 81.28,
      lastAcceptedSec: 0,
    }),
    false
  );
});

test("buildYoutubeEmbedUrl constructs chromeless enablejsapi embed URL with zero native controls", () => {
  const url = buildYoutubeEmbedUrl(
    "UF8uR6Z6KLc",
    27.03,
    "https://muhendislik-site.vercel.app"
  );
  assert.ok(url.startsWith("https://www.youtube.com/embed/UF8uR6Z6KLc?"));
  assert.ok(url.includes("enablejsapi=1"));
  assert.ok(url.includes("playsinline=1"));
  assert.ok(url.includes("controls=0"));
  assert.ok(url.includes("fs=0"));
  assert.ok(url.includes("cc_load_policy=0"));
  assert.ok(url.includes("disablekb=1"));
  assert.ok(url.includes("start=27"));
  assert.ok(
    url.includes(
      `origin=${encodeURIComponent("https://muhendislik-site.vercel.app")}`
    )
  );
});

test("tokenizeSegmentWords, computeWordTimings, findActiveWordIndex, and getWordSeekTime stay synchronized", () => {
  const seg = {
    en: "Don't ever let somebody tell you, you can't do something.",
    startSec: 26.5,
    endSec: 32.5,
  };

  const tokens = tokenizeSegmentWords(seg.en);
  const words = tokens.filter((t) => t.isWord);
  assert.equal(words.length, 10);
  assert.equal(words[0].raw, "Don't");
  assert.equal(words[9].raw, "something");

  const windows = computeWordTimings(seg);
  assert.equal(windows.length, 10);
  assert.equal(windows[0].startSec, 26.5);
  assert.equal(windows[windows.length - 1].endSec, 32.5);

  for (let i = 1; i < windows.length; i += 1) {
    assert.ok(windows[i].startSec >= windows[i - 1].endSec - 0.002);
    assert.ok(windows[i].endSec > windows[i].startSec);
  }

  assert.equal(findActiveWordIndex(seg, 26.55), 0);
  assert.equal(findActiveWordIndex(seg, 32.4), 9);
  assert.equal(findActiveWordIndex(seg, 20), -1);

  const midSeek = getWordSeekTime(seg, 5);
  assert.ok(midSeek >= seg.startSec && midSeek <= windows[5].startSec);
  assert.equal(getWordSeekTime(seg, 0), seg.startSec);
});

test("extractYoutubeVideoId parses standard watch, youtu.be, embed, shorts, and raw IDs", () => {
  assert.equal(extractYoutubeVideoId("UF8uR6Z6KLc"), "UF8uR6Z6KLc");
  assert.equal(
    extractYoutubeVideoId("https://www.youtube.com/watch?v=eRsGyueVLvQ&t=107s"),
    "eRsGyueVLvQ"
  );
  assert.equal(
    extractYoutubeVideoId("https://youtu.be/MMmOLN5zBLY?si=abc"),
    "MMmOLN5zBLY"
  );
  assert.equal(
    extractYoutubeVideoId("https://www.youtube.com/embed/7rdQE_Gbw0M"),
    "7rdQE_Gbw0M"
  );
  assert.equal(
    extractYoutubeVideoId("https://www.youtube.com/shorts/hrISPUpa3sc"),
    "hrISPUpa3sc"
  );
  assert.equal(extractYoutubeVideoId("not-a-valid-url"), null);
});

test("timestamp formatting, clamping, filtering, stats, and YouTube status helpers behave accurately", async () => {
  assert.equal(formatMediaTimestamp(0), "0:00");
  assert.equal(formatMediaTimestamp(65), "1:05");
  assert.equal(formatMediaTimestamp(125.9), "2:05");
  assert.equal(formatMediaTimestamp(847), "14:07");
  assert.equal(formatMediaTimestamp(-4), "0:00");

  const clip = await loadRealMediaClip(REAL_MEDIA_CATALOG[0]);
  assert.equal(computeClipDuration(clip), clip.clipEndSec - clip.clipStartSec);
  assert.equal(clampClipTime(clip, -10), clip.clipStartSec);
  assert.equal(clampClipTime(clip, 9999), clip.clipEndSec);
  assert.equal(computeClipProgressRatio(clip, clip.clipStartSec), 0);
  assert.equal(computeClipProgressRatio(clip, clip.clipEndSec), 1);

  assert.equal(filterRealMediaClips(REAL_MEDIA_CATALOG, "ALL").length, 59);
  assert.equal(filterRealMediaClips(REAL_MEDIA_CATALOG, "movie").length, 21);
  assert.equal(filterRealMediaClips(REAL_MEDIA_CATALOG, "series").length, 10);
  assert.equal(filterRealMediaClips(REAL_MEDIA_CATALOG, "animation").length, 22);
  assert.equal(filterRealMediaClips(REAL_MEDIA_CATALOG, "news").length, 4);
  assert.equal(filterRealMediaClips(REAL_MEDIA_CATALOG, "talk").length, 2);

  const progress = createEmptyRealMediaProgress();
  progress.records[clip.id] = {
    completed: true,
    playCount: 2,
    lastPositionSec: 20,
    bookmarkedSegmentIds: [clip.segments[0].id],
    updatedAt: 1000,
  };
  const stats = computeRealMediaStats(progress, REAL_MEDIA_CATALOG);
  assert.equal(stats.totalClips, 59);
  assert.equal(stats.listenedCount, 1);
  assert.equal(stats.completedCount, 1);
  assert.equal(stats.totalBookmarks, 1);

  const statsByIds = computeRealMediaStats(progress, REAL_MEDIA_CLIP_IDS);
  assert.deepEqual(statsByIds, stats);

  assert.equal(mapYoutubeStateToStatus(1), "playing");
  assert.equal(mapYoutubeStateToStatus(2), "paused");
  assert.equal(mapYoutubeStateToStatus(3), "buffering");
  assert.equal(mapYoutubeStateToStatus(0), "ended");
  assert.ok(describeYoutubeErrorCode(150).includes("gömülü"));
  assert.ok(describeYoutubeErrorCode(153).includes("yönlendiren"));
});

test("resolveNextPlayerStatusAfterSeek preserves playing state on buffered seeks and buffers cold states", () => {
  assert.equal(resolveNextPlayerStatusAfterSeek(1), "playing");
  assert.equal(resolveNextPlayerStatusAfterSeek(2), "buffering");
  assert.equal(resolveNextPlayerStatusAfterSeek(5), "buffering");
  assert.equal(resolveNextPlayerStatusAfterSeek(-1), "buffering");
  assert.equal(resolveNextPlayerStatusAfterSeek(null), "buffering");
});

test("resolveTtsJumpSegmentIndex advances/retreats out of long sentences instead of looping in place", () => {
  const segs = [
    { startSec: 27.03, endSec: 32.13 },
    { startSec: 35.69, endSec: 45.57 }, // 9.88s long sentence
    { startSec: 47.4, endSec: 53.52 },
  ];

  // +5s from start of a 9.88s sentence MUST still advance to segment 2!
  assert.equal(
    resolveTtsJumpSegmentIndex({
      segments: segs,
      activeSegmentIdx: 1,
      currentSec: 35.69,
      deltaSec: 5,
      clipStartSec: 27.03,
      clipEndSec: 53.52,
    }),
    2
  );

  // -5s from start of segment 1 MUST step back to segment 0
  assert.equal(
    resolveTtsJumpSegmentIndex({
      segments: segs,
      activeSegmentIdx: 1,
      currentSec: 35.69,
      deltaSec: -5,
      clipStartSec: 27.03,
      clipEndSec: 53.52,
    }),
    0
  );

  // Clamps cleanly at edges
  assert.equal(
    resolveTtsJumpSegmentIndex({
      segments: segs,
      activeSegmentIdx: 0,
      currentSec: 27.03,
      deltaSec: -5,
      clipStartSec: 27.03,
      clipEndSec: 53.52,
    }),
    0
  );
  assert.equal(
    resolveTtsJumpSegmentIndex({
      segments: segs,
      activeSegmentIdx: 2,
      currentSec: 47.4,
      deltaSec: 5,
      clipStartSec: 27.03,
      clipEndSec: 53.52,
    }),
    2
  );
});

test("shouldSeekYoutubeOnResume, computeScrubberMarkerRatios, and resolveInitialResumePosition behave deterministically on long sequences", async () => {
  assert.equal(shouldSeekYoutubeOnResume(null, 30), true);
  assert.equal(shouldSeekYoutubeOnResume(10, 35), true);
  assert.equal(shouldSeekYoutubeOnResume(35.4, 35), false);
  assert.equal(shouldSeekYoutubeOnResume(33.2, 35), true);

  const jobsMeta = REAL_MEDIA_CATALOG.find((c) => c.id === "rm-talk-jobs");
  assert.ok(jobsMeta, "Steve Jobs Stanford full talk must exist");
  const jobs = await loadRealMediaClip(jobsMeta);
  assert.ok(jobs.segments.length >= 150, "Steve Jobs full talk should have >= 150 segments");

  // Long sequence scrubber markers are capped cleanly at <= 24 evenly spaced markers in (0, 1)
  const longMarkers = computeScrubberMarkerRatios(jobs, 24);
  assert.ok(longMarkers.length > 0 && longMarkers.length <= 24);
  for (let i = 0; i < longMarkers.length; i += 1) {
    assert.ok(longMarkers[i] > 0 && longMarkers[i] < 1);
    if (i > 0) assert.ok(longMarkers[i] > longMarkers[i - 1]);
  }

  // Short sequence keeps exact segment boundaries
  const darkKnight = await loadRealMediaClip(REAL_MEDIA_CATALOG[0]);
  const shortMarkers = computeScrubberMarkerRatios(darkKnight, 24);
  assert.equal(shortMarkers.length, darkKnight.segments.length - 1);

  // Resume position: fresh start, mid-scene resume, near-end restart, completed restart
  assert.equal(resolveInitialResumePosition(jobsMeta, undefined), jobsMeta.clipStartSec);
  assert.equal(
    resolveInitialResumePosition(jobsMeta, {
      completed: false,
      playCount: 1,
      lastPositionSec: jobsMeta.clipStartSec + 185,
      bookmarkedSegmentIds: [],
      updatedAt: 1000,
    }),
    Number((jobsMeta.clipStartSec + 185).toFixed(2))
  );
  assert.equal(
    resolveInitialResumePosition(jobsMeta, {
      completed: false,
      playCount: 1,
      lastPositionSec: jobsMeta.clipEndSec - 1,
      bookmarkedSegmentIds: [],
      updatedAt: 1000,
    }),
    jobsMeta.clipStartSec
  );
  assert.equal(
    resolveInitialResumePosition(jobsMeta, {
      completed: true,
      playCount: 2,
      lastPositionSec: jobsMeta.clipStartSec + 185,
      bookmarkedSegmentIds: [],
      updatedAt: 1000,
    }),
    jobsMeta.clipStartSec
  );
});

test("ALL 59 full-length sequences have complete, strictly monotonic millisecond wordTimings matching every spoken word token", async () => {
  const allClips = await loadAllRealMediaClips();
  let totalWords = 0;

  for (const clip of allClips) {
    for (const seg of clip.segments) {
      const words = tokenizeSegmentWords(seg.en).filter((t) => t.isWord);
      assert.ok(
        Array.isArray(seg.wordTimings),
        `${seg.id} must have baked acoustic wordTimings`
      );
      assert.equal(
        seg.wordTimings.length,
        words.length,
        `${seg.id} wordTimings length (${seg.wordTimings.length}) must match word count (${words.length})`
      );

      let prevEnd = seg.startSec - 0.005;
      for (let i = 0; i < seg.wordTimings.length; i += 1) {
        const [start, end] = seg.wordTimings[i];
        assert.ok(
          Number.isFinite(start) && Number.isFinite(end),
          `${seg.id}[${i}] non-finite timing`
        );
        assert.ok(
          end > start,
          `${seg.id}[${i}] end (${end}) must exceed start (${start})`
        );
        assert.ok(
          end - start >= 0.015 && end - start <= 2.5,
          `${seg.id}[${i}] word duration (${(end - start).toFixed(3)}s) out of realistic bounds`
        );
        assert.ok(
          start >= prevEnd - 0.002,
          `${seg.id}[${i}] overlaps previous word (${start} < ${prevEnd})`
        );
        assert.ok(
          start >= clip.clipStartSec - 0.01 && end <= clip.clipEndSec + 0.01,
          `${seg.id}[${i}] outside clip bounds`
        );
        prevEnd = end;
        totalWords += 1;
      }

      // First and last word timings must anchor segment startSec / endSec tightly
      assert.ok(
        Math.abs(seg.wordTimings[0][0] - seg.startSec) <= 0.02,
        `${seg.id} first word start must match seg.startSec`
      );
      assert.ok(
        Math.abs(
          seg.wordTimings[seg.wordTimings.length - 1][1] - seg.endSec
        ) <= 0.02,
        `${seg.id} last word end must match seg.endSec`
      );

      // computeWordTimings must return exact acoustic timings & WeakMap cache hit
      const w1 = computeWordTimings(seg);
      const w2 = computeWordTimings(seg);
      assert.strictEqual(w1, w2, "computeWordTimings must cache by reference");
      assert.equal(w1[0].startSec, seg.wordTimings[0][0]);
      assert.equal(
        w1[w1.length - 1].endSec,
        seg.wordTimings[seg.wordTimings.length - 1][1]
      );
    }
  }

  assert.ok(
    totalWords >= 28000,
    `Expected >= 28000 aligned words across 59 full sequences, got ${totalWords}`
  );
});

test("MediaSyncClock extrapolates smoothly at 60 FPS, respects playbackRate, guards stalls, and avoids backward micro-jitter", () => {
  // Start clock paused at 10.000s
  let clock = createMediaSyncClock(10.0, 1000, { rate: 1, isPlaying: false });
  assert.equal(sampleMediaSyncClock(clock, 1500), 10.0);

  // First YouTube tick at t=1000ms -> 10.000s
  clock = ingestYoutubeClockSample(clock, 10.0, 1000, 1);
  assert.equal(
    Number(sampleMediaSyncClock(clock, 1000).toFixed(3)),
    Number((10.0 + DEFAULT_YT_LEAD_COMP_SEC).toFixed(3))
  );

  // Between 250ms YT ticks (120ms later at t=1120ms), clock smoothly extrapolates +0.120s
  const midSample = sampleMediaSyncClock(clock, 1120);
  assert.ok(
    Math.abs(midSample - (10.12 + DEFAULT_YT_LEAD_COMP_SEC)) < 0.001,
    `expected smooth 120ms extrapolation, got ${midSample}`
  );

  // Repeated unchanged YouTube sample at t=1180ms does NOT reset extrapolation
  clock = ingestYoutubeClockSample(clock, 10.0, 1180, 1);
  assert.ok(
    Math.abs(
      sampleMediaSyncClock(clock, 1180) - (10.18 + DEFAULT_YT_LEAD_COMP_SEC)
    ) < 0.001
  );

  // Stall ceiling: if YT freezes at 10.0s for 2 full seconds (t=3000ms), clock MUST cap at 10.0 + 0.42s + lead
  const stalled = sampleMediaSyncClock(clock, 3000);
  assert.ok(
    stalled <= 10.42 + DEFAULT_YT_LEAD_COMP_SEC + 0.001,
    `stall ceiling must prevent runaway drift, got ${stalled}`
  );

  // Playback rate 1.25x scales extrapolation proportionally
  clock = seekMediaSyncClock(clock, 20.0, 4000, false, 1.25);
  clock = ingestYoutubeClockSample(clock, 20.0, 4000, 1.25);
  const fastSample = sampleMediaSyncClock(clock, 4200); // 200ms * 1.25 = 0.250s
  assert.ok(
    Math.abs(fastSample - (20.25 + DEFAULT_YT_LEAD_COMP_SEC)) < 0.001,
    `expected 1.25x scaled extrapolation, got ${fastSample}`
  );

  // Micro negative jitter (-50ms behind predicted) must NOT jump highlight backward!
  const beforeJitter = sampleMediaSyncClock(clock, 4200);
  clock = ingestYoutubeClockSample(clock, 20.2, 4200, 1.25);
  const afterJitter = sampleMediaSyncClock(clock, 4200);
  assert.ok(
    afterJitter >= beforeJitter - 0.001,
    `micro negative jitter must not flicker backward (${afterJitter} < ${beforeJitter})`
  );

  // Hard snap on large jump (> 0.22s, e.g. user scrubbed to 35.0s)
  clock = ingestYoutubeClockSample(clock, 35.0, 4500, 1);
  assert.ok(
    Math.abs(
      sampleMediaSyncClock(clock, 4500) - (35.0 + DEFAULT_YT_LEAD_COMP_SEC)
    ) < 0.001
  );

  // Pause freezes exact position without lead offset
  clock = pauseMediaSyncClock(clock, 4600);
  assert.equal(sampleMediaSyncClock(clock, 6000), sampleMediaSyncClock(clock, 4600));
});

test("findActiveWordState & findActiveSegmentAndWord honor real silence pauses without flicker", async () => {
  const sintelMeta = REAL_MEDIA_CATALOG.find((c) => c.id === "rm-movie-sintel");
  assert.ok(sintelMeta, "Sintel full sequence must exist");
  const sintel = await loadRealMediaClip(sintelMeta);

  // Synthetic dramatic silence pause (>2s) verifies silence handling cleanly
  const dramaticSeg = {
    en: "Someone very dear? A kindred spirit? A dragon.",
    startSec: 10.0,
    endSec: 16.5,
    wordTimings: [
      [10.0, 10.5],
      [10.52, 10.9],
      [10.95, 11.4],
      [11.5, 11.65],
      [11.68, 12.2],
      [12.22, 12.75], // "spirit?"
      [15.15, 15.35], // "A" after 2.4s silence
      [15.4, 16.5],
    ] as const,
  };

  // During "spirit", word 5 is active and words 0..4 are passed
  const onSpirit = findActiveWordState(dramaticSeg, 12.48);
  assert.equal(onSpirit.wordIndex, 5);
  assert.equal(onSpirit.passedUntilWordIndex, 4);

  // Mid-silence between "spirit?" and "A": NO word falsely highlighted, words 0..5 stay passed!
  const midSilence = findActiveWordState(dramaticSeg, 13.9);
  assert.equal(midSilence.wordIndex, -1);
  assert.equal(midSilence.passedUntilWordIndex, 5);

  // Exact onset of "A": snaps immediately to word 6!
  const onA = findActiveWordState(dramaticSeg, 15.16);
  assert.equal(onA.wordIndex, 6);
  assert.equal(onA.passedUntilWordIndex, 5);

  // Short consonant gap (<= 140ms) holds previous word smoothly without blinking off
  const shortGapSeg = {
    en: "Hello world.",
    startSec: 1.0,
    endSec: 2.0,
    wordTimings: [
      [1.0, 1.4],
      [1.48, 2.0], // 80ms tiny gap
    ] as const,
  };
  assert.equal(findActiveWordState(shortGapSeg, 1.44).wordIndex, 0);

  // Combined findActiveSegmentAndWord on real hydrated Sintel sequence
  const targetSegIdx = Math.min(5, sintel.segments.length - 1);
  const realSeg = sintel.segments[targetSegIdx];
  assert.ok(realSeg.wordTimings && realSeg.wordTimings.length > 0);
  const midFirstWord = (realSeg.wordTimings[0][0] + realSeg.wordTimings[0][1]) / 2;
  const cursor = findActiveSegmentAndWord(sintel.segments, midFirstWord, true);
  assert.equal(cursor.segmentIndex, targetSegIdx);
  assert.equal(cursor.wordIndex, 0);
});

test("mapSegmentWordIndexToLookupIndex maintains 1-to-1 parity with InteractiveSentence across numeric, hyphenated, and all 59 full sequences", async () => {
  const sampleEn =
    "In 1965, 17-year-old high school student Randy Gardner stayed awake for 264 hours.";
  const rmWords = tokenizeSegmentWords(sampleEn).filter((t) => t.isWord);
  const icWords = analyzeSentenceChunks(sampleEn, null).tokens.filter(
    (t) => t.isWord
  );

  // Pure numeric token "1965" (rm index 1) is not a dictionary word in InteractiveSentence -> null
  assert.equal(rmWords[1].raw, "1965");
  assert.equal(mapSegmentWordIndexToLookupIndex(sampleEn, 1), null);

  // Hyphenated "17-year-old" (rm index 2) maps to "year-old" in InteractiveSentence
  assert.equal(rmWords[2].raw, "17-year-old");
  const mappedYearOld = mapSegmentWordIndexToLookupIndex(sampleEn, 2);
  assert.notEqual(mappedYearOld, null);
  assert.equal(icWords[mappedYearOld!].text, "year-old");

  // Subsequent words ("high", "school", "Gardner", "hours") MUST map to the EXACT same word!
  for (const target of ["high", "school", "Gardner", "stayed", "hours"]) {
    const rmIdx = rmWords.findIndex((w) => w.raw === target);
    assert.ok(rmIdx >= 0, `expected ${target} in rmWords`);
    const mapped = mapSegmentWordIndexToLookupIndex(sampleEn, rmIdx);
    assert.notEqual(mapped, null);
    assert.equal(
      icWords[mapped!].text,
      target,
      `Sözlük Bak highlight for '${target}' must not drift`
    );
  }

  // Verify across ALL 60 full sequences that every alphabetic word maps cleanly to matching InteractiveSentence text
  const allClips = await loadAllRealMediaClips();
  for (const clip of allClips) {
    for (const seg of clip.segments) {
      const words = tokenizeSegmentWords(seg.en).filter((t) => t.isWord);
      const ic = analyzeSentenceChunks(seg.en, null).tokens.filter((t) => t.isWord);
      for (const w of words) {
        if (/^[A-Za-z]+$/.test(w.raw)) {
          const mapped = mapSegmentWordIndexToLookupIndex(seg.en, w.wordIndex);
          assert.notEqual(mapped, null, `${seg.id} word '${w.raw}' must map`);
          const icText = ic[mapped!].text.toLowerCase();
          const wText = w.raw.toLowerCase();
          const isDottedPart = icText.includes(".") && icText.split(".").includes(wText);
          assert.ok(
            icText === wText || isDottedPart,
            `${seg.id} parity mismatch for '${w.raw}' -> '${ic[mapped!].text}'`
          );
        }
      }
    }
  }
});

test("tokenizeSegmentWords preserves accented Unicode words without splitting", () => {
  const pinaTokens = tokenizeSegmentWords("Anyone want a mango Piña Colada?")
    .filter((t) => t.isWord)
    .map((t) => t.raw);
  assert.deepEqual(pinaTokens, ["Anyone", "want", "a", "mango", "Piña", "Colada"]);

  const frereTokens = tokenizeSegmentWords("Au contraire, mon frère.")
    .filter((t) => t.isWord)
    .map((t) => t.raw);
  assert.deepEqual(frereTokens, ["Au", "contraire", "mon", "frère"]);
});

test("filterRealMediaCatalog and countRealMediaByLevel filter by category, CEFR level, status, and Turkish/English search", () => {
  const levels = countRealMediaByLevel(REAL_MEDIA_CATALOG);
  assert.equal(levels.A2 + levels.B1 + levels.B2 + levels.C1, 59);
  assert.ok(levels.A2 >= 8 && levels.B1 >= 12 && levels.B2 >= 18 && levels.C1 >= 5);

  assert.equal(normalizeRealMediaSearchText("İstanbul Çığır"), "istanbul cigir");

  const darkKnightMatches = filterRealMediaCatalog(REAL_MEDIA_CATALOG, {
    query: "Dark Knight",
  });
  assert.ok(darkKnightMatches.length >= 2, "expected Dark Knight sequences");

  const spiderManMatches = filterRealMediaCatalog(REAL_MEDIA_CATALOG, {
    query: "Spider-Man",
  });
  assert.ok(spiderManMatches.length >= 1, "expected Spider-Man sequence");

  const jobsMatches = filterRealMediaCatalog(REAL_MEDIA_CATALOG, {
    query: "Stanford",
  });
  assert.ok(jobsMatches.length >= 1, "expected Stanford speech sequence");

  const sherlockSeries = filterRealMediaCatalog(REAL_MEDIA_CATALOG, {
    category: "series",
    query: "Sherlock",
  });
  assert.ok(sherlockSeries.length >= 1, "expected Sherlock series sequence");

  const a2Animations = filterRealMediaCatalog(REAL_MEDIA_CATALOG, {
    category: "animation",
    level: "A2",
  });
  assert.ok(a2Animations.length >= 5);
  for (const c of a2Animations) {
    assert.equal(c.category, "animation");
    assert.equal(c.level, "A2");
  }

  const progress = createEmptyRealMediaProgress();
  progress.records["rm-mov-01"] = {
    completed: false,
    playCount: 1,
    lastPositionSec: 32,
    bookmarkedSegmentIds: ["rm-mov-01-s001"],
    updatedAt: 1000,
  };
  assert.equal(
    filterRealMediaCatalog(REAL_MEDIA_CATALOG, { status: "listened" }, progress).length,
    1
  );
  assert.equal(
    filterRealMediaCatalog(REAL_MEDIA_CATALOG, { status: "bookmarked" }, progress).length,
    1
  );
  assert.equal(
    filterRealMediaCatalog(REAL_MEDIA_CATALOG, { status: "unlistened" }, progress).length,
    58
  );
});

test("100% of spoken alphabetic words across all 59 full sequences resolve in the offline Turkish dictionary (zero missing lookups)", async () => {
  const bundle = JSON.parse(
    fs.readFileSync("public/data/ingilizce-lexicon.v1.json", "utf8")
  );
  const allClips = await loadAllRealMediaClips();
  const missing: string[] = [];

  for (const clip of allClips) {
    for (const seg of clip.segments) {
      const rmWords = tokenizeSegmentWords(seg.en)
        .filter((t) => t.isWord)
        .map((t) => t.raw);
      const icWords = analyzeSentenceChunks(seg.en, null)
        .tokens.filter((t) => t.isWord)
        .map((t) => t.text);
      for (const raw of [...rmWords, ...icWords]) {
        if (!/[A-Za-z]/.test(raw)) continue;
        if (!lookupEnglishWord(raw, bundle).found && !missing.includes(raw)) {
          missing.push(raw);
        }
      }
    }
  }

  assert.deepEqual(
    missing,
    [],
    `Missing dictionary lookups in real-media clips: ${missing.join(", ")}`
  );
});

test("buildDiscoveryCatalogOrder preserves all 59 unique clips and showcases movie, series, and animation scenes in the opening fold", () => {
  const ordered = buildDiscoveryCatalogOrder(REAL_MEDIA_CATALOG);
  assert.equal(ordered.length, REAL_MEDIA_CATALOG.length);
  assert.equal(new Set(ordered.map((c) => c.id)).size, REAL_MEDIA_CATALOG.length);

  const firstSixCategories = ordered.slice(0, 6).map((c) => c.category);
  assert.deepEqual(firstSixCategories, [
    "movie",
    "series",
    "animation",
    "movie",
    "series",
    "animation",
  ]);
  assert.ok(ordered[0].id.startsWith("rm-mov-"));
  assert.ok(ordered[1].id.startsWith("rm-ser-"));
  assert.ok(ordered[2].id.startsWith("rm-ani-"));
});

test("getYoutubeThumbnailUrl and formatRealMediaCardTitle produce valid thumbnails and non-duplicated titles across all 59 sequences", () => {
  assert.equal(
    getYoutubeThumbnailUrl("Rt_UqUm38BI"),
    "https://i.ytimg.com/vi/Rt_UqUm38BI/mqdefault.jpg"
  );
  assert.equal(
    formatRealMediaCardTitle({
      titleTr: "Ayna Boyutu Yüzleşmesi · Spider-Man: No Way Home",
      sourceName: "Spider-Man: No Way Home",
    }),
    "Ayna Boyutu Yüzleşmesi"
  );
  assert.equal(
    formatRealMediaCardTitle({
      titleTr: "Demokrasi ve Gündelik Hayat · Barack Obama",
      sourceName: "Barack Obama · PBS",
    }),
    "Demokrasi ve Gündelik Hayat"
  );
  assert.equal(
    formatRealMediaCardTitle({
      titleTr: "Sadece Sahne Başlığı",
      sourceName: "The Matrix",
    }),
    "Sadece Sahne Başlığı"
  );

  for (const clip of REAL_MEDIA_CATALOG) {
    const thumb = getYoutubeThumbnailUrl(clip.youtubeId);
    assert.match(thumb, /^https:\/\/i\.ytimg\.com\/vi\/[A-Za-z0-9_-]{11}\/mqdefault\.jpg$/);
    const poster = getYoutubePosterUrl(clip.youtubeId);
    assert.match(poster, /^https:\/\/i\.ytimg\.com\/vi\/[A-Za-z0-9_-]{11}\/hqdefault\.jpg$/);
    const title = formatRealMediaCardTitle(clip);
    assert.ok(title.length >= 4, `clean title too short for ${clip.id}: ${title}`);
  }
});

test("resolveVideoOverlayMode cleanly transitions idle, buffering, playing, paused, and ended across YouTube and offline TTS modes", () => {
  // YouTube initial idle / ready / cold loading -> clean poster-play (zero YouTube UI)
  assert.equal(
    resolveVideoOverlayMode({
      audioSource: "youtube",
      status: "idle",
      hasStartedPlayback: false,
      ttsSpeaking: false,
      ttsEnded: false,
    }),
    "poster-play"
  );
  assert.equal(
    resolveVideoOverlayMode({
      audioSource: "youtube",
      status: "loading",
      hasStartedPlayback: false,
      ttsSpeaking: false,
      ttsEnded: false,
    }),
    "poster-play"
  );
  assert.equal(
    resolveVideoOverlayMode({
      audioSource: "youtube",
      status: "loading",
      hasStartedPlayback: true,
      ttsSpeaking: false,
      ttsEnded: false,
    }),
    "buffering"
  );
  assert.equal(
    resolveVideoOverlayMode({
      audioSource: "youtube",
      status: "buffering",
      hasStartedPlayback: true,
      ttsSpeaking: false,
      ttsEnded: false,
    }),
    "buffering"
  );
  assert.equal(
    resolveVideoOverlayMode({
      audioSource: "youtube",
      status: "playing",
      hasStartedPlayback: true,
      ttsSpeaking: false,
      ttsEnded: false,
    }),
    "playing"
  );
  assert.equal(
    resolveVideoOverlayMode({
      audioSource: "youtube",
      status: "paused",
      hasStartedPlayback: true,
      ttsSpeaking: false,
      ttsEnded: false,
    }),
    "paused"
  );
  assert.equal(
    resolveVideoOverlayMode({
      audioSource: "youtube",
      status: "ended",
      hasStartedPlayback: true,
      ttsSpeaking: false,
      ttsEnded: false,
    }),
    "ended"
  );

  // Offline TTS mode shares the exact same play/pause/ended overlay contract
  assert.equal(
    resolveVideoOverlayMode({
      audioSource: "tts",
      status: "ready",
      hasStartedPlayback: false,
      ttsSpeaking: false,
      ttsEnded: false,
    }),
    "poster-play"
  );
  assert.equal(
    resolveVideoOverlayMode({
      audioSource: "tts",
      status: "ready",
      hasStartedPlayback: true,
      ttsSpeaking: true,
      ttsEnded: false,
    }),
    "playing"
  );
  assert.equal(
    resolveVideoOverlayMode({
      audioSource: "tts",
      status: "ready",
      hasStartedPlayback: true,
      ttsSpeaking: false,
      ttsEnded: false,
    }),
    "paused"
  );
  assert.equal(
    resolveVideoOverlayMode({
      audioSource: "tts",
      status: "ready",
      hasStartedPlayback: true,
      ttsSpeaking: false,
      ttsEnded: true,
    }),
    "ended"
  );
});

test("fullscreen cinema helpers compute safe overscan, short-landscape detection, HUD auto-hide, caption visibility, and millisecond word states", () => {
  // Overscan scales smoothly from minimum 64px on phones up to capped 130px on 4K displays
  assert.equal(computeFullscreenOverscanPx(0), 64);
  assert.equal(computeFullscreenOverscanPx(360), 64);
  assert.equal(computeFullscreenOverscanPx(810), 113);
  assert.equal(computeFullscreenOverscanPx(1440), 130);

  // Phone landscape vs portrait & desktop detection
  assert.equal(isShortLandscapeViewport(844, 390), true);
  assert.equal(isShortLandscapeViewport(667, 375), true);
  assert.equal(isShortLandscapeViewport(390, 844), false);
  assert.equal(isShortLandscapeViewport(768, 1024), false);
  assert.equal(isShortLandscapeViewport(1440, 900), false);
  assert.equal(isShortLandscapeViewport(1024, 500), false);

  // Fullscreen HUD auto-hides only during active playback once idle
  assert.equal(
    resolveFullscreenHudVisible({
      isFullscreen: false,
      overlayMode: "paused",
      hudRevealed: true,
    }),
    false
  );
  assert.equal(
    resolveFullscreenHudVisible({
      isFullscreen: true,
      overlayMode: "playing",
      hudRevealed: false,
    }),
    false
  );
  assert.equal(
    resolveFullscreenHudVisible({
      isFullscreen: true,
      overlayMode: "playing",
      hudRevealed: true,
    }),
    true
  );
  assert.equal(
    resolveFullscreenHudVisible({
      isFullscreen: true,
      overlayMode: "paused",
      hudRevealed: false,
    }),
    true
  );
  assert.equal(
    resolveFullscreenHudVisible({
      isFullscreen: true,
      overlayMode: "ended",
      hudRevealed: false,
    }),
    true
  );

  // Fullscreen YouTube-style English caption shows in all active states except clip end Replay screen
  assert.equal(
    shouldShowFullscreenCaption({
      isFullscreen: false,
      overlayMode: "playing",
      hasText: true,
    }),
    false
  );
  assert.equal(
    shouldShowFullscreenCaption({
      isFullscreen: true,
      overlayMode: "playing",
      hasText: true,
    }),
    true
  );
  assert.equal(
    shouldShowFullscreenCaption({
      isFullscreen: true,
      overlayMode: "paused",
      hasText: true,
    }),
    true
  );
  assert.equal(
    shouldShowFullscreenCaption({
      isFullscreen: true,
      overlayMode: "ended",
      hasText: true,
    }),
    false
  );
  assert.equal(
    shouldShowFullscreenCaption({
      isFullscreen: true,
      overlayMode: "playing",
      hasText: false,
    }),
    false
  );

  // Millisecond word visual state parity (active vs passed vs upcoming, including silence gaps where active === -1)
  assert.equal(resolveSubtitleWordVisualState(3, 3, 2), "active");
  assert.equal(resolveSubtitleWordVisualState(2, 3, 2), "passed");
  assert.equal(resolveSubtitleWordVisualState(4, 3, 2), "upcoming");
  assert.equal(resolveSubtitleWordVisualState(2, -1, 2), "passed");
  assert.equal(resolveSubtitleWordVisualState(3, -1, 2), "upcoming");
});

test("portrait video fullscreen button, Escape arbitration, CC toggle, and fit scaling stay deterministic", () => {
  // Portrait viewport detection
  assert.equal(isPortraitViewport(390, 844), true);
  assert.equal(isPortraitViewport(768, 1024), true);
  assert.equal(isPortraitViewport(667, 375), false);
  assert.equal(isPortraitViewport(844, 390), false);
  assert.equal(isPortraitViewport(1440, 900), false);
  assert.equal(isPortraitViewport(500, 500), false);

  // Portrait on-video fullscreen button appears ONLY in portrait normal mode (never landscape, fullscreen, or ended)
  assert.equal(
    shouldShowPortraitVideoFullscreenButton({
      isFullscreen: false,
      isPortrait: true,
      overlayMode: "poster-play",
    }),
    true
  );
  assert.equal(
    shouldShowPortraitVideoFullscreenButton({
      isFullscreen: false,
      isPortrait: true,
      overlayMode: "playing",
    }),
    true
  );
  assert.equal(
    shouldShowPortraitVideoFullscreenButton({
      isFullscreen: false,
      isPortrait: true,
      overlayMode: "paused",
    }),
    true
  );
  assert.equal(
    shouldShowPortraitVideoFullscreenButton({
      isFullscreen: false,
      isPortrait: true,
      overlayMode: "ended",
    }),
    false
  );
  assert.equal(
    shouldShowPortraitVideoFullscreenButton({
      isFullscreen: false,
      isPortrait: false,
      overlayMode: "playing",
    }),
    false
  );
  assert.equal(
    shouldShowPortraitVideoFullscreenButton({
      isFullscreen: true,
      isPortrait: true,
      overlayMode: "playing",
    }),
    false
  );

  // Opening any fullscreen top-layer panel hides background HUD controls
  assert.equal(
    resolveFullscreenHudVisible({
      isFullscreen: true,
      overlayMode: "paused",
      hudRevealed: true,
      anyOverlayPanelOpen: true,
    }),
    false
  );
  assert.equal(
    resolveFullscreenHudVisible({
      isFullscreen: true,
      overlayMode: "paused",
      hudRevealed: true,
      anyOverlayPanelOpen: false,
    }),
    true
  );

  // Disabling CC hides fullscreen captions immediately even while playing
  assert.equal(
    shouldShowFullscreenCaption({
      isFullscreen: true,
      overlayMode: "playing",
      hasText: true,
      captionsEnabled: false,
    }),
    false
  );
  assert.equal(
    shouldShowFullscreenCaption({
      isFullscreen: true,
      overlayMode: "playing",
      hasText: true,
      captionsEnabled: true,
    }),
    true
  );

  // Layered Escape arbitration: word lookup → transcript → options → exit fullscreen
  assert.equal(
    resolveFullscreenEscapeAction({
      isFullscreen: false,
      fsWordLookupOpen: true,
      fsTranscriptOpen: true,
      fsOptionsOpen: true,
    }),
    "none"
  );
  assert.equal(
    resolveFullscreenEscapeAction({
      isFullscreen: true,
      fsWordLookupOpen: true,
      fsTranscriptOpen: true,
      fsOptionsOpen: true,
    }),
    "close-word-lookup"
  );
  assert.equal(
    resolveFullscreenEscapeAction({
      isFullscreen: true,
      fsWordLookupOpen: false,
      fsTranscriptOpen: true,
      fsOptionsOpen: true,
    }),
    "close-transcript"
  );
  assert.equal(
    resolveFullscreenEscapeAction({
      isFullscreen: true,
      fsWordLookupOpen: false,
      fsTranscriptOpen: false,
      fsOptionsOpen: true,
    }),
    "close-options"
  );
  assert.equal(
    resolveFullscreenEscapeAction({
      isFullscreen: true,
      fsWordLookupOpen: false,
      fsTranscriptOpen: false,
      fsOptionsOpen: false,
    }),
    "exit-fullscreen"
  );

  // Video fit mode scaling (contain = 1, fill adapts landscape aspect ratios safely in [1, 1.38])
  assert.equal(computeFullscreenVideoScale(844, 390, "contain"), 1);
  assert.equal(computeFullscreenVideoScale(390, 844, "fill"), 1);
  assert.equal(computeFullscreenVideoScale(1920, 1080, "fill"), 1);
  const widePhoneScale = computeFullscreenVideoScale(844, 390, "fill");
  assert.ok(
    widePhoneScale > 1.2 && widePhoneScale < 1.25,
    `Expected ~1.217 fill scale on 844x390, got ${widePhoneScale}`
  );
  const desktop1610Scale = computeFullscreenVideoScale(1440, 900, "fill");
  assert.ok(
    desktop1610Scale > 1.1 && desktop1610Scale < 1.13,
    `Expected ~1.111 fill scale on 1440x900, got ${desktop1610Scale}`
  );
  const ultraWideScale = computeFullscreenVideoScale(3440, 1080, "fill");
  assert.equal(ultraWideScale, 1.38);
});

test("findActiveStageCue, resolveSubtitleDisplayState, and resolveFullscreenSpeakerLabel handle speech, cues, silence, and speaker turns cleanly", () => {
  const sampleClip = {
    ...REAL_MEDIA_CATALOG[0],
    segments: [
      {
        id: "t-s1",
        startSec: 1.0,
        endSec: 3.0,
        speaker: "Bruce Wayne",
        en: "They crossed the line.",
        tr: "Çizgiyi aştılar.",
        wordTimings: [
          [1.0, 1.4],
          [1.4, 2.0],
          [2.0, 2.3],
          [2.3, 3.0],
        ] as [number, number][],
      },
      {
        id: "t-s2",
        startSec: 12.0,
        endSec: 14.0,
        speaker: "Alfred",
        en: "You crossed the line first.",
        tr: "Çizgiyi ilk siz aştınız.",
        wordTimings: [
          [12.0, 12.3],
          [12.3, 12.7],
          [12.7, 13.0],
          [13.0, 13.4],
          [13.4, 14.0],
        ] as [number, number][],
      },
      {
        id: "t-s3",
        startSec: 14.4,
        endSec: 16.0,
        speaker: "Alfred",
        en: "You squeezed them.",
        tr: "Onları sıkıştırdınız.",
        wordTimings: [
          [14.4, 14.8],
          [14.8, 15.4],
          [15.4, 16.0],
        ] as [number, number][],
      },
    ],
    cues: [
      {
        id: "t-c1",
        startSec: 5.0,
        endSec: 8.5,
        en: "[Audience laughter]",
        tr: "Stüdyo kahkahaları",
        kind: "reaction" as const,
      },
    ],
  };

  assert.equal(findActiveStageCue(sampleClip.cues, 4.85), null);
  assert.equal(findActiveStageCue(sampleClip.cues, 6.2)?.en, "[Audience laughter]");
  assert.equal(findActiveStageCue(sampleClip.cues, 8.7), null);

  const speech = resolveSubtitleDisplayState(sampleClip.segments, sampleClip.cues, 2.1, true);
  assert.equal(speech.mode, "speech");
  assert.equal(speech.activeCue, null);
  assert.equal(speech.segmentIndex, 0);
  assert.equal(speech.showSpeechInFullscreen, true);

  const cueState = resolveSubtitleDisplayState(sampleClip.segments, sampleClip.cues, 6.2, true);
  assert.equal(cueState.mode, "cue");
  assert.equal(cueState.activeCue?.en, "[Audience laughter]");
  assert.equal(cueState.showSpeechInFullscreen, false);

  const silencePlaying = resolveSubtitleDisplayState(sampleClip.segments, sampleClip.cues, 10.2, true);
  assert.equal(silencePlaying.mode, "silence");
  assert.equal(silencePlaying.activeCue, null);
  assert.equal(silencePlaying.showSpeechInFullscreen, false);

  // SYNC-BUG #4: Paused in genuine long silence (10.2s, 7.2s after seg 0 ended) MUST NOT force stale speech in fullscreen
  const pausedSilence = resolveSubtitleDisplayState(sampleClip.segments, sampleClip.cues, 10.2, false);
  assert.equal(pausedSilence.mode, "silence");
  assert.equal(pausedSilence.showSpeechInFullscreen, false);

  // Paused during an active stage cue shows the cue cleanly without stale speech
  const pausedCue = resolveSubtitleDisplayState(sampleClip.segments, sampleClip.cues, 6.2, false);
  assert.equal(pausedCue.mode, "cue");
  assert.equal(pausedCue.activeCue?.en, "[Audience laughter]");
  assert.equal(pausedCue.showSpeechInFullscreen, false);

  // Paused on or immediately adjacent to speech preserves the spoken line cleanly
  const pausedOnSpeech = resolveSubtitleDisplayState(sampleClip.segments, sampleClip.cues, 2.1, false);
  assert.equal(pausedOnSpeech.mode, "speech");
  assert.equal(pausedOnSpeech.showSpeechInFullscreen, true);

  assert.equal(resolveFullscreenSpeakerLabel(sampleClip.segments, 0), "Bruce Wayne");
  assert.equal(resolveFullscreenSpeakerLabel(sampleClip.segments, 1), "Alfred");
  assert.equal(resolveFullscreenSpeakerLabel(sampleClip.segments, 2), null);
});

test("All 59 curated clips maintain valid cinema cues and broad multi-character speaker attribution", async () => {
  const allClips = await loadAllRealMediaClips();
  let totalCues = 0;
  let clipsWithSpeakers = 0;

  for (const clip of allClips) {
    if (clip.segments.some((s) => Boolean(s.speaker?.trim()))) {
      clipsWithSpeakers += 1;
    }
    if (clip.cues) {
      let prevStart = -1;
      const cueIds = new Set<string>();
      for (const cue of clip.cues) {
        assert.ok(cue.id.trim().length > 0, `${clip.id} cue id must be non-empty`);
        assert.ok(!cueIds.has(cue.id), `${clip.id} duplicate cue id ${cue.id}`);
        cueIds.add(cue.id);
        assert.ok(cue.en.trim().length > 0, `${clip.id} cue en must be non-empty`);
        assert.ok(cue.tr.trim().length > 0, `${clip.id} cue tr must be non-empty`);
        assert.ok(
          Number.isFinite(cue.startSec) && Number.isFinite(cue.endSec) && cue.endSec > cue.startSec,
          `${clip.id} cue invalid timing [${cue.startSec}, ${cue.endSec}]`
        );
        assert.ok(
          cue.startSec >= prevStart - 0.001,
          `${clip.id} cues must be sorted by startSec`
        );
        prevStart = cue.startSec;
        totalCues += 1;
      }
    }
  }

  assert.ok(totalCues >= 120, `Expected >= 120 cinema stage/reaction cues across catalog, got ${totalCues}`);
  assert.ok(clipsWithSpeakers >= 40, `Expected >= 40 clips with speaker attribution, got ${clipsWithSpeakers}`);
});

test("T-42 forensic quality locks: 100% speakers, 0 cue overlaps, 0 PG swears, pause-aware timings, tailPad >= 0.45s, and 100% verbatim keyExpressions", async () => {
  assert.ok(
    REAL_MEDIA_DATA_REVISION.trim().length >= 6,
    "REAL_MEDIA_DATA_REVISION must be non-empty for cache-busting"
  );

  const normalizeText = (s: string) =>
    s
      .toLowerCase()
      .replace(/[’‘]/g, "'")
      .replace(/[“”]/g, '"')
      .replace(/[^a-z0-9'\s-]+/g, " ")
      .replace(/\s+/g, " ")
      .trim();

  const allClips = await loadAllRealMediaClips();
  let clipsWithInternalPause = 0;

  for (const clip of allClips) {
    const lastSeg = clip.segments[clip.segments.length - 1];
    const tailPad = clip.clipEndSec - lastSeg.endSec;
    assert.ok(
      tailPad >= 0.45,
      `${clip.id} tailPad (${tailPad.toFixed(2)}s) must be >= 0.45s to prevent premature clipEnd cutoff`
    );

    // Search preview must not end in the middle of a cut word
    assert.ok(
      (clip.searchPreview ?? "").length >= 40,
      `${clip.id} searchPreview must be meaningful`
    );

    // Every keyExpression must appear verbatim in the clip's transcript
    const fullNorm = normalizeText(clip.segments.map((s) => s.en).join(" "));
    for (const expr of clip.keyExpressions) {
      const exprNorm = normalizeText(expr.en);
      assert.ok(
        fullNorm.includes(exprNorm),
        `${clip.id} keyExpression "${expr.en}" must appear verbatim in transcript`
      );
    }

    let hasPause = false;
    for (const seg of clip.segments) {
      // 100% speaker attribution across all 60 clips
      assert.ok(
        Boolean(seg.speaker && seg.speaker.trim().length >= 2),
        `${seg.id} missing speaker label`
      );

      // Zero PG swear hallucinations in animation clips
      if (clip.category === "animation") {
        assert.equal(
          /\bfuck/i.test(seg.en),
          false,
          `${seg.id} animation clip must not contain swear hallucination: "${seg.en}"`
        );
      }

      // Word duration bounds & pause-aware gaps
      assert.ok(seg.wordTimings && seg.wordTimings.length > 0);
      for (let i = 0; i < seg.wordTimings.length; i += 1) {
        const [ws, we] = seg.wordTimings[i];
        const dur = we - ws;
        assert.ok(
          dur >= 0.039 && dur <= 2.21,
          `${seg.id}[${i}] word duration ${dur.toFixed(3)}s outside [0.04s, 2.20s]`
        );
        if (i > 0 && ws - seg.wordTimings[i - 1][1] >= 0.05) {
          hasPause = true;
        }
      }
    }
    if (hasPause) clipsWithInternalPause += 1;

    // Stage cues: zero ALL-CAPS, zero cue-cue overlap, zero cue-speech overlap (>= 0.09s buffer), zero hallucinated Applause on Moon Knight/Rango/Surf's Up
    const cues = clip.cues ?? [];
    for (let i = 0; i < cues.length; i += 1) {
      const cue = cues[i];
      const inner = cue.en.replace(/^\[|\]$/g, "").trim();
      assert.notEqual(
        inner === inner.toUpperCase() && /[A-Z]{4,}/.test(inner),
        true,
        `${clip.id} cue ${cue.id} must not be ALL-CAPS: "${cue.en}"`
      );
      if (["rm-ser-05", "rm-ani-07", "rm-ani-08"].includes(clip.id)) {
        assert.equal(
          /applause/i.test(cue.en),
          false,
          `${clip.id} must not contain hallucinated applause cue: ${cue.id}`
        );
      }
      if (i > 0) {
        assert.ok(
          cue.startSec >= cues[i - 1].endSec + 0.05,
          `${clip.id} cues ${cues[i - 1].id} and ${cue.id} overlap`
        );
      }
      for (const seg of clip.segments) {
        const overlapsSpeech =
          cue.startSec < seg.endSec + 0.08 && cue.endSec > seg.startSec - 0.08;
        assert.equal(
          overlapsSpeech,
          false,
          `${clip.id} cue ${cue.id} [${cue.startSec}-${cue.endSec}] overlaps speech ${seg.id} [${seg.startSec}-${seg.endSec}]`
        );
      }
    }
  }

  assert.equal(
    clipsWithInternalPause,
    59,
    `All 59 clips must have pause-aware wordTimings, got ${clipsWithInternalPause}/59`
  );
});

test("T-42 engine regressions: dotted abbreviations, post-seek stall ceiling, intro silence guard, and short-segment loop protection", () => {
  // Dotted abbreviations like a.m. / p.m. stay single tokens and align 1:1 with InteractiveSentence
  const amSentence = "The ferry left at 6:30 a.m. and arrived at 8 p.m. sharp.";
  const amWords = tokenizeSegmentWords(amSentence).filter((t) => t.isWord);
  const icWords = analyzeSentenceChunks(amSentence, null).tokens.filter((t) => t.isWord);
  const amIdx = amWords.findIndex((w) => w.raw === "a.m.");
  const pmIdx = amWords.findIndex((w) => w.raw === "p.m.");
  const sharpIdx = amWords.findIndex((w) => w.raw === "sharp");
  assert.ok(amIdx >= 0 && pmIdx >= 0 && sharpIdx >= 0);
  assert.equal(icWords[mapSegmentWordIndexToLookupIndex(amSentence, amIdx)!].text.toLowerCase(), "a.m.");
  assert.equal(icWords[mapSegmentWordIndexToLookupIndex(amSentence, pmIdx)!].text.toLowerCase(), "p.m.");
  assert.equal(icWords[mapSegmentWordIndexToLookupIndex(amSentence, sharpIdx)!].text.toLowerCase(), "sharp");

  // Post-seek stall ceiling prevents clock runaway if YouTube hasn't ticked after seek (BUG #19)
  const soughtClock = seekMediaSyncClock(
    createMediaSyncClock(0, 0, { rate: 1, isPlaying: false }),
    40.0,
    1000,
    true,
    1
  );
  const afterStall = sampleMediaSyncClock(soughtClock, 5000); // 4 full seconds with no YT tick
  assert.ok(
    afterStall <= 40.45 + DEFAULT_YT_LEAD_COMP_SEC,
    `post-seek stalled clock must cap near 40.42s, got ${afterStall}`
  );

  // Intro silence guard: before first segment startSec, findActiveSegmentAndWord anchors segment 0 with wordIndex=-1 even when tracking is active (BUG #18)
  const introSegs = [
    {
      id: "intro-s1",
      startSec: 12.0,
      endSec: 15.0,
      en: "Hello there.",
      tr: "Merhaba.",
      wordTimings: [
        [12.0, 13.5],
        [13.5, 15.0],
      ] as [number, number][],
    },
  ];
  const beforeIntro = findActiveSegmentAndWord(introSegs, 3.0, true);
  assert.equal(beforeIntro.segmentIndex, 0);
  assert.equal(beforeIntro.wordIndex, -1);
  assert.equal(beforeIntro.passedUntilWordIndex, -1);

  // Short-segment locked loop protection: a 0.35s segment must NOT immediately loop at startSec + 0.05s (BUG #20)
  const shortSegs = [{ startSec: 10.0, endSec: 10.35 }];
  assert.equal(
    evaluateLockedSegmentLoop({
      segments: shortSegs,
      lockedSegmentIdx: 0,
      adjustedSec: 10.1,
      syncOffsetSec: 0,
    }),
    null
  );
  assert.equal(
    evaluateLockedSegmentLoop({
      segments: shortSegs,
      lockedSegmentIdx: 0,
      adjustedSec: 10.34,
      syncOffsetSec: 0,
    }),
    10.0
  );
});

test("T-46 forensic engine locks: ad detection, karaoke precision gate, poster backdrop, 0.00s decode stall, loop seek guard, syncOffset persistence, and tightened timing thresholds", () => {
  // SYNC-BUG #1: YouTube pre-roll / mid-roll ad detection
  assert.equal(
    detectYoutubeAdPlayback({
      expectedVideoId: "UF8uR6Z6KLc",
      loadedVideoId: "AD_VIDEO_99",
      livePlayerState: 1,
      reportedDurationSec: 15,
      expectedMinDurationSec: 840,
    }),
    true
  );
  assert.equal(
    detectYoutubeAdPlayback({
      expectedVideoId: "UF8uR6Z6KLc",
      loadedVideoId: "",
      livePlayerState: 1,
      reportedDurationSec: 15,
      expectedMinDurationSec: 200,
    }),
    true
  );
  assert.equal(
    detectYoutubeAdPlayback({
      expectedVideoId: "UF8uR6Z6KLc",
      loadedVideoId: "UF8uR6Z6KLc",
      livePlayerState: 1,
      reportedDurationSec: 15,
      expectedMinDurationSec: 200,
    }),
    true
  );
  assert.equal(
    detectYoutubeAdPlayback({
      expectedVideoId: "UF8uR6Z6KLc",
      loadedVideoId: "UF8uR6Z6KLc",
      livePlayerState: 1,
      reportedDurationSec: 215,
      expectedMinDurationSec: 200,
    }),
    false
  );
  assert.equal(
    detectYoutubeAdPlayback({
      expectedVideoId: "UF8uR6Z6KLc",
      loadedVideoId: "AD_VIDEO_99",
      livePlayerState: -1,
      reportedDurationSec: 15,
      expectedMinDurationSec: 200,
    }),
    false
  );

  // SYNC-BUG #2: Honest karaoke gate disables synthetic word karaoke on segment-timed or stretched clips
  const normalSeg = {
    en: "You crossed the line first.",
    startSec: 10.0,
    endSec: 12.0,
    wordTimings: [
      [10.0, 10.35],
      [10.35, 10.8],
      [10.8, 11.1],
      [11.1, 11.5],
      [11.5, 12.0],
    ] as [number, number][],
  };
  const stretchedSeg = {
    en: "One does not simply walk.",
    startSec: 10.0,
    endSec: 20.0, // 0.5 words/sec -> stretched across silence
    wordTimings: [
      [10.0, 12.0],
      [12.0, 14.0],
      [14.0, 16.0],
      [16.0, 18.0],
      [18.0, 20.0],
    ] as [number, number][],
  };
  assert.equal(
    shouldAllowWordKaraoke({
      clipTimingPrecision: "segment",
      userEnabled: true,
      segment: normalSeg,
    }),
    false
  );
  assert.equal(
    shouldAllowWordKaraoke({
      clipTimingPrecision: "acoustic",
      userEnabled: true,
      segment: stretchedSeg,
    }),
    false
  );
  assert.equal(
    shouldAllowWordKaraoke({
      clipTimingPrecision: "acoustic",
      userEnabled: false,
      segment: normalSeg,
    }),
    false
  );
  assert.equal(
    shouldAllowWordKaraoke({
      clipTimingPrecision: "acoustic",
      userEnabled: true,
      segment: normalSeg,
    }),
    true
  );

  // SYNC-BUG #3: Live paused frame must NEVER be covered by static hqdefault.jpg poster
  assert.equal(
    shouldShowPosterBackdrop({
      overlayMode: "paused",
      hasRenderedVideoFrame: true,
      audioSource: "youtube",
    }),
    false
  );
  assert.equal(
    shouldShowPosterBackdrop({
      overlayMode: "buffering",
      hasRenderedVideoFrame: true,
      audioSource: "youtube",
    }),
    false
  );
  assert.equal(
    shouldShowPosterBackdrop({
      overlayMode: "paused",
      hasRenderedVideoFrame: false,
      audioSource: "youtube",
    }),
    true
  );
  assert.equal(
    shouldShowPosterBackdrop({
      overlayMode: "ended",
      hasRenderedVideoFrame: true,
      audioSource: "youtube",
    }),
    true
  );
  assert.equal(
    shouldShowPosterBackdrop({
      overlayMode: "paused",
      hasRenderedVideoFrame: true,
      audioSource: "tts",
    }),
    true
  );

  // SYNC-BUG #5: Cold 0.00s decode stall must NOT extrapolate +465ms ahead before first non-zero frame
  let coldClock = createMediaSyncClock(0, 1000, { rate: 1, isPlaying: false });
  coldClock = ingestYoutubeClockSample(coldClock, 0, 1000, 1);
  assert.equal(sampleMediaSyncClock(coldClock, 1500), 0);
  coldClock = ingestYoutubeClockSample(coldClock, 0, 1800, 1);
  assert.equal(sampleMediaSyncClock(coldClock, 2200), 0);
  // Once real decoding advances (> 0.02s), smooth extrapolation resumes
  coldClock = ingestYoutubeClockSample(coldClock, 0.25, 2300, 1);
  assert.ok(sampleMediaSyncClock(coldClock, 2400) > 0.34);

  // SYNC-BUG #7 & #12: Short backward loop (< 1.25s) must reject stale pre-seek endSec until YT actually jumps back
  assert.equal(
    shouldAcceptPolledTime({
      rawSec: 11.15, // stale end of 1.15s segment
      clipStartSec: 0,
      clipEndSec: 120,
      nowMs: 1100,
      seekGuardStartedAtMs: 1000,
      seekGuardUntilMs: 2500,
      seekTargetSec: 10.0,
      preSeekRawSec: 11.15,
      isTransitioning: false,
    }),
    false
  );
  assert.equal(
    shouldAcceptPolledTime({
      rawSec: 10.12, // genuinely jumped back near target 10.0s
      clipStartSec: 0,
      clipEndSec: 120,
      nowMs: 1300,
      seekGuardStartedAtMs: 1000,
      seekGuardUntilMs: 2500,
      seekTargetSec: 10.0,
      preSeekRawSec: 11.15,
      isTransitioning: false,
    }),
    true
  );

  // SYNC-BUG #9: Negative syncOffsetSec protects final segment tail from premature clipEnd cutoff & clamps cleanly
  assert.equal(
    hasReachedClipEnd({
      rawSec: 81.26,
      clipStartSec: 27.03,
      clipEndSec: 81.28,
      lastAcceptedSec: 80.5,
      syncOffsetSec: -0.6,
    }),
    false
  );
  assert.equal(
    hasReachedClipEnd({
      rawSec: 81.85,
      clipStartSec: 27.03,
      clipEndSec: 81.28,
      lastAcceptedSec: 81.4,
      syncOffsetSec: -0.6,
    }),
    true
  );
  resetRealMediaProgress();
  const savedOffset = setRealMediaSyncOffset(-0.45);
  assert.equal(savedOffset.syncOffsetSec, -0.45);
  const clampedOffset = setRealMediaSyncOffset(9.99);
  assert.equal(clampedOffset.syncOffsetSec, 1.5);
  const clampedNegOffset = setRealMediaSyncOffset(-9.99);
  assert.equal(clampedNegOffset.syncOffsetSec, -1.5);
  assert.equal(typeof loadRealMediaProgress().syncOffsetSec, "number");

  // SYNC-BUG #13: Tightened -0.08s pre-speech onset and 0.55s inter-segment hold
  const tightSegs = [
    { startSec: 10.0, endSec: 12.0 },
    { startSec: 13.0, endSec: 15.0 }, // 1.0s real gap (> 0.55s)
  ];
  assert.equal(findActiveSegmentIndex(tightSegs, 9.8), -1);
  assert.equal(findActiveSegmentIndex(tightSegs, 9.94), 0);
  const midGap = resolveSubtitleDisplayState(tightSegs, undefined, 12.6, true);
  assert.equal(midGap.mode, "silence");
  assert.equal(midGap.showSpeechInFullscreen, false);
});

test("T-46 catalog integrity locks: 0 OOB cues, 0 catalog metadata mismatches, 0 quantized Cohort B SRTs, and verified Cohort A patches", async () => {
  const allClips = await loadAllRealMediaClips();
  assert.equal(allClips.length, 59);

  for (const clip of allClips) {
    // Timing precision must be explicit and honest
    assert.ok(
      clip.timingPrecision === "segment" || clip.timingPrecision === "acoustic",
      `${clip.id} must declare honest timingPrecision`
    );

    // Zero catalog wordCount drift
    const actualWordCount = clip.segments.reduce(
      (sum, seg) => sum + tokenizeSegmentWords(seg.en).filter((t) => t.isWord).length,
      0
    );
    assert.equal(
      clip.wordCount,
      actualWordCount,
      `${clip.id} catalog wordCount (${clip.wordCount}) must match actual JSON word count (${actualWordCount})`
    );

    // Zero out-of-bounds cues outside [clipStartSec, clipEndSec]
    for (const cue of clip.cues ?? []) {
      assert.ok(
        cue.startSec >= clip.clipStartSec - 0.05 && cue.endSec <= clip.clipEndSec + 0.05,
        `${clip.id} cue ${cue.id} [${cue.startSec}, ${cue.endSec}] is out of clip bounds [${clip.clipStartSec}, ${clip.clipEndSec}]`
      );
    }

    // Zero VAD-less full-second quantized SRTs (Cohort B guard: never >= 80% integer timestamps)
    const intStarts = clip.segments.filter(
      (s) => Math.abs(s.startSec - Math.round(s.startSec)) < 0.005
    ).length;
    const intRatio = intStarts / Math.max(1, clip.segments.length);
    assert.ok(
      intRatio < 0.8,
      `${clip.id} appears full-second quantized (${(intRatio * 100).toFixed(1)}% integer startSec)`
    );
  }

  // Verified Cohort A text & punctuation patches (DATA-BUG #2, #3, #5)
  const jobs = allClips.find((c) => c.id === "rm-talk-jobs")!;
  assert.ok(
    jobs.segments[19].en.endsWith("high school."),
    `rm-talk-jobs#19 must retain 'high school.', got: ${jobs.segments[19].en}`
  );
  const ani22 = allClips.find((c) => c.id === "rm-ani-22")!;
  assert.ok(
    ani22.segments[54].en.endsWith("democracy."),
    `rm-ani-22#54 must retain 'democracy.', got: ${ani22.segments[54].en}`
  );
  const ani09 = allClips.find((c) => c.id === "rm-ani-09")!;
  assert.ok(
    ani09.segments[111].tr.trim().endsWith("?"),
    `rm-ani-09#111 TR must end with '?', got: ${ani09.segments[111].tr}`
  );
});

test("T-47 perfection audit locks: exact 59-file disk parity, zero orphaned JSONs, and ad-transition edge cases", () => {
  // 1) Exact 1-to-1 parity between public/data/real-media/clips/*.json, REAL_MEDIA_CATALOG, and REAL_MEDIA_CLIP_IDS
  const diskIds = fs
    .readdirSync("public/data/real-media/clips")
    .filter((f) => f.endsWith(".json"))
    .map((f) => f.replace(/\.json$/, ""))
    .sort();
  const catalogIds = REAL_MEDIA_CATALOG.map((c) => c.id).sort();
  const metaIds = [...REAL_MEDIA_CLIP_IDS].sort();

  assert.equal(REAL_MEDIA_CLIP_COUNT, 59);
  assert.deepEqual(diskIds, catalogIds, "disk clip JSONs must match REAL_MEDIA_CATALOG 1-to-1 with zero orphans");
  assert.deepEqual(metaIds, catalogIds, "REAL_MEDIA_CLIP_IDS must match REAL_MEDIA_CATALOG 1-to-1");

  // 2) Ad detection handles buffering-to-playing and silent ad-exit transitions cleanly without false positives
  assert.equal(
    detectYoutubeAdPlayback({
      expectedVideoId: "x0lE4bY5w8s",
      loadedVideoId: "AD_VIDEO_ID",
      livePlayerState: 3, // buffering an ad
      reportedDurationSec: 15,
      expectedMinDurationSec: 180,
    }),
    true
  );
  assert.equal(
    detectYoutubeAdPlayback({
      expectedVideoId: "x0lE4bY5w8s",
      loadedVideoId: "x0lE4bY5w8s",
      livePlayerState: 1, // silent transition back to main video in state 1
      reportedDurationSec: 185,
      expectedMinDurationSec: 180,
    }),
    false
  );
  // Short Cohort A clip (min 81s) must never false-trigger ad detection
  assert.equal(
    detectYoutubeAdPlayback({
      expectedVideoId: "shortClipId",
      loadedVideoId: "shortClipId",
      livePlayerState: 1,
      reportedDurationSec: 81,
      expectedMinDurationSec: 81,
    }),
    false
  );
  // Paused/ended states never report ad active
  assert.equal(
    detectYoutubeAdPlayback({
      expectedVideoId: "x0lE4bY5w8s",
      loadedVideoId: "AD_VIDEO_ID",
      livePlayerState: 2,
      reportedDurationSec: 15,
      expectedMinDurationSec: 180,
    }),
    false
  );
});
