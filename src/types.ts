import type { ImageMetadata } from "astro";

export type WorkKind =
  | "All"
  | "Strategy"
  | "Branding"
  | "Photography"
  | "Video"
  | "Ads"
  | "Offline";
export type MediaRatio = "portrait" | "landscape";

export interface ContactInfo {
  whatsapp: string;
  phoneDisplay: string;
  phoneHref: string;
  email: string;
  city: string;
  social: { instagram: string; youtube: string; linkedin: string };
}

export type ServiceIcon = "layers" | "pen" | "camera" | "horn" | "shop";

export interface ServiceItem {
  title: string;
  blurb: string;
  icon: ServiceIcon;
  accent: string;
  items: string[];
}

export interface WorkItem {
  id: string;
  title: string;
  kind: Exclude<WorkKind, "All">;
  note: string;
  mediaType: "instagram" | "youtube" | "vimeo" | "video" | "profile";
  instagramUrl?: string;
  mediaUrl?: string;
  poster?: string;
  sourceUrl?: string;
  artwork:
    | "detailing"
    | "interiors"
    | "creative"
    | "photography"
    | "cafe"
    | "maternity"
    | "smart-home"
    | "mvr";
  logo?: ImageMetadata;
  company?: string;
  ratio?: MediaRatio;
  description?: string;
  /** Runtime shown on the video card before the file loads, e.g. "0:37". */
  duration?: string;
}

export interface StoryVideo {
  ratio: MediaRatio;
  mediaType?: "instagram" | "youtube" | "vimeo" | "video";
  src?: string;
  mediaUrl?: string;
  fileName?: string;
  instagramUrl?: string;
  poster?: string;
  sourceUrl?: string;
  caption?: string;
}

export interface StoryItem {
  id: string;
  tab: string;
  focus: string;
  company?: string;
  logo?: ImageMetadata;
  name?: string;
  role?: string;
  photo?: string;
  quote?: string;
  body?: string;
  services: string;
  videos: StoryVideo[];
}
