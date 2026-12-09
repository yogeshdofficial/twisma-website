import { $, $$, fill, ui } from "./dom";

// Phone showcase: swipeable snap row with prev/next buttons and a "2 of 4" counter.
const track = $<HTMLElement>("[data-project-grid]");
const pager = $<HTMLElement>("[data-work-pager]");
const prev = $<HTMLButtonElement>("[data-pager-prev]");
const next = $<HTMLButtonElement>("[data-pager-next]");
const label = $<HTMLElement>("[data-pager-label]");

if (track && pager && prev && next) {
  const cards = (): HTMLElement[] =>
    $$<HTMLElement>("[data-project]", track).filter((c) => !c.hidden);
  const isRow = (): boolean => getComputedStyle(track).display === "flex";

  const current = (): number => {
    const mid = track.scrollLeft + track.clientWidth / 2;
    let best = 0;
    let bestDistance = Infinity;
    cards().forEach((card, i) => {
      const distance = Math.abs(card.offsetLeft + card.offsetWidth / 2 - mid);
      if (distance < bestDistance) {
        bestDistance = distance;
        best = i;
      }
    });
    return best;
  };

  const render = (): void => {
    const all = cards();
    const index = current();
    if (label)
      label.textContent = fill(ui.work.position, { current: index + 1, total: all.length });
    prev.disabled = index <= 0;
    next.disabled = index >= all.length - 1;
  };

  const go = (delta: number): void => {
    const all = cards();
    const target = all[Math.min(all.length - 1, Math.max(0, current() + delta))];
    if (!target || !isRow()) return;
    track.scrollTo({
      left: target.offsetLeft - (track.clientWidth - target.offsetWidth) / 2,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
  };

  prev.addEventListener("click", () => go(-1));
  next.addEventListener("click", () => go(1));
  let frame = 0;
  track.addEventListener(
    "scroll",
    () => {
      if (!frame)
        frame = requestAnimationFrame(() => {
          frame = 0;
          render();
        });
    },
    { passive: true },
  );
  window.addEventListener("resize", render, { passive: true });
  document.addEventListener("twisma:work-filtered", render);
  render();
}
