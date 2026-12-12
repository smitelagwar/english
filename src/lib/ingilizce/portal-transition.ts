/**
 * Pure choreography math, phase state transitions, and responsive geometry
 * for the Shopify Editions-inspired organic fractal portal reveal transition.
 */

export type AppEntryPhase = "welcome" | "transitioning" | "ready";

export interface PortalRevealFrame {
  /** Normalized raw progress in [0, 1] */
  progress: number;
  /** Eased expansion progress driving the organic dissolve radius */
  expansion: number;
  /** Opacity of the delicate architectural drafting lines [0, 1] */
  draftingOpacity: number;
  /** Scale of the architectural drafting frame as the portal breathes open */
  draftingScale: number;
  /** Luminous rim energy multiplier [0, 1] (ignites smoothly, dissolves at corners) */
  rimIntensity: number;
  /** Subtle scale of the underlying live app as it settles into focus */
  appScale: number;
  /** Subtle opacity lift of the underlying live app */
  appOpacity: number;
  /** True once the portal has cleared enough viewport to allow immediate taps */
  interactivePassThrough: boolean;
}

/** Total duration of the epic expanding portal reveal (ms) */
export const PORTAL_TRANSITION_DURATION_MS = 2300;
/** Fast calm dissolve duration when prefers-reduced-motion is enabled */
export const PORTAL_REDUCED_DURATION_MS = 220;
/** Normalized progress threshold where clicks pass directly to the live app */
export const PORTAL_INTERACTIVE_THRESHOLD = 0.74;

/**
 * Resolves the initial entry phase from URL search params.
 * Clean root launch opens in "welcome"; deep links & autostart go directly to "ready".
 */
export function resolveInitialEntryPhase(
  shouldOpenWelcome: boolean
): AppEntryPhase {
  return shouldOpenWelcome ? "welcome" : "ready";
}

/**
 * Pure phase transition reducer for the launch choreography.
 */
export function advanceEntryPhase(
  current: AppEntryPhase,
  event: "ENTER_REQUESTED" | "PORTAL_COMPLETE" | "SKIP_IMMEDIATE"
): AppEntryPhase {
  if (event === "SKIP_IMMEDIATE") return "ready";
  if (event === "ENTER_REQUESTED") {
    return current === "welcome" ? "transitioning" : current;
  }
  if (event === "PORTAL_COMPLETE") {
    return current === "transitioning" ? "ready" : current;
  }
  return current;
}

/**
 * Cinematic S-curve matching the Shopify Editions Winter '26 first-3-seconds reveal:
 * deliberate quiet ignition at center -> swelling organic wave -> silky corner feathering.
 */
export function easePortalExpansion(t: number): number {
  const x = Math.max(0, Math.min(1, t));
  if (x <= 0) return 0;
  if (x >= 1) return 1;
  // Blend cubic-in-out with quadratic-in-out for deliberate center ignition and lush organic momentum
  const cubic =
    x < 0.5
      ? 4 * x * x * x
      : 1 - Math.pow(-2 * x + 2, 3) / 2;
  const quad =
    x < 0.5
      ? 2 * x * x
      : 1 - Math.pow(-2 * x + 2, 2) / 2;
  return Number((cubic * 0.65 + quad * 0.35).toFixed(5));
}

/**
 * Computes all synchronized visual channels for a given elapsed timestamp.
 */
export function evaluatePortalRevealFrame(
  elapsedMs: number,
  durationMs: number = PORTAL_TRANSITION_DURATION_MS,
  reducedMotion = false
): PortalRevealFrame {
  const safeDuration = Math.max(1, durationMs);
  const progress = Math.max(0, Math.min(1, elapsedMs / safeDuration));

  if (reducedMotion) {
    return {
      progress,
      expansion: progress,
      draftingOpacity: 0,
      draftingScale: 1,
      rimIntensity: 0,
      appScale: 1,
      appOpacity: Number((0.4 + 0.6 * progress).toFixed(4)),
      interactivePassThrough: progress >= 0.5,
    };
  }

  // Brief 8% architectural prologue before the luminous center portal blooms outward
  const expansionInput = Math.max(0, Math.min(1, (progress - 0.08) / 0.92));
  const expansion = easePortalExpansion(expansionInput);

  // Architectural drafting hairlines emerge swiftly (0 -> 0.14), hold clearly during ignition, then dissolve (0.46 -> 0.76)
  let draftingOpacity = 0;
  if (progress < 0.14) {
    draftingOpacity = progress / 0.14;
  } else if (progress < 0.46) {
    draftingOpacity = 1;
  } else if (progress < 0.76) {
    draftingOpacity = 1 - (progress - 0.46) / 0.3;
  }

  // Luminous silver-champagne rim ignites smoothly as the spark opens and fades gracefully at corners
  let rimIntensity = 0;
  if (progress < 0.16) {
    rimIntensity = Math.max(0, (progress - 0.04) / 0.12);
  } else if (progress < 0.82) {
    rimIntensity = 1;
  } else {
    rimIntensity = Math.max(0, 1 - (progress - 0.82) / 0.18);
  }

  const appScale = Number((1.036 - 0.036 * expansion).toFixed(4));
  const appOpacity = Number((0.86 + 0.14 * Math.min(1, expansion * 1.4)).toFixed(4));

  return {
    progress: Number(progress.toFixed(4)),
    expansion,
    draftingOpacity: Number(Math.max(0, Math.min(1, draftingOpacity)).toFixed(4)),
    draftingScale: Number((0.95 + 0.11 * expansion).toFixed(4)),
    rimIntensity: Number(Math.max(0, Math.min(1, rimIntensity)).toFixed(4)),
    appScale,
    appOpacity,
    interactivePassThrough: progress >= PORTAL_INTERACTIVE_THRESHOLD,
  };
}

/**
 * Computes capped backing-buffer resolution for crisp 60/120fps WebGL rendering
 * across phones, tablets, and high-DPI desktops without GPU/SwiftShader bloat.
 */
export function computePortalBufferDimensions(
  viewportWidth: number,
  viewportHeight: number,
  devicePixelRatio: number,
  maxLongestSide = 960
): { width: number; height: number } {
  const safeW = Math.max(1, Math.round(viewportWidth));
  const safeH = Math.max(1, Math.round(viewportHeight));
  const clampedDpr = Math.max(1, Math.min(1.5, devicePixelRatio || 1));

  let targetW = Math.round(safeW * clampedDpr);
  let targetH = Math.round(safeH * clampedDpr);
  const longest = Math.max(targetW, targetH);

  if (longest > maxLongestSide) {
    const ratio = maxLongestSide / longest;
    targetW = Math.max(1, Math.round(targetW * ratio));
    targetH = Math.max(1, Math.round(targetH * ratio));
  }

  return { width: targetW, height: targetH };
}

/**
 * Computes the maximum normalized aspect-corrected radial distance from center
 * to the farthest viewport corner, plus organic noise headroom so all 4 corners
 * clear completely at expansion = 1.0 on any aspect ratio (phone, tablet, ultrawide).
 */
export function computePortalMaxRadius(
  viewportWidth: number,
  viewportHeight: number,
  noiseAmplitude = 0.24
): number {
  const safeW = Math.max(1, viewportWidth);
  const safeH = Math.max(1, viewportHeight);
  const aspect = safeW / safeH;
  const halfX = aspect >= 1 ? 0.5 * aspect : 0.5;
  const halfY = aspect >= 1 ? 0.5 : 0.5 / aspect;
  const cornerDist = Math.hypot(halfX, halfY);
  return Number((cornerDist + noiseAmplitude + 0.14).toFixed(4));
}
