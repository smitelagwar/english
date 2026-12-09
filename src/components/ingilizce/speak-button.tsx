"use client";

import { useEffect, useRef, useState } from "react";
import { Loader2, Volume2 } from "lucide-react";
import { toast } from "sonner";
import { speakText, unlockAudioPlayback } from "@/lib/ingilizce/speech";
import type { TtsDialogueTurn } from "@/lib/ingilizce/tts-catalog";
import { cn } from "@/lib/utils";

export interface SpeakButtonProps {
  text: string;
  accent: "en-US" | "en-GB";
  rate: number;
  dialogue?: readonly TtsDialogueTurn[];
  size?: "md" | "sm";
  className?: string;
  ariaLabel?: string;
  title?: string;
  testId?: string;
  onBeforeSpeak?: () => void;
}

type SpeakVisualState = "idle" | "loading" | "speaking";

export function SpeakButton({
  text,
  accent,
  rate,
  dialogue,
  size = "md",
  className,
  ariaLabel,
  title = "Telaffuzu dinle (A)",
  testId = "speak-btn",
  onBeforeSpeak,
}: SpeakButtonProps) {
  const [visualState, setVisualState] = useState<SpeakVisualState>("idle");
  const mountedRef = useRef(true);
  const fallbackTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      if (fallbackTimerRef.current !== null) {
        clearTimeout(fallbackTimerRef.current);
      }
    };
  }, []);

  const clearSpeaking = () => {
    if (fallbackTimerRef.current !== null) {
      clearTimeout(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }
    if (mountedRef.current) {
      setVisualState("idle");
    }
  };

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    onBeforeSpeak?.();
    unlockAudioPlayback();

    if (fallbackTimerRef.current !== null) {
      clearTimeout(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }

    const started = speakText(text, {
      accent,
      rate,
      dialogue,
      onLoading: () => {
        if (mountedRef.current) {
          setVisualState("loading");
        }
      },
      onStart: () => {
        if (mountedRef.current) {
          setVisualState("speaking");
        }
      },
      onEnd: () => {
        clearSpeaking();
      },
      onError: (message) => {
        clearSpeaking();
        toast.error(message);
      },
    });

    if (started) {
      setVisualState((prev) => (prev === "idle" ? "speaking" : prev));
      fallbackTimerRef.current = setTimeout(() => {
        clearSpeaking();
      }, 24000);
    } else {
      setVisualState("idle");
    }
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLButtonElement>) => {
    event.stopPropagation();
  };

  const isLoading = visualState === "loading";
  const isSpeaking = visualState === "speaking";

  return (
    <button
      type="button"
      onClick={handleClick}
      onPointerDown={handlePointerDown}
      aria-label={ariaLabel ?? `${text} telaffuzunu dinle`}
      aria-pressed={isSpeaking}
      aria-busy={isLoading}
      title={title}
      data-testid={testId}
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors touch-manipulation select-none",
        size === "sm"
          ? "h-11 w-11 min-h-[44px] min-w-[44px]"
          : "h-12 w-12 min-h-[48px] min-w-[48px]",
        "hover:bg-muted/80 hover:text-foreground active:scale-95",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        (isSpeaking || isLoading) && "text-amber-700 dark:text-amber-400",
        className
      )}
    >
      {isLoading ? (
        <Loader2
          className={cn(size === "sm" ? "h-4 w-4" : "h-5 w-5", "animate-spin")}
          aria-hidden="true"
        />
      ) : (
        <Volume2
          className={cn(
            size === "sm" ? "h-4 w-4" : "h-5 w-5",
            isSpeaking && "animate-pulse"
          )}
          aria-hidden="true"
        />
      )}
    </button>
  );
}
