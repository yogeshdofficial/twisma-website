import { $, $$ } from "./dom";

// Accessible mobile navigation. The panel lives outside the blurred sticky header so
// fixed positioning is viewport-relative on iOS Safari as well as desktop browsers.
const menuButton = $<HTMLButtonElement>("[data-menu-toggle]");
const mobileNav = $<HTMLElement>("[data-mobile-nav]");
const menuIcon = $<SVGPathElement>("[data-menu-icon]");
const focusable = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';
let savedScrollY = 0;
let savedBehavior = "";

const lockPage = (): void => {
  savedScrollY = window.scrollY;
  savedBehavior = document.documentElement.style.scrollBehavior;
  document.documentElement.style.overflow = "hidden";
  document.body.style.position = "fixed";
  document.body.style.top = `-${savedScrollY}px`;
  document.body.style.width = "100%";
};

const unlockPage = (): void => {
  document.documentElement.style.overflow = "";
  document.body.style.position = "";
  document.body.style.top = "";
  document.body.style.width = "";
  // Restore the scroll position instantly, not through smooth scrolling.
  document.documentElement.style.scrollBehavior = "auto";
  window.scrollTo(0, savedScrollY);
  requestAnimationFrame(() => {
    document.documentElement.style.scrollBehavior = savedBehavior;
  });
};

const closeMenu = (restoreFocus = false): void => {
  if (!menuButton || !mobileNav || mobileNav.hidden) return;
  mobileNav.hidden = true;
  mobileNav.inert = true;
  mobileNav.setAttribute("aria-hidden", "true");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", menuButton.dataset.labelOpen ?? "Open menu");
  document.body.classList.remove("menu-open");
  document.documentElement.classList.remove("menu-open");
  menuIcon?.setAttribute("d", "M4 8h16M4 16h16");
  unlockPage();
  if (restoreFocus) requestAnimationFrame(() => menuButton.focus({ preventScroll: true }));
};

const openMenu = (): void => {
  if (!menuButton || !mobileNav) return;
  const langMenu = $<HTMLDetailsElement>("[data-lang-menu]");
  if (langMenu) langMenu.open = false;
  lockPage();
  mobileNav.hidden = false;
  mobileNav.inert = false;
  mobileNav.removeAttribute("aria-hidden");
  mobileNav.scrollTop = 0;
  menuButton.setAttribute("aria-expanded", "true");
  menuButton.setAttribute("aria-label", menuButton.dataset.labelClose ?? "Close menu");
  document.body.classList.add("menu-open");
  document.documentElement.classList.add("menu-open");
  menuIcon?.setAttribute("d", "M5 5l14 14M19 5 5 19");
  requestAnimationFrame(() => $("[data-menu-link]", mobileNav)?.focus({ preventScroll: true }));
};

menuButton?.addEventListener("click", () => {
  if (mobileNav?.hidden) openMenu();
  else closeMenu(false);
});

// Desktop navigation dropdown: shares the language switcher's visual treatment and
// keeps the header controls aligned with the primary CTA.
const desktopMenu = $<HTMLElement>("[data-desktop-menu]");
const desktopToggle = $<HTMLButtonElement>("[data-desktop-menu-toggle]");
const desktopPanel = $<HTMLElement>("[data-desktop-menu-panel]");

const setDesktopMenu = (open: boolean, restoreFocus = false): void => {
  if (!desktopMenu || !desktopToggle || !desktopPanel) return;
  desktopPanel.hidden = !open;
  desktopToggle.setAttribute("aria-expanded", String(open));
  desktopToggle.setAttribute(
    "aria-label",
    open ? (desktopToggle.dataset.labelClose ?? "Close menu") : (desktopToggle.dataset.labelOpen ?? "Open menu"),
  );
  desktopToggle.setAttribute(
    "title",
    open ? (desktopToggle.dataset.labelClose ?? "Close menu") : (desktopToggle.dataset.labelOpen ?? "Open menu"),
  );
  if (restoreFocus && !open) requestAnimationFrame(() => desktopToggle.focus());
};

const openDesktopMenu = (focusTarget: "first" | "last" | null = null): void => {
  if (!desktopMenu || !desktopToggle || !desktopPanel) return;
  const languageMenu = $<HTMLDetailsElement>("[data-lang-menu]");
  if (languageMenu) languageMenu.open = false;
  closeMenu(false);
  setDesktopMenu(true);
  if (focusTarget) {
    requestAnimationFrame(() => {
      const links = $$<HTMLAnchorElement>("[data-desktop-menu-link]", desktopPanel);
      (focusTarget === "last" ? links.at(-1) : links[0])?.focus();
    });
  }
};

const closeDesktopMenu = (restoreFocus = false): void => setDesktopMenu(false, restoreFocus);

desktopToggle?.addEventListener("click", () => {
  const isOpen = desktopToggle.getAttribute("aria-expanded") === "true";
  if (isOpen) closeDesktopMenu();
  else openDesktopMenu();
});

desktopToggle?.addEventListener("keydown", (event: KeyboardEvent) => {
  if (event.key === "Escape" && desktopToggle.getAttribute("aria-expanded") === "true") {
    event.preventDefault();
    closeDesktopMenu();
  } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
    event.preventDefault();
    openDesktopMenu(event.key === "ArrowDown" ? "first" : "last");
  }
});

desktopPanel?.addEventListener("keydown", (event: KeyboardEvent) => {
  if (event.key === "Escape") {
    event.preventDefault();
    closeDesktopMenu(true);
    return;
  }
  if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
  const links = $$<HTMLAnchorElement>("[data-desktop-menu-link]", desktopPanel);
  if (!links.length) return;
  event.preventDefault();
  const current = links.indexOf(document.activeElement as HTMLAnchorElement);
  const step = event.key === "ArrowDown" ? 1 : -1;
  const next = current < 0
    ? (step > 0 ? 0 : links.length - 1)
    : (current + step + links.length) % links.length;
  links[next]?.focus();
});

document.addEventListener("click", (event) => {
  if (
    desktopMenu &&
    desktopToggle?.getAttribute("aria-expanded") === "true" &&
    !desktopMenu.contains(event.target as Node)
  ) {
    closeDesktopMenu();
  }
});

desktopPanel?.addEventListener("click", (event) => {
  if (event.target instanceof Element && event.target.closest("a[href^='#']")) {
    closeDesktopMenu();
  }
});

desktopMenu?.addEventListener("focusout", (event) => {
  const nextTarget = event.relatedTarget;
  if (!(nextTarget instanceof Node) || !desktopMenu.contains(nextTarget)) {
    closeDesktopMenu();
  }
});

document.addEventListener("twisma:close-menu", () => {
  closeMenu(false);
  closeDesktopMenu(false);
});

$$<HTMLAnchorElement>('a[data-menu-link][href^="#"]').forEach((link) =>
  link.addEventListener("click", () => {
    closeMenu(false);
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
  const items = $$<HTMLElement>(focusable, mobileNav);
  if (!items.length) return;
  const first = items[0];
  const last = items[items.length - 1];
  const outside = !mobileNav.contains(document.activeElement);
  if (event.shiftKey && (document.activeElement === first || outside)) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && (document.activeElement === last || outside)) {
    event.preventDefault();
    first.focus();
  }
});

// Rotating a tablet into the desktop layout closes the panel.
const desktopLayout = window.matchMedia("(min-width: 1280px)");
desktopLayout.addEventListener("change", (event) => {
  if (event.matches) closeMenu(false);
  else closeDesktopMenu(false);
});
