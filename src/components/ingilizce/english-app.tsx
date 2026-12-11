"use client";

import { useCallback, useEffect, useState } from "react";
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
import { loadLexiconBundle } from "@/lib/ingilizce/lexicon-loader";
import {
  SCREEN_TRANSITION,
  SCREEN_VARIANTS,
} from "@/lib/ingilizce/motion-presets";
import { configureSpeechPreferences } from "@/lib/ingilizce/speech";
import { useEnglishStore } from "@/lib/ingilizce/storage";
import {
  applyThemeToDocument,
  getDocumentResolvedTheme,
  subscribeSystemTheme,
  type ResolvedTheme,
} from "@/lib/ingilizce/theme";
import type {
  AudioQuizDifficulty,
  AudioQuizLength,
} from "@/lib/ingilizce/audio-quiz";
import type {
  CardDirection,
  DeckId,
  DeckOrder,
  EnglishSettings,
  LexiconBundle,
  MasteryStatus,
} from "@/lib/ingilizce/types";
import { AudioQuizScreen } from "./audio-quiz-screen";
import { DeckList, type HomeStudyMode } from "./deck-list";
import { FreshStartLoader } from "./fresh-start-loader";
import { OfflineBanner } from "./pwa-controls";
import { SettingsSheet } from "./settings-sheet";
import { StudyScreen } from "./study-screen";
import { WordList } from "./word-list";
import { WordLookupProvider } from "./word-lookup-popover";

type ScreenMode = "decks" | "study" | "audio-quiz" | "list";

function updateUrlParams(
  deckId: DeckId | "QUICK" | null,
  mode?: "audio-quiz" | null
): void {
  if (typeof window === "undefined") return;
  try {
    const url = new URL(window.location.href);
    if (deckId) {
      url.searchParams.set("deck", deckId);
    } else {
      url.searchParams.delete("deck");
    }
    if (mode === "audio-quiz") {
      url.searchParams.set("mode", "audio-quiz");
    } else {
      url.searchParams.delete("mode");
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
  const [resolvedTheme, setResolvedTheme] = useState<ResolvedTheme>(() =>
    getDocumentResolvedTheme()
  );

  const {
    hydrated,
    progress,
    settings,
    deckCursor,
    undoStack,
    setStatus,
    setDeckCursor,
    undo,
    updateSettings,
    resetAllProgress,
  } = useEnglishStore();

  // Tema ayarını belgeye uygula; "system" seçiliyse işletim sistemi değişikliklerini dinle.
  useEffect(() => {
    if (!hydrated) return;
    setResolvedTheme(applyThemeToDocument(settings.theme));
    if (settings.theme !== "system") return;
    return subscribeSystemTheme(() => {
      setResolvedTheme(applyThemeToDocument("system"));
    });
  }, [hydrated, settings.theme]);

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
          if (paramMode === "audio-quiz") {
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
      setActiveDeck(deckId);
      setScreen("study");
      setSessionVersion((v) => v + 1);
      updateUrlParams(deckId, null);
    },
    [homeMode, settings.order]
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
    const nextTheme = resolvedTheme === "dark" ? "light" : "dark";
    setResolvedTheme(applyThemeToDocument(nextTheme));
    updateSettings({ theme: nextTheme });
  }, [resolvedTheme, updateSettings]);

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

  const handleResetAll = useCallback(() => {
    resetAllProgress();
    setSessionVersion((v) => v + 1);
    toast.success("Tüm ilerleme sıfırlandı.");
  }, [resetAllProgress]);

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
    setSettingsOpen(true);
  }, []);

  const handleCloseSettings = useCallback(() => {
    setSettingsOpen(false);
  }, []);

  const handleOpenWeakDeck = useCallback(() => {
    setNavDirection(1);
    setHomeMode("cards");
    setActiveDeck("WEAK");
    setScreen("study");
    setSessionVersion((v) => v + 1);
    updateUrlParams("WEAK", null);
  }, []);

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
        <FreshStartLoader ready={isAppReady} totalWords={bundle?.total} />

        {isAppReady && bundle ? (
          <WordLookupProvider bundle={bundle}>
            <div
              data-testid="english-app"
              className="app-atmosphere relative flex h-full w-full flex-col overflow-hidden text-foreground"
            >
              <OfflineBanner />
              <div className="relative min-h-0 flex-1 overflow-hidden">
              <AnimatePresence mode="popLayout" initial={false} custom={navDirection}>
                {screen === "decks" ? (
                  <m.div
                    key="screen-decks"
                    custom={navDirection}
                    variants={SCREEN_VARIANTS}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    transition={SCREEN_TRANSITION}
                    className="absolute inset-0 h-full w-full"
                  >
                  <DeckList
                    bundle={bundle}
                    progress={progress}
                    homeMode={homeMode}
                    audioQuizDifficulty={audioQuizDifficulty}
                    audioQuizLength={audioQuizLength}
                    direction={settings.direction}
                    order={settings.order}
                    resolvedTheme={resolvedTheme}
                    onChangeHomeMode={setHomeMode}
                    onChangeAudioQuizDifficulty={setAudioQuizDifficulty}
                    onChangeAudioQuizLength={setAudioQuizLength}
                    onStartAudioQuizQuick={handleStartAudioQuizQuick}
                    onToggleTheme={handleQuickToggleTheme}
                    onChangeDirection={handleChangeDirection}
                    onChangeOrder={handleChangeOrder}
                    onSelectDeck={handleOpenDeck}
                    onOpenList={handleOpenList}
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
                    className="absolute inset-0 h-full w-full"
                  >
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
                    className="absolute inset-0 h-full w-full"
                  >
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
                    className="absolute inset-0 h-full w-full"
                  >
                    <WordList
                      bundle={bundle}
                      progress={progress}
                      settings={settings}
                      onBack={handleBackToDecks}
                      onMarkItem={handleMarkListItem}
                    />
                  </m.div>
                ) : null}
              </AnimatePresence>
              </div>

              <SettingsSheet
                open={settingsOpen}
                onClose={handleCloseSettings}
                bundle={bundle}
                progress={progress}
                activeDeck={screen === "study" ? activeDeck : null}
                settings={settings}
                onUpdateSettings={handleUpdateSettings}
                onJumpToSection={handleJumpToSection}
                onRestartDeck={handleRestartDeck}
                onResetAll={handleResetAll}
              />
            </div>
          </WordLookupProvider>
        ) : null}
      </LazyMotion>
    </MotionConfig>
  );
}
