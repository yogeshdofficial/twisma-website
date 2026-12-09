# Twisma website

Astro 7 + Tailwind 4 static site, in English, Hindi (हिंदी) and Tamil (தமிழ்).

```sh
pnpm install
pnpm dev          # http://localhost:4321
pnpm check        # type-check
pnpm lint
pnpm build        # static output in dist/
```

## Things you edit

| What | Where |
| --- | --- |
| **Portfolio videos** (Cloudinary URLs) | `src/config/videos.ts` — replace `CLOUDINARY_VIDEO_URL_1…4` |
| All visible text, in all three languages | `src/i18n/en.ts`, `hi.ts`, `ta.ts` (same keys in each) |
| Contact details, social profile URLs | `src/data.ts` → `contact` (empty social URLs hide the icons) |
| Projects, poster images, client logos | `src/data.ts` |
| Testimonials (section stays hidden until added) | `src/data.ts` → `stories` |

### Videos
Paste each Cloudinary delivery URL (`https://res.cloudinary.com/<cloud>/video/upload/…mp4`). Playback
URLs are optimised automatically (format, quality, width). Posters are the images in
`src/assets/images/posters/`. Until a placeholder is replaced, the card shows its poster and
"Video coming soon".

### Languages
Pages: `/` (English), `/hi/`, `/ta/`. The switcher remembers the choice; returning visitors who chose
Hindi or Tamil are sent from `/` to their language. Hindi and Tamil fonts load only on their pages.

### Deployment
Set `SITE_URL` at build time (e.g. `SITE_URL=https://yourdomain.com pnpm build`) to enable canonical
URLs, hreflang tags, absolute social-share images, `sitemap.xml` and the robots.txt sitemap line.
