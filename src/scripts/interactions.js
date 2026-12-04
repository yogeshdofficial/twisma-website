// Small progressive-enhancement layer: no UI framework required.
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

// Scroll progress
const progressBar = $("[data-scroll-progress]");
let scrollFrame = 0;
const updateProgress = () => {
  scrollFrame = 0;
  if (!progressBar) return;
  const root = document.documentElement;
  const range = Math.max(1, root.scrollHeight - root.clientHeight);
  progressBar.style.transform = `scaleX(${Math.min(1, root.scrollTop / range)})`;
};
window.addEventListener(
  "scroll",
  () => {
    if (!scrollFrame) scrollFrame = requestAnimationFrame(updateProgress);
  },
  { passive: true },
);
updateProgress();

// Accessible mobile navigation
const menuButton = $("[data-menu-toggle]");
const mobileNav = $("[data-mobile-nav]");
const menuIcon = $("[data-menu-icon]");
const closeMenu = () => {
  if (!menuButton || !mobileNav) return;
  mobileNav.hidden = true;
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Open menu");
  document.body.classList.remove("menu-open");
  if (menuIcon) menuIcon.setAttribute("d", "M4 8h16M4 16h16");
};
menuButton?.addEventListener("click", () => {
  const opening = mobileNav.hidden;
  mobileNav.hidden = !opening;
  menuButton.setAttribute("aria-expanded", String(opening));
  menuButton.setAttribute("aria-label", opening ? "Close menu" : "Open menu");
  document.body.classList.toggle("menu-open", opening);
  if (menuIcon) menuIcon.setAttribute("d", opening ? "M5 5l14 14M19 5 5 19" : "M4 8h16M4 16h16");
  if (opening) $("[data-menu-link]", mobileNav)?.focus();
});
$$("[data-menu-link]").forEach((link) => link.addEventListener("click", closeMenu));
window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});

// Scroll-triggered reveals. Content remains visible if the API is unavailable.
const revealItems = $$(".reveal");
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
} else revealItems.forEach((item) => item.classList.add("in"));

// Portfolio filters
const workFilters = $$("[data-work-filter]");
const projects = $$("[data-project]");
const workCount = $("[data-work-count]");
workFilters.forEach((button) =>
  button.addEventListener("click", () => {
    const filter = button.dataset.workFilter;
    workFilters.forEach((item) => {
      const active = item === button;
      item.setAttribute("aria-pressed", String(active));
    });
    let visible = 0;
    projects.forEach((project) => {
      const show = filter === "All" || project.dataset.kind === filter;
      project.hidden = !show;
      if (show) visible += 1;
    });
    if (workCount) workCount.textContent = String(visible).padStart(2, "0");
  }),
);

// Testimonial category switcher and previous/next controls
const storyTabs = $$("[data-story-tab]");
const storyPanels = $$("[data-story-panel]");
let activeStory = 0;
const showStory = (index, moveFocus = false) => {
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
  if (moveFocus) storyTabs[activeStory].focus();
};
storyTabs.forEach((tab, index) => tab.addEventListener("click", () => showStory(index)));
storyTabs.forEach((tab) =>
  tab.addEventListener("keydown", (event) => {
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
$("[data-story-prev]")?.addEventListener("click", () => showStory(activeStory - 1));
$("[data-story-next]")?.addEventListener("click", () => showStory(activeStory + 1));
showStory(0);

// FAQ accordion: one answer open at a time.
const faqTriggers = $$("[data-faq-trigger]");
faqTriggers.forEach((trigger) =>
  trigger.addEventListener("click", () => {
    const target = $(`#${trigger.getAttribute("aria-controls")}`);
    const willOpen = trigger.getAttribute("aria-expanded") !== "true";
    faqTriggers.forEach((other) => {
      other.setAttribute("aria-expanded", "false");
      const panel = $(`#${other.getAttribute("aria-controls")}`);
      if (panel) panel.dataset.open = "false";
      $(".rotate-45", other)?.classList.remove("rotate-45");
    });
    trigger.setAttribute("aria-expanded", String(willOpen));
    if (target) target.dataset.open = String(willOpen);
    if (willOpen) $(".grid", trigger)?.classList.add("rotate-45");
  }),
);

// Contact form opens the visitor's email app; no backend submission is implied.
const contactForm = $("[data-contact-form]");
contactForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const form = new FormData(contactForm);
  const name = String(form.get("name") || "").trim();
  const email = String(form.get("email") || "").trim();
  const phone = String(form.get("phone") || "").trim();
  const service = String(form.get("service") || "").trim();
  const message = String(form.get("message") || "").trim();
  const error = $("[data-form-error]", contactForm);
  if (!name || !/^\S+@\S+\.\S+$/.test(email)) {
    error.textContent = "Please add your name and a valid email so the team can reply.";
    error.classList
      .remove("hidden")(!name ? $("#contact-name") : $("#contact-email"))
      ?.focus();
    return;
  }
  error.classList.add("hidden");
  const body = `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nNeeds: ${service}\n\n${message}`;
  const subject = encodeURIComponent(`Enquiry from ${name}`);
  const destination = contactForm.dataset.email || "hello@twisma.in";
  window.location.href = `mailto:${destination}?subject=${subject}&body=${encodeURIComponent(body)}`;
});

// Thumb-reach call/WhatsApp bar appears after the hero and hides near contact.
const mobileBar = $("[data-mobile-bar]");
const contactSection = $("#contact");
if (mobileBar) {
  let pastHero = window.scrollY > 480;
  let atContact = false;
  const renderBar = () => {
    const visible = pastHero && !atContact;
    mobileBar.classList.toggle("translate-y-full", !visible);
    mobileBar.classList.toggle("translate-y-0", visible);
    mobileBar.setAttribute("aria-hidden", String(!visible));
    if (visible) mobileBar.removeAttribute("inert");
    else mobileBar.setAttribute("inert", "");
  };
  window.addEventListener(
    "scroll",
    () => {
      pastHero = window.scrollY > 480;
      renderBar();
    },
    { passive: true },
  );
  if (contactSection && "IntersectionObserver" in window) {
    const contactObserver = new IntersectionObserver(
      ([entry]) => {
        atContact = entry.isIntersecting;
        renderBar();
      },
      { threshold: 0.15 },
    );
    contactObserver.observe(contactSection);
  }
  renderBar();
}
