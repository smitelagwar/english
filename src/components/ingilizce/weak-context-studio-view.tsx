"use client";

import {
  memo,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  Eye,
  EyeOff,
  Loader2,
  Moon,
  MoreHorizontal,
  Plus,
  RefreshCw,
  Search,
  SlidersHorizontal,
  Square,
  Sun,
  Volume2,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { triggerHaptic } from "@/lib/ingilizce/haptics";
import {
  getNextAlternatingSpeakMode,
  getRateForSpeakMode,
  prefetchSpeech,
  speakText,
  stopSpeech,
  unlockAudioPlayback,
  type SpeakSpeedMode,
} from "@/lib/ingilizce/speech";
import type { ResolvedTheme } from "@/lib/ingilizce/theme";
import {
  LEXICON_TRACKS,
  type CustomWeakWord,
  type EnglishSettings,
  type LexiconBundle,
  type LexiconItem,
  type LexiconTrack,
  type MasteryStatus,
  type ProgressRecord,
} from "@/lib/ingilizce/types";
import {
  WEAK_CONTEXT_CATEGORIES,
  WEAK_CONTEXT_CATEGORY_BY_ID,
  WEAK_CONTEXT_SCENARIOS_BY_CATEGORY,
  WEAK_CONTEXT_THEMES,
  WEAK_CONTEXT_THEME_BY_ID,
  buildWeakContextSession,
  computeWeakTrackSummaries,
  evaluateClozeAttempt,
  getTopicFilterLabelTr,
  getWeakContextCorpusIndex,
  searchTrackWordsForPicker,
  splitMultiClozeSentence,
  type ClozeEvaluationResult,
  type WeakContextCategoryId,
  type WeakContextPassageLength,
  type WeakContextScope,
  type WeakContextSentenceCard,
  type WeakContextSentencesPerWord,
  type WeakContextStudyMode,
  type WeakContextTargetDensity,
  type WeakContextTopicFilter,
} from "@/lib/ingilizce/weak-context-engine";
import {
  loadWeakContextProgress,
  recordWeakContextSentencePracticed,
  recordWeakContextSessionCompleted,
  recordWeakContextWordMastered,
  subscribeWeakContextProgress,
  updateWeakContextPreferences,
  type WeakContextProgressSnapshot,
} from "@/lib/ingilizce/weak-context-storage";
import { cn } from "@/lib/utils";
import { useSentenceSpeechProgress } from "./use-speech-progress";
import { InteractiveSentence } from "./word-lookup-popover";

export interface WeakContextStudioViewProps {
  bundle: LexiconBundle;
  progress: Record<string, ProgressRecord>;
  customWeakWords?: Record<string, CustomWeakWord>;
  settings: EnglishSettings;
  resolvedTheme?: ResolvedTheme;
  isTabActive?: boolean;
  settingsOpen?: boolean;
  initialScope?: WeakContextScope | null;
  scopeSyncKey?: number;
  onMarkWordStatus: (id: string, status: MasteryStatus) => void;
  onToggleTheme?: () => void;
  onBackToHome?: () => void;
  onOpenSettings: () => void;
}

const numberFmt = new Intl.NumberFormat("tr-TR");

function getTrackShortLabel(scope: WeakContextScope): string {
  return scope === "ALL" ? "Tümü" : scope;
}

function getPassageLengthShortLabel(length: WeakContextPassageLength): string {
  switch (length) {
    case "1-2":
      return "1–2 cümle";
    case "3-4":
      return "3–4 cümle";
    case "5-6":
      return "5–6 cümle";
    case "1-4":
      return "1–4 cümle";
    case "mix":
    default:
      return "1–6 cümle";
  }
}

function getTopicShortLabel(filter: WeakContextTopicFilter): string {
  return getTopicFilterLabelTr(filter);
}

export const WeakContextStudioView = memo(function WeakContextStudioView({
  bundle,
  progress,
  customWeakWords,
  settings,
  resolvedTheme = "dark",
  isTabActive = true,
  settingsOpen = false,
  initialScope = null,
  scopeSyncKey = 0,
  onMarkWordStatus,
  onToggleTheme,
  onBackToHome,
  onOpenSettings,
}: WeakContextStudioViewProps) {
  const [prefs, setPrefs] = useState<WeakContextProgressSnapshot>(() =>
    loadWeakContextProgress()
  );
  const [indexReady, setIndexReady] = useState(false);

  const trackSummaries = useMemo(
    () => computeWeakTrackSummaries(bundle, progress, customWeakWords),
    [bundle, customWeakWords, progress]
  );

  const [scope, setScope] = useState<WeakContextScope>(() => {
    if (initialScope) return initialScope;
    const saved = loadWeakContextProgress().lastScope;
    return saved === "ALL" ? "ALL" : saved;
  });

  const prevSyncKeyRef = useRef<number>(scopeSyncKey);
  useEffect(() => {
    if (scopeSyncKey !== prevSyncKeyRef.current) {
      prevSyncKeyRef.current = scopeSyncKey;
      if (initialScope) {
        setScope(initialScope);
        updateWeakContextPreferences({ lastScope: initialScope });
      }
      setPickerOpen(false);
      setSessionSnapshotProgress(progress);
      setSessionGeneration((g) => g + 1);
      setCardIndex(0);
      setSessionCompleted(false);
    }
  }, [initialScope, progress, scopeSyncKey]);

  useEffect(() => {
    return subscribeWeakContextProgress(() => {
      setPrefs(loadWeakContextProgress());
    });
  }, []);

  // 34.048 cümlelik korpus ters indeksini ilk kare çizildikten hemen sonra kur
  useEffect(() => {
    let cancelled = false;
    const timer = window.setTimeout(() => {
      if (cancelled) return;
      getWeakContextCorpusIndex(bundle);
      if (!cancelled) setIndexReady(true);
    }, 16);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [bundle]);

  const [sessionSeed, setSessionSeed] = useState(1);
  const [cardIndex, setCardIndex] = useState(0);
  const [revealedTr, setRevealedTr] = useState(false);
  const [connectorsOpen, setConnectorsOpen] = useState(false);
  const [clozeInputs, setClozeInputs] = useState<string[]>([]);
  const [clozeHintShown, setClozeHintShown] = useState(false);
  const [clozeResults, setClozeResults] = useState<ClozeEvaluationResult[] | null>(
    null
  );
  const [sessionCompleted, setSessionCompleted] = useState(false);
  const [sessionMasteredIds, setSessionMasteredIds] = useState<string[]>([]);
  const [optionsOpen, setOptionsOpen] = useState(false);
  const [scenarioQuery, setScenarioQuery] = useState("");
  const [optionCategoryTab, setOptionCategoryTab] = useState<
    "ALL" | WeakContextCategoryId
  >("ALL");
  const [pickerOpen, setPickerOpen] = useState(
    () => trackSummaries.totalWeak === 0
  );
  const [pickerTrack, setPickerTrack] = useState<LexiconTrack>(() =>
    scope !== "ALL"
      ? scope
      : trackSummaries.recommendedScope !== "ALL"
        ? trackSummaries.recommendedScope
        : "B2"
  );
  const [pickerQuery, setPickerQuery] = useState("");

  useEffect(() => {
    if (!optionsOpen) return;
    setScenarioQuery("");
    if (prefs.topicFilter.startsWith("cat:")) {
      const catId = prefs.topicFilter.slice(4) as WeakContextCategoryId;
      if (catId in WEAK_CONTEXT_CATEGORY_BY_ID) {
        setOptionCategoryTab(catId);
        return;
      }
    } else if (prefs.topicFilter !== "auto") {
      const theme = WEAK_CONTEXT_THEME_BY_ID[prefs.topicFilter];
      if (theme) {
        setOptionCategoryTab(theme.categoryId);
        return;
      }
    }
    setOptionCategoryTab("ALL");
  }, [optionsOpen, prefs.topicFilter]);

  const filteredOptionScenarios = useMemo(() => {
    const q = scenarioQuery.trim().toLocaleLowerCase("tr-TR");
    const basePool =
      optionCategoryTab === "ALL" || q.length > 0
        ? WEAK_CONTEXT_THEMES
        : WEAK_CONTEXT_SCENARIOS_BY_CATEGORY[optionCategoryTab] ??
          WEAK_CONTEXT_THEMES;
    if (!q) return basePool;
    return basePool.filter((theme) => {
      const cat = WEAK_CONTEXT_CATEGORY_BY_ID[theme.categoryId];
      const hay =
        `${theme.titleTr} ${theme.titleEn} ${theme.shortLabelTr} ${cat?.titleTr ?? ""} ${theme.keywords.join(" ")}`.toLocaleLowerCase(
          "tr-TR"
        );
      return hay.includes(q);
    });
  }, [optionCategoryTab, scenarioQuery]);

  // Ses oynatma durumu (ardışık cümle oynatma + bir sonraki cümleyi önceden hazırlama)
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [playingSentenceIdx, setPlayingSentenceIdx] = useState<number | null>(
    null
  );
  const [speakMode, setSpeakMode] = useState<SpeakSpeedMode>("normal");
  const lastSpeakKeyRef = useRef<string | null>(null);
  const speakModeRef = useRef<SpeakSpeedMode>("normal");
  const playbackTokenRef = useRef(0);

  const stopPassagePlayback = useCallback(() => {
    playbackTokenRef.current += 1;
    stopSpeech();
    setIsSpeaking(false);
    setPlayingSentenceIdx(null);
  }, []);

  useEffect(() => {
    if (!isTabActive || settingsOpen) {
      stopPassagePlayback();
    }
  }, [isTabActive, settingsOpen, stopPassagePlayback]);

  useEffect(() => {
    return () => {
      playbackTokenRef.current += 1;
      stopSpeech();
    };
  }, []);

  const [sessionSnapshotProgress, setSessionSnapshotProgress] = useState(progress);
  const [sessionGeneration, setSessionGeneration] = useState(0);

  const weakCountInScope = useMemo(() => {
    if (scope === "ALL") return trackSummaries.totalWeak;
    return (
      trackSummaries.tracks.find((t) => t.scope === scope)?.weakCount ?? 0
    );
  }, [scope, trackSummaries]);

  const snapshotWeakCountInScope = useMemo(() => {
    const snapSummary = computeWeakTrackSummaries(
      bundle,
      sessionSnapshotProgress,
      customWeakWords
    );
    if (scope === "ALL") return snapSummary.totalWeak;
    return snapSummary.tracks.find((t) => t.scope === scope)?.weakCount ?? 0;
  }, [bundle, customWeakWords, scope, sessionSnapshotProgress]);

  useEffect(() => {
    if (!pickerOpen && snapshotWeakCountInScope === 0 && weakCountInScope > 0) {
      setSessionSnapshotProgress(progress);
      setSessionGeneration((g) => g + 1);
      setCardIndex(0);
      setSessionCompleted(false);
    }
  }, [pickerOpen, progress, snapshotWeakCountInScope, weakCountInScope]);

  const session = useMemo(() => {
    if (!indexReady) return null;
    void sessionGeneration;
    return buildWeakContextSession(
      bundle,
      sessionSnapshotProgress,
      {
        scope,
        passageLength: prefs.passageLength,
        topicFilter: prefs.topicFilter,
        targetDensity: prefs.targetDensity,
        allowComposedSentences: prefs.allowComposedSentences,
        sentencesPerWord: prefs.sentencesPerWord,
        orderMode: prefs.orderMode,
        preferConnectors: prefs.preferConnectors,
        maxWords: 18,
        seed: sessionSeed,
      },
      customWeakWords
    );
  }, [
    bundle,
    customWeakWords,
    indexReady,
    prefs.allowComposedSentences,
    prefs.orderMode,
    prefs.passageLength,
    prefs.preferConnectors,
    prefs.sentencesPerWord,
    prefs.targetDensity,
    prefs.topicFilter,
    scope,
    sessionGeneration,
    sessionSeed,
    sessionSnapshotProgress,
  ]);

  const cards = session?.cards ?? [];
  const safeCardIdx =
    cards.length > 0 ? Math.min(cardIndex, cards.length - 1) : 0;
  const activeCard: WeakContextSentenceCard | null =
    !sessionCompleted && cards.length > 0 ? cards[safeCardIdx] : null;

  const activeSpokenSentence =
    activeCard && playingSentenceIdx !== null
      ? activeCard.sentences[playingSentenceIdx] ?? null
      : null;

  const activeTrackingId =
    activeCard && playingSentenceIdx !== null
      ? `weak-context-${activeCard.id}-s${playingSentenceIdx}`
      : "weak-context-idle";

  const speechProgress = useSentenceSpeechProgress({
    trackingId: activeTrackingId,
    text: activeSpokenSentence?.en ?? "",
    enabled: isSpeaking && Boolean(activeSpokenSentence),
  });

  const resetCardInteractionState = useCallback(() => {
    stopPassagePlayback();
    setRevealedTr(false);
    setConnectorsOpen(false);
    setClozeInputs([]);
    setClozeHintShown(false);
    setClozeResults(null);
  }, [stopPassagePlayback]);

  const rebuildSession = useCallback(
    (nextScope?: WeakContextScope, bumpSeed = false) => {
      resetCardInteractionState();
      if (nextScope !== undefined) {
        setScope(nextScope);
        updateWeakContextPreferences({ lastScope: nextScope });
      }
      setSessionSnapshotProgress(progress);
      setSessionGeneration((g) => g + 1);
      if (bumpSeed) {
        setSessionSeed((s) => s + 1);
      }
      setCardIndex(0);
      setSessionCompleted(false);
      setSessionMasteredIds([]);
    },
    [progress, resetCardInteractionState]
  );

  const handleSelectScope = useCallback(
    (nextScope: WeakContextScope) => {
      triggerHaptic("tap", settings.haptics);
      if (nextScope !== "ALL") {
        setPickerTrack(nextScope);
      }
      rebuildSession(nextScope, false);
    },
    [rebuildSession, settings.haptics]
  );

  const speakPassageFromIndex = useCallback(
    (
      card: WeakContextSentenceCard,
      startIdx: number,
      mode: SpeakSpeedMode,
      singleOnly: boolean
    ) => {
      const token = playbackTokenRef.current + 1;
      playbackTokenRef.current = token;
      const rate = getRateForSpeakMode(mode);
      setIsSpeaking(true);

      const playStep = (idx: number) => {
        if (playbackTokenRef.current !== token) return;
        const sent = card.sentences[idx];
        if (!sent) {
          setIsSpeaking(false);
          setPlayingSentenceIdx(null);
          return;
        }
        setPlayingSentenceIdx(idx);

        if (!singleOnly) {
          const nextSent = card.sentences[idx + 1];
          if (nextSent) {
            prefetchSpeech(nextSent.en, "en-US", undefined, rate);
          }
        }

        void speakText(sent.en, {
          accent: "en-US",
          rate,
          engine: settings.ttsEngine,
          voice: settings.ttsVoice,
          trackingId: `weak-context-${card.id}-s${idx}`,
          onEnd: () => {
            if (playbackTokenRef.current !== token) return;
            if (!singleOnly && idx + 1 < card.sentences.length) {
              playStep(idx + 1);
            } else {
              setIsSpeaking(false);
              setPlayingSentenceIdx(null);
            }
          },
          onCancel: () => {
            if (playbackTokenRef.current !== token) return;
            setIsSpeaking(false);
            setPlayingSentenceIdx(null);
          },
        });
      };

      playStep(startIdx);
    },
    [settings.ttsEngine, settings.ttsVoice]
  );

  const handleSpeakSentence = useCallback(() => {
    if (!activeCard) return;
    unlockAudioPlayback();
    triggerHaptic("tap", settings.haptics);

    if (isSpeaking) {
      stopPassagePlayback();
      return;
    }

    const prevMode =
      lastSpeakKeyRef.current === activeCard.id ? speakModeRef.current : null;
    const nextMode = getNextAlternatingSpeakMode(prevMode);
    lastSpeakKeyRef.current = activeCard.id;
    speakModeRef.current = nextMode;
    setSpeakMode(nextMode);

    speakPassageFromIndex(activeCard, 0, nextMode, false);
  }, [
    activeCard,
    isSpeaking,
    settings.haptics,
    speakPassageFromIndex,
    stopPassagePlayback,
  ]);

  const handleSpeakSingleSentence = useCallback(
    (sentIdx: number) => {
      if (!activeCard) return;
      unlockAudioPlayback();
      triggerHaptic("tap", settings.haptics);

      if (isSpeaking && playingSentenceIdx === sentIdx) {
        stopPassagePlayback();
        return;
      }

      const key = `${activeCard.id}#s${sentIdx}`;
      const prevMode =
        lastSpeakKeyRef.current === key ? speakModeRef.current : null;
      const nextMode = getNextAlternatingSpeakMode(prevMode);
      lastSpeakKeyRef.current = key;
      speakModeRef.current = nextMode;
      setSpeakMode(nextMode);

      speakPassageFromIndex(activeCard, sentIdx, nextMode, true);
    },
    [
      activeCard,
      isSpeaking,
      playingSentenceIdx,
      settings.haptics,
      speakPassageFromIndex,
      stopPassagePlayback,
    ]
  );

  const handleSpeakTargetWord = useCallback(
    (word: string) => {
      unlockAudioPlayback();
      triggerHaptic("tap", settings.haptics);
      stopPassagePlayback();
      void speakText(word, {
        accent: "en-US",
        rate: settings.rate,
        engine: settings.ttsEngine,
        voice: settings.ttsVoice,
      });
    },
    [
      settings.haptics,
      settings.rate,
      settings.ttsEngine,
      settings.ttsVoice,
      stopPassagePlayback,
    ]
  );

  const handleNextCard = useCallback(() => {
    if (!activeCard) return;
    triggerHaptic("tap", settings.haptics);
    recordWeakContextSentencePracticed();
    resetCardInteractionState();

    if (safeCardIdx + 1 >= cards.length) {
      recordWeakContextSessionCompleted();
      setSessionCompleted(true);
    } else {
      setCardIndex(safeCardIdx + 1);
    }
  }, [
    activeCard,
    cards.length,
    resetCardInteractionState,
    safeCardIdx,
    settings.haptics,
  ]);

  const handlePrevCard = useCallback(() => {
    if (safeCardIdx <= 0) return;
    triggerHaptic("tap", settings.haptics);
    resetCardInteractionState();
    setCardIndex(safeCardIdx - 1);
  }, [resetCardInteractionState, safeCardIdx, settings.haptics]);

  const handleToggleWordMastered = useCallback(
    (item: LexiconItem) => {
      const alreadyMastered = progress[item.id]?.status === "biliyorum";
      triggerHaptic("success", settings.haptics);

      if (alreadyMastered) {
        onMarkWordStatus(item.id, "bilmiyorum");
        setSessionMasteredIds((prev) => prev.filter((id) => id !== item.id));
        toast(`"${item.w}" tekrar Bilmediklerim listesine alındı.`);
        return;
      }

      onMarkWordStatus(item.id, "biliyorum");
      recordWeakContextWordMastered();
      setSessionMasteredIds((prev) =>
        prev.includes(item.id) ? prev : [...prev, item.id]
      );
      toast.success(`"${item.w}" Biliyorum olarak işaretlendi.`, {
        description: "Bundan sonraki cümleler kalan bilmediklerine odaklanır.",
      });
    },
    [onMarkWordStatus, progress, settings.haptics]
  );

  const handleMarkAllCardTargetsMastered = useCallback(() => {
    if (!activeCard) return;
    const targets = activeCard.targets;
    const allMastered = targets.every(
      (t) => progress[t.item.id]?.status === "biliyorum"
    );
    triggerHaptic("success", settings.haptics);

    if (allMastered) {
      for (const t of targets) {
        onMarkWordStatus(t.item.id, "bilmiyorum");
      }
      const idSet = new Set(targets.map((t) => t.item.id));
      setSessionMasteredIds((prev) => prev.filter((id) => !idSet.has(id)));
      toast(
        targets.length === 1
          ? `"${targets[0].item.w}" tekrar Bilmediklerim listesine alındı.`
          : `${targets.length} kelime tekrar Bilmediklerim listesine alındı.`
      );
      return;
    }

    let newlyMastered = 0;
    const addedIds: string[] = [];
    for (const t of targets) {
      if (progress[t.item.id]?.status !== "biliyorum") {
        onMarkWordStatus(t.item.id, "biliyorum");
        recordWeakContextWordMastered();
        newlyMastered += 1;
        addedIds.push(t.item.id);
      }
    }
    if (addedIds.length > 0) {
      setSessionMasteredIds((prev) => {
        const next = new Set(prev);
        for (const id of addedIds) next.add(id);
        return Array.from(next);
      });
    }
    toast.success(
      targets.length === 1
        ? `"${targets[0].item.w}" Biliyorum olarak işaretlendi.`
        : `${newlyMastered} kelime Biliyorum olarak işaretlendi.`
    );
  }, [activeCard, onMarkWordStatus, progress, settings.haptics]);

  const multiClozeSegments = useMemo(() => {
    if (!activeCard || prefs.studyMode !== "cloze") return null;
    const segs = splitMultiClozeSentence(activeCard.en, activeCard.targets);
    const hasBlank = segs.some((s) => s.kind === "blank");
    return hasBlank ? segs : null;
  }, [activeCard, prefs.studyMode]);

  const clozeBlanks = useMemo(() => {
    if (!multiClozeSegments) return [];
    return multiClozeSegments.filter(
      (s): s is Extract<typeof s, { kind: "blank" }> => s.kind === "blank"
    );
  }, [multiClozeSegments]);

  const handleSubmitMultiCloze = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      if (!activeCard || clozeBlanks.length === 0) return;
      triggerHaptic("tap", settings.haptics);
      const evals = clozeBlanks.map((b, idx) =>
        evaluateClozeAttempt(
          clozeInputs[idx] ?? "",
          b.target.matchedSurface,
          b.target.item.w
        )
      );
      setClozeResults(evals);
      setRevealedTr(true);
    },
    [activeCard, clozeBlanks, clozeInputs, settings.haptics]
  );

  const handleRevealMultiCloze = useCallback(() => {
    if (!activeCard || clozeBlanks.length === 0) return;
    triggerHaptic("tap", settings.haptics);
    setClozeInputs(clozeBlanks.map((b) => b.target.matchedSurface));
    setClozeResults(
      clozeBlanks.map((b) => ({
        verdict: "miss",
        expectedSurface: b.target.matchedSurface,
        baseWord: b.target.item.w,
        feedbackTr: `Hedef kullanım: "${b.target.matchedSurface}" (${b.target.item.tr})`,
      }))
    );
    setRevealedTr(true);
  }, [activeCard, clozeBlanks, settings.haptics]);

  const handleUpdatePref = useCallback(
    (
      patch: Partial<{
        passageLength: WeakContextPassageLength;
        topicFilter: WeakContextTopicFilter;
        targetDensity: WeakContextTargetDensity;
        allowComposedSentences: boolean;
        sentencesPerWord: WeakContextSentencesPerWord;
        studyMode: WeakContextStudyMode;
        preferConnectors: boolean;
      }>
    ) => {
      triggerHaptic("tap", settings.haptics);
      const next = updateWeakContextPreferences(patch);
      setPrefs(next);

      const onlyMode =
        Object.keys(patch).length === 1 && patch.studyMode !== undefined;
      if (onlyMode) {
        setClozeInputs([]);
        setClozeResults(null);
        setClozeHintShown(false);
        if (patch.studyMode === "cloze") {
          setRevealedTr(false);
        }
      } else {
        resetCardInteractionState();
        setSessionSnapshotProgress(progress);
        setSessionGeneration((g) => g + 1);
        setCardIndex(0);
        setSessionCompleted(false);
      }
    },
    [progress, resetCardInteractionState, settings.haptics]
  );

  // Masaüstü klavye kısayolları
  useEffect(() => {
    if (!isTabActive || settingsOpen || optionsOpen || pickerOpen || !activeCard) {
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.key === "ArrowRight") {
        e.preventDefault();
        handleNextCard();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        handlePrevCard();
      } else if (e.key === " " && prefs.studyMode === "read") {
        e.preventDefault();
        setRevealedTr((prev) => !prev);
      } else if (e.key.toLowerCase() === "r") {
        e.preventDefault();
        handleSpeakSentence();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [
    activeCard,
    handleNextCard,
    handlePrevCard,
    handleSpeakSentence,
    isTabActive,
    optionsOpen,
    pickerOpen,
    prefs.studyMode,
    settingsOpen,
  ]);

  const pickerItems = useMemo(() => {
    if (!pickerOpen && weakCountInScope > 0) return [];
    return searchTrackWordsForPicker(
      bundle,
      pickerTrack,
      pickerQuery,
      progress,
      40
    );
  }, [bundle, pickerOpen, pickerQuery, pickerTrack, progress, weakCountInScope]);

  const showQuickPicker = pickerOpen || (indexReady && cards.length === 0);

  const allCurrentTargetsMastered = activeCard
    ? activeCard.targets.every(
        (t) => progress[t.item.id]?.status === "biliyorum"
      )
    : false;

  const activeTargetWordsList = useMemo(
    () => (activeCard ? activeCard.targets.map((t) => t.item.w) : []),
    [activeCard]
  );

  const progressRatio =
    cards.length > 0
      ? Math.min(
          1,
          (sessionCompleted ? cards.length : safeCardIdx + 1) / cards.length
        )
      : 0;

  const visibleScopeButtons = useMemo(() => {
    const list: Array<{ scope: WeakContextScope; label: string; count: number }> = [
      { scope: "ALL", label: "Tümü", count: trackSummaries.totalWeak },
    ];
    for (const t of trackSummaries.tracks) {
      if (t.weakCount > 0 || t.scope === scope) {
        list.push({ scope: t.scope, label: t.label, count: t.weakCount });
      }
    }
    return list;
  }, [scope, trackSummaries]);

  const clozeCorrectCount = useMemo(() => {
    if (!clozeResults) return 0;
    return clozeResults.filter(
      (r) => r.verdict === "exact" || r.verdict === "lemma-match"
    ).length;
  }, [clozeResults]);

  const pickerTrackWeakCount =
    trackSummaries.tracks.find((x) => x.scope === pickerTrack)?.weakCount ?? 0;

  return (
    <div
      data-testid="weak-context-studio"
      className="mx-auto flex w-full max-w-[780px] flex-col gap-4 pb-8"
    >
      {/* Odaklı Tek Satırlı Üst Başlık: ← Geri · Başlık · Kelime Seç · ⋯ */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          {onBackToHome ? (
            <button
              type="button"
              data-testid="weak-context-back-btn"
              onClick={() => {
                stopSpeech();
                onBackToHome();
              }}
              aria-label="Anasayfaya dön"
              className="glass-control inline-flex h-10 w-10 min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-full text-foreground/85 transition-[transform,color] duration-150 hover:text-foreground active:scale-[0.94] focus-visible:outline-2 focus-visible:outline-ring"
            >
              <ArrowLeft className="h-[18px] w-[18px]" aria-hidden="true" />
            </button>
          ) : null}

          <div className="min-w-0">
            <h2 className="truncate text-[18px] font-semibold tracking-[-0.02em] text-foreground sm:text-[20px]">
              Bağlam Yazıları
            </h2>
            <p className="truncate text-[12px] text-muted-foreground">
              <span>{getPassageLengthShortLabel(prefs.passageLength)}</span>
              <span>
                {" · "}
                {getTopicShortLabel(prefs.topicFilter)}
              </span>
              {trackSummaries.totalWeak > 0 && prefs.topicFilter === "auto" ? (
                <span className="hidden font-mono tabular-nums sm:inline">
                  {" · "}
                  {numberFmt.format(trackSummaries.totalWeak)} kelime
                </span>
              ) : null}
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            data-testid="weak-context-picker-toggle-btn"
            onClick={() => {
              triggerHaptic("tap", settings.haptics);
              if (pickerOpen) {
                setPickerOpen(false);
                rebuildSession(scope, false);
              } else {
                setPickerTrack(
                  scope !== "ALL"
                    ? scope
                    : trackSummaries.recommendedScope !== "ALL"
                      ? trackSummaries.recommendedScope
                      : "B2"
                );
                setPickerOpen(true);
              }
            }}
            className={cn(
              "inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border px-3 text-[12.5px] font-medium whitespace-nowrap transition-colors touch-manipulation focus-visible:outline-2 focus-visible:outline-ring",
              pickerOpen
                ? "border-border bg-secondary text-foreground hover:bg-secondary/80"
                : "border-border/80 bg-card text-foreground/85 hover:bg-secondary"
            )}
          >
            {pickerOpen ? (
              <>
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Çalışmaya Dön</span>
              </>
            ) : (
              <>
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Kelime Seç</span>
                <span className="sm:hidden">Seç</span>
              </>
            )}
          </button>

          <button
            type="button"
            data-testid="weak-context-options-btn"
            onClick={() => {
              triggerHaptic("tap", settings.haptics);
              setOptionsOpen(true);
            }}
            aria-label="Bağlam cümleleri seçenekleri"
            className="glass-control inline-flex h-10 w-10 min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-full text-foreground/85 transition-[transform,color] duration-150 hover:text-foreground active:scale-[0.94] focus-visible:outline-2 focus-visible:outline-ring"
          >
            <MoreHorizontal className="h-[18px] w-[18px]" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Kapsam Filtre Şeridi */}
      {!showQuickPicker && visibleScopeButtons.length > 1 ? (
        <div
          role="tablist"
          aria-label="Seviye kapsamı"
          className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-0.5"
        >
          {visibleScopeButtons.map((btn) => {
            const active = btn.scope === scope;
            return (
              <button
                key={btn.scope}
                type="button"
                role="tab"
                aria-selected={active}
                data-testid={`weak-context-scope-${btn.scope}`}
                onClick={() => handleSelectScope(btn.scope)}
                className={cn(
                  "inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-xl border px-3 text-[12.5px] font-medium whitespace-nowrap transition-colors touch-manipulation focus-visible:outline-2 focus-visible:outline-ring",
                  active
                    ? "border-foreground/20 bg-foreground text-background"
                    : "border-border/75 bg-card text-muted-foreground hover:text-foreground"
                )}
              >
                <span>{btn.label}</span>
                <span
                  className={cn(
                    "font-mono text-[11px] tabular-nums",
                    active ? "opacity-80" : "opacity-65"
                  )}
                >
                  {btn.count}
                </span>
              </button>
            );
          })}
        </div>
      ) : null}

      {/* Yükleniyor Durumu */}
      {!indexReady ? (
        <div
          aria-busy="true"
          className="glass-card flex min-h-[280px] flex-col items-center justify-center gap-3 rounded-3xl p-8 text-center"
        >
          <Loader2
            className="h-6 w-6 animate-spin text-muted-foreground"
            aria-hidden="true"
          />
          <p className="text-[13.5px] text-muted-foreground">
            Çoklu bağlam cümlesi motoru hazırlanıyor…
          </p>
        </div>
      ) : showQuickPicker ? (
        /* Hızlı Kelime Seçici */
        <section
          data-testid="weak-context-picker"
          aria-label="Bilmediklerim ve bildiklerim kelime seçici"
          className="glass-card flex flex-col gap-4 rounded-3xl p-4 sm:p-6"
        >
          <div className="space-y-1">
            <h3 className="text-[16px] font-semibold tracking-[-0.015em] text-foreground">
              {trackSummaries.totalWeak === 0
                ? "En az 2 bilmediğin kelime seç"
                : `${pickerTrack} kelime havuzunu düzenle`}
            </h3>
            <p className="text-[13px] leading-relaxed text-muted-foreground">
              Bilmediklerini{" "}
              <span className="font-medium text-rose-700 dark:text-rose-400">
                Bilmiyorum
              </span>
              , bildiklerini{" "}
              <span className="font-medium text-teal-700 dark:text-teal-400">
                Biliyorum
              </span>{" "}
              olarak işaretle; sistem seçtiğin kelimeleri 108 gerçek hayat
              senaryosunda (haberler, Uber, banka, kafe, mülakat, gezi…) 1–6
              cümlelik doğal yazılarda bir araya getirsin.
            </p>
          </div>

          {/* Seviye Seçimi */}
          <div
            role="tablist"
            aria-label="Kelime seçici seviyesi"
            className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-0.5"
          >
            {LEXICON_TRACKS.map((tr) => {
              const active = pickerTrack === tr;
              const sum = trackSummaries.tracks.find((x) => x.scope === tr);
              return (
                <button
                  key={tr}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  data-testid={`weak-picker-track-${tr}`}
                  onClick={() => {
                    triggerHaptic("tap", settings.haptics);
                    setPickerTrack(tr);
                  }}
                  className={cn(
                    "inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-xl border px-3 font-mono text-[12px] font-medium whitespace-nowrap transition-colors touch-manipulation focus-visible:outline-2 focus-visible:outline-ring",
                    active
                      ? "border-foreground/20 bg-foreground text-background"
                      : "border-border/75 bg-background/70 text-muted-foreground hover:text-foreground"
                  )}
                >
                  <span>{tr}</span>
                  {sum && sum.weakCount > 0 ? (
                    <span
                      className={cn(
                        "tabular-nums",
                        active
                          ? "text-rose-300 dark:text-rose-700"
                          : "text-rose-700 dark:text-rose-400"
                      )}
                    >
                      {sum.weakCount}
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>

          {/* Arama */}
          <div className="relative">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <input
              type="text"
              role="searchbox"
              data-testid="weak-picker-search"
              value={pickerQuery}
              onChange={(e) => setPickerQuery(e.target.value)}
              placeholder={`${pickerTrack} içinde İngilizce veya Türkçe ara…`}
              className="min-h-[44px] w-full rounded-xl border border-border/80 bg-background py-2 pr-10 pl-10 text-[14px] text-foreground placeholder:text-muted-foreground/75 focus:border-foreground/35 focus:outline-none"
            />
            {pickerQuery ? (
              <button
                type="button"
                onClick={() => setPickerQuery("")}
                aria-label="Aramayı temizle"
                className="absolute top-1/2 right-2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-muted-foreground hover:text-foreground"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            ) : null}
          </div>

          {/* Kelime Satırları */}
          <div className="max-h-[340px] divide-y divide-border/65 overflow-y-auto overscroll-contain rounded-2xl border border-border/75 bg-background/50">
            {pickerItems.length === 0 ? (
              <div className="p-6 text-center text-[13px] text-muted-foreground">
                Eşleşen kelime bulunamadı.
              </div>
            ) : (
              pickerItems.map((it) => {
                const st = progress[it.id]?.status ?? "none";
                const isWeak = st === "bilmiyorum";
                const isKnown = st === "biliyorum";
                return (
                  <div
                    key={it.id}
                    data-testid={`weak-picker-row-${it.id}`}
                    className="flex items-center justify-between gap-3 px-3.5 py-2.5"
                  >
                    <div className="min-w-0">
                      <div className="flex items-baseline gap-2">
                        <span className="truncate text-[14.5px] font-semibold text-foreground">
                          {it.w}
                        </span>
                        {it.p ? (
                          <span className="shrink-0 text-[11px] text-muted-foreground">
                            {it.p}
                          </span>
                        ) : null}
                      </div>
                      <p className="truncate text-[12.5px] text-muted-foreground">
                        {it.tr}
                      </p>
                    </div>

                    <div className="flex shrink-0 items-center gap-1.5">
                      <button
                        type="button"
                        data-testid={`weak-picker-mark-weak-${it.id}`}
                        aria-pressed={isWeak}
                        onClick={() => {
                          triggerHaptic("tap", settings.haptics);
                          onMarkWordStatus(
                            it.id,
                            isWeak ? "none" : "bilmiyorum"
                          );
                        }}
                        className={cn(
                          "min-h-[36px] rounded-lg border px-2.5 text-[12px] font-medium whitespace-nowrap transition-colors touch-manipulation focus-visible:outline-2 focus-visible:outline-ring",
                          isWeak
                            ? "border-rose-600/50 bg-rose-500/14 font-semibold text-rose-700 dark:border-rose-400/50 dark:bg-rose-400/16 dark:text-rose-300"
                            : "border-border/80 bg-card text-muted-foreground hover:border-rose-500/40 hover:text-rose-700 dark:hover:text-rose-400"
                        )}
                      >
                        {isWeak ? "Bilmiyorum ✓" : "Bilmiyorum"}
                      </button>

                      <button
                        type="button"
                        data-testid={`weak-picker-mark-known-${it.id}`}
                        aria-pressed={isKnown}
                        onClick={() => {
                          triggerHaptic("tap", settings.haptics);
                          onMarkWordStatus(
                            it.id,
                            isKnown ? "none" : "biliyorum"
                          );
                        }}
                        className={cn(
                          "min-h-[36px] rounded-lg border px-2.5 text-[12px] font-medium whitespace-nowrap transition-colors touch-manipulation focus-visible:outline-2 focus-visible:outline-ring",
                          isKnown
                            ? "border-teal-600/50 bg-teal-500/14 font-semibold text-teal-800 dark:border-teal-400/50 dark:bg-teal-400/16 dark:text-teal-300"
                            : "border-border/80 bg-card text-muted-foreground hover:border-teal-500/40 hover:text-teal-700 dark:hover:text-teal-400"
                        )}
                      >
                        {isKnown ? "Biliyorum ✓" : "Biliyorum"}
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* En az 2 kelime ipucu */}
          {trackSummaries.totalWeak === 1 ? (
            <p className="text-[12.5px] text-amber-700 dark:text-amber-400">
              Şu an 1 bilmediğin kelime seçili. En az 1 kelime daha işaretlersen
              her cümlede 2–5 bilmediğin kelime birlikte üretilir.
            </p>
          ) : null}

          {/* Alt Eylem Satırı */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="text-[12.5px] text-muted-foreground">
              <span className="font-mono font-semibold text-foreground tabular-nums">
                {numberFmt.format(pickerTrackWeakCount)}
              </span>{" "}
              {pickerTrack} bilmediğin{" "}
              <span aria-hidden="true">·</span>{" "}
              <span className="font-mono font-semibold text-foreground tabular-nums">
                {numberFmt.format(trackSummaries.totalKnown)}
              </span>{" "}
              bildiğin kelime
            </div>

            <button
              type="button"
              data-testid="weak-context-start-btn"
              disabled={trackSummaries.totalWeak === 0}
              onClick={() => {
                triggerHaptic("success", settings.haptics);
                const nextScope: WeakContextScope =
                  pickerTrackWeakCount > 0 ? pickerTrack : "ALL";
                setPickerOpen(false);
                rebuildSession(nextScope, false);
              }}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-primary px-5 text-[13.5px] font-semibold whitespace-nowrap text-primary-foreground transition-opacity hover:opacity-92 disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-ring"
            >
              <span>
                {pickerTrackWeakCount > 0
                  ? `${pickerTrack} Cümlelerini Başlat`
                  : "Oturumu Başlat"}
              </span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </section>
      ) : sessionCompleted ? (
        /* Oturum Tamamlandı Özeti */
        <section
          data-testid="weak-context-summary"
          className="glass-card flex flex-col gap-5 rounded-3xl p-6 sm:p-8"
        >
          <div className="space-y-1.5">
            <div className="font-mono text-[12px] font-medium text-teal-700 dark:text-teal-400">
              Oturum tamamlandı · {getTrackShortLabel(scope)}
            </div>
            <h3 className="text-[22px] font-semibold tracking-[-0.02em] text-foreground">
              {cards.length} konulu bağlam yazısını bitirdin
            </h3>
            <p className="text-[13.5px] leading-relaxed text-muted-foreground">
              Bilmediğin kelimeleri farklı konular ve 1–6 cümlelik akışlar
              içinde birlikte okudun. Yeni konu ve kombinasyonlarla taze bir tur
              başlatabilirsin.
            </p>
          </div>

          <div className="grid grid-cols-3 divide-x divide-border/75 border-y border-border/70 py-4">
            <div className="pr-3">
              <div className="font-mono text-[20px] font-semibold text-foreground tabular-nums">
                {session?.stats.avgSentencesPerCard ?? 0}
              </div>
              <div className="mt-0.5 text-[12px] text-muted-foreground">
                Ort. cümle / yazı
              </div>
            </div>
            <div className="px-3">
              <div className="font-mono text-[20px] font-semibold text-foreground tabular-nums">
                {session?.stats.avgUnknownsPerCard ?? 0}
              </div>
              <div className="mt-0.5 text-[12px] text-muted-foreground">
                Ort. bilinmeyen
              </div>
            </div>
            <div className="pl-3">
              <div className="font-mono text-[20px] font-semibold text-teal-700 tabular-nums dark:text-teal-400">
                {sessionMasteredIds.length}
              </div>
              <div className="mt-0.5 text-[12px] text-muted-foreground">
                Öğrenildi
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              data-testid="weak-context-restart-btn"
              onClick={() => {
                triggerHaptic("tap", settings.haptics);
                rebuildSession(scope, true);
              }}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-primary px-5 text-[13.5px] font-semibold whitespace-nowrap text-primary-foreground transition-opacity hover:opacity-92 focus-visible:outline-2 focus-visible:outline-ring"
            >
              <RefreshCw className="h-4 w-4" aria-hidden="true" />
              <span>Yeni Yazılar Üret</span>
            </button>

            <button
              type="button"
              onClick={() => {
                triggerHaptic("tap", settings.haptics);
                setPickerOpen(true);
              }}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-border/80 bg-card px-4 text-[13.5px] font-medium whitespace-nowrap text-foreground hover:bg-secondary focus-visible:outline-2 focus-visible:outline-ring"
            >
              <span>Kelime Havuzunu Düzenle</span>
            </button>
          </div>
        </section>
      ) : activeCard ? (
        /* Aktif Konulu Çok Cümleli (1–6) Bağlam Yazısı Kartı — Sakin Editoryal Okuma */
        <article
          data-testid="weak-context-active-card"
          data-unknown-count={activeCard.unknownCount}
          data-sentence-count={activeCard.sentenceCount}
          data-topic-id={activeCard.topicId}
          data-category-id={activeCard.categoryId}
          className="glass-card flex flex-col gap-5 rounded-3xl px-5 py-6 sm:px-9 sm:py-8"
        >
          {/* Minimalist İlerleme Çizgisi, Sessiz Üst Meta & Editoryal Başlık */}
          <div className="space-y-4">
            <div
              aria-hidden="true"
              className="h-[2px] w-full overflow-hidden rounded-full bg-foreground/[0.08]"
            >
              <div
                style={{ transform: `scaleX(${Math.max(0.03, progressRatio)})` }}
                className="h-full w-full origin-left rounded-full bg-foreground/75 transition-transform duration-300"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-[12px] text-muted-foreground">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="font-mono font-semibold text-foreground tabular-nums">
                  {activeCard.sourceTrack}
                </span>
                <span aria-hidden="true" className="opacity-50">
                  ·
                </span>
                <span
                  data-testid="weak-context-counter"
                  className="font-mono tabular-nums"
                >
                  {safeCardIdx + 1} / {cards.length}
                </span>
                <span aria-hidden="true" className="opacity-50">
                  ·
                </span>
                <span
                  data-testid="weak-context-category-label"
                  className="text-foreground/75"
                >
                  {activeCard.categoryTitleTr}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <span
                  data-testid="weak-context-sentence-count"
                  className="font-mono tabular-nums"
                >
                  {activeCard.sentenceCount} cümle
                </span>
                <span aria-hidden="true" className="opacity-50">
                  ·
                </span>
                <span
                  data-testid="weak-context-unknown-count-label"
                  className="inline-flex items-center gap-1.5 font-mono font-medium text-amber-800 tabular-nums dark:text-amber-300"
                >
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-amber-500 dark:bg-amber-400"
                  />
                  {activeCard.unknownCount} bilinmeyen
                </span>
              </div>
            </div>

            {/* Editoryal Senaryo Başlığı */}
            <header className="space-y-1 border-b border-border/55 pb-4">
              <h3
                data-testid="weak-context-topic-title"
                className="text-[18.5px] font-semibold leading-[1.3] tracking-[-0.02em] text-foreground sm:text-[20.5px]"
              >
                {activeCard.topicTitleTr}
              </h3>
              {activeCard.topicTitleEn &&
              activeCard.topicTitleEn !== activeCard.topicTitleTr ? (
                <p className="text-[13px] font-normal text-muted-foreground/85">
                  {activeCard.topicTitleEn}
                </p>
              ) : null}
            </header>
          </div>

          {/* Ana Okuma Sahnesi: Kitap Sakinliğinde Nötr Metin + Sadece Bilinmeyen Kelimeler Renkli */}
          <div className="py-1 sm:py-2">
            {prefs.studyMode === "cloze" &&
            multiClozeSegments &&
            !clozeResults ? (
              <div className="space-y-5">
                <p
                  data-testid="weak-context-cloze-sentence"
                  className={cn(
                    "font-normal tracking-[-0.008em] text-foreground/92",
                    activeCard.sentenceCount >= 5
                      ? "text-[17px] leading-[1.8] sm:text-[18.5px]"
                      : activeCard.sentenceCount >= 2
                        ? "text-[17.5px] leading-[1.8] sm:text-[19px]"
                        : "text-[19px] leading-[1.72] sm:text-[21.5px]"
                  )}
                >
                  {multiClozeSegments.map((seg, segIdx) =>
                    seg.kind === "text" ? (
                      <span key={`t-${segIdx}`}>{seg.text}</span>
                    ) : (
                      <span
                        key={`b-${seg.blankIndex}`}
                        className="mx-1 inline-flex items-baseline gap-1 rounded-[5px] border-b-2 border-amber-600/80 bg-amber-500/[0.12] px-1.5 font-mono text-[15.5px] font-medium text-amber-950 dark:border-amber-400/80 dark:bg-amber-400/[0.14] dark:text-amber-200"
                      >
                        <span className="text-[11px] font-bold opacity-70">
                          {seg.blankIndex + 1}
                        </span>
                        <span>
                          {clozeInputs[seg.blankIndex]?.trim()
                            ? clozeInputs[seg.blankIndex].trim()
                            : clozeHintShown
                              ? `${seg.target.matchedSurface.slice(0, 2)}${"_".repeat(
                                  Math.max(
                                    2,
                                    seg.target.matchedSurface.length - 2
                                  )
                                )}`
                              : "______"}
                        </span>
                      </span>
                    )
                  )}
                </p>

                <form
                  onSubmit={handleSubmitMultiCloze}
                  className="space-y-3"
                >
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {clozeBlanks.map((blank) => (
                      <label
                        key={blank.blankIndex}
                        className="flex flex-col gap-1"
                      >
                        <span className="flex items-baseline gap-1.5 text-[12px] text-muted-foreground">
                          <span className="font-mono font-semibold text-amber-800 dark:text-amber-300">
                            {blank.blankIndex + 1}.
                          </span>
                          <span className="truncate font-medium text-foreground/90">
                            {blank.target.item.tr}
                          </span>
                        </span>
                        <input
                          type="text"
                          data-testid={`weak-context-cloze-input-${blank.blankIndex}`}
                          value={clozeInputs[blank.blankIndex] ?? ""}
                          onChange={(e) => {
                            const val = e.target.value;
                            setClozeInputs((prev) => {
                              const next = prev.slice();
                              next[blank.blankIndex] = val;
                              return next;
                            });
                          }}
                          placeholder={`${blank.blankIndex + 1}. kelimeyi yaz…`}
                          autoComplete="off"
                          autoCapitalize="none"
                          spellCheck={false}
                          className="min-h-[42px] w-full rounded-xl border border-border/80 bg-background px-3 text-[14.5px] text-foreground placeholder:text-muted-foreground/65 focus:border-foreground/50 focus:outline-none"
                        />
                      </label>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <button
                      type="submit"
                      data-testid="weak-context-cloze-submit"
                      className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-primary px-4 text-[13.5px] font-semibold whitespace-nowrap text-primary-foreground hover:opacity-92"
                    >
                      Hepsini Kontrol Et ({clozeBlanks.length})
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        triggerHaptic("tap", settings.haptics);
                        if (!clozeHintShown) {
                          setClozeHintShown(true);
                        } else {
                          handleRevealMultiCloze();
                        }
                      }}
                      className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-border/80 bg-card px-3.5 text-[13px] font-medium whitespace-nowrap text-muted-foreground hover:text-foreground"
                    >
                      {clozeHintShown ? "Cevapları Gör" : "Harf İpucu"}
                    </button>
                  </div>
                </form>
              </div>
            ) : (
              <div className="space-y-4">
                <div
                  data-testid="weak-context-sentence"
                  className={cn(
                    "font-normal tracking-[-0.008em] text-foreground/92",
                    activeCard.sentenceCount >= 5
                      ? "space-y-3 text-[17px] leading-[1.82] sm:text-[18.5px]"
                      : activeCard.sentenceCount >= 2
                        ? "space-y-3 text-[17.5px] leading-[1.82] sm:text-[19px]"
                        : "text-[19.5px] leading-[1.72] sm:text-[22px]"
                  )}
                >
                  {activeCard.sentences.length <= 1 ? (
                    <InteractiveSentence
                      sentence={activeCard.en}
                      turkishSentence={revealedTr ? activeCard.tr : undefined}
                      targetWord={
                        activeCard.targets.length === 1
                          ? activeCard.targetItem.w
                          : undefined
                      }
                      targetWords={activeTargetWordsList}
                      contextItem={
                        activeCard.targets.length === 1
                          ? activeCard.targetItem
                          : undefined
                      }
                      accent="en-US"
                      rate={settings.rate}
                      scopeKey={`${activeCard.id}-s0`}
                      readingMode={settings.sentenceReadingMode}
                      onlyColorTargets
                      activeWordIndex={
                        isSpeaking && playingSentenceIdx === 0
                          ? speechProgress.activeWordIndex
                          : null
                      }
                      readingSpeedMode={speechProgress.speedMode}
                    />
                  ) : (
                    activeCard.sentences.map((sent, sIdx) => {
                      const isThisPlaying =
                        isSpeaking && playingSentenceIdx === sIdx;
                      const paragraphBreak =
                        activeCard.sentences.length >= 5 && sIdx === 3;
                      return (
                        <div
                          key={`${activeCard.id}-s${sIdx}`}
                          data-testid={`weak-context-passage-sentence-${sIdx}`}
                          className={cn(
                            "group/sent flex items-start gap-1.5 rounded-xl px-2 py-1.5 -mx-2 transition-colors sm:gap-2.5 sm:px-2.5 sm:-mx-2.5",
                            paragraphBreak && "mt-5",
                            isThisPlaying &&
                              "bg-foreground/[0.04] dark:bg-foreground/[0.06]"
                          )}
                        >
                          <div className="min-w-0 flex-1">
                            <InteractiveSentence
                              sentence={sent.en}
                              turkishSentence={revealedTr ? sent.tr : undefined}
                              targetWords={activeTargetWordsList}
                              accent="en-US"
                              rate={settings.rate}
                              scopeKey={`${activeCard.id}-s${sIdx}`}
                              readingMode={settings.sentenceReadingMode}
                              onlyColorTargets
                              activeWordIndex={
                                isThisPlaying
                                  ? speechProgress.activeWordIndex
                                  : null
                              }
                              readingSpeedMode={speechProgress.speedMode}
                            />
                          </div>
                          <button
                            type="button"
                            onClick={() => handleSpeakSingleSentence(sIdx)}
                            aria-label={`${sIdx + 1}. cümleyi dinle`}
                            className={cn(
                              "mt-1 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg transition-[opacity,background-color,color] duration-150 touch-manipulation focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-ring",
                              isThisPlaying
                                ? "bg-foreground text-background opacity-100"
                                : "text-muted-foreground opacity-45 hover:bg-foreground/[0.07] hover:text-foreground sm:opacity-0 sm:group-hover/sent:opacity-100"
                            )}
                          >
                            {isThisPlaying ? (
                              <Square
                                className="h-2.5 w-2.5 fill-current"
                                aria-hidden="true"
                              />
                            ) : (
                              <Volume2
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                              />
                            )}
                          </button>
                        </div>
                      );
                    })
                  )}
                </div>

                {clozeResults ? (
                  <div
                    data-testid="weak-context-cloze-feedback"
                    className={cn(
                      "space-y-1.5 rounded-2xl border px-4 py-3 text-[13px]",
                      clozeCorrectCount === clozeResults.length
                        ? "border-emerald-600/30 bg-emerald-500/[0.06] text-emerald-900 dark:border-emerald-400/30 dark:text-emerald-200"
                        : clozeCorrectCount > 0
                          ? "border-amber-600/30 bg-amber-500/[0.06] text-amber-900 dark:border-amber-400/30 dark:text-amber-200"
                          : "border-rose-600/30 bg-rose-500/[0.06] text-rose-900 dark:border-rose-400/30 dark:text-rose-200"
                    )}
                  >
                    <div className="font-semibold">
                      {clozeCorrectCount} / {clozeResults.length} doğru
                    </div>
                    <div className="space-y-0.5 text-[12.5px] opacity-90">
                      {clozeResults.map((res, rIdx) => (
                        <div key={rIdx}>
                          <span className="font-mono font-semibold">
                            {rIdx + 1}.
                          </span>{" "}
                          {res.feedbackTr}
                        </div>
                      ))}
                    </div>
                  </div>
                ) : null}
              </div>
            )}
          </div>

          {/* Aşamalı Yardım Şeridi: Çeviri & Anlamlar + Açılır Bağlaç Notları */}
          <div className="space-y-3.5 border-t border-border/55 pt-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  data-testid="weak-context-reveal-btn"
                  aria-expanded={revealedTr}
                  onClick={() => {
                    triggerHaptic("tap", settings.haptics);
                    setRevealedTr((prev) => !prev);
                  }}
                  className={cn(
                    "inline-flex min-h-[40px] items-center gap-2 rounded-xl px-3.5 text-[13px] font-medium transition-colors touch-manipulation focus-visible:outline-2 focus-visible:outline-ring",
                    revealedTr
                      ? "bg-foreground/[0.07] text-foreground dark:bg-foreground/[0.1]"
                      : "bg-foreground/[0.04] text-foreground/85 hover:bg-foreground/[0.08] hover:text-foreground dark:bg-foreground/[0.06] dark:hover:bg-foreground/[0.11]"
                  )}
                >
                  {revealedTr ? (
                    <EyeOff
                      className="h-3.5 w-3.5 text-muted-foreground"
                      aria-hidden="true"
                    />
                  ) : (
                    <Eye
                      className="h-3.5 w-3.5 text-muted-foreground"
                      aria-hidden="true"
                    />
                  )}
                  <span>
                    {revealedTr
                      ? "Türkçeyi gizle"
                      : `Türkçeyi & anlamları gör (${activeCard.unknownCount})`}
                  </span>
                </button>

                {activeCard.connectors.length > 0 ? (
                  <button
                    type="button"
                    data-testid="weak-context-connector-toggle"
                    aria-expanded={connectorsOpen}
                    onClick={() => {
                      triggerHaptic("tap", settings.haptics);
                      setConnectorsOpen((prev) => !prev);
                    }}
                    className={cn(
                      "inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-3 text-[13px] font-medium transition-colors touch-manipulation focus-visible:outline-2 focus-visible:outline-ring",
                      connectorsOpen
                        ? "bg-foreground/[0.07] text-foreground dark:bg-foreground/[0.1]"
                        : "text-muted-foreground hover:bg-foreground/[0.05] hover:text-foreground"
                    )}
                  >
                    <span>
                      Bağlaç notları ({Math.min(3, activeCard.connectors.length)})
                    </span>
                    <ChevronDown
                      className={cn(
                        "h-3.5 w-3.5 transition-transform duration-200",
                        connectorsOpen && "rotate-180"
                      )}
                      aria-hidden="true"
                    />
                  </button>
                ) : null}
              </div>

              <span className="hidden text-[12px] text-muted-foreground/70 sm:inline">
                Anlamı için herhangi bir kelimeye dokun
              </span>
            </div>

            {/* Açılır Bağlaç Notları (Varsayılan Kapalı — Metni Boğmaz) */}
            {connectorsOpen && activeCard.connectors.length > 0 ? (
              <div
                data-testid="weak-context-connector-bar"
                className="divide-y divide-border/50 rounded-2xl bg-foreground/[0.025] px-4 py-1 text-[13px] leading-relaxed dark:bg-foreground/[0.04]"
              >
                {activeCard.connectors.slice(0, 3).map((conn) => (
                  <div key={conn.id} className="space-y-0.5 py-2.5">
                    <div className="flex flex-wrap items-baseline gap-1.5">
                      <span className="font-mono text-[13px] font-semibold text-foreground">
                        {conn.label}
                      </span>
                      <span className="text-[12.5px] text-foreground/75">
                        — {conn.meaningTr}
                      </span>
                      <span
                        aria-hidden="true"
                        className="text-muted-foreground/45"
                      >
                        ·
                      </span>
                      <span className="text-[11.5px] text-muted-foreground">
                        {conn.categoryTr}
                      </span>
                    </div>
                    <p className="text-[12.5px] text-muted-foreground">
                      {conn.tipTr}
                    </p>
                  </div>
                ))}
              </div>
            ) : null}

            {/* Türkçe Çeviri & Bilinmeyen Kelimeler Sözlük Şeridi */}
            {revealedTr ? (
              <div
                data-testid="weak-context-translation-panel"
                className="space-y-3.5 pt-0.5"
              >
                {activeCard.sentences.length >= 5 ? (
                  <div className="space-y-2.5 text-[14.5px] leading-[1.72] text-foreground/82 sm:text-[15px]">
                    <p>
                      {activeCard.sentences
                        .slice(0, 3)
                        .map((s) => s.tr)
                        .join(" ")}
                    </p>
                    <p>
                      {activeCard.sentences
                        .slice(3)
                        .map((s) => s.tr)
                        .join(" ")}
                    </p>
                  </div>
                ) : (
                  <p className="text-[14.5px] leading-[1.72] text-foreground/82 sm:text-[15px]">
                    {activeCard.tr}
                  </p>
                )}

                {/* Bu Yazıdaki Bilinmeyen Hedef Kelimeler */}
                <div className="divide-y divide-border/50 rounded-2xl bg-foreground/[0.025] dark:bg-foreground/[0.04]">
                  {activeCard.targets.map((t) => {
                    const isMastered =
                      progress[t.item.id]?.status === "biliyorum";
                    return (
                      <div
                        key={t.item.id}
                        data-testid={`weak-context-target-row-${t.item.id}`}
                        className="flex items-center justify-between gap-3 px-4 py-2.5"
                      >
                        <div className="flex min-w-0 items-start gap-2.5">
                          <button
                            type="button"
                            onClick={() => handleSpeakTargetWord(t.item.w)}
                            aria-label={`${t.item.w} kelimesini dinle`}
                            className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-foreground/[0.07] hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
                          >
                            <Volume2
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                          </button>

                          <div className="min-w-0">
                            <div className="flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5 text-[13.5px]">
                              <span className="font-semibold text-amber-900 dark:text-amber-200">
                                {t.item.w}
                              </span>
                              {t.matchedSurface.toLowerCase() !==
                              t.item.w.toLowerCase() ? (
                                <span className="font-mono text-[11.5px] text-muted-foreground">
                                  ({t.matchedSurface})
                                </span>
                              ) : null}
                              {t.item.p ? (
                                <span className="text-[11px] text-muted-foreground/80">
                                  {t.item.p}
                                </span>
                              ) : null}
                            </div>
                            <p className="text-[12.5px] leading-snug text-muted-foreground">
                              {t.item.tr}
                            </p>
                          </div>
                        </div>

                        <button
                          type="button"
                          data-testid={`weak-context-master-word-${t.item.id}`}
                          aria-pressed={isMastered}
                          onClick={() => handleToggleWordMastered(t.item)}
                          className={cn(
                            "inline-flex min-h-[36px] shrink-0 items-center gap-1 rounded-xl px-3 text-[12px] font-medium whitespace-nowrap transition-colors touch-manipulation focus-visible:outline-2 focus-visible:outline-ring",
                            isMastered
                              ? "bg-foreground text-background"
                              : "border border-border/75 bg-card text-foreground/85 hover:bg-secondary hover:text-foreground"
                          )}
                        >
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{isMastered ? "Öğrenildi" : "Öğrendim"}</span>
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : null}
          </div>

          {/* Alt Eylem Çubuğu: Dinle · Hepsini Öğrendim · Önceki/Sonraki */}
          <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-border/55 pt-4">
            <div className="flex items-center gap-2">
              <button
                type="button"
                data-testid="weak-context-speak-btn"
                onClick={handleSpeakSentence}
                className={cn(
                  "inline-flex min-h-[44px] items-center gap-2 rounded-xl border px-3.5 text-[13px] font-medium whitespace-nowrap transition-colors touch-manipulation focus-visible:outline-2 focus-visible:outline-ring",
                  isSpeaking
                    ? "border-foreground bg-foreground text-background"
                    : "border-border/80 bg-card text-foreground hover:bg-secondary"
                )}
              >
                {isSpeaking ? (
                  <Square
                    className="h-3 w-3 fill-current"
                    aria-hidden="true"
                  />
                ) : (
                  <Volume2 className="h-4 w-4" aria-hidden="true" />
                )}
                <span>
                  {isSpeaking
                    ? "Durdur"
                    : speakMode === "slow" &&
                        lastSpeakKeyRef.current === activeCard.id
                      ? "Yavaş Dinle"
                      : "Dinle"}
                </span>
              </button>

              <button
                type="button"
                data-testid="weak-context-master-btn"
                aria-pressed={allCurrentTargetsMastered}
                onClick={handleMarkAllCardTargetsMastered}
                className={cn(
                  "inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border px-3.5 text-[13px] font-medium whitespace-nowrap transition-colors touch-manipulation focus-visible:outline-2 focus-visible:outline-ring",
                  allCurrentTargetsMastered
                    ? "border-foreground/20 bg-foreground/[0.07] text-foreground dark:bg-foreground/[0.11]"
                    : "border-border/80 bg-card text-foreground/85 hover:bg-secondary hover:text-foreground"
                )}
              >
                <Check className="h-4 w-4" aria-hidden="true" />
                <span>
                  {allCurrentTargetsMastered
                    ? "Öğrenildi"
                    : activeCard.unknownCount > 1
                      ? "Hepsini Öğrendim"
                      : "Öğrendim"}
                </span>
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                data-testid="weak-context-prev-btn"
                disabled={safeCardIdx <= 0}
                onClick={handlePrevCard}
                aria-label="Önceki yazı"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border/80 bg-card text-foreground/80 transition-colors hover:bg-secondary disabled:opacity-35 focus-visible:outline-2 focus-visible:outline-ring"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                data-testid="weak-context-next-btn"
                onClick={handleNextCard}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-primary px-4 text-[13.5px] font-semibold whitespace-nowrap text-primary-foreground transition-opacity hover:opacity-92 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-ring"
              >
                <span>
                  {safeCardIdx + 1 >= cards.length ? "Bitir" : "Sonraki"}
                </span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </article>
      ) : null}

      {/* ⋯ Seçenekler Çekmecesi (100% opak, 0 backdrop-blur, document.body portal) */}
      {optionsOpen && typeof document !== "undefined"
        ? createPortal(
            <div
              role="dialog"
              aria-modal="true"
              aria-label="Bağlam cümleleri seçenekleri"
              data-testid="weak-context-options-sheet"
              className="fixed inset-0 z-50 flex items-end justify-center bg-black/55 p-0 sm:items-center sm:p-4"
              onClick={() => setOptionsOpen(false)}
            >
              <div
                className="max-h-[86dvh] w-full max-w-[490px] overflow-y-auto overscroll-contain rounded-t-3xl border border-border bg-card p-5 text-foreground shadow-xl sm:rounded-3xl"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="mb-4 flex items-center justify-between gap-3">
                  <h3 className="text-[16px] font-semibold tracking-[-0.015em]">
                    Yazı & Oturum Seçenekleri
                  </h3>
                  <button
                    type="button"
                    data-testid="weak-context-options-close"
                    onClick={() => setOptionsOpen(false)}
                    aria-label="Seçenekleri kapat"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground hover:bg-secondary hover:text-foreground"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                <div className="space-y-4">
                  {/* Yazı Uzunluğu (1–6 Karışık | 1–4 | 1–2 | 3–4 | 5–6 cümle) */}
                  <div className="space-y-1.5">
                    <span className="text-[12px] font-medium text-muted-foreground">
                      Yazı uzunluğu (cümle sayısı)
                    </span>
                    <div className="grid grid-cols-5 gap-1 rounded-xl bg-secondary/70 p-1 font-mono text-[12px]">
                      {(
                        [
                          { id: "mix" as const, label: "1–6" },
                          { id: "1-4" as const, label: "1–4" },
                          { id: "1-2" as const, label: "1–2" },
                          { id: "3-4" as const, label: "3–4" },
                          { id: "5-6" as const, label: "5–6" },
                        ] as const
                      ).map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          data-testid={`weak-opt-length-${opt.id}`}
                          aria-pressed={prefs.passageLength === opt.id}
                          onClick={() =>
                            handleUpdatePref({ passageLength: opt.id })
                          }
                          className={cn(
                            "min-h-[38px] rounded-lg px-1.5 font-semibold whitespace-nowrap transition-colors tabular-nums",
                            prefs.passageLength === opt.id
                              ? "bg-card text-foreground shadow-xs ring-1 ring-border"
                              : "text-muted-foreground hover:text-foreground"
                          )}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Konu & Senaryo Seçimi (12 Kategori · 108 Gerçek Hayat Senaryosu) */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[12px] font-medium text-muted-foreground">
                        Senaryo ve kategori ({WEAK_CONTEXT_THEMES.length})
                      </span>
                      <span className="truncate font-mono text-[11.5px] font-semibold text-teal-700 dark:text-teal-400">
                        {getTopicShortLabel(prefs.topicFilter)}
                      </span>
                    </div>

                    {/* Senaryo Arama (role="searchbox", type="text" — sıfır native cancel/select) */}
                    <div className="relative">
                      <Search
                        className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground"
                        aria-hidden="true"
                      />
                      <input
                        type="text"
                        role="searchbox"
                        data-testid="weak-opt-topic-search"
                        value={scenarioQuery}
                        onChange={(e) => setScenarioQuery(e.target.value)}
                        placeholder="Senaryo ara (Uber, banka, McDonald's, haber…)"
                        className="min-h-[38px] w-full rounded-xl border border-border/80 bg-background py-1.5 pr-8 pl-8 text-[13px] text-foreground placeholder:text-muted-foreground/75 focus:border-foreground/35 focus:outline-none"
                      />
                      {scenarioQuery ? (
                        <button
                          type="button"
                          onClick={() => setScenarioQuery("")}
                          aria-label="Senaryo aramasını temizle"
                          className="absolute top-1/2 right-1.5 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-lg text-muted-foreground hover:text-foreground"
                        >
                          <X className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      ) : null}
                    </div>

                    {/* 12 Kategori Sekmesi */}
                    <div
                      role="tablist"
                      aria-label="Senaryo kategorileri"
                      className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-0.5"
                    >
                      <button
                        type="button"
                        role="tab"
                        aria-selected={optionCategoryTab === "ALL"}
                        data-testid="weak-opt-cat-ALL"
                        onClick={() => {
                          triggerHaptic("tap", settings.haptics);
                          setOptionCategoryTab("ALL");
                        }}
                        className={cn(
                          "min-h-[32px] shrink-0 rounded-lg border px-2.5 text-[11.5px] font-medium whitespace-nowrap transition-colors",
                          optionCategoryTab === "ALL"
                            ? "border-foreground/25 bg-foreground text-background"
                            : "border-border/75 bg-background text-muted-foreground hover:text-foreground"
                        )}
                      >
                        Tümü (108)
                      </button>
                      {WEAK_CONTEXT_CATEGORIES.map((cat) => {
                        const activeTab = optionCategoryTab === cat.id;
                        return (
                          <button
                            key={cat.id}
                            type="button"
                            role="tab"
                            aria-selected={activeTab}
                            data-testid={`weak-opt-cat-${cat.id}`}
                            onClick={() => {
                              triggerHaptic("tap", settings.haptics);
                              setOptionCategoryTab(cat.id);
                              setScenarioQuery("");
                            }}
                            className={cn(
                              "min-h-[32px] shrink-0 rounded-lg border px-2.5 text-[11.5px] font-medium whitespace-nowrap transition-colors",
                              activeTab
                                ? "border-foreground/25 bg-foreground text-background"
                                : "border-border/75 bg-background text-muted-foreground hover:text-foreground"
                            )}
                          >
                            {cat.shortLabelTr}
                          </button>
                        );
                      })}
                    </div>

                    {/* Hızlı Karışık Seçimi (Tüm 108 veya Seçili Kategorideki 9 Senaryo) */}
                    {!scenarioQuery.trim() ? (
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          data-testid="weak-opt-topic-auto"
                          aria-pressed={prefs.topicFilter === "auto"}
                          onClick={() =>
                            handleUpdatePref({ topicFilter: "auto" })
                          }
                          className={cn(
                            "min-h-[34px] flex-1 rounded-xl border px-2.5 text-left text-[12px] font-medium truncate transition-colors",
                            prefs.topicFilter === "auto"
                              ? "border-teal-600/50 bg-teal-500/12 text-teal-800 dark:border-teal-400/50 dark:text-teal-300"
                              : "border-border/75 bg-background text-muted-foreground hover:text-foreground"
                          )}
                        >
                          Karışık (108 Senaryo)
                        </button>
                        {optionCategoryTab !== "ALL" ? (
                          <button
                            type="button"
                            data-testid={`weak-opt-topic-cat-${optionCategoryTab}`}
                            aria-pressed={
                              prefs.topicFilter === `cat:${optionCategoryTab}`
                            }
                            onClick={() =>
                              handleUpdatePref({
                                topicFilter: `cat:${optionCategoryTab}`,
                              })
                            }
                            className={cn(
                              "min-h-[34px] flex-1 rounded-xl border px-2.5 text-left text-[12px] font-medium truncate transition-colors",
                              prefs.topicFilter === `cat:${optionCategoryTab}`
                                ? "border-teal-600/50 bg-teal-500/12 text-teal-800 dark:border-teal-400/50 dark:text-teal-300"
                                : "border-border/75 bg-background text-muted-foreground hover:text-foreground"
                            )}
                          >
                            {
                              WEAK_CONTEXT_CATEGORY_BY_ID[optionCategoryTab]
                                .shortLabelTr
                            }{" "}
                            (9 Karışık)
                          </button>
                        ) : null}
                      </div>
                    ) : null}

                    {/* Kaydırılabilir Senaryo Listesi */}
                    <div className="max-h-[205px] divide-y divide-border/60 overflow-y-auto overscroll-contain rounded-xl border border-border/75 bg-background/60">
                      {filteredOptionScenarios.length === 0 ? (
                        <div className="px-3 py-4 text-center text-[12.5px] text-muted-foreground">
                          Eşleşen senaryo bulunamadı.
                        </div>
                      ) : (
                        filteredOptionScenarios.map((theme) => {
                          const active = prefs.topicFilter === theme.id;
                          const catLabel =
                            WEAK_CONTEXT_CATEGORY_BY_ID[theme.categoryId]
                              ?.shortLabelTr ?? "";
                          return (
                            <button
                              key={theme.id}
                              type="button"
                              data-testid={`weak-opt-topic-${theme.id}`}
                              aria-pressed={active}
                              onClick={() =>
                                handleUpdatePref({ topicFilter: theme.id })
                              }
                              className={cn(
                                "flex min-h-[38px] w-full items-center justify-between gap-2 px-3 py-2 text-left text-[12.5px] transition-colors",
                                active
                                  ? "bg-teal-500/12 font-semibold text-foreground"
                                  : "text-foreground/85 hover:bg-secondary/70 hover:text-foreground"
                              )}
                            >
                              <span className="truncate">{theme.titleTr}</span>
                              <span className="flex shrink-0 items-center gap-1.5">
                                {optionCategoryTab === "ALL" ||
                                scenarioQuery.trim().length > 0 ? (
                                  <span className="text-[11px] font-normal text-muted-foreground">
                                    {catLabel}
                                  </span>
                                ) : null}
                                {active ? (
                                  <Check
                                    className="h-3.5 w-3.5 text-teal-700 dark:text-teal-400"
                                    aria-hidden="true"
                                  />
                                ) : null}
                              </span>
                            </button>
                          );
                        })
                      )}
                    </div>
                  </div>

                  {/* Yazı Başına Bilinmeyen Kelime Yoğunluğu */}
                  <div className="space-y-1.5">
                    <span className="text-[12px] font-medium text-muted-foreground">
                      Yazı başına bilinmeyen kelime yoğunluğu
                    </span>
                    <div className="grid grid-cols-5 gap-1 rounded-xl bg-secondary/70 p-1 font-mono text-[12px]">
                      {(
                        [
                          { id: "mix" as const, label: "Oto" },
                          { id: 2 as const, label: "2" },
                          { id: 3 as const, label: "3" },
                          { id: 4 as const, label: "4" },
                          { id: 5 as const, label: "5" },
                        ] as const
                      ).map((opt) => (
                        <button
                          key={String(opt.id)}
                          type="button"
                          data-testid={`weak-opt-density-${opt.id}`}
                          aria-pressed={prefs.targetDensity === opt.id}
                          onClick={() =>
                            handleUpdatePref({ targetDensity: opt.id })
                          }
                          className={cn(
                            "min-h-[38px] rounded-lg px-2 font-semibold whitespace-nowrap transition-colors tabular-nums",
                            prefs.targetDensity === opt.id
                              ? "bg-card text-foreground shadow-xs ring-1 ring-border"
                              : "text-muted-foreground hover:text-foreground"
                          )}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Çalışma Modu */}
                  <div className="space-y-1.5">
                    <span className="text-[12px] font-medium text-muted-foreground">
                      Çalışma biçimi
                    </span>
                    <div className="grid grid-cols-2 gap-1.5 rounded-xl bg-secondary/70 p-1">
                      {(
                        [
                          { id: "read" as const, label: "Okuma & Dinleme" },
                          { id: "cloze" as const, label: "Boşluk Doldur" },
                        ] as const
                      ).map((m) => (
                        <button
                          key={m.id}
                          type="button"
                          data-testid={`weak-opt-mode-${m.id}`}
                          aria-pressed={prefs.studyMode === m.id}
                          onClick={() => handleUpdatePref({ studyMode: m.id })}
                          className={cn(
                            "min-h-[38px] rounded-lg px-3 text-[12.5px] font-medium whitespace-nowrap transition-colors",
                            prefs.studyMode === m.id
                              ? "bg-card text-foreground shadow-xs ring-1 ring-border"
                              : "text-muted-foreground hover:text-foreground"
                          )}
                        >
                          {m.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Oturum Yoğunluğu */}
                  <div className="space-y-1.5">
                    <span className="text-[12px] font-medium text-muted-foreground">
                      Oturum uzunluğu
                    </span>
                    <div className="grid grid-cols-3 gap-1.5 rounded-xl bg-secondary/70 p-1 text-[12.5px]">
                      {(
                        [
                          { cnt: 2 as const, label: "Kısa" },
                          { cnt: 3 as const, label: "Dengeli" },
                          { cnt: 4 as const, label: "Yoğun" },
                        ] as const
                      ).map((opt) => (
                        <button
                          key={opt.cnt}
                          type="button"
                          data-testid={`weak-opt-count-${opt.cnt}`}
                          aria-pressed={prefs.sentencesPerWord === opt.cnt}
                          onClick={() =>
                            handleUpdatePref({ sentencesPerWord: opt.cnt })
                          }
                          className={cn(
                            "min-h-[38px] rounded-lg px-2 font-medium whitespace-nowrap transition-colors",
                            prefs.sentencesPerWord === opt.cnt
                              ? "bg-card text-foreground shadow-xs ring-1 ring-border"
                              : "text-muted-foreground hover:text-foreground"
                          )}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Yeni Konulu Yazılar Üret & Karmaşık Bağlaç Önceliği */}
                  <div className="divide-y divide-border/70 border-y border-border/70">
                    <button
                      type="button"
                      data-testid="weak-opt-compose"
                      aria-pressed={prefs.allowComposedSentences}
                      onClick={() =>
                        handleUpdatePref({
                          allowComposedSentences: !prefs.allowComposedSentences,
                        })
                      }
                      className="flex min-h-[48px] w-full items-center justify-between gap-3 py-2.5 text-left"
                    >
                      <div>
                        <div className="text-[13.5px] font-medium text-foreground">
                          Yeni konulu yazılar üret
                        </div>
                        <div className="text-[12px] text-muted-foreground">
                          Bilmediğin kelimeleri 1–6 cümlelik konulu yazılarda
                          birleştirir
                        </div>
                      </div>
                      <span
                        className={cn(
                          "font-mono text-[12px] font-semibold",
                          prefs.allowComposedSentences
                            ? "text-teal-700 dark:text-teal-400"
                            : "text-muted-foreground"
                        )}
                      >
                        {prefs.allowComposedSentences ? "Açık" : "Kapalı"}
                      </span>
                    </button>

                    <button
                      type="button"
                      data-testid="weak-opt-connectors"
                      aria-pressed={prefs.preferConnectors}
                      onClick={() =>
                        handleUpdatePref({
                          preferConnectors: !prefs.preferConnectors,
                        })
                      }
                      className="flex min-h-[48px] w-full items-center justify-between gap-3 py-2.5 text-left"
                    >
                      <div>
                        <div className="text-[13.5px] font-medium text-foreground">
                          Karmaşık bağlaç önceliği
                        </div>
                        <div className="text-[12px] text-muted-foreground">
                          although, whereas, however, moreover geçişlerini öne
                          çıkarır
                        </div>
                      </div>
                      <span
                        className={cn(
                          "font-mono text-[12px] font-semibold",
                          prefs.preferConnectors
                            ? "text-teal-700 dark:text-teal-400"
                            : "text-muted-foreground"
                        )}
                      >
                        {prefs.preferConnectors ? "Açık" : "Kapalı"}
                      </span>
                    </button>
                  </div>

                  {/* Hızlı Yardımcılar */}
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                    <button
                      type="button"
                      data-testid="weak-opt-refresh"
                      onClick={() => {
                        setOptionsOpen(false);
                        rebuildSession(scope, true);
                      }}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-border/80 bg-background px-3 text-[12.5px] font-medium text-foreground hover:bg-secondary"
                    >
                      <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Yeni Yazılar Üret</span>
                    </button>

                    <div className="flex items-center gap-1.5">
                      {onToggleTheme ? (
                        <button
                          type="button"
                          onClick={onToggleTheme}
                          aria-label="Tema değiştir"
                          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border/80 bg-background text-foreground/85 hover:bg-secondary"
                        >
                          {resolvedTheme === "dark" ? (
                            <Sun className="h-4 w-4" aria-hidden="true" />
                          ) : (
                            <Moon className="h-4 w-4" aria-hidden="true" />
                          )}
                        </button>
                      ) : null}

                      <button
                        type="button"
                        onClick={() => {
                          setOptionsOpen(false);
                          onOpenSettings();
                        }}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-border/80 bg-background px-3 text-[12.5px] font-medium text-foreground hover:bg-secondary"
                      >
                        <SlidersHorizontal
                          className="h-3.5 w-3.5"
                          aria-hidden="true"
                        />
                        <span>Ses & Ayarlar</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>,
            document.body
          )
        : null}
    </div>
  );
});
