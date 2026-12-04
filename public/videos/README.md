# Reels

Three vertical 9:16 MP4s (720x1280, H.264, faststart) used by the Selected work section:

- `cafexo_chennai.mp4`
- `decode_detailing_studio.mp4`
- `ohmybaby_photography.mp4`

Cards use a custom play/pause player (see `src/components/ProjectVisual.astro` and `src/scripts/interactions.ts`). Videos only download when a card is near the screen (metadata) or played. Keep filenames unchanged unless you also update `mediaUrl` in `src/data.ts`, and set `duration` there for the label shown before playback.

Re-encode new videos with:
`ffmpeg -i in.mp4 -vf scale=720:1280 -c:v libx264 -preset slow -crf 30 -maxrate 900k -bufsize 1800k -c:a aac -b:a 64k -movflags +faststart out.mp4`

Set `site` in `astro.config.mjs` to your domain so canonical and social-preview (og:image) URLs are absolute.
