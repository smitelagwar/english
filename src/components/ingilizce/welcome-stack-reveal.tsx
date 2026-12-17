"use client";

import {
  memo,
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import {
  AnimatePresence,
  m,
  useReducedMotion,
  type PanInfo,
} from "motion/react";
import { Check, X } from "lucide-react";
import cardMetalPlatinum from "@/assets/images/card_metal_platinum_1797077594412.jpg";
import cardMetalChampagne from "@/assets/images/card_metal_champagne_1797077594634.jpg";
import cardMetalObsidian from "@/assets/images/card_metal_obsidian_1797077591908.jpg";
import { triggerHaptic } from "@/lib/ingilizce/haptics";
import {
  EASE_CARD_THROW,
  EASE_OUT_EXPO,
  SPRING_BUTTON,
} from "@/lib/ingilizce/motion-presets";
import {
  advanceWelcomeDeckIndex,
  computeNextAutoSwipeDirection,
  computeWelcomeCardDimensions,
  computeWelcomeHeroEntrance,
  computeWelcomeSpiralPlates,
  computeWelcomeSwipeThrow,
  getVisibleWelcomeCards,
  shouldCommitWelcomeSwipe,
  shouldDismissWelcomeBySwipeUp,
  WELCOME_SHOWCASE_CARDS,
  WELCOME_SPIRAL_PLATE_COUNT,
  type MetallicCardFinish,
  type WelcomeShowcaseCard,
} from "@/lib/ingilizce/welcome-stack";
import {
  resolvePortalOriginFromPoint,
  resolvePortalOriginFromRect,
  type PortalOrigin,
} from "@/lib/ingilizce/portal-transition";
import { cn } from "@/lib/utils";

interface WelcomeStackRevealProps {
  open: boolean;
  ready: boolean;
  totalWords?: number;
  hapticsEnabled?: boolean;
  onEnter: (origin: PortalOrigin) => void;
}

interface FlyingWelcomeCard {
  uid: number;
  card: WelcomeShowcaseCard;
  direction: 1 | -1;
  startX: number;
  startRotateZ: number;
}

function resolveStaticAssetSrc(asset: string | { src: string }): string {
  return typeof asset === "string" ? asset : asset.src;
}

interface FinishStyleConfig {
  src: string;
  imgClass: string;
  imgOpacityClass: string;
  imgBlendClass?: string;
  surfaceBg: string;
  studioLight: string;
  specularBloom: string;
  topSpecLine: string;
  leftSpecLine: string;
  innerFrameBorder: string;
  dividerBg: string;
  rimShadow: string;
  backShadow: string;
  ambientGlow: string;
}

const FINISH_STYLES: Record<MetallicCardFinish, FinishStyleConfig> = {
  revolut: {
    src: resolveStaticAssetSrc(cardMetalPlatinum),
    imgClass: "object-[52%_42%] scale-[1.95]",
    imgOpacityClass: "opacity-[0.18]",
    imgBlendClass: "mix-blend-overlay",
    surfaceBg:
      "linear-gradient(146deg, #1d52fa 0%, #5632f5 28%, #a224e6 58%, #ea1d88 85%, #fb3664 100%)",
    studioLight:
      "linear-gradient(180deg, rgba(6,8,24,0.3) 0%, rgba(255,255,255,0.13) 18%, rgba(255,255,255,0.02) 40%, rgba(10,6,22,0.5) 62%, rgba(8,4,18,0.78) 100%)",
    specularBloom:
      "radial-gradient(ellipse 92% 48% at 30% 26%, rgba(168,208,255,0.36) 0%, rgba(255,142,220,0.18) 50%, transparent 78%)",
    topSpecLine:
      "linear-gradient(90deg, transparent 4%, rgba(226,238,255,0.88) 24%, rgba(255,212,242,0.62) 58%, transparent 94%)",
    leftSpecLine:
      "linear-gradient(180deg, rgba(218,236,255,0.8) 0%, rgba(232,196,255,0.3) 48%, transparent 88%)",
    innerFrameBorder: "rgba(255,255,255,0.2)",
    dividerBg:
      "linear-gradient(90deg, rgba(255,255,255,0.38) 0%, rgba(255,255,255,0.12) 64%, transparent 100%)",
    rimShadow:
      "inset 0 1px 0.5px rgba(255,255,255,0.8), inset 1px 0 0.5px rgba(230,236,255,0.5), inset 0 -1px 1px rgba(0,0,0,0.7), 0 36px 70px -18px rgba(0,0,0,0.92)",
    backShadow:
      "inset 0 1px 0.5px rgba(255,255,255,0.44), inset 1px 0 0.5px rgba(255,255,255,0.24), 0 18px 34px -14px rgba(0,0,0,0.84)",
    ambientGlow:
      "radial-gradient(ellipse 56% 52% at 50% 42%, rgba(124,62,245,0.22) 0%, rgba(236,30,136,0.12) 44%, transparent 74%)",
  },
  emerald: {
    src: resolveStaticAssetSrc(cardMetalPlatinum),
    imgClass: "object-[46%_44%] scale-[1.95]",
    imgOpacityClass: "opacity-[0.2]",
    imgBlendClass: "mix-blend-overlay",
    surfaceBg:
      "linear-gradient(148deg, #0c5442 0%, #107a60 32%, #0e5954 64%, #082328 100%)",
    studioLight:
      "linear-gradient(180deg, rgba(4,14,12,0.38) 0%, rgba(214,255,240,0.12) 20%, rgba(255,255,255,0.02) 40%, rgba(5,12,12,0.68) 60%, rgba(4,8,9,0.92) 100%)",
    specularBloom:
      "radial-gradient(ellipse 92% 44% at 38% 30%, rgba(167,243,208,0.26) 0%, rgba(52,211,153,0.08) 50%, transparent 78%)",
    topSpecLine:
      "linear-gradient(90deg, transparent 4%, rgba(209,250,229,0.8) 26%, rgba(167,243,208,0.45) 56%, transparent 94%)",
    leftSpecLine:
      "linear-gradient(180deg, rgba(209,250,229,0.68) 0%, rgba(110,231,183,0.22) 46%, transparent 88%)",
    innerFrameBorder: "rgba(209,250,229,0.16)",
    dividerBg:
      "linear-gradient(90deg, rgba(209,250,229,0.32) 0%, rgba(209,250,229,0.1) 64%, transparent 100%)",
    rimShadow:
      "inset 0 1px 0.5px rgba(220,252,238,0.7), inset 1px 0 0.5px rgba(167,243,208,0.4), inset 0 -1px 1px rgba(0,0,0,0.78), 0 34px 66px -18px rgba(0,0,0,0.92)",
    backShadow:
      "inset 0 1px 0.5px rgba(209,250,229,0.42), inset 1px 0 0.5px rgba(167,243,208,0.22), 0 18px 34px -14px rgba(0,0,0,0.84)",
    ambientGlow:
      "radial-gradient(ellipse 56% 52% at 50% 42%, rgba(16,185,129,0.16) 0%, rgba(15,118,110,0.07) 44%, transparent 74%)",
  },
  platinum: {
    src: resolveStaticAssetSrc(cardMetalPlatinum),
    imgClass: "object-[58%_40%] scale-[2.05]",
    imgOpacityClass: "opacity-100",
    surfaceBg:
      "linear-gradient(152deg, #dfd9cf 0%, #8f8a83 34%, #2b2a2c 68%, #0d0d10 100%)",
    studioLight:
      "linear-gradient(180deg, rgba(6,6,9,0.44) 0%, rgba(255,252,245,0.08) 20%, rgba(255,250,242,0.03) 38%, rgba(7,7,10,0.68) 57%, rgba(5,5,8,0.94) 100%)",
    specularBloom:
      "radial-gradient(ellipse 96% 42% at 44% 34%, rgba(255,252,245,0.22) 0%, rgba(255,250,242,0.05) 48%, transparent 76%)",
    topSpecLine:
      "linear-gradient(90deg, transparent 4%, rgba(255,255,255,0.76) 26%, rgba(255,252,244,0.44) 56%, transparent 94%)",
    leftSpecLine:
      "linear-gradient(180deg, rgba(255,255,255,0.64) 0%, rgba(255,255,255,0.18) 46%, transparent 88%)",
    innerFrameBorder: "rgba(255,255,255,0.15)",
    dividerBg:
      "linear-gradient(90deg, rgba(255,255,255,0.3) 0%, rgba(255,255,255,0.09) 62%, transparent 100%)",
    rimShadow:
      "inset 0 1px 0.5px rgba(255,255,255,0.72), inset 1px 0 0.5px rgba(255,255,255,0.4), inset 0 -1px 1px rgba(0,0,0,0.76), 0 34px 66px -18px rgba(0,0,0,0.92)",
    backShadow:
      "inset 0 1px 0.5px rgba(255,255,255,0.48), inset 1px 0 0.5px rgba(255,255,255,0.28), 0 18px 34px -14px rgba(0,0,0,0.82)",
    ambientGlow:
      "radial-gradient(ellipse 56% 52% at 50% 42%, rgba(240,236,228,0.13) 0%, rgba(180,188,204,0.05) 44%, transparent 74%)",
  },
  champagne: {
    src: resolveStaticAssetSrc(cardMetalChampagne),
    imgClass: "object-[52%_48%] scale-[1.82]",
    imgOpacityClass: "opacity-100",
    surfaceBg:
      "linear-gradient(152deg, #dfc3a5 0%, #876f57 36%, #27201b 70%, #0d0b0a 100%)",
    studioLight:
      "linear-gradient(180deg, rgba(10,8,7,0.46) 0%, rgba(255,238,214,0.08) 21%, rgba(246,214,174,0.03) 39%, rgba(10,8,7,0.7) 57%, rgba(6,5,5,0.94) 100%)",
    specularBloom:
      "radial-gradient(ellipse 96% 42% at 44% 34%, rgba(255,240,218,0.22) 0%, rgba(246,214,174,0.05) 48%, transparent 76%)",
    topSpecLine:
      "linear-gradient(90deg, transparent 4%, rgba(255,238,212,0.76) 28%, rgba(245,212,172,0.42) 58%, transparent 94%)",
    leftSpecLine:
      "linear-gradient(180deg, rgba(255,235,204,0.6) 0%, rgba(245,212,172,0.16) 46%, transparent 88%)",
    innerFrameBorder: "rgba(255,232,200,0.16)",
    dividerBg:
      "linear-gradient(90deg, rgba(255,232,200,0.3) 0%, rgba(255,232,200,0.09) 62%, transparent 100%)",
    rimShadow:
      "inset 0 1px 0.5px rgba(255,238,214,0.7), inset 1px 0 0.5px rgba(255,230,196,0.36), inset 0 -1px 1px rgba(0,0,0,0.78), 0 34px 66px -18px rgba(0,0,0,0.92)",
    backShadow:
      "inset 0 1px 0.5px rgba(255,236,208,0.44), inset 1px 0 0.5px rgba(255,228,194,0.25), 0 18px 34px -14px rgba(0,0,0,0.82)",
    ambientGlow:
      "radial-gradient(ellipse 56% 52% at 50% 42%, rgba(236,196,148,0.14) 0%, rgba(190,148,104,0.05) 44%, transparent 74%)",
  },
  sapphire: {
    src: resolveStaticAssetSrc(cardMetalPlatinum),
    imgClass: "object-[56%_38%] scale-[1.95]",
    imgOpacityClass: "opacity-[0.18]",
    imgBlendClass: "mix-blend-overlay",
    surfaceBg:
      "linear-gradient(150deg, #1d4ed8 0%, #1e3a8a 34%, #172554 68%, #070b1a 100%)",
    studioLight:
      "linear-gradient(180deg, rgba(6,10,28,0.36) 0%, rgba(191,219,254,0.12) 20%, rgba(255,255,255,0.02) 40%, rgba(6,10,24,0.68) 60%, rgba(4,6,14,0.92) 100%)",
    specularBloom:
      "radial-gradient(ellipse 92% 44% at 38% 30%, rgba(147,197,253,0.28) 0%, rgba(96,165,250,0.08) 50%, transparent 78%)",
    topSpecLine:
      "linear-gradient(90deg, transparent 4%, rgba(219,234,254,0.8) 26%, rgba(147,197,253,0.46) 56%, transparent 94%)",
    leftSpecLine:
      "linear-gradient(180deg, rgba(219,234,254,0.68) 0%, rgba(147,197,253,0.22) 46%, transparent 88%)",
    innerFrameBorder: "rgba(191,219,254,0.17)",
    dividerBg:
      "linear-gradient(90deg, rgba(219,234,254,0.32) 0%, rgba(219,234,254,0.1) 64%, transparent 100%)",
    rimShadow:
      "inset 0 1px 0.5px rgba(219,234,254,0.72), inset 1px 0 0.5px rgba(147,197,253,0.4), inset 0 -1px 1px rgba(0,0,0,0.78), 0 34px 66px -18px rgba(0,0,0,0.92)",
    backShadow:
      "inset 0 1px 0.5px rgba(219,234,254,0.42), inset 1px 0 0.5px rgba(147,197,253,0.24), 0 18px 34px -14px rgba(0,0,0,0.84)",
    ambientGlow:
      "radial-gradient(ellipse 56% 52% at 50% 42%, rgba(59,130,246,0.18) 0%, rgba(30,64,175,0.08) 44%, transparent 74%)",
  },
  obsidian: {
    src: resolveStaticAssetSrc(cardMetalObsidian),
    imgClass: "object-[64%_50%] scale-[2.05]",
    imgOpacityClass: "opacity-100",
    surfaceBg:
      "linear-gradient(152deg, #98a0ac 0%, #414651 35%, #17191f 69%, #08090c 100%)",
    studioLight:
      "linear-gradient(180deg, rgba(5,6,10,0.42) 0%, rgba(232,240,255,0.08) 21%, rgba(192,206,228,0.02) 39%, rgba(6,7,11,0.7) 58%, rgba(4,5,8,0.95) 100%)",
    specularBloom:
      "radial-gradient(ellipse 96% 42% at 44% 34%, rgba(226,236,252,0.18) 0%, rgba(196,212,238,0.04) 48%, transparent 76%)",
    topSpecLine:
      "linear-gradient(90deg, transparent 4%, rgba(236,244,255,0.68) 26%, rgba(196,212,238,0.36) 56%, transparent 94%)",
    leftSpecLine:
      "linear-gradient(180deg, rgba(232,240,255,0.54) 0%, rgba(196,212,238,0.14) 46%, transparent 88%)",
    innerFrameBorder: "rgba(220,232,252,0.14)",
    dividerBg:
      "linear-gradient(90deg, rgba(226,236,252,0.28) 0%, rgba(226,236,252,0.08) 62%, transparent 100%)",
    rimShadow:
      "inset 0 1px 0.5px rgba(236,244,255,0.6), inset 1px 0 0.5px rgba(216,228,248,0.3), inset 0 -1px 1px rgba(0,0,0,0.82), 0 34px 66px -18px rgba(0,0,0,0.94)",
    backShadow:
      "inset 0 1px 0.5px rgba(232,240,255,0.4), inset 1px 0 0.5px rgba(212,224,244,0.22), 0 18px 34px -14px rgba(0,0,0,0.84)",
    ambientGlow:
      "radial-gradient(ellipse 56% 52% at 50% 42%, rgba(148,163,184,0.12) 0%, rgba(100,116,139,0.04) 44%, transparent 74%)",
  },
};

const STACK_PROMOTE_SPRING = {
  type: "spring" as const,
  stiffness: 235,
  damping: 27,
  mass: 0.94,
};

/**
 * Custom machined geometric layered-arc emblem.
 */
function MetallicBrandEmblem({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={cn("h-4 w-4", className)}
    >
      <circle
        cx="12"
        cy="12"
        r="9.25"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeOpacity="0.44"
      />
      <path
        d="M6.4 13.8c1.6-4.2 5.2-6.8 9.8-6.4"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinecap="round"
        strokeOpacity="0.96"
      />
      <path
        d="M7.9 16.4c2.1-3.6 5.5-5.5 9.7-5.1"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeOpacity="0.7"
      />
      <path
        d="M10.4 18.2c2.1-2.4 4.7-3.6 7.8-3.3"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeOpacity="0.44"
      />
    </svg>
  );
}

/**
 * 13-layer matte-obsidian architectural spiral vortex inspired by Revolut's card reveal.
 * Uses pure GPU-composited vector SVG geometry (zero SVG feGaussianBlur, zero CSS filter,
 * zero mobile backdrop-blur) with directional silver-graphite rim catch-lights and dual
 * offset ambient-occlusion shadows so every layer reads with sculptural depth at 60 FPS.
 */
const ObsidianSpiralVortex = memo(function ObsidianSpiralVortex({
  reducedMotion,
}: {
  reducedMotion: boolean;
}) {
  const plates = useMemo(
    () => [...computeWelcomeSpiralPlates(WELCOME_SPIRAL_PLATE_COUNT)].reverse(),
    []
  );
  const baseW = 148;
  const baseH = 216;
  const rx = 18;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
    >
      <m.div
        initial={
          reducedMotion
            ? { scale: 1, rotate: 0, opacity: 1 }
            : { scale: 0.66, rotate: -38, opacity: 0 }
        }
        animate={{ scale: 1, rotate: 0, opacity: 1 }}
        transition={{
          duration: reducedMotion ? 0.14 : 1.16,
          ease: EASE_OUT_EXPO,
        }}
        className="relative -translate-y-[9%] sm:-translate-y-[7%]"
        style={{
          width: "min(152vmax, 1140px)",
          height: "min(152vmax, 1140px)",
          contain: "layout paint",
          willChange: "transform, opacity",
        }}
      >
        <div
          className={cn(
            "h-full w-full",
            !reducedMotion && "welcome-spiral-drift"
          )}
        >
          <svg
            viewBox="-520 -520 1040 1040"
            className="h-full w-full overflow-visible"
            aria-hidden="true"
          >
            <defs>
              <linearGradient
                id="welcome-spiral-rim"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="rgba(255,255,255,0.92)" />
                <stop offset="34%" stopColor="rgba(218,226,242,0.44)" />
                <stop offset="68%" stopColor="rgba(120,128,148,0.12)" />
                <stop offset="100%" stopColor="rgba(0,0,0,0.32)" />
              </linearGradient>
              <linearGradient
                id="welcome-spiral-plate"
                x1="0%"
                y1="0%"
                x2="88%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#262831" />
                <stop offset="48%" stopColor="#16181f" />
                <stop offset="100%" stopColor="#0a0b0f" />
              </linearGradient>
            </defs>

            {plates.map((plate) => {
              const strokeW = Number((1.18 / Math.sqrt(plate.scale)).toFixed(3));
              const rimAlpha = Math.min(
                0.56,
                Number((plate.rimOpacity * 1.75).toFixed(3))
              );
              return (
                <g
                  key={plate.index}
                  transform={`translate(${plate.offsetX} ${plate.offsetY}) rotate(${plate.rotateDeg}) scale(${plate.scale})`}
                  opacity={plate.opacity}
                >
                  {/* Crisp contact shadow onto outer plate underneath */}
                  <rect
                    x={-baseW / 2 + 2.5}
                    y={-baseH / 2 + 5}
                    width={baseW}
                    height={baseH}
                    rx={rx}
                    fill="rgba(0,0,0,0.74)"
                  />
                  {/* Matte-obsidian anodized plate body + machined top-left specular bevel edge */}
                  <rect
                    x={-baseW / 2}
                    y={-baseH / 2}
                    width={baseW}
                    height={baseH}
                    rx={rx}
                    fill="url(#welcome-spiral-plate)"
                    stroke="url(#welcome-spiral-rim)"
                    strokeWidth={strokeW}
                    strokeOpacity={rimAlpha}
                  />
                </g>
              );
            })}
          </svg>
        </div>
      </m.div>
    </div>
  );
});

interface MetallicCardFaceProps {
  card: WelcomeShowcaseCard;
  cardNumber: string;
  isFront: boolean;
  isShortViewport: boolean;
  swipeCueDirection: 1 | -1 | 0;
  swipeCueIntensity: number;
  sheenOffsetPercent?: number;
  dimOpacity?: number;
  reducedMotion: boolean;
}

const MetallicCardFace = memo(function MetallicCardFace({
  card,
  cardNumber,
  isFront,
  isShortViewport,
  swipeCueDirection,
  swipeCueIntensity,
  sheenOffsetPercent = 0,
  dimOpacity = 0,
  reducedMotion,
}: MetallicCardFaceProps) {
  const style = FINISH_STYLES[card.finish];
  const clampedIntensity = Math.max(0, Math.min(1, swipeCueIntensity));
  const showStamp =
    isFront && swipeCueDirection !== 0 && clampedIntensity > 0.05;

  return (
    <div
      className="relative h-full w-full overflow-hidden rounded-[24px] sm:rounded-[28px]"
      style={{
        background: style.surfaceBg,
        boxShadow: isFront ? style.rimShadow : style.backShadow,
        contain: "layout paint",
        backfaceVisibility: "hidden",
        WebkitBackfaceVisibility: "hidden",
      }}
    >
      {/* Brushed-metal anodized grain texture (zero CSS filter passes) */}
      <img
        src={style.src}
        alt=""
        aria-hidden="true"
        draggable={false}
        decoding="async"
        referrerPolicy="no-referrer"
        className={cn(
          "pointer-events-none absolute inset-0 h-full w-full select-none object-cover",
          style.imgClass,
          style.imgOpacityClass,
          style.imgBlendClass
        )}
      />

      {/* Sculpted portrait studio lighting + grounded lower anodized readability scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: style.studioLight }}
      />

      {/* Mid-upper satin anodized specular bloom */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: style.specularBloom }}
      />

      {/* Pure compositor depth shading for cradled next card */}
      {dimOpacity > 0.01 ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[#050507]"
          style={{ opacity: dimOpacity }}
        />
      ) : null}

      {/* Directional interactive/auto-swipe metallic rim tint (emerald right / rose left) */}
      {isFront && swipeCueDirection !== 0 && clampedIntensity > 0.02 ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-150"
          style={{
            opacity: clampedIntensity,
            background:
              swipeCueDirection === 1
                ? "radial-gradient(ellipse 90% 65% at 86% 16%, rgba(52,211,153,0.36) 0%, rgba(16,185,129,0.1) 52%, transparent 82%)"
                : "radial-gradient(ellipse 90% 65% at 14% 16%, rgba(251,113,133,0.36) 0%, rgba(244,63,94,0.1) 52%, transparent 82%)",
            boxShadow:
              swipeCueDirection === 1
                ? "inset 0 0 0 1.35px rgba(110,231,183,0.62)"
                : "inset 0 0 0 1.35px rgba(253,164,175,0.6)",
          }}
        />
      ) : null}

      {/* Living diagonal polished specular light sheen gliding across the vertical card */}
      {isFront && !reducedMotion ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div
            className="welcome-metallic-sheen absolute -inset-y-16 left-0 w-[52%]"
            style={{
              background:
                "linear-gradient(90deg, transparent 0%, rgba(255,250,245,0.06) 26%, rgba(255,255,255,0.34) 50%, rgba(255,250,245,0.06) 74%, transparent 100%)",
            }}
          />
          {Math.abs(sheenOffsetPercent) > 0.5 ? (
            <div
              className="absolute -inset-y-14 left-1/4 w-[50%]"
              style={{
                transform: `translate3d(${sheenOffsetPercent}%, 0, 0) skewX(-18deg)`,
                background:
                  "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.24) 50%, transparent 100%)",
              }}
            />
          ) : null}
        </div>
      ) : null}

      {/* CNC-machined outer chamfer rim + top & left specular catch-light edges */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[24px] sm:rounded-[28px]"
        style={{
          border: "1px solid rgba(255,255,255,0.2)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-4 top-0 h-px"
        style={{ background: style.topSpecLine }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-4 left-0 w-px"
        style={{ background: style.leftSpecLine }}
      />

      {/* Precision laser-engraved inner hairline frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[9px] rounded-[16px] sm:inset-[11px] sm:rounded-[18px]"
        style={{
          border: `1px solid ${style.innerFrameBorder}`,
        }}
      />

      {/* Vertical sculpted flashcard content */}
      <div
        className={cn(
          "relative z-10 flex h-full flex-col justify-between",
          isShortViewport ? "p-4" : "p-5 sm:p-6"
        )}
      >
        {/* Top machined header row */}
        <div
          className="flex items-center justify-between gap-2"
          style={{ textShadow: "0 1px 10px rgba(0,0,0,0.6)" }}
        >
          <div className="flex min-w-0 items-center gap-1.5 text-white/95 sm:gap-2">
            <MetallicBrandEmblem
              className={cn(
                "shrink-0 text-white/95",
                isShortViewport
                  ? "h-3.5 w-3.5 sm:h-[18px] sm:w-[18px]"
                  : "h-4 w-4 sm:h-[18px] sm:w-[18px]"
              )}
            />
            <span
              className={cn(
                "truncate font-mono font-medium tracking-[0.06em] text-white/94",
                isShortViewport
                  ? "text-[9.5px] sm:text-[11px]"
                  : "text-[10.5px] sm:text-[11.5px]"
              )}
            >
              {card.level} · {card.pos}
            </span>
          </div>

          <div className="relative flex shrink-0 items-center justify-end">
            {/* Quiet engraved card index at rest */}
            <span
              aria-hidden="true"
              className="font-mono text-[10px] tracking-[0.14em] text-white/70 tabular-nums transition-opacity duration-150"
              style={{ opacity: showStamp ? 0 : 1 }}
            >
              {cardNumber}
            </span>

            {/* Crisp directional stamp — illuminates during right/left glide or drag */}
            <div
              className={cn(
                "absolute right-0 inline-flex items-center gap-0.5 whitespace-nowrap font-semibold tracking-wide transition-opacity duration-150 sm:gap-1",
                isShortViewport
                  ? "text-[9.5px] sm:text-[11px]"
                  : "text-[10.5px] sm:text-[11.5px]",
                swipeCueDirection === 1
                  ? "text-emerald-200"
                  : swipeCueDirection === -1
                    ? "text-rose-200"
                    : "text-transparent"
              )}
              style={{
                opacity: showStamp ? clampedIntensity : 0,
              }}
            >
              {swipeCueDirection === 1 ? (
                <>
                  <Check
                    className={isShortViewport ? "h-3 w-3 sm:h-3.5 sm:w-3.5" : "h-3.5 w-3.5"}
                    strokeWidth={2.5}
                  />
                  <span>Biliyorum</span>
                </>
              ) : swipeCueDirection === -1 ? (
                <>
                  <X
                    className={isShortViewport ? "h-3 w-3 sm:h-3.5 sm:w-3.5" : "h-3.5 w-3.5"}
                    strokeWidth={2.5}
                  />
                  <span>Tekrarla</span>
                </>
              ) : null}
            </div>
          </div>
        </div>

        {/* Open satin-anodized breathing field + lower editorial vocabulary block */}
        <div className="mt-auto pt-4">
          {/* Precision metallic calibration hairline */}
          <div
            aria-hidden="true"
            className="mb-2.5 h-[1.5px] w-6 rounded-full bg-white/52 sm:mb-3 sm:w-7"
          />

          {/* Authentic US IPA phonetic transcription */}
          <p
            className="font-mono text-[10.5px] tracking-[0.03em] text-white/78 sm:text-[11.5px]"
            style={{ textShadow: "0 1px 10px rgba(0,0,0,0.65)" }}
          >
            {card.ipa}
          </p>

          {/* Focal English word */}
          <p
            className={cn(
              "mt-1 font-semibold leading-[1.06] tracking-[-0.03em] text-white",
              isShortViewport
                ? "text-[23px] sm:text-[28px]"
                : "text-[26px] sm:text-[32px]"
            )}
            style={{
              textShadow: "0 2px 18px rgba(0,0,0,0.58)",
            }}
          >
            {card.word}
          </p>

          {/* Turkish meaning */}
          <p
            className={cn(
              "mt-1 font-normal leading-snug tracking-[0.004em] text-white/88",
              isShortViewport
                ? "text-[12.5px] sm:text-[14px]"
                : "text-[13px] sm:text-[14.5px]"
            )}
          >
            {card.tr}
          </p>

          {/* Engraved metallic divider + complete contextual example sentence */}
          <div
            aria-hidden="true"
            className={cn(
              "h-px w-full",
              isShortViewport ? "my-2.5" : "my-3 sm:my-3.5"
            )}
            style={{ background: style.dividerBg }}
          />
          <p
            className={cn(
              "line-clamp-2 leading-[1.42] text-white/68",
              isShortViewport
                ? "text-[10.5px] sm:text-[11.5px]"
                : "text-[11px] sm:text-[12px]"
            )}
          >
            {card.example}
          </p>
        </div>
      </div>
    </div>
  );
});

/**
 * Revolut Card Ready–inspired vertical luxury entry screen.
 * - Act 1: Dramatic macro zoomed-in vertical satin-anodized card sweeping downward in 3D
 *   perspective while a 13-layer matte-obsidian architectural spiral blooms open behind it.
 * - Act 2: Poised vertical centerpiece card resting above a recessed obsidian cradle with
 *   subtle GPU hover tilt, 1:1 horizontal finger/mouse swipe, and calm auto-preview cycling
 *   through curated luxury finishes (revolut, emerald, platinum, champagne, sapphire).
 * - Act 3: Bold 2-line white editorial headline + Revolut's unmistakable high-contrast solid
 *   pure-white pill CTA ("Başla") triggering ShopifyPortalTransition from the exact tap origin.
 */
export function WelcomeStackReveal({
  open,
  ready,
  totalWords,
  hapticsEnabled = true,
  onEnter,
}: WelcomeStackRevealProps) {
  const prefersReduced = Boolean(useReducedMotion());
  const [isCompact, setIsCompact] = useState<boolean>(() =>
    typeof window !== "undefined" ? window.innerWidth < 768 : true
  );
  const [viewportHeight, setViewportHeight] = useState<number>(() =>
    typeof window !== "undefined" ? window.innerHeight : 844
  );
  const [headIndex, setHeadIndex] = useState(0);
  const [flyingCards, setFlyingCards] = useState<FlyingWelcomeCard[]>([]);
  const [activeCueDir, setActiveCueDir] = useState<1 | -1 | 0>(0);
  const [previewPullDir, setPreviewPullDir] = useState<1 | -1 | 0>(0);
  const [dragCueDir, setDragCueDir] = useState<1 | -1 | 0>(0);
  const [isDraggingCard, setIsDraggingCard] = useState(false);
  const [hasEnteredMacro, setHasEnteredMacro] = useState(false);

  const dragCueDirRef = useRef<1 | -1 | 0>(0);
  const flyUidRef = useRef(0);
  const autoStepRef = useRef(0);
  const userInteractedUntilRef = useRef(0);
  const cueTimerRef = useRef<number | null>(null);
  const pullCommitTimerRef = useRef<number | null>(null);
  const cardWidthRef = useRef(222);
  const enterBtnRef = useRef<HTMLButtonElement | null>(null);
  const heroTiltRef = useRef<HTMLDivElement | null>(null);
  const onEnterRef = useRef(onEnter);

  useLayoutEffect(() => {
    onEnterRef.current = onEnter;
  }, [onEnter]);

  // Track responsive mobile vs desktop + viewport height geometry
  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => {
      const compact = mq.matches;
      const vh = window.innerHeight;
      setIsCompact(compact);
      setViewportHeight(vh);
      cardWidthRef.current = computeWelcomeCardDimensions(compact, vh).width;
    };
    update();
    mq.addEventListener("change", update);
    window.addEventListener("resize", update);
    return () => {
      mq.removeEventListener("change", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  // Mark Act 1 macro zoom-out settled so subsequent swipes use crisp spring promotion
  useEffect(() => {
    if (!open) return;
    const timer = window.setTimeout(
      () => setHasEnteredMacro(true),
      prefersReduced ? 60 : 1140
    );
    return () => window.clearTimeout(timer);
  }, [open, prefersReduced]);

  const entrance = useMemo(
    () => computeWelcomeHeroEntrance(isCompact),
    [isCompact]
  );

  const commitSwipeCard = useCallback(
    (
      direction: 1 | -1,
      options?: { startX?: number; startRotateZ?: number; fromUser?: boolean }
    ) => {
      setPreviewPullDir(0);
      setHasEnteredMacro(true);
      setHeadIndex((currentHead) => {
        const activeCard =
          WELCOME_SHOWCASE_CARDS[currentHead % WELCOME_SHOWCASE_CARDS.length];
        const uid = ++flyUidRef.current;

        setFlyingCards((prev) => [
          ...prev.slice(-2),
          {
            uid,
            card: activeCard,
            direction,
            startX: options?.startX ?? 0,
            startRotateZ: options?.startRotateZ ?? entrance.settled.rotateZ,
          },
        ]);

        setActiveCueDir(direction);
        if (cueTimerRef.current !== null) {
          window.clearTimeout(cueTimerRef.current);
        }
        cueTimerRef.current = window.setTimeout(() => {
          setActiveCueDir(0);
        }, 820);

        if (options?.fromUser) {
          triggerHaptic(
            direction === 1 ? "known" : "unknown",
            hapticsEnabled
          );
          userInteractedUntilRef.current = Date.now() + 5500;
        }

        return advanceWelcomeDeckIndex(
          currentHead,
          WELCOME_SHOWCASE_CARDS.length
        );
      });
    },
    [entrance.settled.rotateZ, hapticsEnabled]
  );

  // Act 2: Calm two-stage auto-preview choreography after Act 1 hero reveal settles
  useEffect(() => {
    if (!open || prefersReduced) return;

    const triggerChoreographedSwipe = () => {
      if (Date.now() < userInteractedUntilRef.current || isDraggingCard) return;
      const dir = computeNextAutoSwipeDirection(autoStepRef.current++);
      setPreviewPullDir(dir);
      setActiveCueDir(dir);

      if (pullCommitTimerRef.current !== null) {
        window.clearTimeout(pullCommitTimerRef.current);
      }
      pullCommitTimerRef.current = window.setTimeout(() => {
        if (Date.now() < userInteractedUntilRef.current || isDraggingCard) {
          setPreviewPullDir(0);
          return;
        }
        const pullOffset = dir * (isCompact ? 76 : 104);
        commitSwipeCard(dir, {
          startX: pullOffset,
          startRotateZ: entrance.settled.rotateZ + dir * 7.5,
        });
      }, 640);
    };

    const firstDelay = window.setTimeout(triggerChoreographedSwipe, 2850);
    const interval = window.setInterval(triggerChoreographedSwipe, 4200);

    return () => {
      window.clearTimeout(firstDelay);
      window.clearInterval(interval);
      if (pullCommitTimerRef.current !== null) {
        window.clearTimeout(pullCommitTimerRef.current);
      }
    };
  }, [
    commitSwipeCard,
    entrance.settled.rotateZ,
    isCompact,
    isDraggingCard,
    open,
    prefersReduced,
  ]);

  // Cleanup timers on unmount
  useEffect(() => {
    return () => {
      if (cueTimerRef.current !== null) {
        window.clearTimeout(cueTimerRef.current);
      }
      if (pullCommitTimerRef.current !== null) {
        window.clearTimeout(pullCommitTimerRef.current);
      }
    };
  }, []);

  const handleEnterApp = useCallback(
    (point?: { clientX: number; clientY: number }) => {
      if (!ready) return;
      triggerHaptic("tap", hapticsEnabled);
      const vw = typeof window !== "undefined" ? window.innerWidth : 0;
      const vh = typeof window !== "undefined" ? window.innerHeight : 0;
      const hasRealPoint =
        point !== undefined && (point.clientX > 0 || point.clientY > 0);
      const origin = hasRealPoint
        ? resolvePortalOriginFromPoint(point.clientX, point.clientY, vw, vh)
        : resolvePortalOriginFromRect(
            enterBtnRef.current?.getBoundingClientRect(),
            vw,
            vh
          );
      onEnterRef.current(origin);
    },
    [hapticsEnabled, ready]
  );

  // Keyboard accessibility: Enter / Space / ArrowDown enters; ArrowLeft / ArrowRight swipes
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (
        event.key === "Enter" ||
        event.key === " " ||
        event.key === "ArrowDown"
      ) {
        event.preventDefault();
        handleEnterApp();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        commitSwipeCard(1, { fromUser: true });
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        commitSwipeCard(-1, { fromUser: true });
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [commitSwipeCard, handleEnterApp, open]);

  // Subtle GPU-only desktop hover 3D tilt parallax via DOM ref (zero React re-renders)
  const handleStagePointerMove = useCallback(
    (event: ReactPointerEvent<HTMLDivElement>) => {
      if (isCompact || prefersReduced || isDraggingCard || !hasEnteredMacro) {
        return;
      }
      if (event.pointerType !== "mouse") return;
      const el = heroTiltRef.current;
      if (!el) return;
      const rect = event.currentTarget.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const nx = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
      const tiltY = Number((nx * 6.5).toFixed(2));
      const tiltX = Number((-ny * 5.2).toFixed(2));
      el.style.transform = `rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
    },
    [hasEnteredMacro, isCompact, isDraggingCard, prefersReduced]
  );

  const handleStagePointerLeave = useCallback(() => {
    const el = heroTiltRef.current;
    if (el) {
      el.style.transform = "rotateX(0deg) rotateY(0deg)";
    }
  }, []);

  const visibleCards = useMemo(
    () => getVisibleWelcomeCards(headIndex, WELCOME_SHOWCASE_CARDS),
    [headIndex]
  );
  const frontCard = visibleCards[0] ?? WELCOME_SHOWCASE_CARDS[0];
  const nextCard = visibleCards[1] ?? WELCOME_SHOWCASE_CARDS[1];
  const activeFinishStyle = FINISH_STYLES[frontCard.finish];

  // Derived live directional cue (interactive drag > auto pull preview > active flight)
  const frontVisualDir: 1 | -1 | 0 = isDraggingCard
    ? dragCueDir
    : previewPullDir;
  const effectiveCueDir = isDraggingCard
    ? dragCueDir
    : previewPullDir !== 0
      ? previewPullDir
      : activeCueDir;
  const frontVisualIntensity = isDraggingCard
    ? dragCueDir !== 0
      ? 0.88
      : 0
    : previewPullDir !== 0
      ? 0.94
      : 0;
  const frontOffsetX = isDraggingCard
    ? 0
    : previewPullDir * (isCompact ? 76 : 104);
  const dragProgress = Math.min(1, Math.abs(frontOffsetX) / 136);

  const handleFrontDrag = useCallback(
    (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
      const nextDir: 1 | -1 | 0 =
        info.offset.x > 18 ? 1 : info.offset.x < -18 ? -1 : 0;
      if (nextDir !== dragCueDirRef.current) {
        dragCueDirRef.current = nextDir;
        setDragCueDir(nextDir);
      }
    },
    []
  );

  const handleFrontDragStart = useCallback(() => {
    setPreviewPullDir(0);
    setHasEnteredMacro(true);
    setIsDraggingCard(true);
    if (heroTiltRef.current) {
      heroTiltRef.current.style.transform = "rotateX(0deg) rotateY(0deg)";
    }
    userInteractedUntilRef.current = Date.now() + 5500;
  }, []);

  const handleFrontDragEnd = useCallback(
    (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
      const committed = shouldCommitWelcomeSwipe(
        info.offset.x,
        info.velocity.x
      );
      setIsDraggingCard(false);
      dragCueDirRef.current = 0;
      setDragCueDir(0);

      if (committed !== 0) {
        commitSwipeCard(committed, {
          startX: info.offset.x,
          startRotateZ: entrance.settled.rotateZ + info.offset.x * 0.06,
          fromUser: true,
        });
      }
    },
    [commitSwipeCard, entrance.settled.rotateZ]
  );

  const handleBottomStageSwipeEnd = useCallback(
    (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
      if (
        Math.abs(info.offset.y) > Math.abs(info.offset.x) &&
        shouldDismissWelcomeBySwipeUp(info.offset.y, info.velocity.y)
      ) {
        handleEnterApp(
          info.point
            ? { clientX: info.point.x, clientY: info.point.y }
            : undefined
        );
      }
    },
    [handleEnterApp]
  );

  const dimensions = useMemo(
    () => computeWelcomeCardDimensions(isCompact, viewportHeight),
    [isCompact, viewportHeight]
  );
  const cardWidthPx = dimensions.width;
  const cardHeightPx = dimensions.height;

  const getCardNumber = (cardId: string): string => {
    const idx = WELCOME_SHOWCASE_CARDS.findIndex((item) => item.id === cardId);
    return String((idx >= 0 ? idx : 0) + 1).padStart(2, "0");
  };

  return (
    <AnimatePresence>
      {open ? (
        <m.section
          key="welcome-stack-reveal"
          data-testid="welcome-stack-screen"
          aria-label="İngilizce Kelime Kartları Giriş Ekranı"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{
            duration: prefersReduced ? 0.1 : 0.14,
            ease: EASE_OUT_EXPO,
          }}
          className="fixed inset-0 z-[62] flex flex-col justify-between overflow-hidden text-white select-none pt-safe pb-safe"
        >
          {/* Solid obsidian backdrop drops immediately on exit so ShopifyPortalTransition at z-[60] holds the exact #050507 seam */}
          <m.div
            aria-hidden="true"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.04 }}
            className="pointer-events-none absolute inset-0 bg-[#050507]"
          />

          {/* Full-bleed 13-layer matte-obsidian architectural spiral vortex behind the stage */}
          <ObsidianSpiralVortex reducedMotion={prefersReduced} />

          {/* Subtle chromatic studio backglow harmonized with active anodized card finish (no expensive CSS gradient transition) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{ background: activeFinishStyle.ambientGlow }}
          />

          {/* Seamless perimeter + lower obsidian vignette dissolving the spiral cleanly into #050507 (zero seam) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 96% 64% at 50% 41%, rgba(5,5,7,0) 42%, rgba(5,5,7,0.44) 76%, rgba(5,5,7,0.9) 100%)",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[44%]"
            style={{
              background:
                "linear-gradient(to top, #050507 0%, #050507 42%, rgba(5,5,7,0.84) 68%, rgba(5,5,7,0) 100%)",
            }}
          />

          {/* Subtle directional side aura synced with right (emerald) / left (rose) card swipes */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            style={{
              opacity: effectiveCueDir === 1 ? 1 : 0,
              background:
                "radial-gradient(ellipse 42% 58% at 94% 42%, rgba(52,211,153,0.18) 0%, transparent 66%)",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            style={{
              opacity: effectiveCueDir === -1 ? 1 : 0,
              background:
                "radial-gradient(ellipse 42% 58% at 6% 42%, rgba(251,113,133,0.18) 0%, transparent 66%)",
            }}
          />

          {/* UPPER STAGE: Vertical Satin-Anodized Hero Card + Recessed Obsidian Cradle */}
          <div
            onPointerMove={handleStagePointerMove}
            onPointerLeave={handleStagePointerLeave}
            className={cn(
              "relative z-20 flex min-h-0 flex-[1.24] w-full items-center justify-center",
              dimensions.isShortViewport ? "pt-2 sm:pt-5" : "pt-4 sm:pt-8"
            )}
          >
            <div
              className="relative flex items-center justify-center"
              style={{
                perspective: isCompact ? 1150 : 1450,
                width: "100%",
                maxWidth: isCompact ? 430 : 960,
                height: dimensions.stageHeight,
              }}
            >
              {/* Next vertical card tucked cleanly behind the hero inside the eye of the spiral (rises seamlessly on drag/swipe) */}
              <m.div
                key={nextCard.id}
                data-testid="welcome-stack-card-1"
                initial={{
                  x: entrance.settled.x,
                  y: entrance.settled.y + 4,
                  rotateZ: entrance.settled.rotateZ,
                  rotateY: entrance.settled.rotateY,
                  rotateX: entrance.settled.rotateX,
                  scale: 0.93,
                  opacity: 0,
                }}
                animate={{
                  x: entrance.settled.x,
                  y: entrance.settled.y + (1 - dragProgress) * 4,
                  rotateZ: entrance.settled.rotateZ,
                  rotateY: entrance.settled.rotateY,
                  rotateX: entrance.settled.rotateX,
                  scale: 0.935 + dragProgress * 0.055,
                  opacity:
                    isDraggingCard || previewPullDir !== 0
                      ? Math.max(0.25, dragProgress * 0.92)
                      : 0,
                }}
                transition={STACK_PROMOTE_SPRING}
                style={{
                  position: "absolute",
                  width: cardWidthPx,
                  height: cardHeightPx,
                  zIndex: 2,
                  transformStyle: "preserve-3d",
                }}
                className="pointer-events-none"
              >
                <MetallicCardFace
                  card={nextCard}
                  cardNumber={getCardNumber(nextCard.id)}
                  isFront={false}
                  isShortViewport={dimensions.isShortViewport}
                  swipeCueDirection={0}
                  swipeCueIntensity={0}
                  dimOpacity={0.28}
                  reducedMotion={prefersReduced}
                />
              </m.div>

              {/* Front centerpiece vertical card: Act 1 macro zoom-out -> poised 3D hero -> 1:1 drag */}
              <m.div
                key={frontCard.id}
                data-testid="welcome-front-card"
                initial={
                  prefersReduced
                    ? {
                        x: entrance.settled.x,
                        y: entrance.settled.y,
                        scale: entrance.settled.scale,
                        rotateZ: entrance.settled.rotateZ,
                        rotateY: entrance.settled.rotateY,
                        rotateX: entrance.settled.rotateX,
                        opacity: 1,
                      }
                    : hasEnteredMacro
                      ? {
                          x: entrance.settled.x,
                          y: entrance.settled.y + 4,
                          scale: 0.935,
                          rotateZ: entrance.settled.rotateZ,
                          rotateY: entrance.settled.rotateY,
                          rotateX: entrance.settled.rotateX,
                          opacity: 0.88,
                        }
                      : {
                          x: entrance.macro.x,
                          y: entrance.macro.y,
                          scale: entrance.macro.scale,
                          rotateZ: entrance.macro.rotateZ,
                          rotateY: entrance.macro.rotateY,
                          rotateX: entrance.macro.rotateX,
                          opacity: entrance.macro.opacity,
                        }
                }
                animate={{
                  x: entrance.settled.x + frontOffsetX,
                  y:
                    entrance.settled.y -
                    Math.min(14, Math.abs(frontOffsetX) * 0.09),
                  scale: entrance.settled.scale,
                  rotateZ: entrance.settled.rotateZ + frontOffsetX * 0.072,
                  rotateY: entrance.settled.rotateY + frontOffsetX * 0.055,
                  rotateX: entrance.settled.rotateX,
                  opacity: 1,
                }}
                transition={
                  isDraggingCard
                    ? { type: "tween", duration: 0 }
                    : hasEnteredMacro
                      ? STACK_PROMOTE_SPRING
                      : {
                          duration: prefersReduced ? 0.14 : 1.08,
                          ease: EASE_OUT_EXPO,
                        }
                }
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.85}
                dragMomentum={false}
                onDragStart={handleFrontDragStart}
                onDrag={handleFrontDrag}
                onDragEnd={handleFrontDragEnd}
                style={{
                  position: "absolute",
                  width: cardWidthPx,
                  height: cardHeightPx,
                  zIndex: 5,
                  transformStyle: "preserve-3d",
                  willChange: "transform, opacity",
                }}
                className="cursor-grab touch-none active:cursor-grabbing"
              >
                {/* Zero-re-render desktop hover 3D tilt + calm GPU float breathe */}
                <div
                  ref={heroTiltRef}
                  className={cn(
                    "h-full w-full transition-transform duration-200 ease-out",
                    !prefersReduced &&
                      hasEnteredMacro &&
                      !isDraggingCard &&
                      "welcome-hero-breathe"
                  )}
                  style={{ transformStyle: "preserve-3d" }}
                >
                  <MetallicCardFace
                    card={frontCard}
                    cardNumber={getCardNumber(frontCard.id)}
                    isFront
                    isShortViewport={dimensions.isShortViewport}
                    swipeCueDirection={frontVisualDir}
                    swipeCueIntensity={frontVisualIntensity}
                    sheenOffsetPercent={frontOffsetX * 0.42}
                    reducedMotion={prefersReduced}
                  />
                </div>
              </m.div>

              {/* Flying exited vertical cards (arcs cleanly right for Biliyorum or left for Tekrarla) */}
              {flyingCards.map((flying) => {
                const arc = computeWelcomeSwipeThrow(
                  flying.direction,
                  cardWidthRef.current,
                  prefersReduced
                );
                return (
                  <m.div
                    key={`fly-${flying.uid}`}
                    data-testid="welcome-flying-card"
                    data-direction={flying.direction === 1 ? "right" : "left"}
                    initial={{
                      x: entrance.settled.x + flying.startX,
                      y: entrance.settled.y,
                      rotateZ: flying.startRotateZ,
                      rotateY: entrance.settled.rotateY,
                      rotateX: entrance.settled.rotateX,
                      scale: 1,
                      opacity: 1,
                    }}
                    animate={{
                      x: entrance.settled.x + arc.targetX,
                      y: [
                        entrance.settled.y,
                        entrance.settled.y + arc.peakY,
                        entrance.settled.y + arc.endY,
                      ],
                      rotateZ: arc.targetRotateZ,
                      rotateY: arc.targetRotateY,
                      rotateX: 4,
                      scale: arc.targetScale,
                      opacity: [1, 0.96, 0],
                    }}
                    transition={{
                      duration: arc.duration,
                      ease: EASE_CARD_THROW,
                      times: [0, 0.42, 1],
                    }}
                    onAnimationComplete={() => {
                      setFlyingCards((prev) =>
                        prev.filter((item) => item.uid !== flying.uid)
                      );
                    }}
                    style={{
                      position: "absolute",
                      width: cardWidthPx,
                      height: cardHeightPx,
                      zIndex: 20,
                      transformStyle: "preserve-3d",
                      willChange: "transform, opacity",
                    }}
                    className="pointer-events-none"
                  >
                    <MetallicCardFace
                      card={flying.card}
                      cardNumber={getCardNumber(flying.card.id)}
                      isFront
                      isShortViewport={dimensions.isShortViewport}
                      swipeCueDirection={flying.direction}
                      swipeCueIntensity={0.95}
                      reducedMotion={prefersReduced}
                    />
                  </m.div>
                );
              })}
            </div>
          </div>

          {/* LOWER STAGE: Revolut-Clean Centered 2-Line Editorial Headline + High-Contrast White Pill CTA */}
          <m.div
            onPanEnd={handleBottomStageSwipeEnd}
            initial={prefersReduced ? false : { opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: prefersReduced ? 0.14 : 0.72,
              delay: prefersReduced ? 0 : 0.34,
              ease: EASE_OUT_EXPO,
            }}
            className={cn(
              "relative z-40 mx-auto flex w-full max-w-[440px] shrink-0 flex-col items-center px-6 text-center",
              dimensions.isShortViewport ? "pb-5 sm:pb-8" : "pb-7 sm:pb-10"
            )}
          >
            {/* Quiet brand mark */}
            <div className="inline-flex items-center gap-1.5 text-white/58">
              <MetallicBrandEmblem className="h-3.5 w-3.5 text-white/74" />
              <span className="text-[13px] font-medium tracking-[0.02em]">
                İngilizce
              </span>
            </div>

            {/* Bold 2-line white editorial headline */}
            <h1
              className={cn(
                "font-semibold leading-[1.07] tracking-[-0.032em] text-white",
                dimensions.isShortViewport
                  ? "mt-2 text-[26px] sm:text-[32px]"
                  : "mt-2 text-[30px] sm:text-[38px]"
              )}
            >
              Kartları kaydır,
              <br />
              kalıcı öğren
            </h1>

            {/* Quiet interactive left/right swipe cue */}
            <div
              data-testid="welcome-swipe-cue"
              className={cn(
                "flex items-center justify-center gap-3 text-[12.5px] font-medium tracking-[0.01em] sm:text-[13px]",
                dimensions.isShortViewport ? "mt-2.5" : "mt-3"
              )}
            >
              <button
                type="button"
                onClick={() => commitSwipeCard(-1, { fromUser: true })}
                className={cn(
                  "cursor-pointer whitespace-nowrap rounded transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/70",
                  effectiveCueDir === -1
                    ? "text-rose-300"
                    : "text-white/50 hover:text-white/82"
                )}
              >
                ← Sola · Tekrarla
              </button>
              <span aria-hidden="true" className="text-white/24">
                ·
              </span>
              <button
                type="button"
                onClick={() => commitSwipeCard(1, { fromUser: true })}
                className={cn(
                  "cursor-pointer whitespace-nowrap rounded transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/70",
                  effectiveCueDir === 1
                    ? "text-emerald-300"
                    : "text-white/50 hover:text-white/82"
                )}
              >
                Sağa · Biliyorum →
              </button>
            </div>

            {/* Quiet tabular metadata */}
            <p className="mt-1.5 font-mono text-[11px] tracking-[0.02em] text-white/38 tabular-nums sm:text-[11.5px]">
              {totalWords
                ? `${totalWords.toLocaleString("tr-TR")} kelime · A1–C2 · Çevrimdışı`
                : "9.528 kelime · A1–C2 · Çevrimdışı"}
            </p>

            {/* Revolut-inspired high-contrast solid pure-white full-width pill CTA */}
            <div
              className={cn(
                "flex w-full justify-center",
                dimensions.isShortViewport ? "mt-4 sm:mt-5" : "mt-5 sm:mt-6"
              )}
            >
              <m.button
                ref={enterBtnRef}
                type="button"
                data-testid="welcome-enter-btn"
                disabled={!ready}
                onClick={(event) =>
                  handleEnterApp({
                    clientX: event.clientX,
                    clientY: event.clientY,
                  })
                }
                whileHover={
                  prefersReduced || !ready ? undefined : { scale: 1.018 }
                }
                whileTap={
                  prefersReduced || !ready ? undefined : { scale: 0.975 }
                }
                transition={SPRING_BUTTON}
                aria-label={
                  ready ? "Uygulamaya giriş yap" : "Sözlük hazırlanıyor"
                }
                className={cn(
                  "relative inline-flex h-[52px] w-full max-w-[336px] cursor-pointer items-center justify-center gap-2 rounded-full text-[15.5px] font-semibold tracking-[-0.01em] transition-[background-color,box-shadow,opacity,color] duration-200 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white sm:h-[54px]",
                  ready
                    ? "bg-white text-[#09090b] shadow-[0_14px_34px_-12px_rgba(255,255,255,0.28)] hover:bg-white/92"
                    : "cursor-wait bg-white/82 text-[#09090b]/60"
                )}
              >
                {!ready ? (
                  <>
                    <span
                      aria-hidden="true"
                      className="h-4 w-4 animate-spin rounded-full border-2 border-[#09090b]/20 border-t-[#09090b]/75"
                    />
                    <span>Hazırlanıyor…</span>
                  </>
                ) : (
                  <span>Başla</span>
                )}
              </m.button>
            </div>
          </m.div>
        </m.section>
      ) : null}
    </AnimatePresence>
  );
}
