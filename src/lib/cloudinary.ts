// Pure helpers shared by the build (config checks) and the browser (responsive sources).

const CLOUDINARY_VIDEO = /^(https:\/\/res\.cloudinary\.com\/[^/]+\/video\/upload\/)(.+)$/i;

/** A configured video is a real http(s) URL, not a "CLOUDINARY_VIDEO_URL_n" placeholder. */
export const isConfiguredVideo = (url: string | undefined): url is string =>
  typeof url === "string" && /^https?:\/\/\S+$/i.test(url.trim());

/** Pick the smallest width bucket that covers the rendered size at the device pixel ratio. */
export const pickWidth = (cssWidth: number, dpr: number, widths: number[]): number => {
  const needed = Math.max(1, cssWidth) * Math.max(1, Math.min(dpr, 2));
  return widths.find((w) => w >= needed) ?? widths[widths.length - 1];
};

/**
 * Build the playback URL. Cloudinary videos get automatic format (WebM/MP4), quality and
 * a width cap so phones never download desktop-sized files. Other URLs are returned as-is.
 */
export const videoSrc = (url: string, width: number, optimize = true): string => {
  const match = optimize ? CLOUDINARY_VIDEO.exec(url.trim()) : null;
  if (!match) return url.trim();
  const [, base, rest] = match;
  return `${base}f_auto,q_auto,vc_auto,c_limit,w_${width}/${rest}`;
};
