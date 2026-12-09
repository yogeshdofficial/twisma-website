import { $, $$ } from "./dom";

// Load Instagram's official embed renderer only when a Reel enters the viewport.
type InstagramWindow = Window & {
  instgrm?: { Embeds?: { process: () => void } };
};
const instagramWindow = window as InstagramWindow;
let instagramScriptPromise: Promise<void> | null = null;

const ensureInstagramScript = (): Promise<void> => {
  if (instagramWindow.instgrm?.Embeds) return Promise.resolve();
  if (instagramScriptPromise) return instagramScriptPromise;
  instagramScriptPromise = new Promise((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(
      'script[src="https://www.instagram.com/embed.js"]',
    );
    const script = existing ?? document.createElement("script");
    script.src = "https://www.instagram.com/embed.js";
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("Instagram's embed script could not be loaded."));
    if (!existing) document.body.append(script);
  });
  return instagramScriptPromise;
};

// A single, accessible media dialog keeps project cards visually consistent while
// supporting Instagram, YouTube, Vimeo and direct MP4/WebM files.
const mediaDialog = $<HTMLDialogElement>("[data-media-dialog]");
const mediaStage = $<HTMLElement>("[data-media-stage]");
const mediaTitle = $<HTMLElement>("[data-media-title]");
const mediaStatus = $<HTMLElement>("[data-media-status]");
const mediaExternal = $<HTMLAnchorElement>("[data-media-external]");
const closeMediaDialog = (): void => {
  if (!mediaDialog || !mediaStage) return;
  mediaDialog.close();
  mediaStage.replaceChildren();
};

const createInstagramEmbed = (url: string): HTMLElement => {
  const quote = document.createElement("blockquote");
  quote.className = "instagram-media";
  quote.dataset.instgrmPermalink = url;
  quote.dataset.instgrmVersion = "14";
  quote.style.cssText =
    "background:#fff;border:0;border-radius:12px;box-shadow:none;margin:0 auto;max-width:540px;min-width:250px;padding:0;width:100%;";
  const wrapper = document.createElement("div");
  wrapper.style.cssText = "padding:14px;text-align:center;";
  const link = document.createElement("a");
  link.href = url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.textContent = "Watch this Reel on Instagram";
  link.style.cssText = "color:#2b1030;font-size:14px;font-weight:700;text-decoration:underline;";
  wrapper.append(link);
  quote.append(wrapper);
  return quote;
};

const createPlayer = (provider: string, rawUrl: string): HTMLElement | null => {
  let parsed: URL;
  try {
    parsed = new URL(rawUrl, window.location.href);
  } catch {
    return null;
  }
  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return null;

  if (provider === "instagram" && /(^|\.)instagram\.com$/i.test(parsed.hostname)) {
    const reel = parsed.pathname.match(/^\/(?:reel|p|tv)\/([A-Za-z0-9_-]+)\/?$/);
    if (!reel) return null;
    const canonical = `https://www.instagram.com/${parsed.pathname.split("/").filter(Boolean).slice(0, 2).join("/")}/`;
    return createInstagramEmbed(canonical);
  }

  if (
    provider === "youtube" &&
    (parsed.hostname === "youtu.be" || /(^|\.)youtube\.com$/i.test(parsed.hostname))
  ) {
    const id =
      parsed.hostname === "youtu.be"
        ? parsed.pathname.slice(1)
        : (parsed.searchParams.get("v") ??
          parsed.pathname.match(/\/(?:shorts|embed)\/([^/]+)/)?.[1]);
    if (!id || !/^[A-Za-z0-9_-]{6,}$/.test(id)) return null;
    const frame = document.createElement("iframe");
    frame.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`;
    frame.title = "Twisma project video on YouTube";
    frame.allow =
      "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    frame.allowFullscreen = true;
    frame.loading = "eager";
    frame.className = "aspect-video w-full max-w-[900px] rounded-xl bg-black";
    return frame;
  }

  if (provider === "vimeo" && /(^|\.)vimeo\.com$/i.test(parsed.hostname)) {
    const id = parsed.pathname.match(/\/(\d+)(?:$|\/)/)?.[1];
    if (!id) return null;
    const frame = document.createElement("iframe");
    frame.src = `https://player.vimeo.com/video/${id}?autoplay=1`;
    frame.title = "Twisma project video on Vimeo";
    frame.allow = "autoplay; fullscreen; picture-in-picture";
    frame.allowFullscreen = true;
    frame.loading = "eager";
    frame.className = "aspect-video w-full max-w-[900px] rounded-xl bg-black";
    return frame;
  }

  if (provider === "video" && /\.(mp4|webm|ogg)$/i.test(parsed.pathname)) {
    const video = document.createElement("video");
    video.controls = true;
    video.autoplay = true;
    video.playsInline = true;
    video.preload = "metadata";
    video.className = "max-h-[76vh] max-w-full rounded-xl bg-black";
    const source = document.createElement("source");
    source.src = parsed.href;
    source.type = parsed.pathname.toLowerCase().endsWith(".webm")
      ? "video/webm"
      : parsed.pathname.toLowerCase().endsWith(".ogg")
        ? "video/ogg"
        : "video/mp4";
    video.append(source);
    return video;
  }

  return null;
};

$$<HTMLButtonElement>("[data-open-media]").forEach((button) =>
  button.addEventListener("click", async () => {
    if (!mediaDialog || !mediaStage) return;
    const provider = button.dataset.mediaProvider ?? "instagram";
    const url = button.dataset.mediaUrl ?? "";
    const title = button.dataset.mediaTitle ?? "";
    const external = button.dataset.mediaSource || url;
    mediaStage.replaceChildren();
    if (mediaTitle) mediaTitle.textContent = title;
    if (mediaExternal) {
      mediaExternal.href = external || "#";
      mediaExternal.textContent = `${mediaDialog.dataset.openLabel ?? ""} ↗`;
      mediaExternal.hidden = !external;
    }
    if (mediaStatus) mediaStatus.textContent = mediaStatus.dataset.default ?? "";

    const player = createPlayer(provider, url);
    if (!player) {
      const message = document.createElement("p");
      message.className = "max-w-md text-center text-sm leading-relaxed text-white/75";
      message.textContent = mediaDialog.dataset.unplayable ?? "";
      mediaStage.append(message);
    } else {
      mediaStage.append(player);
    }

    if (!mediaDialog.open) mediaDialog.showModal();
    if (provider === "instagram" && player) {
      try {
        await ensureInstagramScript();
        requestAnimationFrame(() => instagramWindow.instgrm?.Embeds?.process());
      } catch {
        if (mediaStatus) mediaStatus.textContent = mediaStatus.dataset.default ?? "";
      }
    }
    if (player instanceof HTMLVideoElement) void player.play().catch(() => undefined);
  }),
);

$<HTMLButtonElement>("[data-media-close]")?.addEventListener("click", closeMediaDialog);
mediaDialog?.addEventListener("click", (event: MouseEvent) => {
  if (event.target === mediaDialog) closeMediaDialog();
});
mediaDialog?.addEventListener("close", () => mediaStage?.replaceChildren());
