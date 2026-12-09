import { en, type Dict } from "./en";
import { hi } from "./hi";
import { ta } from "./ta";

export const locales = ["en", "hi", "ta"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

/** Language names are always written in their own script so people can find theirs. */
export const languages: Record<Locale, { native: string; short: string }> = {
  en: { native: "English", short: "EN" },
  hi: { native: "हिंदी", short: "हिं" },
  ta: { native: "தமிழ்", short: "த" },
};

const dictionaries: Record<Locale, Dict> = { en, hi, ta };

export const isLocale = (value: unknown): value is Locale =>
  typeof value === "string" && (locales as readonly string[]).includes(value);

/** Resolve the active locale from `Astro.currentLocale`. */
export const getLocale = (current?: string): Locale =>
  isLocale(current) ? current : defaultLocale;

export const getDict = (locale: Locale): Dict => dictionaries[locale];

/** Site-relative path of the home page for a locale. */
export const pathFor = (locale: Locale): string => (locale === defaultLocale ? "/" : `/${locale}/`);

/** Replace `{token}` placeholders in a translated string. */
export const fmt = (template: string, values: Record<string, string | number>): string =>
  template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  );

export type { Dict };
