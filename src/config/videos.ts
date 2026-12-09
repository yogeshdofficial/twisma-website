/**
 * Portfolio video sources — the one place to edit.
 *
 * Replace each placeholder string below with the video's Cloudinary delivery URL, e.g.
 *   https://res.cloudinary.com/<cloud-name>/video/upload/v1700000000/cafexo.mp4
 *
 * Cloudinary URLs are optimised automatically at playback (format, quality and width
 * adapt to the visitor's browser and screen). Any other https:// video URL also works
 * and is played as-is. Until a placeholder is replaced, that card shows its poster
 * image with a "Video coming soon" note instead of a broken player.
 *
 * Keys are the project ids in src/data.ts.
 */
export const VIDEO_URLS: Record<string, string> = {
  "cafexo-chennai": "https://res.cloudinary.com/dabyn5afs/video/upload/v1796797788/cafexo_chennai_qym2zj.mp4",
  "decode-detailing-studio": "https://res.cloudinary.com/dabyn5afs/video/upload/v1796797816/decode_detailing_studio_evptto.mp4",
  "ohmybaby-photography": "https://res.cloudinary.com/dabyn5afs/video/upload/v1796797816/ohmybaby_photography_lilvnx.mp4",
  "padhmavathy-cafe": "https://res.cloudinary.com/dabyn5afs/video/upload/v1796797816/padhmavathy_cafe_vzm1qk.mp4",
};

/** Delivery tuning for Cloudinary-hosted videos. */
export const VIDEO_DELIVERY = {
  /** Apply Cloudinary's automatic format/quality/width transformations. */
  optimize: true,
  /** Width buckets (px). The smallest bucket that covers the on-screen size is used. */
  widths: [480, 720, 1080],
};
