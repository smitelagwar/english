"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, MotionConfig } from "motion/react";
import { toast } from "sonner";
import {
  findSectionStartCursor,
  isDeckId,
  nextShuffleSeed,
} from "@/lib/ingilizce/deck";
import { loadLexiconBundle } from "@/lib/ingilizce/lexicon-loader";
import { SCREEN_TRANSITION } from "@/lib/ingilizce/motion-presets";
import { configureSpeechPreferences } from "@/lib/ingilizce/speech";
import { useEnglishStore } from "@/lib/ingilizce/storage";
import {
  exportProgressJson,
  formatUnknownForClipboard,
  parseProgressJson,
} from "@/lib/ingilizce/sync";
import {
  applyThemeToDocument,
  getDocumentResolvedTheme,
  subscribeSystemTheme,
  type ResolvedTheme,
} from "@/lib/ingilizce/theme";
import type {
  CardDirection,
  DeckId,
  DeckOrder,
  EnglishSettings,
  LexiconBundle,
  MasteryStatus,
} from "@/lib/ingilizce/types";
import { DeckList } from "./deck-list";
import { FreshStartLoader } from "./fresh-start-loader";
import { SettingsSheet } from "./settings-sheet";
import { StudyScreen } from "./study-screen";
import { WordList } from "./word-list";
import { WordLookupProvider } from "./word-lookup-popover";

type ScreenMode = "decks" | "study" | "list";

function updateUrlDeckParam(deckId: DeckId | null): void {
  if (typeof window === "undefined") return;
  try {
    const url = new URL(window.location.href);
    if (deckId) {
      url.searchParams.set("deck", deckId);
    } else {
      url.searchParams.delete("deck");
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
  const [activeDeck, setActiveDeck] = useState<DeckId | null>(null);
  const [sessionVersion, setSessionVersion] = useState(0);
  const [shuffleSeed, setShuffleSeed] = useState<number>(() =>
    nextShuffleSeed(0)
  );
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [resolvedTheme, setResolvedTheme] = useState<ResolvedTheme>(() =>
    getDocumentResolvedTheme()
  );

  const store = useEnglishStore();

  // Tema ayarını belgeye uygula; "system" seçiliyse işletim sistemi değişikliklerini dinle.
  useEffect(() => {
    if (!store.hydrated) return;
    setResolvedTheme(applyThemeToDocument(store.settings.theme));
    if (store.settings.theme !== "system") return;
    return subscribeSystemTheme(() => {
      setResolvedTheme(applyThemeToDocument("system"));
    });
  }, [store.hydrated, store.settings.theme]);

  useEffect(() => {
    configureSpeechPreferences({
      engine: store.settings.ttsEngine,
      voice: store.settings.ttsVoice,
    });
  }, [store.settings.ttsEngine, store.settings.ttsVoice]);

  useEffect(() => {
    let active = true;
    loadLexiconBundle()
      .then((data) => {
        if (!active) return;
        setBundle(data);
        setLoadError(null);
        if (typeof window !== "undefined") {
          const paramDeck = new URLSearchParams(window.location.search).get(
            "deck"
          );
          if (isDeckId(paramDeck)) {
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
      if (store.settings.order === "shuffle") {
        setShuffleSeed((prev) => nextShuffleSeed(prev));
      }
      setActiveDeck(deckId);
      setScreen("study");
      setSessionVersion((v) => v + 1);
      updateUrlDeckParam(deckId);
    },
    [store.settings.order]
  );

  const handleBackToDecks = useCallback(() => {
    setScreen("decks");
    setActiveDeck(null);
    updateUrlDeckParam(null);
  }, []);

  const handleOpenList = useCallback(() => {
    setScreen("list");
    setActiveDeck(null);
    updateUrlDeckParam(null);
  }, []);

  const handleUpdateSettings = useCallback(
    (patch: Partial<EnglishSettings>) => {
      const skipKnownChanged =
        patch.skipKnown !== undefined &&
        patch.skipKnown !== store.settings.skipKnown;
      const orderChanged =
        patch.order !== undefined && patch.order !== store.settings.order;

      if (patch.order === "shuffle" && orderChanged) {
        setShuffleSeed((prev) => nextShuffleSeed(prev));
      }

      store.updateSettings(patch);

      // Yön (EN → TR / TR → EN) değişiminde mevcut kart korunur;
      // sıra veya bildiklerimi atla değişiminde oturum kuyruğu yeniden kurulur.
      if ((skipKnownChanged || orderChanged) && screen === "study") {
        setSessionVersion((v) => v + 1);
      }
    },
    [screen, store]
  );

  const handleQuickToggleTheme = useCallback(() => {
    const nextTheme = resolvedTheme === "dark" ? "light" : "dark";
    setResolvedTheme(applyThemeToDocument(nextTheme));
    store.updateSettings({ theme: nextTheme });
  }, [resolvedTheme, store]);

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
      direction: store.settings.direction === "en-tr" ? "tr-en" : "en-tr",
    });
  }, [handleUpdateSettings, store.settings.direction]);

  const handleToggleOrder = useCallback(() => {
    handleUpdateSettings({
      order: store.settings.order === "sequential" ? "shuffle" : "sequential",
    });
  }, [handleUpdateSettings, store.settings.order]);

  const handleReshuffle = useCallback(() => {
    setShuffleSeed((prev) => nextShuffleSeed(prev));
    setSessionVersion((v) => v + 1);
  }, []);

  const handleJumpToSection = useCallback(
    (section: string) => {
      if (!bundle || !activeDeck || activeDeck === "WEAK") return;
      const cursor = findSectionStartCursor(bundle, activeDeck, section);
      if (store.settings.order === "shuffle") {
        store.updateSettings({ order: "sequential" });
      }
      store.setDeckCursor(activeDeck, cursor);
      setSessionVersion((v) => v + 1);
    },
    [activeDeck, bundle, store]
  );

  const handleRestartDeck = useCallback(() => {
    if (!activeDeck) return;
    if (store.settings.order === "shuffle") {
      // Karışık modda yeniden başlatma yeni bir karıştırma turu açar; sıralı konum korunur.
      setShuffleSeed((prev) => nextShuffleSeed(prev));
      setSessionVersion((v) => v + 1);
      return;
    }
    store.setDeckCursor(activeDeck, 0);
    setSessionVersion((v) => v + 1);
  }, [activeDeck, store]);

  const handleExportJson = useCallback(() => {
    const json = exportProgressJson(
      store.progress,
      store.settings,
      store.deckCursor
    );
    const blob = new Blob([json], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    const stamp = new Date().toISOString().slice(0, 10);
    link.href = url;
    link.download = `ingilizce-yedek-${stamp}.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    toast.success("Yedek indirildi.");
  }, [store.deckCursor, store.progress, store.settings]);

  const handleImportJsonFile = useCallback(
    (file: File) => {
      void file
        .text()
        .then((raw) => {
          const parsed = parseProgressJson(raw);
          const { added, updated } = store.mergeImportedProgress(
            parsed.progress,
            parsed.settings,
            parsed.deckCursor
          );
          if (screen === "study") {
            setSessionVersion((v) => v + 1);
          }
          toast.success(
            `Yedek birleştirildi (${added} yeni, ${updated} güncel).`
          );
        })
        .catch((err: unknown) => {
          toast.error(
            err instanceof Error ? err.message : "Yedek dosyası okunamadı."
          );
        });
    },
    [screen, store]
  );

  const handleCopyUnknown = useCallback(() => {
    if (!bundle) return;
    const text = formatUnknownForClipboard(bundle, store.progress);
    if (!text) {
      toast.info("Bilmiyorum olarak işaretlenmiş kart yok.");
      return;
    }
    if (
      typeof navigator !== "undefined" &&
      navigator.clipboard &&
      typeof navigator.clipboard.writeText === "function"
    ) {
      void navigator.clipboard
        .writeText(text)
        .then(() => {
          toast.success("Bilmediklerim listesi panoya kopyalandı.");
        })
        .catch(() => {
          toast.error("Panoya kopyalanamadı.");
        });
    } else {
      toast.error("Bu tarayıcı pano kopyalamayı desteklemiyor.");
    }
  }, [bundle, store.progress]);

  const handleResetAll = useCallback(() => {
    store.resetAllProgress();
    setSessionVersion((v) => v + 1);
    toast.success("Tüm ilerleme sıfırlandı.");
  }, [store]);

  const handleMarkListItem = useCallback(
    (id: string, status: Extract<MasteryStatus, "biliyorum" | "bilmiyorum">) => {
      store.setStatus(id, status);
    },
    [store]
  );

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

  const isAppReady = Boolean(bundle && store.hydrated);

  return (
    <MotionConfig reducedMotion="user">
      <FreshStartLoader ready={isAppReady} totalWords={bundle?.total} />

      {isAppReady && bundle ? (
        <WordLookupProvider bundle={bundle}>
          <div
            data-testid="english-app"
            className="app-atmosphere relative h-full w-full overflow-hidden text-foreground"
          >
            <AnimatePresence mode="wait" initial={false}>
              {screen === "decks" ? (
                <motion.div
                  key="screen-decks"
                  initial={{ opacity: 0, scale: 0.988, y: 6 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.992, y: -6 }}
                  transition={SCREEN_TRANSITION}
                  className="h-full w-full"
                >
                  <DeckList
                    bundle={bundle}
                    progress={store.progress}
                    direction={store.settings.direction}
                    order={store.settings.order}
                    resolvedTheme={resolvedTheme}
                    onToggleTheme={handleQuickToggleTheme}
                    onChangeDirection={handleChangeDirection}
                    onChangeOrder={handleChangeOrder}
                    onSelectDeck={handleOpenDeck}
                    onOpenList={handleOpenList}
                    onOpenSettings={() => setSettingsOpen(true)}
                  />
                </motion.div>
              ) : null}

              {screen === "study" && activeDeck ? (
                <motion.div
                  key={`screen-study-${activeDeck}`}
                  initial={{ opacity: 0, scale: 0.986, y: 8 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.99, y: -6 }}
                  transition={SCREEN_TRANSITION}
                  className="h-full w-full"
                >
                  <StudyScreen
                    key={`${activeDeck}:${sessionVersion}`}
                    bundle={bundle}
                    deckId={activeDeck}
                    initialCursor={store.deckCursor[activeDeck] ?? 0}
                    shuffleSeed={shuffleSeed}
                    progress={store.progress}
                    settings={store.settings}
                    undoStack={store.undoStack}
                    settingsOpen={settingsOpen}
                    onBackToDecks={handleBackToDecks}
                    onOpenSettings={() => setSettingsOpen(true)}
                    onOpenWeakDeck={() => handleOpenDeck("WEAK")}
                    onRestartDeck={handleRestartDeck}
                    onToggleDirection={handleToggleDirection}
                    onToggleOrder={handleToggleOrder}
                    onReshuffle={handleReshuffle}
                    onCommitStatus={store.setStatus}
                    onUndo={store.undo}
                  />
                </motion.div>
              ) : null}

              {screen === "list" ? (
                <motion.div
                  key="screen-list"
                  initial={{ opacity: 0, scale: 0.986, y: 8 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.99, y: -6 }}
                  transition={SCREEN_TRANSITION}
                  className="h-full w-full"
                >
                  <WordList
                    bundle={bundle}
                    progress={store.progress}
                    settings={store.settings}
                    onBack={handleBackToDecks}
                    onMarkItem={handleMarkListItem}
                  />
                </motion.div>
              ) : null}
            </AnimatePresence>

            <SettingsSheet
              open={settingsOpen}
              onClose={() => setSettingsOpen(false)}
              bundle={bundle}
              activeDeck={screen === "study" ? activeDeck : null}
              settings={store.settings}
              onUpdateSettings={handleUpdateSettings}
              onJumpToSection={handleJumpToSection}
              onRestartDeck={handleRestartDeck}
              onExportJson={handleExportJson}
              onImportJsonFile={handleImportJsonFile}
              onCopyUnknown={handleCopyUnknown}
              onResetAll={handleResetAll}
            />
          </div>
        </WordLookupProvider>
      ) : null}
    </MotionConfig>
  );
}
