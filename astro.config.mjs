// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

// Set SITE_URL (e.g. https://twisma.com) at build time to enable canonical URLs,
// hreflang alternates, absolute social-share images and the sitemap.
const site = process.env.SITE_URL || undefined;

// https://astro.build/config
export default defineConfig({
  site,
  i18n: {
    defaultLocale: "en",
    locales: ["en", "hi", "ta"],
    routing: { prefixDefaultLocale: false },
  },
  build: { inlineStylesheets: "auto" },
  vite: { plugins: [tailwindcss()] },
});
