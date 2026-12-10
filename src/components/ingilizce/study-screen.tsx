"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, m } from "motion/react";
import {
  ArrowLeft,
  Check,
  ListOrdered,
  MoreHorizontal,
  Pause,
  Play,
  RefreshCw,
  RotateCcw,
  Shuffle,
  X,
} from "lucide-react";
import {
  buildDeckSession,
  computeSingleDeckCounts,
  getDeckMeta,
} from "@/lib/ingilizce/deck";
import {
  buildListeningPlan,
  estimateSpeechDurationMs,
  formatTurkishMeaningForSpeech,
  getSpeechSafetyTimeoutMs,
} from "@/lib/ingilizce/listening";
import {
  EASE_OUT_EXPO,
  SPRING_BUTTON,
} from "@/lib/ingilizce/motion-presets";
import {
  getShortSectionLabel,
  isPhraseTrack,
} from "@/lib/ingilizce/phrase-drill";
import {
  getNextAlternatingSpeakMode,
  getRateForSpeakMode,
  prefetchSpeech,
  speakText,
  stopSpeech,
  unlockAudioPlayback,
  type SpeakSpeedMode,
} from "@/lib/ingilizce/speech";
import type { CursorAdvanceOptions } from "@/lib/ingilizce/storage";
import type {
  DeckId,
  EnglishSettings,
  LexiconBundle,
  MasteryStatus,
  ProgressRecord,
  UndoEntry,
} from "@/lib/ingilizce/types";
import { cn } from "@/lib/utils";
import type { ActiveExampleTarget } from "./sentence-carousel";
import {
  SwipeCard,
  type StackEntry,
  type SwipeCardHandle,
  type UndoArrivalHint,
} from "./swipe-card";
import { useWordLookup } from "./word-lookup-popover";

const numberFmt = new Intl.NumberFormat("tr-TR");

type ListeningPhase = "idle" | "word" | "think" | "meaning" | "reveal" | "example";

const LISTENING_PHASE_LABEL: Record<Exclude<ListeningPhase, "idle">, string> = {
  word: "Kelime",
  think: "Bekle",
  meaning: "Türkçe",
  reveal: "Anlam",
  example: "Örnek",
};

interface WakeLockSentinelLike {
  release: () => Promise<void>;
}

interface WakeLockLike {
  request: (type: "screen") => Promise<WakeLockSentinelLike>;
}

export interface StudyScreenProps {
  bundle: LexiconBundle;
  deckId: DeckId;
  initialCursor: number;
  shuffleSeed: number;
  progress: Record<string, ProgressRecord>;
  settings: EnglishSettings;
  undoStack: UndoEntry[];
  settingsOpen: boolean;
  onBackToDecks: () => void;
  onOpenSettings: () => void;
  onOpenWeakDeck: () => void;
  onRestartDeck: () => void;
  onToggleDirection: () => void;
  onToggleOrder: () => void;
  onReshuffle: () => void;
  onCommitStatus: (
    id: string,
    status: Extract<MasteryStatus, "biliyorum" | "bilmiyorum">,
    cursorAdvance: CursorAdvanceOptions
  ) => void;
  onUndo: () => UndoEntry | undefined;
}

export function StudyScreen({
  bundle,
  deckId,
  initialCursor,
  shuffleSeed,
  progress,
  settings,
  undoStack,
  settingsOpen,
  onBackToDecks,
  onOpenSettings,
  onOpenWeakDeck,
  onRestartDeck,
  onToggleDirection,
  onToggleOrder,
  onReshuffle,
  onCommitStatus,
  onUndo,
}: StudyScreenProps) {
  const wordLookup = useWordLookup();
  const closeWordLookup = wordLookup?.closeLookup;
  useEffect(() => {
    return () => {
      closeWordLookup?.();
    };
  }, [closeWordLookup]);

  // Oturum kuyruğu deste açıldığında bir kez kurulur; işaretleme yapıldıkça kaymaz.
  const [session] = useState(() =>
    buildDeckSession(
      bundle,
      progress,
      deckId,
      initialCursor,
      settings.skipKnown,
      settings.order,
      shuffleSeed
    )
  );
  const [queueIndex, setQueueIndex] = useState<number>(session.startIndex);
  const [selectedSection, setSelectedSection] = useState<string>("ALL");
  const [viewRevealed, setViewRevealed] = useState<boolean>(
    () => settings.revealImmediate
  );
  const [listeningRevealOverride, setListeningRevealOverride] = useState<{
    key: string;
    value: boolean;
  } | null>(null);
  const [isListening, setIsListening] = useState(false);
  const [listeningPhase, setListeningPhase] = useState<ListeningPhase>("idle");
  const [undoArrival, setUndoArrival] = useState<UndoArrivalHint | null>(null);
  const [riffleNonce, setRiffleNonce] = useState(0);
  const [positionDir, setPositionDir] = useState<1 | -1>(1);
  const [actionPulse, setActionPulse] = useState<{
    kind: "known" | "unknown" | "undo";
    seq: number;
  } | null>(null);
  const [reshuffleSpin, setReshuffleSpin] = useState(0);

  // Ayarlar'dan "Anlamı doğrudan göster" değiştirilirse aktif görünümü eşitle.
  useEffect(() => {
    setViewRevealed(settings.revealImmediate);
  }, [settings.revealImmediate]);

  const swipeCardRef = useRef<SwipeCardHandle | null>(null);
  const lastSpokenKeyRef = useRef<string | null>(null);
  const activeExampleRef = useRef<ActiveExampleTarget | undefined>(undefined);
  const dismissDirectionsRef = useRef<Array<1 | -1>>([]);
  const pulseSeqRef = useRef(0);
  const keyboardSpeakModeRef = useRef<{
    text: string;
    mode: SpeakSpeedMode;
  } | null>(null);

  const fireActionPulse = useCallback((kind: "known" | "unknown" | "undo") => {
    pulseSeqRef.current += 1;
    setActionPulse({ kind, seq: pulseSeqRef.current });
  }, []);

  const handleActiveExampleChange = useCallback(
    (target: ActiveExampleTarget | undefined) => {
      activeExampleRef.current = target;
    },
    []
  );

  const deckMeta = useMemo(() => getDeckMeta(deckId), [deckId]);
  const isPhraseDeck = isPhraseTrack(deckId);

  const sectionOptions = useMemo(() => {
    if (!isPhraseDeck) return [];
    const counts = new Map<string, number>();
    for (const q of session.queue) {
      counts.set(q.item.s, (counts.get(q.item.s) ?? 0) + 1);
    }
    return Array.from(counts.entries()).map(([section, count]) => ({
      section,
      shortLabel: getShortSectionLabel(section),
      count,
    }));
  }, [isPhraseDeck, session.queue]);

  const activeQueue = useMemo(() => {
    if (!isPhraseDeck || selectedSection === "ALL") return session.queue;
    return session.queue.filter((q) => q.item.s === selectedSection);
  }, [isPhraseDeck, selectedSection, session.queue]);

  const currentEntry = activeQueue[queueIndex];
  const nextEntry = activeQueue[queueIndex + 1];
  const stackEntries = useMemo<StackEntry[]>(() => {
    const slice: StackEntry[] = [];
    for (let offset = 0; offset < 3; offset += 1) {
      const absIdx = queueIndex + offset;
      const entry = activeQueue[absIdx];
      if (!entry) break;
      slice.push({
        cardKey: `${deckId}:${selectedSection}:${entry.item.id}:${absIdx}`,
        item: entry.item,
      });
    }
    return slice;
  }, [activeQueue, deckId, queueIndex, selectedSection]);
  const isFinished = queueIndex >= activeQueue.length;
  const isShuffle = session.order === "shuffle";
  const isSectionFiltered = isPhraseDeck && selectedSection !== "ALL";

  const currentTrack = currentEntry?.item.t;
  const sameDeckItems = useMemo(() => {
    if (!currentTrack || !isPhraseTrack(currentTrack)) return undefined;
    return bundle.items.filter((it) => it.t === currentTrack);
  }, [bundle.items, currentTrack]);
  const isReverse = settings.direction === "tr-en";
  const listeningActive =
    isListening && settings.listeningMode && !settingsOpen && !isFinished;

  const currentCardKey = currentEntry
    ? `${currentEntry.item.id}:${queueIndex}:${settings.direction}:${settings.revealImmediate ? "1" : "0"}`
    : "";
  const revealed = listeningActive
    ? listeningRevealOverride && listeningRevealOverride.key === currentCardKey
      ? listeningRevealOverride.value
      : settings.revealImmediate
    : viewRevealed;

  const stopListening = useCallback(() => {
    setIsListening(false);
    setListeningPhase("idle");
    setListeningRevealOverride(null);
    stopSpeech();
  }, []);

  const toggleReveal = useCallback(() => {
    if (!currentCardKey) return;
    if (isListening) {
      setIsListening(false);
      setListeningPhase("idle");
      setListeningRevealOverride(null);
      stopSpeech();
    }
    setViewRevealed((prev) => {
      const nextValue = !prev;
      if (!nextValue && settings.direction === "tr-en") {
        stopSpeech();
      }
      return nextValue;
    });
  }, [currentCardKey, isListening, settings.direction]);

  const handleManualSpeak = useCallback(() => {
    if (isListening) {
      setIsListening(false);
      setListeningPhase("idle");
      setListeningRevealOverride(null);
    }
  }, [isListening]);

  // Ayarlardan dinleme modu kapatılır, ayarlar açılır veya deste biterse otomatik durdur.
  useEffect(() => {
    if (!isListening) return;
    if (!settings.listeningMode || settingsOpen || isFinished) {
      stopListening();
    }
  }, [isFinished, isListening, settings.listeningMode, settingsOpen, stopListening]);

  // Dinleme modu aktifken ekranın uykuya geçmesini mümkünse engelle (Wake Lock API).
  useEffect(() => {
    if (!listeningActive || typeof navigator === "undefined") return;
    let active = true;
    let sentinel: WakeLockSentinelLike | null = null;
    const wakeLock = (navigator as unknown as { wakeLock?: WakeLockLike })
      .wakeLock;

    const acquire = () => {
      if (!wakeLock || typeof wakeLock.request !== "function") return;
      void wakeLock
        .request("screen")
        .then((lock) => {
          if (!active) {
            void lock.release().catch(() => {});
          } else {
            sentinel = lock;
          }
        })
        .catch(() => {
          // Pil tasarrufu veya desteklenmeyen tarayıcılarda sessiz geçilir.
        });
    };

    acquire();

    const onVisibility = () => {
      if (document.visibilityState === "visible" && active) {
        acquire();
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      active = false;
      document.removeEventListener("visibilitychange", onVisibility);
      if (sentinel) {
        void sentinel.release().catch(() => {});
        sentinel = null;
      }
    };
  }, [listeningActive]);

  // Eller serbest dinleme modu döngüsü (işaretleme yapmadan yalnızca sıradaki karta ilerler).
  useEffect(() => {
    if (!listeningActive || !currentEntry) return;

    let cancelled = false;
    let timerId: ReturnType<typeof setTimeout> | null = null;

    const clearTimer = () => {
      if (timerId !== null) {
        clearTimeout(timerId);
        timerId = null;
      }
    };

    const plan = buildListeningPlan(currentEntry.item, {
      direction: settings.direction,
      revealImmediate: settings.revealImmediate,
      pauseSec: settings.listeningPauseSec,
      speakTurkish: settings.listeningSpeakTurkish,
      speakExample: settings.listeningSpeakExample,
    });

    // Geçişlerde sıfır bekleme için bu kartın Türkçe anlamı ve örnek cümlesini hemen önbelleğe al.
    if (settings.listeningSpeakTurkish) {
      const trSpeech = formatTurkishMeaningForSpeech(currentEntry.item.tr);
      if (trSpeech) {
        prefetchSpeech(trSpeech, "tr-TR");
      }
    }
    if (settings.listeningSpeakExample && currentEntry.item.ex) {
      prefetchSpeech(currentEntry.item.ex, settings.accent);
    }

    const runStep = (stepIndex: number) => {
      if (cancelled) return;

      if (stepIndex >= plan.length) {
        setListeningPhase("idle");
        setListeningRevealOverride(null);
        lastSpokenKeyRef.current = null;
        setUndoArrival(null);
        setPositionDir(1);
        const advance = () => setQueueIndex((prev) => prev + 1);
        if (swipeCardRef.current) {
          swipeCardRef.current.triggerListeningAdvance(advance);
        } else {
          advance();
        }
        return;
      }

      const step = plan[stepIndex];

      if (step.type === "reveal") {
        setListeningPhase("reveal");
        setListeningRevealOverride({ key: currentCardKey, value: true });
        runStep(stepIndex + 1);
        return;
      }

      if (step.type === "wait") {
        setListeningPhase(step.phase === "gap" ? "reveal" : step.phase);
        clearTimer();
        timerId = setTimeout(() => {
          timerId = null;
          runStep(stepIndex + 1);
        }, step.ms);
        return;
      }

      // step.type === "speak"
      setListeningPhase(step.phase);
      let settled = false;
      const done = () => {
        if (settled || cancelled) return;
        settled = true;
        clearTimer();
        runStep(stepIndex + 1);
      };

      const targetLang = step.lang === "tr" ? "tr-TR" : settings.accent;
      const started = speakText(step.text, {
        accent: targetLang,
        rate: settings.rate,
        partOfSpeech: step.phase === "word" ? currentEntry.item.p : undefined,
        onEnd: done,
      });

      clearTimer();
      if (started) {
        // Bazı tarayıcılarda onend hiç tetiklenmezse döngü donmasın diye üst zaman aşımı.
        timerId = setTimeout(
          done,
          getSpeechSafetyTimeoutMs(step.text, settings.rate)
        );
      } else {
        // Ses motoru desteklenmiyorsa tahmini okuma süresi kadar bekleyip akışı sürdür.
        timerId = setTimeout(
          done,
          estimateSpeechDurationMs(step.text, settings.rate)
        );
      }
    };

    runStep(0);

    return () => {
      cancelled = true;
      clearTimer();
      stopSpeech();
    };
  }, [
    currentCardKey,
    currentEntry,
    listeningActive,
    settings.accent,
    settings.direction,
    settings.listeningPauseSec,
    settings.listeningSpeakExample,
    settings.listeningSpeakTurkish,
    settings.rate,
    settings.revealImmediate,
    settings.ttsEngine,
    settings.ttsTurkishVoice,
    settings.ttsVoice,
  ]);

  // Otomatik seslendir (dinleme modu aktifken çakışmaması için devredışı):
  // - EN → TR: yeni kart gelince kelimeyi okur.
  // - TR → EN: cevabı açık etmemek için yalnızca kart açıldığında (revealed) okur.
  useEffect(() => {
    if (listeningActive || !currentEntry) return;
    if (settings.direction === "tr-en" && !revealed) {
      stopSpeech();
      return;
    }
    if (!settings.autoSpeak) return;

    const speakKey = `${currentEntry.item.id}:${queueIndex}:${settings.direction}`;
    if (lastSpokenKeyRef.current === speakKey) return;
    lastSpokenKeyRef.current = speakKey;

    speakText(currentEntry.item.w, {
      accent: settings.accent,
      rate: settings.rate,
      partOfSpeech: currentEntry.item.p,
    });
  }, [
    currentEntry,
    listeningActive,
    queueIndex,
    revealed,
    settings.accent,
    settings.autoSpeak,
    settings.direction,
    settings.rate,
  ]);

  // Sıradaki kartın telaffuzunu arka planda önbelleğe al (0 ms geçiş gecikmesi).
  useEffect(() => {
    if (!nextEntry || settingsOpen) return;
    const timer = setTimeout(() => {
      prefetchSpeech(nextEntry.item.w, settings.accent, nextEntry.item.p);
      if (settings.listeningMode && settings.listeningSpeakTurkish) {
        const nextTr = formatTurkishMeaningForSpeech(nextEntry.item.tr);
        if (nextTr) {
          prefetchSpeech(nextTr, "tr-TR");
        }
      }
    }, 350);
    return () => clearTimeout(timer);
  }, [
    nextEntry,
    settings.accent,
    settings.listeningMode,
    settings.listeningSpeakTurkish,
    settings.ttsEngine,
    settings.ttsTurkishVoice,
    settings.ttsVoice,
    settingsOpen,
  ]);

  // Ekrandan çıkarken aktif seslendirmeyi durdur.
  useEffect(() => {
    return () => {
      stopSpeech();
    };
  }, []);

  const handleToggleListening = useCallback(() => {
    if (isFinished || !settings.listeningMode) return;
    if (isListening) {
      stopListening();
      return;
    }
    // iOS Safari kullanıcı jestini korumak için ses motorunu tıklama anında uyandır.
    unlockAudioPlayback();
    setListeningRevealOverride(null);
    setIsListening(true);
  }, [isFinished, isListening, settings.listeningMode, stopListening]);

  const handleCommit = useCallback(
    (status: Extract<MasteryStatus, "biliyorum" | "bilmiyorum">) => {
      if (!currentEntry) return;
      stopSpeech();
      lastSpokenKeyRef.current = null;
      const dir: 1 | -1 = status === "biliyorum" ? 1 : -1;
      dismissDirectionsRef.current.push(dir);
      if (dismissDirectionsRef.current.length > 60) {
        dismissDirectionsRef.current.shift();
      }
      setUndoArrival(null);
      setPositionDir(1);
      fireActionPulse(status === "biliyorum" ? "known" : "unknown");

      if (isShuffle || isSectionFiltered) {
        // Karışık veya bölüm-filtreli mod sıralı deste konumunu (deckCursor) ezmez.
        onCommitStatus(currentEntry.item.id, status, { deckId });
      } else {
        let prevCursor: number;
        let nextCursor: number;
        if (deckId === "WEAK") {
          // Bilmediklerim destesinde "biliyorum" yapılan kart sonraki açılışta listeden düşer.
          prevCursor = queueIndex;
          nextCursor = status === "biliyorum" ? queueIndex : queueIndex + 1;
        } else {
          prevCursor = currentEntry.deckIndex;
          nextCursor = nextEntry ? nextEntry.deckIndex : session.totalInDeck;
        }

        onCommitStatus(currentEntry.item.id, status, {
          deckId,
          prevCursor,
          nextCursor,
        });
      }

      setQueueIndex((prev) => prev + 1);
    },
    [
      currentEntry,
      deckId,
      fireActionPulse,
      isSectionFiltered,
      isShuffle,
      nextEntry,
      onCommitStatus,
      queueIndex,
      session.totalInDeck,
    ]
  );

  const canUndo = useMemo(() => {
    if (queueIndex <= 0 || undoStack.length === 0) return false;
    const last = undoStack[undoStack.length - 1];
    return last.deckId === deckId;
  }, [deckId, queueIndex, undoStack]);

  const handleUndo = useCallback(() => {
    if (!canUndo) return;
    const undone = onUndo();
    if (!undone) return;
    stopListening();
    lastSpokenKeyRef.current = null;
    const prevIdx = Math.max(0, queueIndex - 1);
    const restoredEntry = activeQueue[prevIdx];
    const lastDir = dismissDirectionsRef.current.pop() ?? 1;
    setPositionDir(-1);
    fireActionPulse("undo");
    if (restoredEntry) {
      setUndoArrival({
        cardKey: `${deckId}:${selectedSection}:${restoredEntry.item.id}:${prevIdx}`,
        direction: lastDir,
        nonce: pulseSeqRef.current,
      });
    } else {
      setUndoArrival(null);
    }
    setQueueIndex(prevIdx);
  }, [
    activeQueue,
    canUndo,
    deckId,
    fireActionPulse,
    onUndo,
    queueIndex,
    selectedSection,
    stopListening,
  ]);

  const handleDirectionSwitch = useCallback(() => {
    stopListening();
    lastSpokenKeyRef.current = null;
    onToggleDirection();
  }, [onToggleDirection, stopListening]);

  const handleOrderSwitch = useCallback(() => {
    stopListening();
    lastSpokenKeyRef.current = null;
    setRiffleNonce((n) => n + 1);
    onToggleOrder();
  }, [onToggleOrder, stopListening]);

  const handleReshuffleClick = useCallback(() => {
    stopListening();
    lastSpokenKeyRef.current = null;
    setReshuffleSpin((s) => s + 1);
    setRiffleNonce((n) => n + 1);
    onReshuffle();
  }, [onReshuffle, stopListening]);

  const triggerMark = useCallback(
    (status: Extract<MasteryStatus, "biliyorum" | "bilmiyorum">) => {
      if (isFinished) return;
      if (swipeCardRef.current) {
        swipeCardRef.current.triggerSwipe(status);
      } else {
        handleCommit(status);
      }
    },
    [handleCommit, isFinished]
  );

  // Masaüstü klavye kısayolları (e.code ile TR-Q, TR-F ve US klavyelerde aynı çalışır).
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (settingsOpen) return;
      if (event.metaKey || event.ctrlKey || event.altKey) return;

      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }

      if (event.code === "ArrowLeft") {
        event.preventDefault();
        triggerMark("bilmiyorum");
      } else if (event.code === "ArrowRight") {
        event.preventDefault();
        triggerMark("biliyorum");
      } else if (event.code === "Space") {
        if (!isFinished) {
          event.preventDefault();
          toggleReveal();
        }
      } else if (event.code === "KeyZ") {
        event.preventDefault();
        handleUndo();
      } else if (event.code === "KeyA") {
        if (currentEntry && (!isReverse || revealed)) {
          event.preventDefault();
          handleManualSpeak();
          const prevMode =
            keyboardSpeakModeRef.current?.text === currentEntry.item.w
              ? keyboardSpeakModeRef.current.mode
              : null;
          const nextMode = getNextAlternatingSpeakMode(prevMode);
          keyboardSpeakModeRef.current = {
            text: currentEntry.item.w,
            mode: nextMode,
          };
          speakText(currentEntry.item.w, {
            accent: settings.accent,
            rate: getRateForSpeakMode(nextMode),
            partOfSpeech: currentEntry.item.p,
          });
        }
      } else if (event.code === "KeyE") {
        const activeTarget = activeExampleRef.current;
        const speakCandidate = activeTarget?.text ?? currentEntry?.item.ex;
        if (speakCandidate && revealed) {
          event.preventDefault();
          handleManualSpeak();
          const prevMode =
            keyboardSpeakModeRef.current?.text === speakCandidate
              ? keyboardSpeakModeRef.current.mode
              : null;
          const nextMode = getNextAlternatingSpeakMode(prevMode);
          keyboardSpeakModeRef.current = {
            text: speakCandidate,
            mode: nextMode,
          };
          speakText(speakCandidate, {
            accent: settings.accent,
            rate: getRateForSpeakMode(nextMode),
            trackingId: activeTarget?.trackingId,
            dialogue: activeTarget?.dialogue,
          });
        }
      } else if (event.code === "KeyP") {
        if (settings.listeningMode && !isFinished) {
          event.preventDefault();
          handleToggleListening();
        }
      } else if (event.code === "KeyD") {
        event.preventDefault();
        handleDirectionSwitch();
      } else if (event.code === "KeyS") {
        event.preventDefault();
        handleOrderSwitch();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [
    currentEntry,
    handleDirectionSwitch,
    handleManualSpeak,
    handleOrderSwitch,
    handleToggleListening,
    handleUndo,
    isFinished,
    isReverse,
    revealed,
    settings.accent,
    settings.listeningMode,
    settings.rate,
    settingsOpen,
    toggleReveal,
    triggerMark,
  ]);

  // Başlık konumu ve ilerleme çizgisi
  const totalForDisplay =
    isShuffle || isSectionFiltered ? activeQueue.length : session.totalInDeck;
  const positionCurrent = isFinished
    ? totalForDisplay
    : isShuffle || isSectionFiltered || deckId === "WEAK"
      ? queueIndex + 1
      : currentEntry
        ? currentEntry.deckIndex + 1
        : session.totalInDeck;

  const progressRatio =
    totalForDisplay > 0
      ? Math.min(
          1,
          isFinished
            ? 1
            : (positionCurrent - 1) / Math.max(1, totalForDisplay)
        )
      : 0;

  const summaryCounts = useMemo(
    () =>
      isFinished
        ? computeSingleDeckCounts(bundle, progress, deckId)
        : null,
    [bundle, deckId, isFinished, progress]
  );

  return (
    <div
      data-testid="study-screen"
      className="flex h-full w-full flex-col overflow-hidden"
    >
      {/* Üst başlık: geri, deste konumu + sıralı/karışık ve ayarlar */}
      <header className="mx-auto flex h-14 w-full max-w-[560px] shrink-0 items-center justify-between gap-2 px-3 sm:px-5">
        <m.button
          type="button"
          whileTap={{ scale: 0.91 }}
          transition={SPRING_BUTTON}
          data-testid="study-back-btn"
          onClick={onBackToDecks}
          aria-label="Destelere dön"
          className="glass-control inline-flex h-11 w-11 min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-full text-foreground/85 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          <ArrowLeft className="h-5 w-5" aria-hidden="true" />
        </m.button>

        <div className="flex min-w-0 items-center justify-center gap-1.5 sm:gap-2">
          <div
            data-testid="study-position"
            className="flex items-center truncate font-mono text-[13px] font-medium tabular-nums text-muted-foreground"
          >
            {totalForDisplay > 0 ? (
              <>
                <span>{deckMeta.shortLabel} ·&nbsp;</span>
                <span className="relative inline-flex h-[1.25em] items-center overflow-hidden">
                  <AnimatePresence mode="popLayout" initial={false}>
                    <m.span
                      key={positionCurrent}
                      initial={{ y: positionDir * 9, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: positionDir * -9, opacity: 0 }}
                      transition={{ duration: 0.18, ease: EASE_OUT_EXPO }}
                      className="inline-block text-foreground/90"
                    >
                      {numberFmt.format(positionCurrent)}
                    </m.span>
                  </AnimatePresence>
                </span>
                <span>&nbsp;/ {numberFmt.format(totalForDisplay)}</span>
              </>
            ) : (
              deckMeta.shortLabel
            )}
          </div>

          <span
            aria-hidden="true"
            className="h-3.5 w-px shrink-0 bg-border/80"
          />

          <m.button
            type="button"
            whileTap={{ scale: 0.94 }}
            transition={SPRING_BUTTON}
            data-testid="study-order-toggle"
            onClick={handleOrderSwitch}
            aria-pressed={isShuffle}
            aria-label={
              isShuffle
                ? "Kart sırası: Karışık. Sıralı moda geçmek için dokun"
                : "Kart sırası: Sıralı. Karışık moda geçmek için dokun"
            }
            title="Sıralı / Karışık (S)"
            className={cn(
              "inline-flex h-8 min-h-[32px] shrink-0 items-center gap-1 rounded-full px-2.5 text-[12px] font-medium whitespace-nowrap transition-colors touch-manipulation select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
              isShuffle
                ? "border border-amber-500/45 bg-amber-500/14 text-amber-800 dark:text-amber-300"
                : "glass-control text-muted-foreground hover:text-foreground"
            )}
          >
            {isShuffle ? (
              <Shuffle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            ) : (
              <ListOrdered className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            )}
            <span>{isShuffle ? "Karışık" : "Sıralı"}</span>
          </m.button>

          {isShuffle && activeQueue.length > 1 ? (
            <m.button
              type="button"
              whileTap={{ scale: 0.9 }}
              transition={SPRING_BUTTON}
              data-testid="study-reshuffle-btn"
              onClick={handleReshuffleClick}
              aria-label="Yeniden karıştır"
              title="Yeniden karıştır"
              className="glass-control inline-flex h-8 w-8 min-h-[32px] min-w-[32px] shrink-0 items-center justify-center rounded-full text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <m.span
                key={reshuffleSpin}
                initial={reshuffleSpin > 0 ? { rotate: 0 } : false}
                animate={{ rotate: reshuffleSpin > 0 ? 360 : 0 }}
                transition={{ duration: 0.42, ease: EASE_OUT_EXPO }}
                className="inline-flex"
              >
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              </m.span>
            </m.button>
          ) : null}
        </div>

        <m.button
          type="button"
          whileTap={{ scale: 0.91 }}
          transition={SPRING_BUTTON}
          data-testid="settings-open-btn"
          onClick={onOpenSettings}
          aria-label="Ayarlar"
          className="glass-control inline-flex h-11 w-11 min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-full text-foreground/85 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          <MoreHorizontal className="h-5 w-5" aria-hidden="true" />
        </m.button>
      </header>

      {/* İnce 2.5px ışıklı ilerleme çizgisi */}
      <div className="mx-auto h-[2.5px] w-full max-w-[520px] shrink-0 overflow-hidden rounded-full bg-foreground/[0.07] px-4 sm:px-6">
        <div className="h-full w-full overflow-hidden rounded-full bg-foreground/[0.06]">
          <m.div
            animate={{ scaleX: progressRatio }}
            transition={{ duration: 0.34, ease: EASE_OUT_EXPO }}
            className="h-full w-full origin-left rounded-full bg-gradient-to-r from-amber-500 to-amber-400 shadow-[0_0_10px_var(--dial-glow)]"
          />
        </div>
      </div>

      {/* PV / GK / ED için tek satırlık şeffaf cam aile & konu seçicisi */}
      {isPhraseDeck && sectionOptions.length > 1 ? (
        <div className="mx-auto w-full max-w-[520px] shrink-0 px-4 pt-2 sm:px-6">
          <select
            aria-label="Konu veya aile filtresi"
            data-testid="study-section-select"
            value={selectedSection}
            onChange={(event) => {
              wordLookup?.closeLookup();
              stopListening();
              lastSpokenKeyRef.current = null;
              const nextSec = event.target.value;
              setSelectedSection(nextSec);
              setQueueIndex(nextSec === "ALL" ? session.startIndex : 0);
            }}
            className="glass-control h-10 w-full rounded-2xl px-3.5 text-xs font-medium text-foreground focus:border-amber-600 focus:outline-none dark:focus:border-amber-400"
          >
            <option value="ALL" className="bg-background text-foreground">
              {session.queue.length < totalForDisplay
                ? `Tüm bölümler (${numberFmt.format(session.queue.length)} kalan)`
                : `Tüm bölümler (${numberFmt.format(session.queue.length)})`}
            </option>
            {sectionOptions.map((opt) => (
              <option
                key={opt.section}
                value={opt.section}
                className="bg-background text-foreground"
              >
                {opt.shortLabel} ({numberFmt.format(opt.count)})
              </option>
            ))}
          </select>
        </div>
      ) : null}

      {/* Orta alan: kart yığını veya deste sonu (overflow-visible sayesinde kart kenardan kesilmeden süzülür) */}
      <div className="flex min-h-0 flex-1 items-center justify-center overflow-visible px-4 pt-2.5 pb-5 sm:px-6 sm:pt-4 sm:pb-6">
        {isFinished ? (
          <m.div
            data-testid="study-finished"
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 320, damping: 28, mass: 0.92 }}
            className="glass-card mx-auto flex w-full max-w-[420px] flex-col items-center rounded-[28px] px-6 py-10 text-center"
          >
            <m.div
              initial={{ scale: 0.65, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 380, damping: 24, delay: 0.06 }}
              className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full border border-emerald-500/40 bg-emerald-500/14 text-emerald-600 dark:border-emerald-400/40 dark:text-emerald-300"
            >
              <Check className="h-6 w-6" aria-hidden="true" />
            </m.div>
            <h2 className="text-xl font-semibold tracking-tight text-foreground">
              {deckMeta.shortLabel} bitti.
            </h2>
            {summaryCounts && deckId !== "WEAK" ? (
              <p className="mt-2 font-mono text-sm tabular-nums text-muted-foreground">
                {numberFmt.format(summaryCounts.known)} biliyorum ·{" "}
                {numberFmt.format(summaryCounts.unknown)} bilmiyorum
              </p>
            ) : (
              <p className="mt-2 text-sm text-muted-foreground">
                {totalForDisplay === 0
                  ? "Bu destede çalışılacak kart yok."
                  : "Bu turdaki tüm kartlar tamamlandı."}
              </p>
            )}

            <div className="mt-7 flex w-full flex-col gap-2.5 sm:flex-row sm:justify-center">
              {deckId !== "WEAK" && summaryCounts && summaryCounts.unknown > 0 ? (
                <m.button
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  transition={SPRING_BUTTON}
                  onClick={onOpenWeakDeck}
                  className="inline-flex min-h-[48px] items-center justify-center rounded-2xl bg-foreground px-5 text-sm font-medium text-background transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  Bilmediklerimi çalış
                </m.button>
              ) : totalForDisplay > 0 ? (
                <m.button
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  transition={SPRING_BUTTON}
                  onClick={isShuffle ? handleReshuffleClick : onRestartDeck}
                  className="inline-flex min-h-[48px] items-center justify-center rounded-2xl bg-foreground px-5 text-sm font-medium text-background transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  {isShuffle ? "Yeniden karıştır" : "Baştan başla"}
                </m.button>
              ) : null}

              <m.button
                type="button"
                whileTap={{ scale: 0.96 }}
                transition={SPRING_BUTTON}
                onClick={onBackToDecks}
                className="glass-control inline-flex min-h-[48px] items-center justify-center rounded-2xl px-5 text-sm font-medium text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                Desteler
              </m.button>
            </div>
          </m.div>
        ) : stackEntries.length > 0 ? (
          <div className="relative h-full max-h-[600px] w-full max-w-[520px]">
            <SwipeCard
              ref={swipeCardRef}
              key={`${deckId}:${selectedSection}`}
              stackEntries={stackEntries}
              revealed={revealed}
              onToggleReveal={toggleReveal}
              onSwipeCommit={handleCommit}
              accent={settings.accent}
              rate={settings.rate}
              direction={settings.direction}
              exampleLayout={settings.exampleLayout}
              sentenceReadingMode={settings.sentenceReadingMode}
              sameDeckItems={sameDeckItems}
              undoArrival={undoArrival}
              riffleNonce={riffleNonce}
              onManualSpeak={handleManualSpeak}
              onActiveExampleChange={handleActiveExampleChange}
            />
          </div>
        ) : null}
      </div>

      {/* İsteğe bağlı Dinleme Modu çubuğu */}
      {settings.listeningMode && !isFinished ? (
        <div className="shrink-0 px-6 pb-2">
          <div className="mx-auto flex w-full max-w-[340px] justify-center">
            <m.button
              type="button"
              whileTap={{ scale: 0.95 }}
              transition={SPRING_BUTTON}
              data-testid="listening-toggle-btn"
              onClick={handleToggleListening}
              aria-pressed={listeningActive}
              title="Dinleme modunu başlat / duraklat (P)"
              className={cn(
                "inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full px-5 text-sm font-medium whitespace-nowrap transition-colors touch-manipulation select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                listeningActive
                  ? "border border-amber-500/45 bg-amber-500/14 text-amber-800 dark:text-amber-300"
                  : "glass-control text-foreground"
              )}
            >
              {listeningActive ? (
                <>
                  <Pause className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Duraklat</span>
                  {listeningPhase !== "idle" ? (
                    <span
                      data-testid="listening-phase"
                      className="text-xs font-normal text-amber-800/80 dark:text-amber-300/80"
                    >
                      · {LISTENING_PHASE_LABEL[listeningPhase]}
                    </span>
                  ) : null}
                </>
              ) : (
                <>
                  <Play className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Dinle</span>
                </>
              )}
            </m.button>
          </div>
        </div>
      ) : null}

      {/* Runmo tarzı yüzen şeffaf cam alt kontrol kapsülü */}
      <footer className="relative z-30 shrink-0 px-5 pt-1.5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
        <div className="glass-dock mx-auto flex w-fit items-center justify-center gap-5 rounded-full px-4 py-2">
          <m.button
            type="button"
            whileTap={{ scale: 0.86 }}
            transition={SPRING_BUTTON}
            data-testid="btn-unknown"
            disabled={isFinished}
            onClick={() => triggerMark("bilmiyorum")}
            aria-label="Bilmiyorum"
            title="Bilmiyorum (←)"
            className={cn(
              "relative inline-flex h-13 w-13 min-h-[52px] min-w-[52px] items-center justify-center rounded-full border border-rose-500/35 bg-rose-500/[0.08] text-rose-600 transition-colors touch-manipulation select-none",
              "hover:border-rose-500/65 hover:bg-rose-500/15",
              "dark:border-rose-400/35 dark:bg-rose-400/[0.1] dark:text-rose-300 dark:hover:border-rose-400/70 dark:hover:bg-rose-400/20",
              "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
              "disabled:pointer-events-none disabled:opacity-35"
            )}
          >
            {actionPulse?.kind === "unknown" ? (
              <m.span
                key={actionPulse.seq}
                aria-hidden="true"
                initial={{ scale: 0.84, opacity: 0.7 }}
                animate={{ scale: 1.55, opacity: 0 }}
                transition={{ duration: 0.36, ease: EASE_OUT_EXPO }}
                className="pointer-events-none absolute inset-0 rounded-full border-2 border-rose-500/70 dark:border-rose-400/70"
              />
            ) : null}
            <m.span
              key={actionPulse?.kind === "unknown" ? `x-${actionPulse.seq}` : "x-idle"}
              initial={actionPulse?.kind === "unknown" ? { scale: 0.82 } : false}
              animate={{ scale: 1 }}
              transition={SPRING_BUTTON}
              className="inline-flex"
            >
              <X className="h-6 w-6" aria-hidden="true" />
            </m.span>
          </m.button>

          <m.button
            type="button"
            whileTap={{ scale: 0.86 }}
            transition={SPRING_BUTTON}
            data-testid="btn-undo"
            disabled={!canUndo}
            onClick={handleUndo}
            aria-label="Geri al"
            title="Geri al (Z)"
            className={cn(
              "relative inline-flex h-11 w-11 min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-border bg-foreground/[0.04] text-muted-foreground transition-colors touch-manipulation select-none",
              "hover:bg-foreground/[0.09] hover:text-foreground",
              "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
              "disabled:pointer-events-none disabled:opacity-30"
            )}
          >
            <m.span
              key={actionPulse?.kind === "undo" ? actionPulse.seq : "undo-idle"}
              initial={actionPulse?.kind === "undo" ? { rotate: 0 } : false}
              animate={{ rotate: actionPulse?.kind === "undo" ? -360 : 0 }}
              transition={{ duration: 0.38, ease: EASE_OUT_EXPO }}
              className="inline-flex"
            >
              <RotateCcw className="h-[18px] w-[18px]" aria-hidden="true" />
            </m.span>
          </m.button>

          <m.button
            type="button"
            whileTap={{ scale: 0.86 }}
            transition={SPRING_BUTTON}
            data-testid="btn-known"
            disabled={isFinished}
            onClick={() => triggerMark("biliyorum")}
            aria-label="Biliyorum"
            title="Biliyorum (→)"
            className={cn(
              "relative inline-flex h-13 w-13 min-h-[52px] min-w-[52px] items-center justify-center rounded-full border border-emerald-500/35 bg-emerald-500/[0.08] text-emerald-600 transition-colors touch-manipulation select-none",
              "hover:border-emerald-500/65 hover:bg-emerald-500/15",
              "dark:border-emerald-400/35 dark:bg-emerald-400/[0.1] dark:text-emerald-300 dark:hover:border-emerald-400/70 dark:hover:bg-emerald-400/20",
              "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
              "disabled:pointer-events-none disabled:opacity-35"
            )}
          >
            {actionPulse?.kind === "known" ? (
              <m.span
                key={actionPulse.seq}
                aria-hidden="true"
                initial={{ scale: 0.84, opacity: 0.7 }}
                animate={{ scale: 1.55, opacity: 0 }}
                transition={{ duration: 0.36, ease: EASE_OUT_EXPO }}
                className="pointer-events-none absolute inset-0 rounded-full border-2 border-emerald-500/70 dark:border-emerald-400/70"
              />
            ) : null}
            <m.span
              key={actionPulse?.kind === "known" ? `ok-${actionPulse.seq}` : "ok-idle"}
              initial={actionPulse?.kind === "known" ? { scale: 0.82 } : false}
              animate={{ scale: 1 }}
              transition={SPRING_BUTTON}
              className="inline-flex"
            >
              <Check className="h-6 w-6" aria-hidden="true" />
            </m.span>
          </m.button>
        </div>
      </footer>
    </div>
  );
}
