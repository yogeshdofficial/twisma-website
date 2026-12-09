import { $, $$ } from "./dom";

const KEY = "twisma-lang";
const paths: Record<string, string> = { en: "/", hi: "/hi/", ta: "/ta/" };

// Remember the choice and keep the visitor on the same section after switching.
$$<HTMLAnchorElement>("[data-lang-link]").forEach((link) =>
  link.addEventListener("click", () => {
    const code = link.dataset.langLink ?? "en";
    try {
      localStorage.setItem(KEY, code);
    } catch {
      /* storage can be unavailable (private mode); the link still works */
    }
    link.href = (paths[code] ?? "/") + window.location.hash;
  }),
);

// Header dropdown: close on outside click, Escape, or when a menu link is chosen.
const menu = $<HTMLDetailsElement>("[data-lang-menu]");
if (menu) {
  document.addEventListener("click", (event) => {
    if (menu.open && !menu.contains(event.target as Node)) menu.open = false;
  });
  menu.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.open) {
      menu.open = false;
      $("summary", menu)?.focus();
    }
  });
  menu.addEventListener("toggle", () => {
    if (menu.open) document.dispatchEvent(new CustomEvent("twisma:close-menu"));
  });
}
