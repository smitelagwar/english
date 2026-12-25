import {
  buildYoutubeEmbedUrl,
  detectYoutubeAdPlayback,
} from "./real-media-engine";
import type {
  RealMediaPlaybackRate,
  RealMediaPlayerStatus,
} from "./real-media-types";

interface YTPlayerInstance {
  playVideo: () => void;
  pauseVideo: () => void;
  stopVideo: () => void;
  seekTo: (seconds: number, allowSeekAhead?: boolean) => void;
  cueVideoById: (options: {
    videoId: string;
    startSeconds?: number;
    endSeconds?: number;
  }) => void;
  loadVideoById: (options: {
    videoId: string;
    startSeconds?: number;
    endSeconds?: number;
  }) => void;
  setPlaybackRate: (rate: number) => void;
  getPlaybackRate: () => number;
  getCurrentTime: () => number;
  getDuration: () => number;
  getPlayerState: () => number;
  getVideoData?: () => { video_id?: string; title?: string };
  getIframe: () => HTMLIFrameElement;
  mute: () => void;
  unMute: () => void;
  isMuted: () => boolean;
  setVolume: (vol: number) => void;
  destroy: () => void;
}

interface YTNamespace {
  Player: new (
    element: HTMLElement | string,
    config: {
      width?: string | number;
      height?: string | number;
      videoId?: string;
      playerVars?: Record<string, string | number>;
      events?: {
        onReady?: (event: { target: YTPlayerInstance }) => void;
        onStateChange?: (event: {
          data: number;
          target: YTPlayerInstance;
        }) => void;
        onError?: (event: { data: number; target: YTPlayerInstance }) => void;
      };
    }
  ) => YTPlayerInstance;
  PlayerState: {
    UNSTARTED: -1;
    ENDED: 0;
    PLAYING: 1;
    PAUSED: 2;
    BUFFERING: 3;
    CUED: 5;
  };
}

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let apiLoadPromise: Promise<YTNamespace> | null = null;
let iframeInstanceCounter = 0;

/**
 * Resmi YouTube IFrame Player API betiğini tek seferlik ve güvenli biçimde yükler.
 * API anahtarı veya indirme gerektirmez; doğrudan YouTube sunucusundan anlık ses/video akışı sağlar.
 */
export function loadYoutubeIframeApi(timeoutMs = 12000): Promise<YTNamespace> {
  if (typeof window === "undefined") {
    return Promise.reject(new Error("Tarayıcı ortamı bulunamadı."));
  }
  if (window.YT && typeof window.YT.Player === "function") {
    return Promise.resolve(window.YT);
  }
  if (apiLoadPromise) return apiLoadPromise;

  apiLoadPromise = new Promise<YTNamespace>((resolve, reject) => {
    let settled = false;
    const finish = (err?: Error) => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timer);
      if (err) {
        apiLoadPromise = null;
        reject(err);
      } else if (window.YT && typeof window.YT.Player === "function") {
        resolve(window.YT);
      } else {
        apiLoadPromise = null;
        reject(new Error("YouTube oynatıcı API başlatılamadı."));
      }
    };

    const timer = window.setTimeout(() => {
      finish(
        new Error(
          "YouTube bağlantısı zaman aşımına uğradı. İnternet bağlantını kontrol et."
        )
      );
    }, timeoutMs);

    const prevReady = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      try {
        prevReady?.();
      } catch {
        // önceki callback hatasını yut
      }
      finish();
    };

    const existingScript = document.querySelector<HTMLScriptElement>(
      'script[src="https://www.youtube.com/iframe_api"]'
    );
    if (!existingScript) {
      const script = document.createElement("script");
      script.src = "https://www.youtube.com/iframe_api";
      script.async = true;
      script.onerror = () => {
        finish(
          new Error(
            "YouTube oynatıcı yüklenemedi (çevrimdışı veya ağ kısıtlaması olabilir)."
          )
        );
      };
      document.head.appendChild(script);
    }
  });

  return apiLoadPromise;
}

export function describeYoutubeErrorCode(code: number): string {
  switch (code) {
    case 2:
      return "Geçersiz video kimliği parametresi.";
    case 5:
      return "Tarayıcı bu video akışını şu an oynatamadı. Yeniden dene veya çevrimdışı sesi kullan.";
    case 100:
      return "Bu YouTube videosu kaldırılmış veya gizli görünüyor.";
    case 101:
    case 150:
      return "Bu video şu an gömülü oynatmaya izin vermiyor veya ağ oturumu kısıtlandı. Çevrimdışı yedek sesi kullanabilir ya da videoyu YouTube'da açabilirsin.";
    case 153:
      return "YouTube gömülü oynatıcı yönlendiren bilgisini doğrulayamadı. Sayfayı yenileyip tekrar dene.";
    default:
      return "YouTube ses akışı şu an başlatılamadı. İnternetini kontrol et veya çevrimdışı yedek sesi kullan.";
  }
}

export function mapYoutubeStateToStatus(
  ytState: number
): RealMediaPlayerStatus {
  switch (ytState) {
    case 1:
      return "playing";
    case 2:
      return "paused";
    case 3:
      return "buffering";
    case 0:
      return "ended";
    case 5:
    case -1:
    default:
      return "ready";
  }
}

export interface YoutubeAudioControllerCallbacks {
  onStatusChange: (status: RealMediaPlayerStatus) => void;
  onError: (code: number, messageTr: string) => void;
  onReady: () => void;
  onAdStateChange?: (isAd: boolean) => void;
}

export class YoutubeAudioController {
  private player: YTPlayerInstance | null = null;
  private hostEl: HTMLElement | null = null;
  private iframeEl: HTMLIFrameElement | null = null;
  private callbacks: YoutubeAudioControllerCallbacks | null = null;
  private ready = false;
  private destroyed = false;
  private hasError = false;
  private pendingPlay = false;
  private pendingSeekSec: number | null = null;
  private initialStartSec = 0;
  private expectedMinDurationSec = 0;
  private postPlaySeekTargetSec: number | null = null;
  private desiredRate: RealMediaPlaybackRate = 1;
  private currentVideoId: string | null = null;
  private lastYtState = -1;
  private adPlaying = false;
  private initTimer: number | null = null;
  private pendingMountResolve: (() => void) | null = null;

  private flushPostPlaySeekAndRate(target?: YTPlayerInstance): void {
    const player = target ?? this.player;
    if (!player) return;
    try {
      player.setPlaybackRate(this.desiredRate);
      if (this.postPlaySeekTargetSec !== null) {
        const seekTarget = this.postPlaySeekTargetSec;
        this.postPlaySeekTargetSec = null;
        const actual = player.getCurrentTime?.();
        if (
          typeof actual === "number" &&
          Number.isFinite(actual) &&
          Math.abs(actual - seekTarget) > 0.25
        ) {
          player.seekTo(seekTarget, true);
        }
      }
    } catch {
      // yoksay
    }
  }

  private updateAdState(nextAd: boolean, liveState?: number): void {
    if (this.adPlaying === nextAd) return;
    const wasAd = this.adPlaying;
    this.adPlaying = nextAd;
    if (this.iframeEl) {
      if (nextAd) {
        this.iframeEl.classList.remove("pointer-events-none");
        this.iframeEl.removeAttribute("aria-hidden");
      } else {
        this.iframeEl.classList.add("pointer-events-none");
        this.iframeEl.setAttribute("aria-hidden", "true");
      }
    }
    this.callbacks?.onAdStateChange?.(nextAd);
    // Reklam yeni onStateChange(1) üretmeden ana videoya geçerse bekleyen başlangıç seek'ini ve hızı hemen uygula
    if (wasAd && !nextAd && liveState === 1 && this.isReady() && this.player) {
      this.flushPostPlaySeekAndRate(this.player);
      this.callbacks?.onStatusChange("playing");
    }
  }

  private evaluateAdState(liveStateOverride?: number): boolean {
    if (!this.isReady() || !this.player) {
      this.updateAdState(false);
      return false;
    }
    try {
      const liveState =
        liveStateOverride ?? this.player.getPlayerState?.() ?? this.lastYtState;
      const loadedId = this.player.getVideoData?.()?.video_id;
      const dur = this.player.getDuration?.();
      const isAd = detectYoutubeAdPlayback({
        expectedVideoId: this.currentVideoId,
        loadedVideoId: loadedId,
        livePlayerState: liveState,
        reportedDurationSec: dur,
        expectedMinDurationSec: this.expectedMinDurationSec,
      });
      this.updateAdState(isAd, liveState);
      return isAd;
    } catch {
      return this.adPlaying;
    }
  }

  async mount(
    hostEl: HTMLElement,
    initialVideoId: string,
    startSeconds: number,
    callbacks: YoutubeAudioControllerCallbacks,
    expectedMinDurationSec = 0
  ): Promise<void> {
    this.destroy();
    this.destroyed = false;
    this.ready = false;
    this.hasError = false;
    this.adPlaying = false;
    this.lastYtState = -1;
    this.hostEl = hostEl;
    this.callbacks = callbacks;
    this.currentVideoId = initialVideoId;
    this.initialStartSec = Math.max(0, startSeconds);
    this.expectedMinDurationSec = Math.max(0, expectedMinDurationSec);
    this.postPlaySeekTargetSec =
      this.initialStartSec > 0.25 ? this.initialStartSec : null;
    callbacks.onStatusChange("loading");

    const YT = await loadYoutubeIframeApi();
    if (this.destroyed) return;

    const origin =
      typeof window !== "undefined" && window.location.origin.startsWith("http")
        ? window.location.origin
        : undefined;

    // iframe'i YT.Player'dan ÖNCE oluştur: referrerpolicy ve allow başlıkları ilk yüklemede gönderilir (Hata 153 önlenir).
    const iframe = document.createElement("iframe");
    iframeInstanceCounter += 1;
    iframe.id = `yt-real-media-frame-${iframeInstanceCounter}`;
    iframe.className = "pointer-events-none h-full w-full border-0";
    iframe.title = "YouTube Gerçek Medya Oynatıcı";
    iframe.referrerPolicy = "strict-origin-when-cross-origin";
    iframe.allow =
      "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
    iframe.allowFullscreen = false;
    iframe.tabIndex = -1;
    iframe.setAttribute("aria-hidden", "true");
    iframe.src = buildYoutubeEmbedUrl(initialVideoId, startSeconds, origin);
    this.iframeEl = iframe;

    hostEl.innerHTML = "";
    hostEl.appendChild(iframe);

    await new Promise<void>((resolve, reject) => {
      let settled = false;
      const done = (err?: Error) => {
        if (settled) return;
        settled = true;
        if (this.initTimer !== null) {
          window.clearTimeout(this.initTimer);
          this.initTimer = null;
        }
        this.pendingMountResolve = null;
        if (err) reject(err);
        else resolve();
      };

      this.pendingMountResolve = () => done();

      this.initTimer = window.setTimeout(() => {
        if (this.destroyed) {
          done();
          return;
        }
        done(new Error("YouTube oynatıcı hazırlık süresi doldu."));
      }, 12000);

      this.player = new YT.Player(iframe, {
        events: {
          onReady: (ev) => {
            if (this.destroyed) {
              try {
                ev.target.destroy();
              } catch {
                // yoksay
              }
              done();
              return;
            }
            this.ready = true;
            this.hasError = false;
            try {
              this.lastYtState = ev.target.getPlayerState?.() ?? 5;
            } catch {
              this.lastYtState = 5;
            }

            const hadPendingPlay = this.pendingPlay;
            const queuedSeek = this.pendingSeekSec;
            this.pendingPlay = false;
            this.pendingSeekSec = null;

            try {
              ev.target.unMute();
              ev.target.setVolume(100);
              ev.target.setPlaybackRate(this.desiredRate);
              if (queuedSeek !== null && hadPendingPlay) {
                const safeSec = Math.max(0, queuedSeek);
                if (Math.abs(safeSec - this.initialStartSec) > 0.25 || safeSec > 0.25) {
                  this.postPlaySeekTargetSec = safeSec;
                  ev.target.seekTo(safeSec, true);
                }
                ev.target.playVideo();
              } else if (queuedSeek !== null) {
                this.initialStartSec = Math.max(0, queuedSeek);
                this.postPlaySeekTargetSec = this.initialStartSec;
              } else if (hadPendingPlay) {
                if (this.initialStartSec > 0.25) {
                  this.postPlaySeekTargetSec = this.initialStartSec;
                  if (
                    Math.abs(this.initialStartSec - Math.floor(this.initialStartSec)) >
                    0.25
                  ) {
                    ev.target.seekTo(this.initialStartSec, true);
                  }
                }
                ev.target.playVideo();
              }
            } catch {
              // yoksay
            }
            callbacks.onStatusChange(hadPendingPlay ? "buffering" : "ready");
            callbacks.onReady();
            done();
          },
          onStateChange: (ev) => {
            if (this.destroyed) return;
            this.lastYtState = ev.data;
            const isAd = this.evaluateAdState(ev.data);
            if (isAd) {
              // Reklam süresince postPlaySeekTargetSec tüketilmez, oynatma durumu dondurulur
              return;
            }
            if (ev.data === 1) {
              this.flushPostPlaySeekAndRate(ev.target);
            }
            callbacks.onStatusChange(mapYoutubeStateToStatus(ev.data));
          },
          onError: (ev) => {
            if (this.destroyed) {
              done();
              return;
            }
            this.hasError = true;
            this.postPlaySeekTargetSec = null;
            this.updateAdState(false);
            callbacks.onStatusChange("error");
            callbacks.onError(ev.data, describeYoutubeErrorCode(ev.data));
            done();
          },
        },
      });
    });
  }

  cueClip(
    videoId: string,
    startSeconds: number,
    expectedMinDurationSec = 0
  ): void {
    this.currentVideoId = videoId;
    this.initialStartSec = Math.max(0, startSeconds);
    this.expectedMinDurationSec = Math.max(0, expectedMinDurationSec);
    this.pendingPlay = false;
    this.postPlaySeekTargetSec =
      this.initialStartSec > 0.25 ? this.initialStartSec : null;
    this.updateAdState(false);
    this.lastYtState = 5;
    if (!this.isReady() || !this.player) {
      this.pendingSeekSec = this.initialStartSec;
      return;
    }
    try {
      this.player.cueVideoById({
        videoId,
        startSeconds: this.initialStartSec,
      });
      this.player.setPlaybackRate(this.desiredRate);
    } catch {
      // yoksay
    }
  }

  play(fallbackStartSec?: number): void {
    const safeFallback =
      fallbackStartSec !== undefined ? Math.max(0, fallbackStartSec) : undefined;
    if (!this.isReady() || !this.player) {
      this.pendingPlay = true;
      if (safeFallback !== undefined) {
        this.pendingSeekSec = safeFallback;
      }
      return;
    }
    try {
      const liveState = this.getLivePlayerState() ?? this.lastYtState;
      this.player.unMute();
      this.player.setVolume(100);
      this.player.setPlaybackRate(this.desiredRate);

      // Mobil kullanıcı dokunuşunu (autoplay gesture) korumak için gereksiz loadVideoById yerine
      // doğrudan playVideo() ve gerekirse hafif başlangıç düzeltmesi kullan (SYNC-BUG #11).
      const isColdState = liveState === -1 || liveState === 5 || liveState === 0;
      if (isColdState && safeFallback !== undefined) {
        const needsSeek =
          liveState === 0 ||
          Math.abs(safeFallback - this.initialStartSec) > 0.25 ||
          safeFallback > 0.25;
        if (needsSeek) {
          this.postPlaySeekTargetSec = safeFallback;
          if (
            liveState === 0 ||
            Math.abs(safeFallback - Math.floor(this.initialStartSec)) > 0.25
          ) {
            this.player.seekTo(safeFallback, true);
          }
        } else {
          this.postPlaySeekTargetSec = null;
        }
        this.player.playVideo();
      } else {
        this.player.playVideo();
      }
    } catch {
      // yoksay
    }
  }

  pause(): void {
    this.pendingPlay = false;
    this.postPlaySeekTargetSec = null;
    if (!this.isReady() || !this.player) return;
    try {
      this.player.pauseVideo();
    } catch {
      // yoksay
    }
  }

  seekTo(seconds: number, autoPlay = false): void {
    const safeSec = Math.max(0, seconds);
    if (!this.isReady() || !this.player) {
      this.pendingSeekSec = safeSec;
      if (autoPlay) this.pendingPlay = true;
      return;
    }
    if (this.evaluateAdState()) {
      // Reklam oynarken reklamı sarma; reklam bitiminde ana videoyu hedef saniyeye al
      this.postPlaySeekTargetSec = safeSec;
      return;
    }
    try {
      const liveState = this.getLivePlayerState() ?? this.lastYtState;
      const isColdState = liveState === -1 || liveState === 5 || liveState === 0;
      if (isColdState) {
        this.initialStartSec = safeSec;
        this.postPlaySeekTargetSec = safeSec;
        if (autoPlay) {
          this.player.unMute();
          this.player.setVolume(100);
          this.player.setPlaybackRate(this.desiredRate);
          this.player.seekTo(safeSec, true);
          this.player.playVideo();
        }
        // autoPlay=false iken soğuk durumda player.seekTo çağırma (beklenmedik autoplay/drop önlenir)
        return;
      }
      this.postPlaySeekTargetSec = null;
      this.player.seekTo(safeSec, true);
      if (autoPlay) {
        this.player.unMute();
        this.player.setVolume(100);
        this.player.setPlaybackRate(this.desiredRate);
        this.player.playVideo();
      }
    } catch {
      // yoksay
    }
  }

  setPlaybackRate(rate: RealMediaPlaybackRate): void {
    this.desiredRate = rate;
    if (!this.isReady() || !this.player) return;
    try {
      this.player.setPlaybackRate(rate);
    } catch {
      // yoksay
    }
  }

  getLivePlayerState(): number | null {
    if (!this.isReady() || !this.player) return null;
    try {
      const state = this.player.getPlayerState?.();
      if (typeof state === "number" && Number.isFinite(state)) {
        this.lastYtState = state;
        return state;
      }
      return null;
    } catch {
      return null;
    }
  }

  isAdPlaying(): boolean {
    return this.evaluateAdState();
  }

  getCurrentTime(): number | null {
    if (!this.isReady() || !this.player) return null;
    try {
      if (this.evaluateAdState()) {
        return null;
      }
      // Çapraz kesit sızıntısını önle: oynatıcı henüz önceki videoyu bildiriyorsa yoksay.
      const loadedId = this.player.getVideoData?.()?.video_id;
      if (loadedId && this.currentVideoId && loadedId !== this.currentVideoId) {
        return null;
      }
      const t = this.player.getCurrentTime();
      return Number.isFinite(t) ? t : null;
    } catch {
      return null;
    }
  }

  getVideoId(): string | null {
    return this.currentVideoId;
  }

  getLastYoutubeState(): number {
    return this.lastYtState;
  }

  isReady(): boolean {
    return (
      this.ready &&
      !this.destroyed &&
      !this.hasError &&
      Boolean(this.hostEl?.isConnected)
    );
  }

  destroy(): void {
    this.destroyed = true;
    this.ready = false;
    this.hasError = false;
    this.adPlaying = false;
    this.lastYtState = -1;
    this.pendingPlay = false;
    this.pendingSeekSec = null;
    this.postPlaySeekTargetSec = null;
    this.hostEl = null;
    this.iframeEl = null;
    this.callbacks = null;
    if (this.initTimer !== null) {
      window.clearTimeout(this.initTimer);
      this.initTimer = null;
    }
    if (this.pendingMountResolve) {
      const resolvePending = this.pendingMountResolve;
      this.pendingMountResolve = null;
      resolvePending();
    }
    if (this.player) {
      try {
        this.player.destroy();
      } catch {
        // yoksay
      }
      this.player = null;
    }
  }
}
