// Progressive-enhancement layer for the static Twisma site.
const $ = <T extends Element = HTMLElement>(
  selector: string,
  root: ParentNode = document,
): T | null => root.querySelector<T>(selector);
const $$ = <T extends Element = HTMLElement>(selector: string, root: ParentNode = document): T[] =>
  Array.from(root.querySelectorAll<T>(selector));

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
    const title = button.dataset.mediaTitle ?? "Selected work";
    const external = button.dataset.mediaSource || url;
    mediaStage.replaceChildren();
    if (mediaTitle) mediaTitle.textContent = title;
    if (mediaExternal) {
      mediaExternal.href = external || "#";
      mediaExternal.textContent =
        provider === "instagram" ? "Open on Instagram ↗" : "Open original ↗";
      mediaExternal.hidden = !external;
    }
    if (mediaStatus)
      mediaStatus.textContent =
        provider === "instagram"
          ? "Playback controls come from Instagram. If the video doesn’t load, open it on Instagram."
          : "Use the player controls to watch the project.";

    const player = createPlayer(provider, url);
    if (!player) {
      const message = document.createElement("p");
      message.className = "max-w-md text-center text-sm leading-relaxed text-white/75";
      message.textContent = "This video can’t be played here. Open the original post to watch it.";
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
        if (mediaStatus)
          mediaStatus.textContent =
            "Instagram’s player couldn’t load here. Use the link below to watch it on Instagram.";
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

// Reel players: custom play/pause, lazy loading, one video at a time.
// Nothing downloads until a card is near the viewport (metadata only) or played.
const reels = $$<HTMLElement>("[data-reel]");
const saveData = (
  navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }
).connection;
const lowBandwidth = Boolean(saveData?.saveData) || /(^|-)2g$/.test(saveData?.effectiveType ?? "");
const formatTime = (seconds: number): string => {
  const whole = Math.max(0, Math.floor(seconds));
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, "0")}`;
};
const pauseAllReels = (except?: HTMLVideoElement): void => {
  reels.forEach((reel) => {
    const other = $<HTMLVideoElement>("[data-reel-video]", reel);
    if (other && other !== except && !other.paused) other.pause();
  });
};

reels.forEach((reel) => {
  const video = $<HTMLVideoElement>("[data-reel-video]", reel);
  const playButton = $<HTMLButtonElement>("[data-vc-play]", reel);
  const muteButton = $<HTMLButtonElement>("[data-vc-mute]", reel);
  const seek = $<HTMLInputElement>("[data-vc-seek]", reel);
  const surface = $<HTMLElement>("[data-vc-toggle]", reel);
  if (!video || !playButton || !muteButton || !seek || !surface) return;
  const title = reel.dataset.title ?? "video";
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
    const label = state === "playing" ? `Pause ${title}` : `Play ${title}`;
    playButton.setAttribute("aria-label", label);
    wake();
  };
  const paintProgress = (): void => {
    if (scrubbing || !video.duration || !Number.isFinite(video.duration)) return;
    const ratio = video.currentTime / video.duration;
    seek.value = String(Math.round(ratio * 1000));
    seek.style.setProperty("--p", `${ratio * 100}%`);
    seek.setAttribute(
      "aria-valuetext",
      `${formatTime(video.currentTime)} of ${formatTime(video.duration)}`,
    );
  };
  const toggle = (): void => {
    if (video.paused) {
      pauseAllReels(video);
      reel.dataset.error = "false";
      void video.play().catch(() => {
        reel.dataset.loading = "false";
      });
    } else {
      video.pause();
    }
  };

  playButton.addEventListener("click", toggle);
  surface.addEventListener("click", toggle);
  muteButton.addEventListener("click", () => {
    video.muted = !video.muted;
    reel.dataset.muted = String(video.muted);
    muteButton.setAttribute("aria-pressed", String(video.muted));
    muteButton.setAttribute("aria-label", video.muted ? "Unmute" : "Mute");
    wake();
  });
  seek.addEventListener("input", () => {
    scrubbing = true;
    if (video.duration) video.currentTime = (Number(seek.value) / 1000) * video.duration;
    seek.style.setProperty("--p", `${Number(seek.value) / 10}%`);
    wake();
  });
  seek.addEventListener("change", () => {
    scrubbing = false;
    paintProgress();
  });

  video.addEventListener("play", () => {
    reel.dataset.loading = video.readyState < 3 ? "true" : "false";
    setState("playing");
  });
  video.addEventListener("pause", () => {
    reel.dataset.loading = "false";
    setState("paused");
  });
  video.addEventListener("waiting", () => {
    if (!video.paused) reel.dataset.loading = "true";
  });
  video.addEventListener("playing", () => {
    reel.dataset.loading = "false";
  });
  video.addEventListener("canplay", () => {
    reel.dataset.loading = "false";
  });
  video.addEventListener("timeupdate", paintProgress);
  video.addEventListener("error", () => {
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
  // Warm up metadata shortly before a card scrolls into view so the first tap starts quickly.
  const warmObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const video = $<HTMLVideoElement>("[data-reel-video]", entry.target as HTMLElement);
        if (video && video.preload === "none" && !lowBandwidth) video.preload = "metadata";
        observer.unobserve(entry.target);
      });
    },
    { rootMargin: "400px 0px" },
  );
  // Stop playback when a video leaves the screen.
  const visibilityObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const video = $<HTMLVideoElement>("[data-reel-video]", entry.target as HTMLElement);
        if (video && !entry.isIntersecting && !video.paused) video.pause();
      });
    },
    { threshold: 0.2 },
  );
  reels.forEach((reel) => {
    warmObserver.observe(reel);
    visibilityObserver.observe(reel);
  });
}
document.addEventListener("visibilitychange", () => {
  if (document.hidden) pauseAllReels();
});

// Hide optional local testimonial media if a supplied asset is missing.
// The surrounding frame remains clean instead of showing a broken-media icon.
const localMedia = $$<HTMLImageElement | HTMLVideoElement>("[data-local-media]");
localMedia.forEach((media) => {
  const hideIfUnavailable = (): void => {
    const unavailable =
      media instanceof HTMLImageElement
        ? media.complete && media.naturalWidth === 0
        : Boolean(media.error);
    if (unavailable) media.hidden = true;
  };
  media.addEventListener(
    "error",
    () => {
      media.hidden = true;
    },
    { once: true },
  );
  hideIfUnavailable();
});

// Scroll progress: use the viewport scroll position so it works across browser scroll roots.
const progressBar = $<HTMLElement>("[data-scroll-progress]");
let progressFrame = 0;
const updateProgress = (): void => {
  progressFrame = 0;
  if (!progressBar) return;
  const scrollableHeight = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  const progress = Math.min(1, Math.max(0, window.scrollY / scrollableHeight));
  progressBar.style.transform = `scaleX(${progress})`;
};
const scheduleProgress = (): void => {
  if (!progressFrame) progressFrame = window.requestAnimationFrame(updateProgress);
};
window.addEventListener("scroll", scheduleProgress, { passive: true });
window.addEventListener("resize", scheduleProgress, { passive: true });
window.addEventListener("load", scheduleProgress, { once: true });
if ("ResizeObserver" in window) {
  const pageSizeObserver = new ResizeObserver(scheduleProgress);
  pageSizeObserver.observe(document.documentElement);
}
updateProgress();

// Accessible mobile navigation. The panel lives outside the blurred sticky header so
// fixed positioning is viewport-relative on iOS Safari as well as desktop browsers.
const menuButton = $<HTMLButtonElement>("[data-menu-toggle]");
const mobileNav = $<HTMLElement>("[data-mobile-nav]");
const menuIcon = $<SVGPathElement>("[data-menu-icon]");
const menuFocusableSelector = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';
let menuScrollY = 0;
let previousHtmlOverflow = "";
let previousBodyPosition = "";
let previousBodyTop = "";
let previousBodyWidth = "";
let previousScrollBehavior = "";

const lockPageForMenu = (): void => {
  menuScrollY = window.scrollY;
  previousHtmlOverflow = document.documentElement.style.overflow;
  previousBodyPosition = document.body.style.position;
  previousBodyTop = document.body.style.top;
  previousBodyWidth = document.body.style.width;
  previousScrollBehavior = document.documentElement.style.scrollBehavior;
  document.documentElement.style.overflow = "hidden";
  document.body.style.position = "fixed";
  document.body.style.top = `-${menuScrollY}px`;
  document.body.style.width = "100%";
};

const unlockPageAfterMenu = (): void => {
  document.documentElement.style.overflow = previousHtmlOverflow;
  document.body.style.position = previousBodyPosition;
  document.body.style.top = previousBodyTop;
  document.body.style.width = previousBodyWidth;
  // The page uses smooth anchor scrolling; restore the locked scroll position instantly.
  document.documentElement.style.scrollBehavior = "auto";
  window.scrollTo(0, menuScrollY);
  requestAnimationFrame(() => {
    document.documentElement.style.scrollBehavior = previousScrollBehavior;
  });
};

const closeMenu = (restoreFocus = false): void => {
  if (!menuButton || !mobileNav || mobileNav.hidden) return;
  mobileNav.hidden = true;
  mobileNav.inert = true;
  mobileNav.setAttribute("aria-hidden", "true");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Open menu");
  document.body.classList.remove("menu-open");
  document.documentElement.classList.remove("menu-open");
  menuIcon?.setAttribute("d", "M4 8h16M4 16h16");
  unlockPageAfterMenu();
  if (restoreFocus) requestAnimationFrame(() => menuButton?.focus({ preventScroll: true }));
};

const openMenu = (): void => {
  if (!menuButton || !mobileNav) return;
  lockPageForMenu();
  mobileNav.hidden = false;
  mobileNav.inert = false;
  mobileNav.removeAttribute("aria-hidden");
  mobileNav.scrollTop = 0;
  menuButton.setAttribute("aria-expanded", "true");
  menuButton.setAttribute("aria-label", "Close menu");
  document.body.classList.add("menu-open");
  document.documentElement.classList.add("menu-open");
  menuIcon?.setAttribute("d", "M5 5l14 14M19 5 5 19");
  requestAnimationFrame(() => $("[data-menu-link]", mobileNav)?.focus({ preventScroll: true }));
};

menuButton?.addEventListener("click", () => {
  if (!mobileNav) return;
  if (mobileNav.hidden) openMenu();
  else closeMenu(false);
});

$$<HTMLAnchorElement>("a[data-menu-link]").forEach((link) =>
  link.addEventListener("click", () => {
    closeMenu(false);
    // Keep keyboard focus on the visible header control as the anchor scrolls to its section.
    menuButton?.focus({ preventScroll: true });
  }),
);

window.addEventListener("keydown", (event: KeyboardEvent) => {
  if (!mobileNav || mobileNav.hidden) return;
  if (event.key === "Escape") {
    event.preventDefault();
    closeMenu(true);
    return;
  }
  if (event.key !== "Tab") return;
  const focusable = $$<HTMLElement>(menuFocusableSelector, mobileNav).filter(
    (element) => !element.hasAttribute("hidden") && element.getAttribute("aria-hidden") !== "true",
  );
  if (!focusable.length) return;
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (
    event.shiftKey &&
    (document.activeElement === first || !mobileNav.contains(document.activeElement))
  ) {
    event.preventDefault();
    last.focus();
  } else if (
    !event.shiftKey &&
    (document.activeElement === last || !mobileNav.contains(document.activeElement))
  ) {
    event.preventDefault();
    first.focus();
  }
});

// If a tablet is rotated or resized into the desktop layout, close the mobile panel.
const desktopNavigation = window.matchMedia("(min-width: 1024px)");
desktopNavigation.addEventListener?.("change", (event) => {
  if (event.matches) closeMenu(false);
});

// Scroll-triggered reveals; keep everything visible if the API is unavailable or motion is reduced.
const revealItems = $$<HTMLElement>(".reveal");
if (
  "IntersectionObserver" in window &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {
  document.documentElement.classList.add("motion-ready");
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          observer.unobserve(entry.target);
        }
      });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
  );
  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("in"));
}

// Portfolio filters.
const workFilterButtons = $$<HTMLButtonElement>("[data-work-filter]");
const projects = $$<HTMLElement>("[data-project]");
const workCount = $<HTMLElement>("[data-work-count]");
workFilterButtons.forEach((button) =>
  button.addEventListener("click", () => {
    const filter = button.dataset.workFilter ?? "All";
    workFilterButtons.forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
    let visible = 0;
    projects.forEach((project) => {
      const show = filter === "All" || project.dataset.kind === filter;
      project.hidden = !show;
      if (show) visible += 1;
    });
    if (workCount) workCount.textContent = `${visible} ${visible === 1 ? "project" : "projects"}`;
  }),
);

// Testimonial category tabs and previous/next controls.
const storyTabs = $$<HTMLButtonElement>("[data-story-tab]");
const storyPanels = $$<HTMLElement>("[data-story-panel]");
let activeStory = 0;
const showStory = (index: number, moveFocus = false): void => {
  if (!storyTabs.length) return;
  activeStory = (index + storyTabs.length) % storyTabs.length;
  storyTabs.forEach((tab, i) => {
    const active = i === activeStory;
    tab.setAttribute("aria-selected", String(active));
    tab.tabIndex = active ? 0 : -1;
  });
  storyPanels.forEach((panel, i) => {
    panel.hidden = i !== activeStory;
  });
  if (instagramWindow.instgrm?.Embeds) instagramWindow.instgrm.Embeds.process();
  if (moveFocus) storyTabs[activeStory]?.focus();
};
storyTabs.forEach((tab, index) => tab.addEventListener("click", () => showStory(index)));
storyTabs.forEach((tab) =>
  tab.addEventListener("keydown", (event: KeyboardEvent) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      showStory(activeStory + 1, true);
    }
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      showStory(activeStory - 1, true);
    }
    if (event.key === "Home") {
      event.preventDefault();
      showStory(0, true);
    }
    if (event.key === "End") {
      event.preventDefault();
      showStory(storyTabs.length - 1, true);
    }
  }),
);
$<HTMLButtonElement>("[data-story-prev]")?.addEventListener("click", () =>
  showStory(activeStory - 1),
);
$<HTMLButtonElement>("[data-story-next]")?.addEventListener("click", () =>
  showStory(activeStory + 1),
);
showStory(0);

// FAQ accordion: one answer open at a time.
const faqTriggers = $$<HTMLButtonElement>("[data-faq-trigger]");
faqTriggers.forEach((trigger) =>
  trigger.addEventListener("click", () => {
    const panelId = trigger.getAttribute("aria-controls");
    const target = panelId ? document.getElementById(panelId) : null;
    const willOpen = trigger.getAttribute("aria-expanded") !== "true";
    faqTriggers.forEach((other) => {
      other.setAttribute("aria-expanded", "false");
      const otherId = other.getAttribute("aria-controls");
      const panel = otherId ? document.getElementById(otherId) : null;
      if (panel) panel.dataset.open = "false";
      $(".rotate-45", other)?.classList.remove("rotate-45");
    });
    trigger.setAttribute("aria-expanded", String(willOpen));
    if (target) target.dataset.open = String(willOpen);
    if (willOpen) $(".grid", trigger)?.classList.add("rotate-45");
  }),
);

// Contact form opens the visitor's email app; no backend submission is implied.
const contactForm = $<HTMLFormElement>("[data-contact-form]");
contactForm?.addEventListener("submit", (event: SubmitEvent) => {
  event.preventDefault();
  const formData = new FormData(contactForm);
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const service = String(formData.get("service") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();
  const error = $<HTMLElement>("[data-form-error]", contactForm);
  const nameInput = $<HTMLInputElement>("#contact-name", contactForm);
  const emailInput = $<HTMLInputElement>("#contact-email", contactForm);

  if (!name || !/^\S+@\S+\.\S+$/.test(email)) {
    if (error) {
      error.textContent = "Please add your name and a valid email so the team can reply.";
      error.classList.remove("hidden");
    }
    (!name ? nameInput : emailInput)?.focus();
    return;
  }

  error?.classList.add("hidden");
  const body = `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nNeeds: ${service}\n\n${message}`;
  const subject = encodeURIComponent(`Enquiry from ${name}`);
  const destination = contactForm.dataset.email || "twisma.smma@gmail.com";
  window.location.href = `mailto:${destination}?subject=${subject}&body=${encodeURIComponent(body)}`;
});

// Mobile contact bar appears after the hero and hides near the contact section.
// IntersectionObserver avoids layout reads on every scroll event.
const mobileBar = $<HTMLElement>("[data-mobile-bar]");
const contactSection = $("#contact");
const heroSection = $("#top");
if (mobileBar) {
  let pastHero = false;
  let atContact = false;
  const renderBar = (): void => {
    const visible = pastHero && !atContact;
    mobileBar.classList.toggle("translate-y-full", !visible);
    mobileBar.classList.toggle("translate-y-0", visible);
    mobileBar.setAttribute("aria-hidden", String(!visible));
    if (visible) mobileBar.removeAttribute("inert");
    else mobileBar.setAttribute("inert", "");
  };
  if ("IntersectionObserver" in window) {
    if (heroSection) {
      new IntersectionObserver(([entry]) => {
        pastHero = !entry.isIntersecting && entry.boundingClientRect.bottom <= 0;
        renderBar();
      }).observe(heroSection);
    }
    if (contactSection) {
      new IntersectionObserver(
        ([entry]) => {
          atContact = Boolean(entry?.isIntersecting);
          renderBar();
        },
        { threshold: 0.15 },
      ).observe(contactSection);
    }
  }
  renderBar();
}
