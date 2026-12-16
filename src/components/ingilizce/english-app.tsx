"use client";

import {
  lazy,
  startTransition,
  Suspense,
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { domMax, LazyMotion, MotionConfig } from "motion/react";
import { toast } from "sonner";
import {
  computeDeckSummaries,
  findSectionStartCursor,
  isDeckId,
  nextShuffleSeed,
} from "@/lib/ingilizce/deck";
import {
  getExerciseById,
  getGrammarUnitById,
} from "@/lib/ingilizce/grammar-curriculum";
import { resetInteractiveLabsProgress } from "@/lib/ingilizce/grammar-interactive-storage";
import { inferErrorCategoryFromUnitId } from "@/lib/ingilizce/grammar-lab-srs";
import { useGrammarLabStore } from "@/lib/ingilizce/grammar-lab-storage";
import { useGrammarStore } from "@/lib/ingilizce/grammar-storage";
import { triggerHaptic } from "@/lib/ingilizce/haptics";
import { loadLexiconBundle, TRACK_META } from "@/lib/ingilizce/lexicon-loader";
import {
  isOverlayScreen,
  markTabMounted,
  resolvePrimaryTabFromScreen,
  resolveTabLayerMode,
  resolveTabTransitionDirection,
  type AppScreenMode,
  type PrimaryTabId,
} from "@/lib/ingilizce/navigation-motion";
import {
  advanceEntryPhase,
  DEFAULT_PORTAL_ORIGIN,
  resolveInitialEntryPhase,
  type AppEntryPhase,
  type PortalOrigin,
} from "@/lib/ingilizce/portal-transition";
import {
  resolveMobileBottomNavTab,
  resolveResumeDeckSuggestion,
  shouldShowMobileBottomNav,
  type MobileBottomTabId,
} from "@/lib/ingilizce/resume-deck";
import { configureSpeechPreferences, stopSpeech } from "@/lib/ingilizce/speech";
import { useEnglishStore } from "@/lib/ingilizce/storage";
import {
  applyThemeToDocument,
  getDocumentResolvedTheme,
  subscribeSystemTheme,
  type ResolvedTheme,
} from "@/lib/ingilizce/theme";
import { shouldShowWelcomeIntro } from "@/lib/ingilizce/welcome-stack";
import {
  resetAudioQuizStats,
  type AudioQuizDifficulty,
  type AudioQuizLength,
} from "@/lib/ingilizce/audio-quiz";
import { resetListeningProgress } from "@/lib/ingilizce/listening-comprehension";
import type {
  CardDirection,
  DeckId,
  DeckOrder,
  EnglishSettings,
  LexiconBundle,
  MasteryStatus,
} from "@/lib/ingilizce/types";
import type { HomeFeatureId } from "@/lib/ingilizce/home-hub";
import {
  DeckList,
  type AudioQuizWorkspaceTab,
  type HomeStudyMode,
  type SharedDeckSummaryData,
} from "./deck-list";
import type { GrammarWorkspaceTab } from "./grammar-roadmap-screen";
import { FreshStartLoader } from "./fresh-start-loader";
import { GrammarSpeakProvider } from "./grammar-speak-context";
import { MobileBottomNav } from "./mobile-bottom-nav";
import {
  DrilldownOverlayLayer,
  KeepAliveTabLayer,
} from "./navigation-stage";
import { OfflineBanner } from "./pwa-controls";
import { ShopifyPortalTransition } from "./shopify-portal-transition";
import { WelcomeStackReveal } from "./welcome-stack-reveal";
import { WordLookupProvider } from "./word-lookup-popover";

const AudioQuizScreen = lazy(() =>
  import("./audio-quiz-screen").then((mod) => ({ default: mod.AudioQuizScreen }))
);
const GrammarLessonScreen = lazy(() =>
  import("./grammar-lesson-screen").then((mod) => ({
    default: mod.GrammarLessonScreen,
  }))
);
const GrammarRoadmapScreen = lazy(() =>
  import("./grammar-roadmap-screen").then((mod) => ({
    default: mod.GrammarRoadmapScreen,
  }))
);
const SettingsSheet = lazy(() =>
  import("./settings-sheet").then((mod) => ({ default: mod.SettingsSheet }))
);
const StudyScreen = lazy(() =>
  import("./study-screen").then((mod) => ({ default: mod.StudyScreen }))
);
const WordList = lazy(() =>
  import("./word-list").then((mod) => ({ default: mod.WordList }))
);

function ScreenChunkFallback() {
  return (
    <div
      aria-busy="true"
      className="flex h-full w-full items-center justify-center bg-background"
    >
      <div className="h-6 w-6 animate-spin rounded-full border-2 border-foreground/15 border-t-foreground/65" />
    </div>
  );
}

interface TabTransitionState {
  id: number;
  from: PrimaryTabId;
  to: PrimaryTabId;
  direction: 1 | -1;
}

interface ActiveOverlayState {
  instanceId: number;
  phase: "push-enter" | "settled" | "pop-exit";
  transitionId: number;
  screen: "study" | "audio-quiz" | "grammar-lesson";
  activeDeck: DeckId | null;
  audioQuizDeck: DeckId | "QUICK" | null;
  activeGrammarUnitId: string | null;
  grammarLessonTab: "lesson" | "practice";
  sessionVersion: number;
  audioQuizSeed: number;
}

function updateUrlParams(
  deckId: DeckId | "QUICK" | null,
  mode?: "audio-quiz" | "grammar" | null,
  unitId?: string | null
): void {
  if (typeof window === "undefined") return;
  try {
    const url = new URL(window.location.href);
    if (deckId) {
      url.searchParams.set("deck", deckId);
    } else {
      url.searchParams.delete("deck");
    }
    if (mode === "audio-quiz" || mode === "grammar") {
      url.searchParams.set("mode", mode);
    } else {
      url.searchParams.delete("mode");
    }
    if (unitId) {
      url.searchParams.set("unit", unitId);
    } else {
      url.searchParams.delete("unit");
    }
    const nextUrl = `${url.pathname}${url.search}${url.hash}`;
    window.history.replaceState(window.history.state, "", nextUrl);
  } catch {
    // URL güncellemesi desteklenmiyorsa sessiz geçilir.
  }
}

export interface EnglishAppProps {
  /**
   * Optional SSR/App-Router query string (e.g. from Next.js `searchParams`) so
   * initial welcome/deep-link phase matches identically between server and client.
   */
  initialSearch?: string;
}

export function EnglishApp({ initialSearch }: EnglishAppProps = {}) {
  const [bundle, setBundle] = useState<LexiconBundle | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [screen, setScreen] = useState<AppScreenMode>("decks");
  const [homeMode, setHomeMode] = useState<HomeStudyMode>("cards");

  // Keep-alive tab stage registry & GPU transition coordination
  const [mountedTabs, setMountedTabs] = useState<Record<PrimaryTabId, boolean>>({
    home: true,
    grammar: false,
    audio: false,
    list: false,
  });
  const [tabTransition, setTabTransition] = useState<TabTransitionState | null>(
    null
  );
  const tabTransitionSeqRef = useRef(0);

  // Unified hierarchical push/pop overlay coordination (same instance stays mounted during pop-exit -> 0ms remount!)
  const [activeOverlay, setActiveOverlay] = useState<ActiveOverlayState | null>(
    null
  );
  const overlayInstanceSeqRef = useRef(0);
  const overlayTransitionSeqRef = useRef(0);
  const wordListCloseSheetRef = useRef<(() => void) | null>(null);

  const [audioSubTab, setAudioSubTab] =
    useState<AudioQuizWorkspaceTab>("words");
  const [grammarWorkspace, setGrammarWorkspace] =
    useState<GrammarWorkspaceTab>("roadmap");
  const [grammarWorkspaceNonce, setGrammarWorkspaceNonce] = useState(0);
  const [activeDeck, setActiveDeck] = useState<DeckId | null>(null);
  const [activeGrammarUnitId, setActiveGrammarUnitId] = useState<string | null>(
    null
  );
  const [grammarLessonTab, setGrammarLessonTab] = useState<
    "lesson" | "practice"
  >("lesson");
  const [audioQuizDeck, setAudioQuizDeck] = useState<DeckId | "QUICK" | null>(
    null
  );
  const [audioQuizDifficulty, setAudioQuizDifficulty] =
    useState<AudioQuizDifficulty>("similar");
  const [audioQuizLength, setAudioQuizLength] = useState<AudioQuizLength>(10);
  const [audioQuizSeed, setAudioQuizSeed] = useState<number>(() =>
    nextShuffleSeed(17)
  );
  const [sessionVersion, setSessionVersion] = useState(0);
  const [shuffleSeed, setShuffleSeed] = useState<number>(() =>
    nextShuffleSeed(0)
  );
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [hasMountedSettings, setHasMountedSettings] = useState(false);
  const [startedWithWelcome] = useState<boolean>(() => {
    if (typeof initialSearch === "string") {
      return shouldShowWelcomeIntro(initialSearch);
    }
    return typeof window !== "undefined"
      ? shouldShowWelcomeIntro(window.location.search)
      : true;
  });
  const [entryPhase, setEntryPhase] = useState<AppEntryPhase>(() =>
    resolveInitialEntryPhase(startedWithWelcome)
  );
  const [welcomeSettled, setWelcomeSettled] = useState<boolean>(
    () => !startedWithWelcome
  );
  const [portalOrigin, setPortalOrigin] = useState<PortalOrigin>(
    DEFAULT_PORTAL_ORIGIN
  );
  const portalOriginRef = useRef<PortalOrigin>(DEFAULT_PORTAL_ORIGIN);
  const appShellRef = useRef<HTMLDivElement | null>(null);
  const [resolvedTheme, setResolvedTheme] = useState<ResolvedTheme>(() =>
    getDocumentResolvedTheme()
  );

  const {
    hydrated,
    progress,
    customWeakWords,
    settings,
    deckCursor,
    lastActiveDeck,
    undoStack,
    setStatus,
    addWeakWordFromLookup,
    removeWeakWordFromLookup,
    setDeckCursor,
    setLastActiveDeck,
    undo,
    updateSettings,
    resetAllProgress,
  } = useEnglishStore();

  const {
    snapshot: grammarSnapshot,
    markLessonRead: markGrammarLessonRead,
    recordAttempt: recordGrammarAttemptRaw,
    resetAllGrammar,
  } = useGrammarStore();

  const {
    snapshot: grammarLabSnapshot,
    markCompleted: markGrammarLabCompleted,
    markTopicDrillCompleted: markGrammarLabTopicDrillCompleted,
    recordMistake: recordGrammarLabMistake,
    recordSrsReview: recordGrammarLabSrsReview,
    removeMistake: removeGrammarLabMistake,
    resetAllLab: resetAllGrammarLab,
  } = useGrammarLabStore();

  // Compute deck summaries & resume suggestion ONCE and share cleanly across Home & Audio tabs
  const sharedDeckData = useMemo<SharedDeckSummaryData | undefined>(() => {
    if (!bundle) return undefined;
    const { decks, weakCount } = computeDeckSummaries(
      bundle,
      progress,
      customWeakWords
    );
    const totalKnown = decks.reduce(
      (sum, d) => (d.id === "WEAK" ? sum : sum + d.knownCount),
      0
    );
    const cefrDecks = decks.filter(
      (d) => d.id !== "WEAK" && TRACK_META[d.id].group === "CEFR"
    );
    const phraseDecks = decks.filter(
      (d) => d.id !== "WEAK" && TRACK_META[d.id].group === "PHRASES"
    );
    return { decks, weakCount, cefrDecks, phraseDecks, totalKnown };
  }, [bundle, customWeakWords, progress]);

  const sharedResumeSuggestion = useMemo(() => {
    if (!bundle) return undefined;
    return resolveResumeDeckSuggestion(
      bundle,
      progress,
      deckCursor,
      lastActiveDeck,
      customWeakWords
    );
  }, [bundle, customWeakWords, deckCursor, lastActiveDeck, progress]);

  // Yol Haritası alıştırmalarındaki hatalar da Kişisel Hata Defteri & SRS sistemine akar.
  const recordGrammarAttempt = useCallback(
    (unitId: string, exerciseId: string, correct: boolean) => {
      recordGrammarAttemptRaw(unitId, exerciseId, correct);
      if (!correct) {
        const hit = getExerciseById(exerciseId);
        if (hit) {
          const ex = hit.exercise;
          const originalSentence =
            ex.type === "cloze"
              ? ex.fullSentence
              : ex.type === "contrast"
                ? ex.options[ex.answerIndex]
                : ex.correctSentence;
          recordGrammarLabMistake({
            id: `roadmap:${exerciseId}`,
            sourceMethod: "roadmap",
            category: inferErrorCategoryFromUnitId(hit.unit.id),
            level: hit.unit.level,
            unitId: hit.unit.id,
            ruleTitleTr: hit.unit.title,
            originalSentence,
            explanationTr: ex.explanation,
          });
        }
      }
    },
    [recordGrammarAttemptRaw, recordGrammarLabMistake]
  );

  // Tema ayarını belgeye uygula; "system" seçiliyse işletim sistemi değişikliklerini dinle.
  useEffect(() => {
    if (!hydrated) return;
    setResolvedTheme(applyThemeToDocument(settings.theme));
    if (settings.theme !== "system") return;
    return subscribeSystemTheme(() => {
      setResolvedTheme(applyThemeToDocument("system"));
    });
  }, [hydrated, settings.theme]);

  // Obsidyen giriş ekranı ve portal açılışı sırasında mobil durum çubuğu rengini #050507 ile uyumlu tut.
  useEffect(() => {
    if (typeof document === "undefined") return;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (!meta) return;
    if (entryPhase !== "ready") {
      meta.setAttribute("content", "#050507");
    } else {
      meta.setAttribute(
        "content",
        resolvedTheme === "dark" ? "#09090b" : "#f7f7f5"
      );
    }
  }, [entryPhase, resolvedTheme]);

  // Wait for Act 1 Welcome fan-in to finish before mounting the background app shell
  useEffect(() => {
    if (welcomeSettled || entryPhase !== "welcome") return;
    const timer = window.setTimeout(() => {
      startTransition(() => setWelcomeSettled(true));
    }, 980);
    return () => window.clearTimeout(timer);
  }, [entryPhase, welcomeSettled]);

  // Quietly pre-warm ALL secondary screen chunks and phrase index in staggered idle slices
  // Starts gently once welcome fan-in settles so first tab taps on mobile 4G networks hit memory cache
  useEffect(() => {
    if ((!welcomeSettled && entryPhase !== "ready") || !bundle) return;
    let cancelled = false;
    const w = window as unknown as {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    const handles: number[] = [];
    const timers: number[] = [];

    const runIdle = (fn: () => void, delayMs: number, timeoutMs: number) => {
      const t = window.setTimeout(() => {
        if (cancelled) return;
        if (typeof w.requestIdleCallback === "function") {
          const id = w.requestIdleCallback(
            () => {
              if (!cancelled) fn();
            },
            { timeout: timeoutMs }
          );
          handles.push(id);
        } else {
          fn();
        }
      }, delayMs);
      timers.push(t);
    };

    // Wave 1: Top-level tabs (Gramer & Sözlük)
    runIdle(
      () => {
        void import("./grammar-roadmap-screen");
        void import("./word-list");
      },
      350,
      1400
    );

    // Wave 2: Study, Audio/Listening & Settings chunks
    runIdle(
      () => {
        void import("./study-screen");
        void import("./listening-comprehension-view");
        void import("./audio-quiz-screen");
        void import("./settings-sheet");
      },
      850,
      2200
    );

    // Wave 3: Phrase chunk index for card back-face highlighting
    runIdle(
      () => {
        void import("@/lib/ingilizce/phrase-chunks").then((mod) => {
          if (!cancelled) mod.warmPhraseIndex(bundle);
        });
      },
      1600,
      3200
    );

    return () => {
      cancelled = true;
      for (const t of timers) window.clearTimeout(t);
      for (const id of handles) w.cancelIdleCallback?.(id);
    };
  }, [bundle, entryPhase, welcomeSettled]);

  const handleEnterFromWelcome = useCallback((origin: PortalOrigin) => {
    portalOriginRef.current = origin;
    setPortalOrigin(origin);
    setWelcomeSettled(true);
    setEntryPhase((prev) => advanceEntryPhase(prev, "ENTER_REQUESTED"));
  }, []);

  const handlePortalComplete = useCallback(() => {
    if (appShellRef.current) {
      appShellRef.current.style.transform = "";
      appShellRef.current.style.transformOrigin = "";
      appShellRef.current.style.opacity = "";
      appShellRef.current.style.willChange = "";
    }
    setEntryPhase((prev) => advanceEntryPhase(prev, "PORTAL_COMPLETE"));
  }, []);

  const handlePortalFrame = useCallback(
    (appScale: number, appOpacity: number) => {
      const el = appShellRef.current;
      if (!el) return;
      const origin = portalOriginRef.current;
      el.style.willChange = "transform, opacity";
      el.style.transformOrigin = `${(origin.x * 100).toFixed(2)}% ${(origin.y * 100).toFixed(2)}%`;
      el.style.transform = `translate3d(0, 0, 0) scale(${appScale})`;
      el.style.opacity = String(appOpacity);
    },
    []
  );

  useEffect(() => {
    configureSpeechPreferences({
      engine: settings.ttsEngine,
      voice: settings.ttsVoice,
      turkishVoice: settings.ttsTurkishVoice,
    });
  }, [settings.ttsEngine, settings.ttsTurkishVoice, settings.ttsVoice]);

  useEffect(() => {
    let active = true;
    loadLexiconBundle()
      .then((data) => {
        if (!active) return;
        setBundle(data);
        setLoadError(null);
        if (typeof window !== "undefined") {
          const params = new URLSearchParams(window.location.search);
          const paramDeck = params.get("deck");
          const paramMode = params.get("mode");
          const paramUnit = params.get("unit");
          if (paramMode === "grammar") {
            setMountedTabs((prev) => markTabMounted(prev, "grammar"));
            const matchedUnit = getGrammarUnitById(paramUnit);
            if (matchedUnit) {
              overlayInstanceSeqRef.current += 1;
              overlayTransitionSeqRef.current += 1;
              setActiveGrammarUnitId(matchedUnit.id);
              setGrammarLessonTab("lesson");
              setScreen("grammar-lesson");
              setActiveOverlay({
                instanceId: overlayInstanceSeqRef.current,
                phase: "settled",
                transitionId: overlayTransitionSeqRef.current,
                screen: "grammar-lesson",
                activeDeck: null,
                audioQuizDeck: null,
                activeGrammarUnitId: matchedUnit.id,
                grammarLessonTab: "lesson",
                sessionVersion: 0,
                audioQuizSeed: 17,
              });
            } else {
              setScreen("grammar");
            }
          } else if (paramMode === "audio-quiz") {
            setMountedTabs((prev) => markTabMounted(prev, "audio"));
            setHomeMode("audio-quiz");
            if (paramDeck === "QUICK" || isDeckId(paramDeck)) {
              overlayInstanceSeqRef.current += 1;
              overlayTransitionSeqRef.current += 1;
              setAudioQuizDeck(paramDeck);
              setScreen("audio-quiz");
              setActiveOverlay({
                instanceId: overlayInstanceSeqRef.current,
                phase: "settled",
                transitionId: overlayTransitionSeqRef.current,
                screen: "audio-quiz",
                activeDeck: null,
                audioQuizDeck: paramDeck,
                activeGrammarUnitId: null,
                grammarLessonTab: "lesson",
                sessionVersion: 0,
                audioQuizSeed: 17,
              });
            }
          } else if (isDeckId(paramDeck)) {
            overlayInstanceSeqRef.current += 1;
            overlayTransitionSeqRef.current += 1;
            setActiveDeck(paramDeck);
            setScreen("study");
            setActiveOverlay({
              instanceId: overlayInstanceSeqRef.current,
              phase: "settled",
              transitionId: overlayTransitionSeqRef.current,
              screen: "study",
              activeDeck: paramDeck,
              audioQuizDeck: null,
              activeGrammarUnitId: null,
              grammarLessonTab: "lesson",
              sessionVersion: 0,
              audioQuizSeed: 17,
            });
          }
        }
      })
      .catch((err: unknown) => {
        if (!active) return;
        setLoadError(
          err instanceof Error ? err.message : "Sözlük verisi yüklenemedi."
        );
      });
    return () => {
      active = false;
    };
  }, []);

  const activePrimaryTab = resolvePrimaryTabFromScreen(screen, homeMode);
  const overlayActive = isOverlayScreen(screen);

  // Latest mutable navigation/settings snapshot so ALL callbacks keep 100% stable identity across tab switches
  const navStateRef = useRef({
    screen,
    homeMode,
    activeDeck,
    audioQuizDeck,
    activeGrammarUnitId,
    grammarLessonTab,
    sessionVersion,
    audioQuizSeed,
    settingsOrder: settings.order,
    settingsSkipKnown: settings.skipKnown,
    settingsDirection: settings.direction,
    settingsHaptics: settings.haptics,
    resolvedTheme,
    bundle,
  });
  useLayoutEffect(() => {
    navStateRef.current = {
      screen,
      homeMode,
      activeDeck,
      audioQuizDeck,
      activeGrammarUnitId,
      grammarLessonTab,
      sessionVersion,
      audioQuizSeed,
      settingsOrder: settings.order,
      settingsSkipKnown: settings.skipKnown,
      settingsDirection: settings.direction,
      settingsHaptics: settings.haptics,
      resolvedTheme,
      bundle,
    };
  });

  // Unified primary tab navigation (mobile bottom nav, desktop header, HomeHubView feature cards)
  const navigateToPrimaryTab = useCallback(
    (
      targetTab: PrimaryTabId,
      options?: {
        grammarTab?: GrammarWorkspaceTab;
        audioTab?: AudioQuizWorkspaceTab;
        resetGrammarSubView?: boolean;
      }
    ) => {
      const cur = navStateRef.current;
      stopSpeech();
      setSettingsOpen(false);
      setActiveOverlay(null);

      const currentTab = resolvePrimaryTabFromScreen(cur.screen, cur.homeMode);
      const currentlyInOverlay = isOverlayScreen(cur.screen);

      if (currentTab === "list" && targetTab !== "list") {
        wordListCloseSheetRef.current?.();
      }

      setMountedTabs((prev) => markTabMounted(prev, targetTab));

      if (options?.grammarTab) {
        setGrammarWorkspace(options.grammarTab);
        setGrammarWorkspaceNonce((n) => n + 1);
      } else if (options?.resetGrammarSubView) {
        setGrammarWorkspace("roadmap");
        setGrammarWorkspaceNonce((n) => n + 1);
      }

      if (options?.audioTab) {
        setAudioSubTab(options.audioTab);
      }

      if (!currentlyInOverlay && currentTab !== targetTab) {
        const direction = resolveTabTransitionDirection(currentTab, targetTab);
        if (direction !== 0) {
          tabTransitionSeqRef.current += 1;
          setTabTransition({
            id: tabTransitionSeqRef.current,
            from: currentTab,
            to: targetTab,
            direction,
          });
        }
      } else {
        setTabTransition(null);
      }

      setActiveDeck(null);
      setAudioQuizDeck(null);

      if (targetTab === "grammar") {
        setScreen("grammar");
        updateUrlParams(null, "grammar", null);
        return;
      }
      if (targetTab === "list") {
        setScreen("list");
        updateUrlParams(null, null);
        return;
      }
      if (targetTab === "audio") {
        setHomeMode("audio-quiz");
        setScreen("decks");
        updateUrlParams(null, null);
        return;
      }
      setHomeMode("cards");
      setScreen("decks");
      updateUrlParams(null, null);
    },
    []
  );

  const handleTabEnterSettled = useCallback((transitionId: number) => {
    setTabTransition((prev) => (prev?.id === transitionId ? null : prev));
  }, []);

  const beginOverlayPop = useCallback((targetScreen: "decks" | "grammar") => {
    stopSpeech();
    overlayTransitionSeqRef.current += 1;
    const popId = overlayTransitionSeqRef.current;
    // Reuse the EXACT SAME mounted overlay instance and flip only its phase -> ZERO remount!
    setActiveOverlay((prev) =>
      prev
        ? {
            ...prev,
            phase: "pop-exit",
            transitionId: popId,
          }
        : null
    );
    setScreen(targetScreen);
    if (targetScreen === "decks") {
      setActiveDeck(null);
      setAudioQuizDeck(null);
      updateUrlParams(null, null);
    } else {
      updateUrlParams(null, "grammar", null);
    }
  }, []);

  const handleOverlayAnimationComplete = useCallback((id: number) => {
    setActiveOverlay((prev) => {
      if (!prev || prev.transitionId !== id) return prev;
      if (prev.phase === "push-enter") {
        return { ...prev, phase: "settled" };
      }
      if (prev.phase === "pop-exit") {
        return null;
      }
      return prev;
    });
  }, []);

  const handleOpenCardDeck = useCallback(
    (deckId: DeckId) => {
      const cur = navStateRef.current;
      stopSpeech();
      setTabTransition(null);
      if (cur.settingsOrder === "shuffle") {
        setShuffleSeed((prev) => nextShuffleSeed(prev));
      }
      const alreadyOverlay = isOverlayScreen(cur.screen);
      const nextSessionVersion = cur.sessionVersion + 1;
      overlayInstanceSeqRef.current += 1;
      overlayTransitionSeqRef.current += 1;
      setHomeMode("cards");
      setLastActiveDeck(deckId);
      setActiveDeck(deckId);
      setScreen("study");
      setSessionVersion(nextSessionVersion);
      setActiveOverlay({
        instanceId: overlayInstanceSeqRef.current,
        phase: alreadyOverlay ? "settled" : "push-enter",
        transitionId: overlayTransitionSeqRef.current,
        screen: "study",
        activeDeck: deckId,
        audioQuizDeck: null,
        activeGrammarUnitId: null,
        grammarLessonTab: "lesson",
        sessionVersion: nextSessionVersion,
        audioQuizSeed: cur.audioQuizSeed,
      });
      updateUrlParams(deckId, null);
    },
    [setLastActiveDeck]
  );

  const handleOpenAudioQuizDeck = useCallback((deckId: DeckId) => {
    const cur = navStateRef.current;
    stopSpeech();
    setTabTransition(null);
    const alreadyOverlay = isOverlayScreen(cur.screen);
    const nextSeed = nextShuffleSeed(cur.audioQuizSeed);
    overlayInstanceSeqRef.current += 1;
    overlayTransitionSeqRef.current += 1;
    setHomeMode("audio-quiz");
    setAudioQuizDeck(deckId);
    setAudioQuizSeed(nextSeed);
    setScreen("audio-quiz");
    setActiveOverlay({
      instanceId: overlayInstanceSeqRef.current,
      phase: alreadyOverlay ? "settled" : "push-enter",
      transitionId: overlayTransitionSeqRef.current,
      screen: "audio-quiz",
      activeDeck: null,
      audioQuizDeck: deckId,
      activeGrammarUnitId: null,
      grammarLessonTab: "lesson",
      sessionVersion: cur.sessionVersion,
      audioQuizSeed: nextSeed,
    });
    updateUrlParams(deckId, "audio-quiz");
  }, []);

  const handleResumeDeck = useCallback(
    (deckId: DeckId) => {
      handleOpenCardDeck(deckId);
    },
    [handleOpenCardDeck]
  );

  const handleStartAudioQuizQuick = useCallback(() => {
    const cur = navStateRef.current;
    stopSpeech();
    setTabTransition(null);
    const alreadyOverlay = isOverlayScreen(cur.screen);
    const nextSeed = nextShuffleSeed(cur.audioQuizSeed);
    overlayInstanceSeqRef.current += 1;
    overlayTransitionSeqRef.current += 1;
    setHomeMode("audio-quiz");
    setAudioQuizDeck("QUICK");
    setAudioQuizSeed(nextSeed);
    setScreen("audio-quiz");
    setActiveOverlay({
      instanceId: overlayInstanceSeqRef.current,
      phase: alreadyOverlay ? "settled" : "push-enter",
      transitionId: overlayTransitionSeqRef.current,
      screen: "audio-quiz",
      activeDeck: null,
      audioQuizDeck: "QUICK",
      activeGrammarUnitId: null,
      grammarLessonTab: "lesson",
      sessionVersion: cur.sessionVersion,
      audioQuizSeed: nextSeed,
    });
    updateUrlParams("QUICK", "audio-quiz");
  }, []);

  const handleRestartAudioQuiz = useCallback(() => {
    const nextSeed = nextShuffleSeed(navStateRef.current.audioQuizSeed);
    setAudioQuizSeed(nextSeed);
    setActiveOverlay((prev) =>
      prev && prev.screen === "audio-quiz"
        ? { ...prev, audioQuizSeed: nextSeed }
        : prev
    );
  }, []);

  const handleBackToDecks = useCallback(() => {
    beginOverlayPop("decks");
  }, [beginOverlayPop]);

  const handleNavigateHomeTab = useCallback(() => {
    navigateToPrimaryTab("home");
  }, [navigateToPrimaryTab]);

  const handleNavigateAudioTab = useCallback(() => {
    navigateToPrimaryTab("audio");
  }, [navigateToPrimaryTab]);

  const handleChangeHomeMode = useCallback(
    (mode: HomeStudyMode) => {
      navigateToPrimaryTab(mode === "audio-quiz" ? "audio" : "home");
    },
    [navigateToPrimaryTab]
  );

  const handleOpenList = useCallback(() => {
    navigateToPrimaryTab("list");
  }, [navigateToPrimaryTab]);

  const handleOpenGrammar = useCallback(() => {
    navigateToPrimaryTab("grammar", { resetGrammarSubView: true });
  }, [navigateToPrimaryTab]);

  const handleOpenHomeFeature = useCallback(
    (featureId: HomeFeatureId) => {
      switch (featureId) {
        case "grammar-roadmap":
          navigateToPrimaryTab("grammar", { grammarTab: "roadmap" });
          return;
        case "grammar-studio":
          navigateToPrimaryTab("grammar", { grammarTab: "studio" });
          return;
        case "grammar-labs":
          navigateToPrimaryTab("grammar", { grammarTab: "labs" });
          return;
        case "listening-comprehension":
          navigateToPrimaryTab("audio", { audioTab: "comprehension" });
          return;
        case "audio-quiz":
          navigateToPrimaryTab("audio", { audioTab: "words" });
          return;
        case "dictionary":
          navigateToPrimaryTab("list");
          return;
      }
    },
    [navigateToPrimaryTab]
  );

  const handleOpenGrammarUnit = useCallback(
    (unitId: string, initialTab: "lesson" | "practice" = "lesson") => {
      const cur = navStateRef.current;
      stopSpeech();
      setTabTransition(null);
      const alreadyOverlay = isOverlayScreen(cur.screen);
      overlayInstanceSeqRef.current += 1;
      overlayTransitionSeqRef.current += 1;
      setActiveGrammarUnitId(unitId);
      setGrammarLessonTab(initialTab);
      setScreen("grammar-lesson");
      setActiveOverlay({
        instanceId: overlayInstanceSeqRef.current,
        phase: alreadyOverlay ? "settled" : "push-enter",
        transitionId: overlayTransitionSeqRef.current,
        screen: "grammar-lesson",
        activeDeck: null,
        audioQuizDeck: null,
        activeGrammarUnitId: unitId,
        grammarLessonTab: initialTab,
        sessionVersion: cur.sessionVersion,
        audioQuizSeed: cur.audioQuizSeed,
      });
      updateUrlParams(null, "grammar", unitId);
    },
    []
  );

  const handleBackToGrammarRoadmap = useCallback(() => {
    beginOverlayPop("grammar");
  }, [beginOverlayPop]);

  const handleSelectMobileTab = useCallback(
    (tab: MobileBottomTabId) => {
      triggerHaptic("tap", navStateRef.current.settingsHaptics);
      if (tab === "settings") {
        setHasMountedSettings(true);
        setSettingsOpen(true);
        return;
      }
      if (tab === "grammar") {
        navigateToPrimaryTab("grammar");
        return;
      }
      if (tab === "list") {
        navigateToPrimaryTab("list");
        return;
      }
      if (tab === "audio-quiz") {
        navigateToPrimaryTab("audio");
        return;
      }
      navigateToPrimaryTab("home");
    },
    [navigateToPrimaryTab]
  );

  const handleUpdateSettings = useCallback(
    (patch: Partial<EnglishSettings>) => {
      const cur = navStateRef.current;
      const skipKnownChanged =
        patch.skipKnown !== undefined &&
        patch.skipKnown !== cur.settingsSkipKnown;
      const orderChanged =
        patch.order !== undefined && patch.order !== cur.settingsOrder;

      if (patch.order === "shuffle" && orderChanged) {
        setShuffleSeed((prev) => nextShuffleSeed(prev));
      }

      updateSettings(patch);

      if ((skipKnownChanged || orderChanged) && cur.screen === "study") {
        const nextVersion = cur.sessionVersion + 1;
        setSessionVersion(nextVersion);
        setActiveOverlay((prev) =>
          prev && prev.screen === "study"
            ? { ...prev, sessionVersion: nextVersion }
            : prev
        );
      }
    },
    [updateSettings]
  );

  const handleQuickToggleTheme = useCallback(() => {
    const cur = navStateRef.current;
    triggerHaptic("tap", cur.settingsHaptics);
    const nextTheme = cur.resolvedTheme === "dark" ? "light" : "dark";
    setResolvedTheme(applyThemeToDocument(nextTheme));
    updateSettings({ theme: nextTheme });
  }, [updateSettings]);

  const handleChangeDirection = useCallback(
    (direction: CardDirection) => {
      handleUpdateSettings({ direction });
    },
    [handleUpdateSettings]
  );

  const handleChangeOrder = useCallback(
    (order: DeckOrder) => {
      handleUpdateSettings({ order });
    },
    [handleUpdateSettings]
  );

  const handleToggleDirection = useCallback(() => {
    handleUpdateSettings({
      direction:
        navStateRef.current.settingsDirection === "en-tr" ? "tr-en" : "en-tr",
    });
  }, [handleUpdateSettings]);

  const handleToggleOrder = useCallback(() => {
    handleUpdateSettings({
      order:
        navStateRef.current.settingsOrder === "sequential"
          ? "shuffle"
          : "sequential",
    });
  }, [handleUpdateSettings]);

  const handleReshuffle = useCallback(() => {
    const nextVersion = navStateRef.current.sessionVersion + 1;
    setShuffleSeed((prev) => nextShuffleSeed(prev));
    setSessionVersion(nextVersion);
    setActiveOverlay((prev) =>
      prev && prev.screen === "study"
        ? { ...prev, sessionVersion: nextVersion }
        : prev
    );
  }, []);

  const handleJumpToSection = useCallback(
    (section: string) => {
      const cur = navStateRef.current;
      if (!cur.bundle || !cur.activeDeck || cur.activeDeck === "WEAK") return;
      const cursor = findSectionStartCursor(cur.bundle, cur.activeDeck, section);
      if (cur.settingsOrder === "shuffle") {
        updateSettings({ order: "sequential" });
      }
      setDeckCursor(cur.activeDeck, cursor);
      const nextVersion = cur.sessionVersion + 1;
      setSessionVersion(nextVersion);
      setActiveOverlay((prev) =>
        prev && prev.screen === "study"
          ? { ...prev, sessionVersion: nextVersion }
          : prev
      );
    },
    [setDeckCursor, updateSettings]
  );

  const handleRestartDeck = useCallback(() => {
    const cur = navStateRef.current;
    if (!cur.activeDeck) return;
    const nextVersion = cur.sessionVersion + 1;
    if (cur.settingsOrder === "shuffle") {
      setShuffleSeed((prev) => nextShuffleSeed(prev));
    } else {
      setDeckCursor(cur.activeDeck, 0);
    }
    setSessionVersion(nextVersion);
    setActiveOverlay((prev) =>
      prev && prev.screen === "study"
        ? { ...prev, sessionVersion: nextVersion }
        : prev
    );
  }, [setDeckCursor]);

  const handleResetCards = useCallback(() => {
    resetAllProgress();
    setSessionVersion((v) => v + 1);
    toast.success("Kart ilerlemesi sıfırlandı.");
  }, [resetAllProgress]);

  const handleResetGrammar = useCallback(() => {
    resetAllGrammar();
    resetAllGrammarLab();
    resetInteractiveLabsProgress();
    toast.success("Gramer ilerlemesi sıfırlandı.");
  }, [resetAllGrammar, resetAllGrammarLab]);

  const handleResetAudioQuiz = useCallback(() => {
    resetAudioQuizStats();
    resetListeningProgress();
    toast.success("Duy ve Seç ve Dinle ve Anla ilerlemesi sıfırlandı.");
  }, []);

  const handleResetAll = useCallback(() => {
    resetAllProgress();
    resetAllGrammar();
    resetAllGrammarLab();
    resetInteractiveLabsProgress();
    resetAudioQuizStats();
    resetListeningProgress();
    setSessionVersion((v) => v + 1);
    toast.success("Tüm ilerleme sıfırlandı.");
  }, [resetAllGrammar, resetAllGrammarLab, resetAllProgress]);

  const handleMarkListItem = useCallback(
    (id: string, status: Extract<MasteryStatus, "biliyorum" | "bilmiyorum">) => {
      setStatus(id, status);
    },
    [setStatus]
  );

  const handleMarkNetworkStatus = useCallback(
    (id: string, status: Extract<MasteryStatus, "biliyorum" | "bilmiyorum">) => {
      setStatus(id, status, undefined, { recordUndo: false });
    },
    [setStatus]
  );

  const handleOpenSettings = useCallback(() => {
    setHasMountedSettings(true);
    setSettingsOpen(true);
  }, []);

  const handleCloseSettings = useCallback(() => {
    setSettingsOpen(false);
  }, []);

  const handleOpenWeakDeck = useCallback(() => {
    handleOpenCardDeck("WEAK");
  }, [handleOpenCardDeck]);

  const handleSelectGrammarLessonUnit = useCallback(
    (unitId: string) => {
      handleOpenGrammarUnit(unitId, "lesson");
    },
    [handleOpenGrammarUnit]
  );

  // Memoize each keep-alive tab element so switching tabs preserves identical React children refs (0ms bailout!)
  const homeTabElement = useMemo(() => {
    if (!bundle) return null;
    return (
      <DeckList
        bundle={bundle}
        progress={progress}
        customWeakWords={customWeakWords}
        deckCursor={deckCursor}
        lastActiveDeck={lastActiveDeck}
        grammarSnapshot={grammarSnapshot}
        grammarLabSnapshot={grammarLabSnapshot}
        homeMode="cards"
        audioSubTab="words"
        audioQuizDifficulty="similar"
        audioQuizLength={10}
        direction={settings.direction}
        order={settings.order}
        resolvedTheme={resolvedTheme}
        settings={settings}
        settingsOpen={false}
        sharedDeckData={sharedDeckData}
        sharedResumeSuggestion={sharedResumeSuggestion}
        onUpdateSettings={updateSettings}
        onChangeHomeMode={handleChangeHomeMode}
        onChangeAudioSubTab={setAudioSubTab}
        onChangeAudioQuizDifficulty={setAudioQuizDifficulty}
        onChangeAudioQuizLength={setAudioQuizLength}
        onStartAudioQuizQuick={handleStartAudioQuizQuick}
        onToggleTheme={handleQuickToggleTheme}
        onChangeDirection={handleChangeDirection}
        onChangeOrder={handleChangeOrder}
        onSelectDeck={handleOpenCardDeck}
        onResumeDeck={handleResumeDeck}
        onOpenFeature={handleOpenHomeFeature}
        onOpenList={handleOpenList}
        onOpenGrammar={handleOpenGrammar}
        onOpenSettings={handleOpenSettings}
      />
    );
  }, [
    bundle,
    customWeakWords,
    deckCursor,
    grammarLabSnapshot,
    grammarSnapshot,
    handleChangeDirection,
    handleChangeHomeMode,
    handleChangeOrder,
    handleOpenCardDeck,
    handleOpenGrammar,
    handleOpenHomeFeature,
    handleOpenList,
    handleOpenSettings,
    handleQuickToggleTheme,
    handleResumeDeck,
    handleStartAudioQuizQuick,
    lastActiveDeck,
    progress,
    resolvedTheme,
    settings,
    sharedDeckData,
    sharedResumeSuggestion,
    updateSettings,
  ]);

  const grammarTabElement = useMemo(() => {
    if (!mountedTabs.grammar) return null;
    return (
      <Suspense fallback={<ScreenChunkFallback />}>
        <GrammarRoadmapScreen
          snapshot={grammarSnapshot}
          labSnapshot={grammarLabSnapshot}
          settings={settings}
          resolvedTheme={resolvedTheme}
          initialWorkspace={grammarWorkspace}
          workspaceSyncKey={grammarWorkspaceNonce}
          onSelectUnit={handleOpenGrammarUnit}
          onRecordAttempt={recordGrammarAttempt}
          onMarkLabCompleted={markGrammarLabCompleted}
          onMarkLabTopicDrillCompleted={markGrammarLabTopicDrillCompleted}
          onRecordLabMistake={recordGrammarLabMistake}
          onRecordLabSrsReview={recordGrammarLabSrsReview}
          onRemoveLabMistake={removeGrammarLabMistake}
          onNavigateCards={handleNavigateHomeTab}
          onNavigateAudioQuiz={handleNavigateAudioTab}
          onNavigateList={handleOpenList}
          onToggleTheme={handleQuickToggleTheme}
          onOpenSettings={handleOpenSettings}
        />
      </Suspense>
    );
  }, [
    grammarLabSnapshot,
    grammarSnapshot,
    grammarWorkspace,
    grammarWorkspaceNonce,
    handleNavigateAudioTab,
    handleNavigateHomeTab,
    handleOpenGrammarUnit,
    handleOpenList,
    handleOpenSettings,
    handleQuickToggleTheme,
    markGrammarLabCompleted,
    markGrammarLabTopicDrillCompleted,
    mountedTabs.grammar,
    recordGrammarAttempt,
    recordGrammarLabMistake,
    recordGrammarLabSrsReview,
    removeGrammarLabMistake,
    resolvedTheme,
    settings,
  ]);

  const audioSettingsOpen =
    activePrimaryTab === "audio" && audioSubTab === "comprehension"
      ? settingsOpen
      : false;

  const audioTabElement = useMemo(() => {
    if (!bundle || !mountedTabs.audio) return null;
    return (
      <DeckList
        bundle={bundle}
        progress={progress}
        customWeakWords={customWeakWords}
        deckCursor={deckCursor}
        lastActiveDeck={lastActiveDeck}
        grammarSnapshot={grammarSnapshot}
        grammarLabSnapshot={grammarLabSnapshot}
        homeMode="audio-quiz"
        audioSubTab={audioSubTab}
        audioQuizDifficulty={audioQuizDifficulty}
        audioQuizLength={audioQuizLength}
        direction={settings.direction}
        order={settings.order}
        resolvedTheme={resolvedTheme}
        settings={settings}
        settingsOpen={audioSettingsOpen}
        sharedDeckData={sharedDeckData}
        onUpdateSettings={updateSettings}
        onChangeHomeMode={handleChangeHomeMode}
        onChangeAudioSubTab={setAudioSubTab}
        onChangeAudioQuizDifficulty={setAudioQuizDifficulty}
        onChangeAudioQuizLength={setAudioQuizLength}
        onStartAudioQuizQuick={handleStartAudioQuizQuick}
        onToggleTheme={handleQuickToggleTheme}
        onChangeDirection={handleChangeDirection}
        onChangeOrder={handleChangeOrder}
        onSelectDeck={handleOpenAudioQuizDeck}
        onResumeDeck={handleResumeDeck}
        onOpenFeature={handleOpenHomeFeature}
        onOpenList={handleOpenList}
        onOpenGrammar={handleOpenGrammar}
        onOpenSettings={handleOpenSettings}
      />
    );
  }, [
    audioQuizDifficulty,
    audioQuizLength,
    audioSettingsOpen,
    audioSubTab,
    bundle,
    customWeakWords,
    deckCursor,
    grammarLabSnapshot,
    grammarSnapshot,
    handleChangeDirection,
    handleChangeHomeMode,
    handleChangeOrder,
    handleOpenAudioQuizDeck,
    handleOpenGrammar,
    handleOpenHomeFeature,
    handleOpenList,
    handleOpenSettings,
    handleQuickToggleTheme,
    handleResumeDeck,
    handleStartAudioQuizQuick,
    lastActiveDeck,
    mountedTabs.audio,
    progress,
    resolvedTheme,
    settings,
    sharedDeckData,
    updateSettings,
  ]);

  const listTabElement = useMemo(() => {
    if (!bundle || !mountedTabs.list) return null;
    return (
      <Suspense fallback={<ScreenChunkFallback />}>
        <WordList
          bundle={bundle}
          progress={progress}
          settings={settings}
          resolvedTheme={resolvedTheme}
          closeSheetRef={wordListCloseSheetRef}
          onBack={handleNavigateHomeTab}
          onNavigateGrammar={handleOpenGrammar}
          onNavigateAudioQuiz={handleNavigateAudioTab}
          onToggleTheme={handleQuickToggleTheme}
          onOpenSettings={handleOpenSettings}
          onMarkItem={handleMarkListItem}
        />
      </Suspense>
    );
  }, [
    bundle,
    handleMarkListItem,
    handleNavigateAudioTab,
    handleNavigateHomeTab,
    handleOpenGrammar,
    handleOpenSettings,
    handleQuickToggleTheme,
    mountedTabs.list,
    progress,
    resolvedTheme,
    settings,
  ]);

  const overlayInstanceId = activeOverlay?.instanceId ?? 0;
  const overlayScreen = activeOverlay?.screen ?? null;
  const overlayDeck = activeOverlay?.activeDeck ?? null;
  const overlayAudioDeck = activeOverlay?.audioQuizDeck ?? null;
  const overlayGrammarUnitId = activeOverlay?.activeGrammarUnitId ?? null;
  const overlayGrammarTab = activeOverlay?.grammarLessonTab ?? "lesson";
  const overlaySessionVersion = activeOverlay?.sessionVersion ?? 0;
  const overlayAudioSeed = activeOverlay?.audioQuizSeed ?? 0;

  // Memoized independent of `phase` / `transitionId` so push->settled and settled->pop-exit cause 0ms overlay re-render!
  const overlayElement = useMemo(() => {
    if (!bundle || !overlayScreen) return null;
    if (overlayScreen === "study" && overlayDeck) {
      return (
        <Suspense fallback={<ScreenChunkFallback />}>
          <StudyScreen
            key={`${overlayDeck}:${overlaySessionVersion}`}
            bundle={bundle}
            deckId={overlayDeck}
            initialCursor={deckCursor[overlayDeck] ?? 0}
            shuffleSeed={shuffleSeed}
            progress={progress}
            customWeakWords={customWeakWords}
            settings={settings}
            undoStack={undoStack}
            settingsOpen={settingsOpen}
            onBackToDecks={handleBackToDecks}
            onOpenSettings={handleOpenSettings}
            onOpenWeakDeck={handleOpenWeakDeck}
            onRestartDeck={handleRestartDeck}
            onToggleDirection={handleToggleDirection}
            onToggleOrder={handleToggleOrder}
            onReshuffle={handleReshuffle}
            onCommitStatus={setStatus}
            onMarkNetworkStatus={handleMarkNetworkStatus}
            onUndo={undo}
          />
        </Suspense>
      );
    }
    if (overlayScreen === "audio-quiz" && overlayAudioDeck) {
      return (
        <Suspense fallback={<ScreenChunkFallback />}>
          <AudioQuizScreen
            key={`${overlayAudioDeck}:${overlayAudioSeed}`}
            bundle={bundle}
            deckId={overlayAudioDeck}
            difficulty={audioQuizDifficulty}
            roundLength={audioQuizLength}
            seed={overlayAudioSeed}
            progress={progress}
            customWeakWords={customWeakWords}
            settings={settings}
            settingsOpen={settingsOpen}
            onBackToDecks={handleBackToDecks}
            onOpenSettings={handleOpenSettings}
            onRestartRound={handleRestartAudioQuiz}
            onMarkStatus={handleMarkListItem}
          />
        </Suspense>
      );
    }
    if (overlayScreen === "grammar-lesson") {
      const unit = getGrammarUnitById(overlayGrammarUnitId);
      if (!unit) return null;
      return (
        <Suspense fallback={<ScreenChunkFallback />}>
          <GrammarLessonScreen
            unit={unit}
            progress={grammarSnapshot.units[unit.id]}
            bundle={bundle}
            settings={settings}
            initialTab={overlayGrammarTab}
            onBackToRoadmap={handleBackToGrammarRoadmap}
            onSelectUnit={handleSelectGrammarLessonUnit}
            onMarkLessonRead={markGrammarLessonRead}
            onRecordAttempt={recordGrammarAttempt}
          />
        </Suspense>
      );
    }
    return null;
  }, [
    audioQuizDifficulty,
    audioQuizLength,
    bundle,
    customWeakWords,
    deckCursor,
    grammarSnapshot.units,
    handleBackToDecks,
    handleBackToGrammarRoadmap,
    handleMarkListItem,
    handleMarkNetworkStatus,
    handleOpenSettings,
    handleOpenWeakDeck,
    handleReshuffle,
    handleRestartAudioQuiz,
    handleRestartDeck,
    handleSelectGrammarLessonUnit,
    handleToggleDirection,
    handleToggleOrder,
    markGrammarLessonRead,
    overlayAudioDeck,
    overlayAudioSeed,
    overlayDeck,
    overlayGrammarTab,
    overlayGrammarUnitId,
    overlayInstanceId,
    overlayScreen,
    overlaySessionVersion,
    progress,
    recordGrammarAttempt,
    setStatus,
    settings,
    settingsOpen,
    shuffleSeed,
    undo,
    undoStack,
  ]);

  if (loadError) {
    return (
      <div className="app-atmosphere flex h-full w-full flex-col items-center justify-center px-6 text-center">
        <div className="glass-card max-w-sm rounded-[28px] px-6 py-8">
          <p className="text-sm text-foreground">{loadError}</p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="glass-control mt-5 inline-flex min-h-[48px] items-center justify-center rounded-2xl px-6 text-sm font-medium text-foreground"
          >
            Yeniden dene
          </button>
        </div>
      </div>
    );
  }

  const isAppReady = Boolean(bundle && hydrated);
  const overlayTransitioning =
    activeOverlay?.phase === "push-enter" ||
    activeOverlay?.phase === "pop-exit";
  const activeUnderlayRole =
    activeOverlay?.phase === "push-enter"
      ? "push-underlay"
      : activeOverlay?.phase === "pop-exit"
        ? "pop-underlay"
        : null;
  const activeOverlayTransitionId = activeOverlay?.transitionId ?? 0;

  const homeLayerMode = resolveTabLayerMode({
    tab: "home",
    activeTab: activePrimaryTab,
    exitingTab: tabTransition?.from ?? null,
    overlayActive,
    overlayTransitioning,
  });
  const grammarLayerMode = resolveTabLayerMode({
    tab: "grammar",
    activeTab: activePrimaryTab,
    exitingTab: tabTransition?.from ?? null,
    overlayActive,
    overlayTransitioning,
  });
  const audioLayerMode = resolveTabLayerMode({
    tab: "audio",
    activeTab: activePrimaryTab,
    exitingTab: tabTransition?.from ?? null,
    overlayActive,
    overlayTransitioning,
  });
  const listLayerMode = resolveTabLayerMode({
    tab: "list",
    activeTab: activePrimaryTab,
    exitingTab: tabTransition?.from ?? null,
    overlayActive,
    overlayTransitioning,
  });

  const activeTabDirection = tabTransition?.direction ?? 1;
  const activeTabTransitionId = tabTransition?.id ?? 0;

  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domMax} strict>
        {startedWithWelcome ? (
          <>
            <ShopifyPortalTransition
              active={entryPhase === "transitioning"}
              origin={portalOrigin}
              onComplete={handlePortalComplete}
              onFrame={handlePortalFrame}
            />
            <WelcomeStackReveal
              open={entryPhase === "welcome"}
              ready={isAppReady}
              totalWords={bundle?.total}
              hapticsEnabled={settings.haptics}
              onEnter={handleEnterFromWelcome}
            />
          </>
        ) : (
          <FreshStartLoader ready={isAppReady} totalWords={bundle?.total} />
        )}

        {isAppReady && bundle && (entryPhase !== "welcome" || welcomeSettled) ? (
          <WordLookupProvider
            bundle={bundle}
            progress={progress}
            onAddWeakWord={addWeakWordFromLookup}
            onRemoveWeakWord={removeWeakWordFromLookup}
            hapticsEnabled={settings.haptics}
          >
            <GrammarSpeakProvider settings={settings}>
              <div
                ref={appShellRef}
                data-testid="english-app"
                style={
                  entryPhase === "welcome"
                    ? { visibility: "hidden", pointerEvents: "none" }
                    : undefined
                }
                className="app-atmosphere relative flex h-full w-full flex-col overflow-hidden text-foreground"
              >
                <OfflineBanner />

                {/* Unified Keep-Alive Tab Stage + Continuous Push/Pop Overlay */}
                <div className="relative min-h-0 flex-1 overflow-hidden">
                  {/* Tab 0: Anasayfa */}
                  {mountedTabs.home ? (
                    <KeepAliveTabLayer
                      tabId="home"
                      mode={homeLayerMode}
                      direction={
                        homeLayerMode === "entering" ||
                        homeLayerMode === "exiting"
                          ? activeTabDirection
                          : 1
                      }
                      transitionId={
                        homeLayerMode === "entering" ||
                        homeLayerMode === "exiting"
                          ? activeTabTransitionId
                          : 0
                      }
                      overlayUnderlayRole={
                        activePrimaryTab === "home" ? activeUnderlayRole : null
                      }
                      overlayTransitionId={
                        activePrimaryTab === "home" && activeUnderlayRole
                          ? activeOverlayTransitionId
                          : 0
                      }
                      onEnterSettled={handleTabEnterSettled}
                    >
                      {homeTabElement}
                    </KeepAliveTabLayer>
                  ) : null}

                  {/* Tab 1: Gramer */}
                  {mountedTabs.grammar ? (
                    <KeepAliveTabLayer
                      tabId="grammar"
                      mode={grammarLayerMode}
                      direction={
                        grammarLayerMode === "entering" ||
                        grammarLayerMode === "exiting"
                          ? activeTabDirection
                          : 1
                      }
                      transitionId={
                        grammarLayerMode === "entering" ||
                        grammarLayerMode === "exiting"
                          ? activeTabTransitionId
                          : 0
                      }
                      overlayUnderlayRole={
                        activePrimaryTab === "grammar"
                          ? activeUnderlayRole
                          : null
                      }
                      overlayTransitionId={
                        activePrimaryTab === "grammar" && activeUnderlayRole
                          ? activeOverlayTransitionId
                          : 0
                      }
                      onEnterSettled={handleTabEnterSettled}
                    >
                      {grammarTabElement}
                    </KeepAliveTabLayer>
                  ) : null}

                  {/* Tab 2: Duy ve Seç / Dinle ve Anla */}
                  {mountedTabs.audio ? (
                    <KeepAliveTabLayer
                      tabId="audio"
                      mode={audioLayerMode}
                      direction={
                        audioLayerMode === "entering" ||
                        audioLayerMode === "exiting"
                          ? activeTabDirection
                          : 1
                      }
                      transitionId={
                        audioLayerMode === "entering" ||
                        audioLayerMode === "exiting"
                          ? activeTabTransitionId
                          : 0
                      }
                      overlayUnderlayRole={
                        activePrimaryTab === "audio" ? activeUnderlayRole : null
                      }
                      overlayTransitionId={
                        activePrimaryTab === "audio" && activeUnderlayRole
                          ? activeOverlayTransitionId
                          : 0
                      }
                      onEnterSettled={handleTabEnterSettled}
                    >
                      {audioTabElement}
                    </KeepAliveTabLayer>
                  ) : null}

                  {/* Tab 3: Sözlük */}
                  {mountedTabs.list ? (
                    <KeepAliveTabLayer
                      tabId="list"
                      mode={listLayerMode}
                      direction={
                        listLayerMode === "entering" ||
                        listLayerMode === "exiting"
                          ? activeTabDirection
                          : 1
                      }
                      transitionId={
                        listLayerMode === "entering" ||
                        listLayerMode === "exiting"
                          ? activeTabTransitionId
                          : 0
                      }
                      overlayUnderlayRole={
                        activePrimaryTab === "list" ? activeUnderlayRole : null
                      }
                      overlayTransitionId={
                        activePrimaryTab === "list" && activeUnderlayRole
                          ? activeOverlayTransitionId
                          : 0
                      }
                      onEnterSettled={handleTabEnterSettled}
                    >
                      {listTabElement}
                    </KeepAliveTabLayer>
                  ) : null}

                  {/* Continuous Drill-Down Overlay (Push from right -> Settled -> Pop out to right WITHOUT remount!) */}
                  {activeOverlay ? (
                    <DrilldownOverlayLayer
                      key={`overlay-${activeOverlay.instanceId}`}
                      role={activeOverlay.phase}
                      transitionId={activeOverlay.transitionId}
                      onAnimationComplete={handleOverlayAnimationComplete}
                    >
                      {overlayElement}
                    </DrilldownOverlayLayer>
                  ) : null}
                </div>

                <MobileBottomNav
                  visible={shouldShowMobileBottomNav(screen)}
                  activeTab={resolveMobileBottomNavTab({
                    screen,
                    homeMode,
                    settingsOpen,
                  })}
                  onSelectTab={handleSelectMobileTab}
                />

                {hasMountedSettings ? (
                  <Suspense fallback={null}>
                    <SettingsSheet
                      open={settingsOpen}
                      onClose={handleCloseSettings}
                      bundle={bundle}
                      progress={progress}
                      deckCursor={deckCursor}
                      grammarSnapshot={grammarSnapshot}
                      grammarLabSnapshot={grammarLabSnapshot}
                      activeDeck={screen === "study" ? activeDeck : null}
                      settings={settings}
                      onUpdateSettings={handleUpdateSettings}
                      onJumpToSection={handleJumpToSection}
                      onRestartDeck={handleRestartDeck}
                      onResetCards={handleResetCards}
                      onResetGrammar={handleResetGrammar}
                      onResetAudioQuiz={handleResetAudioQuiz}
                      onResetAll={handleResetAll}
                    />
                  </Suspense>
                ) : null}
              </div>
            </GrammarSpeakProvider>
          </WordLookupProvider>
        ) : null}
      </LazyMotion>
    </MotionConfig>
  );
}
