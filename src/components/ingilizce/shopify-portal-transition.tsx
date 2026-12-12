"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import {
  computePortalBufferDimensions,
  computePortalMaxRadius,
  evaluatePortalRevealFrame,
  PORTAL_REDUCED_DURATION_MS,
  PORTAL_TRANSITION_DURATION_MS,
} from "@/lib/ingilizce/portal-transition";

interface ShopifyPortalTransitionProps {
  active: boolean;
  onComplete: () => void;
  /** Optional imperative progress hook so the underlying app container can sync its subtle cinema scale settle */
  onFrame?: (appScale: number, appOpacity: number) => void;
}

const VERTEX_SHADER_SRC = `
  attribute vec2 aPos;
  varying vec2 vUv;
  void main() {
    vUv = aPos * 0.5 + 0.5;
    gl_Position = vec4(aPos, 0.0, 1.0);
  }
`;

/**
 * Shopify Editions Winter '26 inspired organic fractal dissolve fragment shader:
 * - Aspect-corrected radial distance ensures true circular-organic expansion on phones, tablets & ultrawide desktops
 * - 5-octave domain-warped fBm turbulence creates living smoke/parchment burning contour
 * - Multi-layered incandescent silver-white + warm champagne luminous rim with micro-ember dust fringe
 * - Clean premultiplied alpha transparency reveals the real live app directly underneath
 */
const FRAGMENT_SHADER_SRC = `
  precision mediump float;

  varying vec2 vUv;
  uniform float uExpansion;
  uniform float uMaxRadius;
  uniform float uAspect;
  uniform float uTime;
  uniform float uRimIntensity;

  float hash21(vec2 p) {
    p = fract(p * vec2(234.34, 435.345));
    p += dot(p, p + 34.23);
    return fract(p.x * p.y);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float amp = 0.5;
    mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
    for (int i = 0; i < 4; i++) {
      v += amp * noise(p);
      p = rot * p * 2.03 + vec2(1.7, 9.2);
      amp *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 p = vUv - vec2(0.5);
    if (uAspect >= 1.0) {
      p.x *= uAspect;
    } else {
      p.y /= uAspect;
    }

    float dist = length(p);

    // Subtle organic domain warp so the dissolving ring billows naturally like luminous mist/parchment
    vec2 q = vec2(
      fbm(p * 3.0 + vec2(0.0, uTime * 0.24)),
      fbm(p * 3.0 + vec2(5.2, 1.3) - vec2(uTime * 0.18, 0.0))
    );
    float billow = fbm(p * 4.4 + 1.25 * q);
    float fine = fbm(p * 11.5 - q * 1.1 + vec2(uTime * 0.35));

    // Organic contour displacement ramps smoothly from ignition so center opens like a glowing seal
    float shapeStrength = smoothstep(0.0, 0.12, uExpansion);
    float angularBias = 0.022 * sin(atan(p.y, p.x) * 3.0 + 0.7) * shapeStrength;
    float noiseOffset = ((billow - 0.5) * 0.25 + (fine - 0.5) * 0.075 + angularBias) * shapeStrength;

    float radius = uExpansion * uMaxRadius;
    float d = dist - (radius + noiseOffset);

    // 0 = fully revealed live app inside portal, 1 = deep obsidian veil (#050507) outside
    float veilAlpha = smoothstep(-0.018, 0.024, d);

    // Shopify Editions gossamer luminescence: razor-fine glowing filament + soft smoky mist plume + isotropic crystalline micro-dust
    float hairline = exp(-abs(d) * 52.0);
    float filament = pow(clamp(hairline * (0.58 + 0.85 * billow) * (0.72 + 0.55 * fine), 0.0, 1.0), 1.25);
    float outerMist = exp(-max(d, -0.025) * 11.5) * smoothstep(-0.08, 0.015, d) * (0.45 + 0.9 * billow);
    float innerKiss = exp(-max(-d, 0.0) * 26.0) * smoothstep(0.02, -0.005, d) * 0.16;
    float mistGrain = fbm(p * 19.0 + q * 2.2 + vec2(uTime * 0.45, -uTime * 0.35));
    float sparkle = pow(clamp(mistGrain * fine * 1.45, 0.0, 1.0), 3.4) * exp(-abs(d - 0.006) * 26.0) * 1.5;

    float glowEnergy = clamp((filament * 0.96 + outerMist * 0.42 + innerKiss + sparkle) * uRimIntensity, 0.0, 1.0);

    // Subtle ramp in glow when expansion first ignites
    glowEnergy *= smoothstep(0.0, 0.035, uExpansion);

    vec3 obsidian = vec3(0.0196, 0.0196, 0.0275);
    vec3 silverMist = vec3(0.80, 0.85, 0.94);
    vec3 warmChampagne = vec3(0.99, 0.94, 0.86);
    vec3 coreWhite = vec3(1.0, 0.992, 0.975);

    vec3 rimColor = mix(silverMist, warmChampagne, clamp(billow * 0.82, 0.0, 1.0));
    rimColor = mix(rimColor, coreWhite, clamp(filament * 0.88 + sparkle * 0.75, 0.0, 1.0));

    // Premultiplied alpha composite: obsidian base + ethereal silver-champagne frontier
    float outAlpha = clamp(veilAlpha + glowEnergy * (1.0 - veilAlpha * 0.22), 0.0, 1.0);
    vec3 outRgb = obsidian * veilAlpha + rimColor * glowEnergy;

    gl_FragColor = vec4(outRgb, outAlpha);
  }
`;

function compileShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function drawCanvas2DFallback(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  expansion: number,
  rimIntensity: number,
  timeSec: number
): void {
  ctx.clearRect(0, 0, width, height);
  ctx.globalCompositeOperation = "source-over";
  ctx.fillStyle = "#050507";
  ctx.fillRect(0, 0, width, height);

  const cx = width * 0.5;
  const cy = height * 0.5;
  const maxR = Math.hypot(cx, cy) * 1.24;
  const baseR = expansion * maxR;
  if (baseR <= 1) return;

  // Build organic multi-harmonic closed contour
  const steps = 72;
  const buildOrganicPath = (radiusOffset: number) => {
    ctx.beginPath();
    for (let i = 0; i <= steps; i += 1) {
      const a = (i / steps) * Math.PI * 2;
      const wobble =
        Math.sin(a * 3 + timeSec * 1.2) * 0.065 +
        Math.cos(a * 5 - timeSec * 0.9) * 0.042 +
        Math.sin(a * 8 + timeSec * 1.6) * 0.022;
      const r = Math.max(0, baseR * (1 + wobble) + radiusOffset);
      const x = cx + Math.cos(a) * r;
      const y = cy + Math.sin(a) * r;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
  };

  // Carve out transparent portal center
  ctx.save();
  ctx.globalCompositeOperation = "destination-out";
  buildOrganicPath(0);
  ctx.fill();
  ctx.restore();

  // Luminous silver-white organic edge
  if (rimIntensity > 0.01) {
    ctx.save();
    ctx.globalCompositeOperation = "source-over";
    ctx.shadowColor = `rgba(244, 240, 232, ${0.85 * rimIntensity})`;
    ctx.shadowBlur = Math.max(18, Math.min(width, height) * 0.055);
    ctx.strokeStyle = `rgba(255, 252, 246, ${0.9 * rimIntensity})`;
    ctx.lineWidth = Math.max(4, Math.min(width, height) * 0.012);
    buildOrganicPath(2);
    ctx.stroke();
    ctx.restore();
  }
}

/**
 * Shopify Editions-inspired full-viewport organic fractal dissolve portal transition.
 * Ignites delicate architectural drafting geometry on obsidian #050507, then organically
 * dissolves outward with a radiant silver-white fBm mist edge to reveal the live app.
 */
export function ShopifyPortalTransition({
  active,
  onComplete,
  onFrame,
}: ShopifyPortalTransitionProps) {
  const prefersReduced = Boolean(useReducedMotion());
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const draftingRef = useRef<SVGSVGElement | null>(null);
  const emblemRef = useRef<HTMLDivElement | null>(null);
  const [passThrough, setPassThrough] = useState(false);

  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;
  const onFrameRef = useRef(onFrame);
  onFrameRef.current = onFrame;

  useEffect(() => {
    if (!active) return;

    const canvas = canvasRef.current;
    if (!canvas) {
      onCompleteRef.current();
      return;
    }

    setPassThrough(false);

    const durationMs = prefersReduced
      ? PORTAL_REDUCED_DURATION_MS
      : PORTAL_TRANSITION_DURATION_MS;

    // Setup WebGL1 shader (fastest universal mobile/tablet/desktop support) with 2D Canvas fallback
    let gl: WebGLRenderingContext | null = null;
    let program: WebGLProgram | null = null;
    let vertexBuffer: WebGLBuffer | null = null;
    let uExpansionLoc: WebGLUniformLocation | null = null;
    let uMaxRadiusLoc: WebGLUniformLocation | null = null;
    let uAspectLoc: WebGLUniformLocation | null = null;
    let uTimeLoc: WebGLUniformLocation | null = null;
    let uRimIntensityLoc: WebGLUniformLocation | null = null;
    let ctx2d: CanvasRenderingContext2D | null = null;

    if (!prefersReduced) {
      try {
        gl = canvas.getContext("webgl", {
          alpha: true,
          premultipliedAlpha: true,
          antialias: false,
          depth: false,
          stencil: false,
          powerPreference: "high-performance",
        });
      } catch {
        gl = null;
      }

      if (gl) {
        const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER_SRC);
        const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER_SRC);
        if (vs && fs) {
          program = gl.createProgram();
          if (program) {
            gl.attachShader(program, vs);
            gl.attachShader(program, fs);
            gl.linkProgram(program);
            if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
              gl.deleteProgram(program);
              program = null;
            }
          }
          gl.deleteShader(vs);
          gl.deleteShader(fs);
        }

        if (program) {
          gl.useProgram(program);
          vertexBuffer = gl.createBuffer();
          gl.bindBuffer(gl.ARRAY_BUFFER, vertexBuffer);
          gl.bufferData(
            gl.ARRAY_BUFFER,
            new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
            gl.STATIC_DRAW
          );
          const aPos = gl.getAttribLocation(program, "aPos");
          gl.enableVertexAttribArray(aPos);
          gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

          uExpansionLoc = gl.getUniformLocation(program, "uExpansion");
          uMaxRadiusLoc = gl.getUniformLocation(program, "uMaxRadius");
          uAspectLoc = gl.getUniformLocation(program, "uAspect");
          uTimeLoc = gl.getUniformLocation(program, "uTime");
          uRimIntensityLoc = gl.getUniformLocation(program, "uRimIntensity");

          gl.clearColor(0, 0, 0, 0);
        } else {
          gl = null;
        }
      }

      if (!gl) {
        ctx2d = canvas.getContext("2d");
      }
    } else {
      ctx2d = canvas.getContext("2d");
    }

    if (containerRef.current) {
      containerRef.current.dataset.renderer = prefersReduced
        ? "reduced"
        : gl && program
          ? "webgl"
          : "canvas2d";
    }

    let vpWidth = window.innerWidth;
    let vpHeight = window.innerHeight;
    let maxRadius = computePortalMaxRadius(vpWidth, vpHeight);

    const syncCanvasSize = () => {
      vpWidth = Math.max(1, window.innerWidth);
      vpHeight = Math.max(1, window.innerHeight);
      const dims = computePortalBufferDimensions(
        vpWidth,
        vpHeight,
        window.devicePixelRatio || 1,
        960
      );
      if (canvas.width !== dims.width || canvas.height !== dims.height) {
        canvas.width = dims.width;
        canvas.height = dims.height;
      }
      maxRadius = computePortalMaxRadius(vpWidth, vpHeight);
      if (gl) {
        gl.viewport(0, 0, dims.width, dims.height);
      }
    };

    syncCanvasSize();
    window.addEventListener("resize", syncCanvasSize);

    let rafId = 0;
    let finished = false;
    let unlockedInteraction = false;
    const startTime = performance.now();

    const renderFrame = (now: number) => {
      const elapsed = Math.max(0, now - startTime);
      const frame = evaluatePortalRevealFrame(
        elapsed,
        durationMs,
        prefersReduced
      );

      if (frame.interactivePassThrough && !unlockedInteraction) {
        unlockedInteraction = true;
        setPassThrough(true);
      }

      onFrameRef.current?.(frame.appScale, frame.appOpacity);

      // Update architectural drafting SVG imperatively (zero React re-renders per frame!)
      if (draftingRef.current) {
        draftingRef.current.style.opacity = String(frame.draftingOpacity);
        draftingRef.current.style.transform = `translate3d(0, 0, 0) scale(${frame.draftingScale})`;
      }
      if (emblemRef.current) {
        const emblemOpacity = prefersReduced
          ? 0
          : Math.max(0, 1 - frame.progress / 0.34);
        emblemRef.current.style.opacity = String(emblemOpacity);
        emblemRef.current.style.transform = `translate3d(0, 0, 0) scale(${0.96 + frame.progress * 0.12})`;
      }

      if (prefersReduced && ctx2d) {
        ctx2d.clearRect(0, 0, canvas.width, canvas.height);
        ctx2d.fillStyle = `rgba(5, 5, 7, ${1 - frame.progress})`;
        ctx2d.fillRect(0, 0, canvas.width, canvas.height);
      } else if (gl && program) {
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.uniform1f(uExpansionLoc, frame.expansion);
        gl.uniform1f(uMaxRadiusLoc, maxRadius);
        gl.uniform1f(uAspectLoc, vpWidth / Math.max(1, vpHeight));
        gl.uniform1f(uTimeLoc, elapsed * 0.001);
        gl.uniform1f(uRimIntensityLoc, frame.rimIntensity);
        gl.drawArrays(gl.TRIANGLES, 0, 6);
      } else if (ctx2d) {
        drawCanvas2DFallback(
          ctx2d,
          canvas.width,
          canvas.height,
          frame.expansion,
          frame.rimIntensity,
          elapsed * 0.001
        );
      }

      if (elapsed >= durationMs) {
        finished = true;
        onFrameRef.current?.(1, 1);
        onCompleteRef.current();
        return;
      }

      rafId = window.requestAnimationFrame(renderFrame);
    };

    // Paint frame 0 synchronously so there is ZERO blank frame during handoff from WelcomeStackReveal
    renderFrame(startTime);

    return () => {
      window.removeEventListener("resize", syncCanvasSize);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
      if (!finished) {
        onFrameRef.current?.(1, 1);
      }
      if (gl) {
        if (vertexBuffer) gl.deleteBuffer(vertexBuffer);
        if (program) gl.deleteProgram(program);
      }
    };
  }, [active, prefersReduced]);

  if (!active) return null;

  return (
    <div
      ref={containerRef}
      data-testid="shopify-portal-transition"
      aria-hidden="true"
      className={
        passThrough
          ? "pointer-events-none fixed inset-0 z-[60] overflow-hidden select-none"
          : "fixed inset-0 z-[60] overflow-hidden select-none"
      }
    >
      {/* Fullscreen alpha-transparent WebGL organic fractal dissolve veil */}
      <canvas
        ref={canvasRef}
        className="block h-full w-full"
        style={{ width: "100%", height: "100%" }}
      />

      {/* Delicate Shopify Editions-inspired architectural drafting geometry overlay */}
      {!prefersReduced ? (
        <svg
          ref={draftingRef}
          viewBox="0 0 1000 1000"
          preserveAspectRatio="xMidYMid meet"
          className="pointer-events-none absolute inset-0 h-full w-full"
          style={{ opacity: 0, willChange: "transform, opacity" }}
        >
          <g
            fill="none"
            stroke="rgba(255,252,246,0.32)"
            strokeWidth="0.95"
            vectorEffect="non-scaling-stroke"
          >
            {/* Golden-ratio centered architectural frame */}
            <rect x="290" y="255" width="420" height="490" strokeOpacity="0.6" />
            {/* Inner precision circle & outer compass arc */}
            <circle cx="500" cy="500" r="210" strokeOpacity="0.54" />
            <circle
              cx="500"
              cy="500"
              r="360"
              strokeDasharray="3 7"
              strokeOpacity="0.38"
            />
            {/* Delicate editorial crosshairs & diagonals */}
            <line x1="500" y1="30" x2="500" y2="970" strokeOpacity="0.32" />
            <line x1="30" y1="500" x2="970" y2="500" strokeOpacity="0.32" />
            <line x1="190" y1="190" x2="810" y2="810" strokeOpacity="0.18" />
            <line x1="810" y1="190" x2="190" y2="810" strokeOpacity="0.18" />
            {/* Corner registration marks */}
            <path d="M276 255 H304 M290 241 V269" strokeOpacity="0.76" />
            <path d="M696 255 H724 M710 241 V269" strokeOpacity="0.76" />
            <path d="M276 745 H304 M290 731 V759" strokeOpacity="0.76" />
            <path d="M696 745 H724 M710 731 V759" strokeOpacity="0.76" />
          </g>
        </svg>
      ) : null}

      {/* Minimal centered editorial title mark fading gracefully as the portal ignites */}
      {!prefersReduced ? (
        <div
          ref={emblemRef}
          className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-1"
          style={{ opacity: 1, willChange: "transform, opacity" }}
        >
          <span className="text-[16px] font-medium tracking-[0.06em] text-white/88">
            İngilizce
          </span>
          <span className="text-[11px] font-normal tracking-[0.08em] text-white/46">
            Kelime Kartları
          </span>
        </div>
      ) : null}
    </div>
  );
}
