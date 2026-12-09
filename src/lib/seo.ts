import { en } from "../i18n/en";
import { serviceGroups } from "../data";

/** Service names for structured data (English, the site's source language). */
export const offerNames = Array.from(
  new Set(serviceGroups.flatMap((group) => group.items.map((key) => en.offer[key]))),
);
