import { VIDEO_DELIVERY } from "../config/videos";
import { pickWidth, videoSrc } from "../lib/cloudinary";
import { $, $$ } from "./dom";

// Reel players: custom controls, lazy source attachment, one video at a time.
// Nothing downloads until a card is near the viewport (metadata only) or is played.
const reels = $$<HTMLElement>("[data-reel]");
const connection = (
  navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }
).connection;
const lowBandwidth =
  Boolean(connection?.saveData) || /(^|-)2g$/.test(connection?.effectiveType ?? "");

const formatTime = (seconds: number): string => {
  const whole = Math.max(0, Math.floor(seconds));
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, "0")}`;
};

const videoOf = (reel: HTMLElement): HTMLVideoElement | null =>
  $<HTMLVideoElement>("[data-reel-video]", reel);

const pauseAll = (except?: HTMLVideoElement): void =>
  reels.forEach((reel) => {
    const video = videoOf(reel);
    if (video && video !== except && !video.paused) video.pause();
  });

/** Attach the right-sized source once. Cloudinary URLs adapt to screen size and browser. */
const attachSource = (reel: HTMLElement, preload: "none" | "metadata"): void => {
  const video = videoOf(reel);
  const url = reel.dataset.videoUrl;
  if (!video || !url) return;
  if (!video.getAttribute("src")) {
    const width = pickWidth(reel.clientWidth, window.devicePixelRatio || 1, VIDEO_DELIVERY.widths);
    video.src = videoSrc(url, width, VIDEO_DELIVERY.optimize);
  }
  if (preload === "metadata" && video.preload === "none") video.preload = "metadata";
};

reels.forEach((reel) => {
  const video = videoOf(reel);
  const playButton = $<HTMLButtonElement>("[data-vc-play]", reel);
  const muteButton = $<HTMLButtonElement>("[data-vc-mute]", reel);
  const fullscreenButton = $<HTMLButtonElement>("[data-vc-fullscreen]", reel);
  const seek = $<HTMLInputElement>("[data-vc-seek]", reel);
  const surface = $<HTMLElement>("[data-vc-toggle]", reel);
  if (!video || !playButton || !muteButton || !seek || !surface) return;

  let idleTimer = 0;
  let scrubbing = false;

  const wake = (): void => {
    reel.dataset.idle = "false";
    window.clearTimeout(idleTimer);
    if (!video.paused)
      idleTimer = window.setTimeout(() => {
        reel.dataset.idle = "true";
      }, 2600);
  };
  const setState = (state: "playing" | "paused"): void => {
    reel.dataset.state = state;
    playButton.setAttribute(
      "aria-label",
      (state === "playing" ? playButton.dataset.labelPause : playButton.dataset.labelPlay) ?? "",
    );
    wake();
  };
  const paintProgress = (): void => {
    if (scrubbing || !video.duration || !Number.isFinite(video.duration)) return;
    const ratio = video.currentTime / video.duration;
    seek.value = String(Math.round(ratio * 1000));
    seek.style.setProperty("--p", `${ratio * 100}%`);
    seek.setAttribute(
      "aria-valuetext",
      `${formatTime(video.currentTime)} / ${formatTime(video.duration)}`,
    );
  };
  const toggle = (): void => {
    if (!video.paused) {
      video.pause();
      return;
    }
    attachSource(reel, "metadata");
    pauseAll(video);
    reel.dataset.error = "false";
    reel.dataset.loading = "true";
    void video.play().catch(() => {
      reel.dataset.loading = "false";
    });
  };

  playButton.addEventListener("click", toggle);
  surface.addEventListener("click", toggle);

  muteButton.addEventListener("click", () => {
    video.muted = !video.muted;
    reel.dataset.muted = String(video.muted);
    muteButton.setAttribute(
      "aria-label",
      (video.muted ? muteButton.dataset.labelUnmute : muteButton.dataset.labelMute) ?? "",
    );
    wake();
  });

  const doc = document as Document & { webkitFullscreenElement?: Element };
  const iosVideo = video as HTMLVideoElement & { webkitEnterFullscreen?: () => void };
  if (fullscreenButton && (reel.requestFullscreen || iosVideo.webkitEnterFullscreen)) {
    fullscreenButton.hidden = false;
    fullscreenButton.addEventListener("click", () => {
      if (doc.fullscreenElement || doc.webkitFullscreenElement) void document.exitFullscreen();
      else if (reel.requestFullscreen) void reel.requestFullscreen().catch(() => undefined);
      else iosVideo.webkitEnterFullscreen?.();
    });
  }

  seek.addEventListener("input", () => {
    scrubbing = true;
    attachSource(reel, "metadata");
    if (video.duration) video.currentTime = (Number(seek.value) / 1000) * video.duration;
    seek.style.setProperty("--p", `${Number(seek.value) / 10}%`);
    wake();
  });
  seek.addEventListener("change", () => {
    scrubbing = false;
    paintProgress();
  });

  video.addEventListener("play", () => setState("playing"));
  video.addEventListener("pause", () => {
    reel.dataset.loading = "false";
    setState("paused");
  });
  video.addEventListener("waiting", () => {
    if (!video.paused) reel.dataset.loading = "true";
  });
  video.addEventListener("playing", () => {
    reel.dataset.loading = "false";
    reel.dataset.started = "true";
  });
  video.addEventListener("canplay", () => {
    reel.dataset.loading = "false";
  });
  video.addEventListener("timeupdate", paintProgress);
  video.addEventListener("error", () => {
    // Only report a failure once a source was actually requested.
    if (!video.getAttribute("src")) return;
    reel.dataset.loading = "false";
    reel.dataset.error = "true";
  });

  ["pointermove", "pointerdown", "focusin", "keydown"].forEach((name) =>
    reel.addEventListener(name, wake, { passive: true }),
  );
  reel.addEventListener("focusout", () => {
    if (!video.paused) wake();
  });
  reel.dataset.idle = "false";
});

if (reels.length && "IntersectionObserver" in window) {
  // Warm up shortly before a card scrolls into view so the first tap starts quickly.
  const warm = new IntersectionObserver(
    (entries, observer) =>
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        if (!lowBandwidth) attachSource(entry.target as HTMLElement, "metadata");
        observer.unobserve(entry.target);
      }),
    { rootMargin: "300px 300px" },
  );
  // Stop playback when a video leaves the screen.
  const leave = new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) => {
        const video = videoOf(entry.target as HTMLElement);
        if (video && !entry.isIntersecting && !video.paused && !document.fullscreenElement)
          video.pause();
      }),
    { threshold: 0.2 },
  );
  reels.forEach((reel) => {
    warm.observe(reel);
    leave.observe(reel);
  });
}
document.addEventListener("visibilitychange", () => {
  if (document.hidden) pauseAll();
});
