import { $, $$, fill, prefersReducedMotion, ui } from "./dom";

// ---- Scroll progress bar ----
const progressBar = $<HTMLElement>("[data-scroll-progress]");
let progressFrame = 0;
const updateProgress = (): void => {
  progressFrame = 0;
  if (!progressBar) return;
  const scrollable = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  progressBar.style.transform = `scaleX(${Math.min(1, Math.max(0, window.scrollY / scrollable))})`;
};
const scheduleProgress = (): void => {
  if (!progressFrame) progressFrame = window.requestAnimationFrame(updateProgress);
};
window.addEventListener("scroll", scheduleProgress, { passive: true });
window.addEventListener("resize", scheduleProgress, { passive: true });
window.addEventListener("load", scheduleProgress, { once: true });
updateProgress();

// ---- Scroll reveals (skipped for reduced motion) ----
const revealItems = $$<HTMLElement>(".reveal");
if ("IntersectionObserver" in window && !prefersReducedMotion()) {
  document.documentElement.classList.add("motion-ready");
  const observer = new IntersectionObserver(
    (entries, obs) =>
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          obs.unobserve(entry.target);
        }
      }),
    { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
  );
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("in"));
}

// ---- Highlight the nav link for the section in view ----
const spyLinks = $$<HTMLAnchorElement>("[data-spy-link]");
if (spyLinks.length && "IntersectionObserver" in window) {
  const targets = spyLinks
    .map((link) => [link, $(link.getAttribute("href") ?? "")] as const)
    .filter((pair): pair is readonly [HTMLAnchorElement, HTMLElement] => Boolean(pair[1]));
  const spy = new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) => {
        const match = targets.find(([, section]) => section === entry.target);
        if (match) match[0].setAttribute("aria-current", String(entry.isIntersecting));
      }),
    { rootMargin: "-45% 0px -50% 0px" },
  );
  targets.forEach(([, section]) => spy.observe(section));
}

// ---- Portfolio filters (render only when there is more than one category) ----
const filterButtons = $$<HTMLButtonElement>("[data-work-filter]");
const projects = $$<HTMLElement>("[data-project]");
const workCount = $<HTMLElement>("[data-work-count]");
filterButtons.forEach((button) =>
  button.addEventListener("click", () => {
    const filter = button.dataset.workFilter ?? "All";
    filterButtons.forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
    let visible = 0;
    projects.forEach((project) => {
      const show = filter === "All" || project.dataset.kind === filter;
      project.hidden = !show;
      if (show) visible += 1;
    });
    if (workCount)
      workCount.textContent = fill(visible === 1 ? ui.work.one : ui.work.many, { n: visible });
    document.dispatchEvent(new CustomEvent("twisma:work-filtered"));
  }),
);

// ---- FAQ accordion: one answer open at a time ----
const faqTriggers = $$<HTMLButtonElement>("[data-faq-trigger]");
faqTriggers.forEach((trigger) =>
  trigger.addEventListener("click", () => {
    const willOpen = trigger.getAttribute("aria-expanded") !== "true";
    faqTriggers.forEach((other) => {
      const open = other === trigger && willOpen;
      other.setAttribute("aria-expanded", String(open));
      const panel = document.getElementById(other.getAttribute("aria-controls") ?? "");
      if (panel) panel.dataset.open = String(open);
      $("[data-faq-icon]", other)?.classList.toggle("rotate-45", open);
    });
  }),
);

// ---- Mobile contact bar: after the hero, hidden while the contact section is on screen ----
const mobileBar = $<HTMLElement>("[data-mobile-bar]");
const hero = $("#top");
const contactSection = $("#contact");
if (mobileBar && "IntersectionObserver" in window) {
  let pastHero = false;
  let atContact = false;
  const render = (): void => {
    const visible = pastHero && !atContact;
    mobileBar.classList.toggle("translate-y-full", !visible);
    mobileBar.setAttribute("aria-hidden", String(!visible));
    mobileBar.toggleAttribute("inert", !visible);
  };
  if (hero)
    new IntersectionObserver(([entry]) => {
      pastHero = !entry.isIntersecting && entry.boundingClientRect.bottom <= 0;
      render();
    }).observe(hero);
  if (contactSection)
    new IntersectionObserver(
      ([entry]) => {
        atContact = Boolean(entry?.isIntersecting);
        render();
      },
      { threshold: 0.15 },
    ).observe(contactSection);
}
