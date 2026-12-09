import type { APIRoute } from "astro";
import { locales, pathFor } from "../i18n";

export const GET: APIRoute = ({ site }) => {
  const urls = site
    ? locales
        .map((code) => {
          const alternates = locales
            .map(
              (alt) =>
                `<xhtml:link rel="alternate" hreflang="${alt}" href="${new URL(pathFor(alt), site).href}"/>`,
            )
            .join("");
          return `<url><loc>${new URL(pathFor(code), site).href}</loc>${alternates}</url>`;
        })
        .join("")
    : "";
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${urls}</urlset>`,
    { headers: { "Content-Type": "application/xml; charset=utf-8" } },
  );
};
