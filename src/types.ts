import type { ImageMetadata } from "astro";
import type { Dict } from "./i18n";

export type WorkKind = "Video" | "Branding" | "Photography";
export type OfferKey = keyof Dict["offer"];

export interface ContactInfo {
  whatsapp: string;
  phoneDisplay: string;
  phoneHref: string;
  email: string;
  city: string;
  /** Full profile URLs. Leave a value empty to hide that icon. */
  social: { instagram: string; youtube: string; linkedin: string };
}

export type IconName =
  | "layers"
  | "pen"
  | "camera"
  | "horn"
  | "shop"
  | "thread"
  | "compass"
  | "frame"
  | "chat"
  | "whatsapp"
  | "phone"
  | "mail"
  | "pin"
  | "globe"
  | "check"
  | "chevron-down"
  | "chevron-left"
  | "chevron-right"
  | "instagram"
  | "youtube"
  | "linkedin";

export interface ServiceGroup {
  icon: IconName;
  accent: "lilac" | "peach" | "butter" | "mint" | "blue";
  items: OfferKey[];
}

export interface WorkItem {
  id: string;
  /** Business name; never translated. */
  title: string;
  kind: WorkKind;
  /** Poster frame, also used as the placeholder while the video loads. */
  poster: ImageMetadata;
  /** Runtime shown on the card before the video loads, e.g. "0:37". */
  duration: string;
  /** Original post, if the project was published on Instagram. */
  sourceUrl?: string;
}

export interface ClientItem {
  name: string;
  logo?: ImageMetadata;
  url?: string;
  surface: "rose" | "cream" | "silver" | "plum" | "charcoal";
}

export interface StoryVideo {
  ratio: "portrait" | "landscape";
  mediaType?: "instagram" | "youtube" | "vimeo" | "video";
  src?: string;
  mediaUrl?: string;
  instagramUrl?: string;
  poster?: string;
  sourceUrl?: string;
  caption?: string;
}

export interface StoryItem {
  id: string;
  tab: string;
  company?: string;
  logo?: ImageMetadata;
  name?: string;
  role?: string;
  quote?: string;
  body?: string;
  services: string;
  videos: StoryVideo[];
}
