export const $ = <T extends Element = HTMLElement>(
  selector: string,
  root: ParentNode = document,
): T | null => root.querySelector<T>(selector);

export const $$ = <T extends Element = HTMLElement>(
  selector: string,
  root: ParentNode = document,
): T[] => Array.from(root.querySelectorAll<T>(selector));

export const prefersReducedMotion = (): boolean =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Translated strings the server embeds as JSON (see layouts/Base.astro). */
export interface UiStrings {
  lang: "en" | "hi" | "ta";
  work: { one: string; many: string; position: string };
  email: string;
  contact: {
    errors: {
      nameRequired: string;
      emailRequired: string;
      emailInvalid: string;
      phoneInvalid: string;
      messageLong: string;
    };
    fixErrors: string;
    successBody: string;
    copied: string;
    copyFailed: string;
    waDefault: string;
    waNamed: string;
    waNeed: string;
  };
}

export const ui = ((): UiStrings => {
  const node = document.getElementById("ui-strings");
  return JSON.parse(node?.textContent ?? "{}") as UiStrings;
})();

export const fill = (template: string, values: Record<string, string | number>): string =>
  template.replace(/\{(\w+)\}/g, (m, key: string) => (key in values ? String(values[key]) : m));
