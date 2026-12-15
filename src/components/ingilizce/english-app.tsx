"use client";

import {
  lazy,
  startTransition,
  Suspense,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import {
  AnimatePresence,
  domMax,
  LazyMotion,
  m,
  MotionConfig,
} from "motion/react";
import { toast } from "sonner";
import {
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
import { loadLexiconBundle } from "@/lib/ingilizce/lexicon-loader";
import {
  SCREEN_TRANSITION,
  SCREEN_VARIANTS,
} from "@/lib/ingilizce/motion-presets";
import {
  advanceEntryPhase,
  DEFAULT_PORTAL_ORIGIN,
  resolveInitialEntryPhase,
  type AppEntryPhase,
  type PortalOrigin,
} from "@/lib/ingilizce/portal-transition";
import {
  resolveMobileBottomNavTab,
  shouldShowMobileBottomNav,
  type MobileBottomTabId,
} from "@/lib/ingilizce/resume-deck";
import { configureSpeechPreferences } from "@/lib/ingilizce/speech";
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
import { DeckList, type HomeStudyMode } from "./deck-list";
import { FreshStartLoader } from "./fresh-start-loader";
import { GrammarSpeakProvider } from "./grammar-speak-context";
import { MobileBottomNav } from "./mobile-bottom-nav";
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

type ScreenMode =
  | "decks"
  | "study"
  | "audio-quiz"
  | "list"
  | "grammar"
  | "grammar-lesson";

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

export function EnglishApp() {
  const [bundle, setBundle] = useState<LexiconBundle | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [screen, setScreen] = useState<ScreenMode>("decks");
  const [navDirection, setNavDirection] = useState<1 | -1>(1);
  const [homeMode, setHomeMode] = useState<HomeStudyMode>("cards");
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
  const [startedWithWelcome] = useState<boolean>(() =>
    typeof window !== "undefined"
      ? shouldShowWelcomeIntro(window.location.search)
      : true
  );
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
    settings,
    deckCursor,
    lastActiveDeck,
    undoStack,
    setStatus,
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
    if (welcomeSettled || entryPhase !== "welcome") {
      setWelcomeSettled(true);
      return;
    }
    const timer = window.setTimeout(() => {
      startTransition(() => setWelcomeSettled(true));
    }, 980);
    return () => window.clearTimeout(timer);
  }, [entryPhase, welcomeSettled]);

  // Quietly pre-warm secondary screen chunks and phrase index when the browser is idle after app entry
  useEffect(() => {
    if (entryPhase !== "ready" || !bundle) return;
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

    runIdle(
      () => {
        void import("./study-screen");
        void import("./grammar-roadmap-screen");
      },
      900,
      2400
    );

    runIdle(
      () => {
        void import("@/lib/ingilizce/phrase-chunks").then((mod) => {
          if (!cancelled) mod.warmPhraseIndex(bundle);
        });
      },
      1900,
      3200
    );

    return () => {
      cancelled = true;
      for (const t of timers) window.clearTimeout(t);
      for (const id of handles) w.cancelIdleCallback?.(id);
    };
  }, [bundle, entryPhase]);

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
            const matchedUnit = getGrammarUnitById(paramUnit);
            if (matchedUnit) {
              setActiveGrammarUnitId(matchedUnit.id);
              setGrammarLessonTab("lesson");
              setScreen("grammar-lesson");
            } else {
              setScreen("grammar");
            }
          } else if (paramMode === "audio-quiz") {
            setHomeMode("audio-quiz");
            if (paramDeck === "QUICK" || isDeckId(paramDeck)) {
              setAudioQuizDeck(paramDeck);
              setScreen("audio-quiz");
            }
          } else if (isDeckId(paramDeck)) {
            setActiveDeck(paramDeck);
            setScreen("study");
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

  const handleOpenDeck = useCallback(
    (deckId: DeckId) => {
      setNavDirection(1);
      if (homeMode === "audio-quiz") {
        setAudioQuizDeck(deckId);
        setAudioQuizSeed((prev) => nextShuffleSeed(prev));
        setScreen("audio-quiz");
        updateUrlParams(deckId, "audio-quiz");
        return;
      }
      if (settings.order === "shuffle") {
        setShuffleSeed((prev) => nextShuffleSeed(prev));
      }
      setLastActiveDeck(deckId);
      setActiveDeck(deckId);
      setScreen("study");
      setSessionVersion((v) => v + 1);
      updateUrlParams(deckId, null);
    },
    [homeMode, setLastActiveDeck, settings.order]
  );

  const handleResumeDeck = useCallback(
    (deckId: DeckId) => {
      setNavDirection(1);
      setHomeMode("cards");
      if (settings.order === "shuffle") {
        setShuffleSeed((prev) => nextShuffleSeed(prev));
      }
      setLastActiveDeck(deckId);
      setActiveDeck(deckId);
      setScreen("study");
      setSessionVersion((v) => v + 1);
      updateUrlParams(deckId, null);
    },
    [setLastActiveDeck, settings.order]
  );

  const handleStartAudioQuizQuick = useCallback(() => {
    setNavDirection(1);
    setAudioQuizDeck("QUICK");
    setAudioQuizSeed((prev) => nextShuffleSeed(prev));
    setScreen("audio-quiz");
    updateUrlParams("QUICK", "audio-quiz");
  }, []);

  const handleRestartAudioQuiz = useCallback(() => {
    setAudioQuizSeed((prev) => nextShuffleSeed(prev));
  }, []);

  const handleBackToDecks = useCallback(() => {
    setNavDirection(-1);
    setScreen("decks");
    setActiveDeck(null);
    setAudioQuizDeck(null);
    updateUrlParams(null, null);
  }, []);

  const handleOpenList = useCallback(() => {
    setNavDirection(1);
    setScreen("list");
    setActiveDeck(null);
    setAudioQuizDeck(null);
    updateUrlParams(null, null);
  }, []);

  const handleOpenGrammar = useCallback(() => {
    setNavDirection(1);
    setScreen("grammar");
    setActiveDeck(null);
    setAudioQuizDeck(null);
    updateUrlParams(null, "grammar", null);
  }, []);

  const handleOpenGrammarUnit = useCallback(
    (unitId: string, initialTab: "lesson" | "practice" = "lesson") => {
      setNavDirection(1);
      setActiveGrammarUnitId(unitId);
      setGrammarLessonTab(initialTab);
      setScreen("grammar-lesson");
      updateUrlParams(null, "grammar", unitId);
    },
    []
  );

  const handleBackToGrammarRoadmap = useCallback(() => {
    setNavDirection(-1);
    setScreen("grammar");
    updateUrlParams(null, "grammar", null);
  }, []);

  const handleNavigateCardsFromGrammar = useCallback(() => {
    setNavDirection(-1);
    setHomeMode("cards");
    setScreen("decks");
    setActiveDeck(null);
    setAudioQuizDeck(null);
    updateUrlParams(null, null);
  }, []);

  const handleNavigateAudioQuizFromGrammar = useCallback(() => {
    setNavDirection(-1);
    setHomeMode("audio-quiz");
    setScreen("decks");
    setActiveDeck(null);
    setAudioQuizDeck(null);
    updateUrlParams(null, null);
  }, []);

  const handleSelectMobileTab = useCallback(
    (tab: MobileBottomTabId) => {
      triggerHaptic("tap", settings.haptics);
      if (tab === "settings") {
        setHasMountedSettings(true);
        setSettingsOpen(true);
        return;
      }
      setSettingsOpen(false);
      startTransition(() => {
        if (tab === "grammar") {
          if (screen !== "grammar") {
            setNavDirection(screen === "decks" ? 1 : -1);
            setScreen("grammar");
            setActiveDeck(null);
            setAudioQuizDeck(null);
            updateUrlParams(null, "grammar", null);
          }
          return;
        }
        if (tab === "list") {
          if (screen !== "list") {
            setNavDirection(1);
            setScreen("list");
            setActiveDeck(null);
            setAudioQuizDeck(null);
            updateUrlParams(null, null);
          }
          return;
        }
        const nextHomeMode: HomeStudyMode =
          tab === "audio-quiz" ? "audio-quiz" : "cards";
        setHomeMode(nextHomeMode);
        if (screen !== "decks") {
          setNavDirection(-1);
          setScreen("decks");
          setActiveDeck(null);
          setAudioQuizDeck(null);
          updateUrlParams(null, null);
        }
      });
    },
    [screen, settings.haptics]
  );

  const handleUpdateSettings = useCallback(
    (patch: Partial<EnglishSettings>) => {
      const skipKnownChanged =
        patch.skipKnown !== undefined &&
        patch.skipKnown !== settings.skipKnown;
      const orderChanged =
        patch.order !== undefined && patch.order !== settings.order;

      if (patch.order === "shuffle" && orderChanged) {
        setShuffleSeed((prev) => nextShuffleSeed(prev));
      }

      updateSettings(patch);

      // Yön (EN → TR / TR → EN) değişiminde mevcut kart korunur;
      // sıra veya bildiklerimi atla değişiminde oturum kuyruğu yeniden kurulur.
      if ((skipKnownChanged || orderChanged) && screen === "study") {
        setSessionVersion((v) => v + 1);
      }
    },
    [screen, settings.order, settings.skipKnown, updateSettings]
  );

  const handleQuickToggleTheme = useCallback(() => {
    triggerHaptic("tap", settings.haptics);
    const nextTheme = resolvedTheme === "dark" ? "light" : "dark";
    setResolvedTheme(applyThemeToDocument(nextTheme));
    updateSettings({ theme: nextTheme });
  }, [resolvedTheme, settings.haptics, updateSettings]);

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
      direction: settings.direction === "en-tr" ? "tr-en" : "en-tr",
    });
  }, [handleUpdateSettings, settings.direction]);

  const handleToggleOrder = useCallback(() => {
    handleUpdateSettings({
      order: settings.order === "sequential" ? "shuffle" : "sequential",
    });
  }, [handleUpdateSettings, settings.order]);

  const handleReshuffle = useCallback(() => {
    setShuffleSeed((prev) => nextShuffleSeed(prev));
    setSessionVersion((v) => v + 1);
  }, []);

  const handleJumpToSection = useCallback(
    (section: string) => {
      if (!bundle || !activeDeck || activeDeck === "WEAK") return;
      const cursor = findSectionStartCursor(bundle, activeDeck, section);
      if (settings.order === "shuffle") {
        updateSettings({ order: "sequential" });
      }
      setDeckCursor(activeDeck, cursor);
      setSessionVersion((v) => v + 1);
    },
    [activeDeck, bundle, setDeckCursor, settings.order, updateSettings]
  );

  const handleRestartDeck = useCallback(() => {
    if (!activeDeck) return;
    if (settings.order === "shuffle") {
      // Karışık modda yeniden başlatma yeni bir karıştırma turu açar; sıralı konum korunur.
      setShuffleSeed((prev) => nextShuffleSeed(prev));
      setSessionVersion((v) => v + 1);
      return;
    }
    setDeckCursor(activeDeck, 0);
    setSessionVersion((v) => v + 1);
  }, [activeDeck, setDeckCursor, settings.order]);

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
    setNavDirection(1);
    setHomeMode("cards");
    setLastActiveDeck("WEAK");
    setActiveDeck("WEAK");
    setScreen("study");
    setSessionVersion((v) => v + 1);
    updateUrlParams("WEAK", null);
  }, [setLastActiveDeck]);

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
          <WordLookupProvider bundle={bundle} hapticsEnabled={settings.haptics}>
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
              <div className="relative min-h-0 flex-1 overflow-hidden">
              <AnimatePresence initial={false} custom={navDirection}>
                {screen === "decks" ? (
                  <m.div
                    key="screen-decks"
                    custom={navDirection}
                    variants={SCREEN_VARIANTS}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    transition={SCREEN_TRANSITION}
                    className="absolute inset-0 h-full w-full bg-background"
                  >
                  <DeckList
                    bundle={bundle}
                    progress={progress}
                    deckCursor={deckCursor}
                    lastActiveDeck={lastActiveDeck}
                    homeMode={homeMode}
                    audioQuizDifficulty={audioQuizDifficulty}
                    audioQuizLength={audioQuizLength}
                    direction={settings.direction}
                    order={settings.order}
                    resolvedTheme={resolvedTheme}
                    settings={settings}
                    settingsOpen={settingsOpen}
                    onUpdateSettings={updateSettings}
                    onChangeHomeMode={setHomeMode}
                    onChangeAudioQuizDifficulty={setAudioQuizDifficulty}
                    onChangeAudioQuizLength={setAudioQuizLength}
                    onStartAudioQuizQuick={handleStartAudioQuizQuick}
                    onToggleTheme={handleQuickToggleTheme}
                    onChangeDirection={handleChangeDirection}
                    onChangeOrder={handleChangeOrder}
                    onSelectDeck={handleOpenDeck}
                    onResumeDeck={handleResumeDeck}
                    onOpenList={handleOpenList}
                    onOpenGrammar={handleOpenGrammar}
                    onOpenSettings={handleOpenSettings}
                  />
                  </m.div>
                ) : null}

                {screen === "study" && activeDeck ? (
                  <m.div
                    key={`screen-study-${activeDeck}`}
                    custom={navDirection}
                    variants={SCREEN_VARIANTS}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    transition={SCREEN_TRANSITION}
                    className="absolute inset-0 h-full w-full bg-background"
                  >
                  <Suspense fallback={<ScreenChunkFallback />}>
                    <StudyScreen
                      key={`${activeDeck}:${sessionVersion}`}
                      bundle={bundle}
                      deckId={activeDeck}
                      initialCursor={deckCursor[activeDeck] ?? 0}
                      shuffleSeed={shuffleSeed}
                      progress={progress}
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
                  </m.div>
                ) : null}

                {screen === "audio-quiz" && audioQuizDeck ? (
                  <m.div
                    key={`screen-audio-quiz-${audioQuizDeck}`}
                    custom={navDirection}
                    variants={SCREEN_VARIANTS}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    transition={SCREEN_TRANSITION}
                    className="absolute inset-0 h-full w-full bg-background"
                  >
                  <Suspense fallback={<ScreenChunkFallback />}>
                    <AudioQuizScreen
                      key={`${audioQuizDeck}:${audioQuizSeed}`}
                      bundle={bundle}
                      deckId={audioQuizDeck}
                      difficulty={audioQuizDifficulty}
                      roundLength={audioQuizLength}
                      seed={audioQuizSeed}
                      progress={progress}
                      settings={settings}
                      settingsOpen={settingsOpen}
                      onBackToDecks={handleBackToDecks}
                      onOpenSettings={handleOpenSettings}
                      onRestartRound={handleRestartAudioQuiz}
                      onMarkStatus={handleMarkListItem}
                    />
                  </Suspense>
                  </m.div>
                ) : null}

                {screen === "list" ? (
                  <m.div
                    key="screen-list"
                    custom={navDirection}
                    variants={SCREEN_VARIANTS}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    transition={SCREEN_TRANSITION}
                    className="absolute inset-0 h-full w-full bg-background"
                  >
                    <Suspense fallback={<ScreenChunkFallback />}>
                      <WordList
                        bundle={bundle}
                        progress={progress}
                        settings={settings}
                        onBack={handleBackToDecks}
                        onMarkItem={handleMarkListItem}
                      />
                    </Suspense>
                  </m.div>
                ) : null}

                {screen === "grammar" ? (
                  <m.div
                    key="screen-grammar"
                    custom={navDirection}
                    variants={SCREEN_VARIANTS}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    transition={SCREEN_TRANSITION}
                    className="absolute inset-0 h-full w-full bg-background"
                  >
                    <Suspense fallback={<ScreenChunkFallback />}>
                      <GrammarRoadmapScreen
                        snapshot={grammarSnapshot}
                        labSnapshot={grammarLabSnapshot}
                        settings={settings}
                        resolvedTheme={resolvedTheme}
                        onSelectUnit={handleOpenGrammarUnit}
                        onRecordAttempt={recordGrammarAttempt}
                        onMarkLabCompleted={markGrammarLabCompleted}
                        onMarkLabTopicDrillCompleted={
                          markGrammarLabTopicDrillCompleted
                        }
                        onRecordLabMistake={recordGrammarLabMistake}
                        onRecordLabSrsReview={recordGrammarLabSrsReview}
                        onRemoveLabMistake={removeGrammarLabMistake}
                        onNavigateCards={handleNavigateCardsFromGrammar}
                        onNavigateAudioQuiz={handleNavigateAudioQuizFromGrammar}
                        onNavigateList={handleOpenList}
                        onToggleTheme={handleQuickToggleTheme}
                        onOpenSettings={handleOpenSettings}
                      />
                    </Suspense>
                  </m.div>
                ) : null}

                {screen === "grammar-lesson" &&
                getGrammarUnitById(activeGrammarUnitId) ? (
                  <m.div
                    key={`screen-grammar-lesson-${activeGrammarUnitId}`}
                    custom={navDirection}
                    variants={SCREEN_VARIANTS}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    transition={SCREEN_TRANSITION}
                    className="absolute inset-0 h-full w-full bg-background"
                  >
                    <Suspense fallback={<ScreenChunkFallback />}>
                      <GrammarLessonScreen
                        unit={getGrammarUnitById(activeGrammarUnitId)!}
                        progress={
                          grammarSnapshot.units[activeGrammarUnitId!]
                        }
                        bundle={bundle}
                        settings={settings}
                        initialTab={grammarLessonTab}
                        onBackToRoadmap={handleBackToGrammarRoadmap}
                        onSelectUnit={(unitId) =>
                          handleOpenGrammarUnit(unitId, "lesson")
                        }
                        onMarkLessonRead={markGrammarLessonRead}
                        onRecordAttempt={recordGrammarAttempt}
                      />
                    </Suspense>
                  </m.div>
                ) : null}
              </AnimatePresence>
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
