import { $, $$ } from "./dom";

type InstagramWindow = Window & { instgrm?: { Embeds?: { process: () => void } } };
const instagramWindow = window as InstagramWindow;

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
