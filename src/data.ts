// Language-neutral site data. All visible copy lives in src/i18n/*.ts.
import smartHomeLogo from "./assets/images/smart-home-interiors.webp";
import cafeLogo from "./assets/images/cafe-xo.webp";
import decodeLogo from "./assets/images/decode-detailing-studio.webp";
import mvrLogo from "./assets/images/mvr-photography-enhanced.webp";
import padhmaLogo from "./assets/images/padhmavathy-cafe.webp";

import cafePoster from "./assets/images/posters/cafexo_chennai.webp";
import detailingPoster from "./assets/images/posters/decode_detailing_studio.webp";
import ohmybabyPoster from "./assets/images/posters/ohmybaby_photography.webp";
import padhmavathyPoster from "./assets/images/posters/padhmavathy_cafe.webp";
import type {
  ClientItem,
  ContactInfo,
  OfferKey,
  ServiceGroup,
  StoryItem,
  WorkItem,
  WorkKind,
} from "./types";

// Public contact details. Phone and WhatsApp are the supplied business number.
export const contact: ContactInfo = {
  whatsapp: "918925037074",
  phoneDisplay: "+91 89250 37074",
  phoneHref: "+918925037074",
  email: "twisma.smma@gmail.com",
  city: "Chennai, Tamil Nadu",
  // Add the studio's own profile URLs here (https://…). Empty values hide the icon.
  social: { instagram: "", youtube: "", linkedin: "" },
};

/** Short service chips under the hero headline. */
export const glance: OfferKey[] = [
  "brandStrategy",
  "branding",
  "photoVideo",
  "metaGoogleAds",
  "socialShort",
  "offline",
];

export const marquee: OfferKey[] = [
  "brandStrategy",
  "pricingStrategy",
  "branding",
  "photography",
  "videography",
  "videoEditing",
  "metaAds",
  "googleAds",
  "social",
  "offline",
];

/** Icon, colour and service tags for each card; titles and blurbs come from the dictionary. */
export const serviceGroups: ServiceGroup[] = [
  { icon: "layers", accent: "lilac", items: ["brandStrategy", "pricingStrategy"] },
  { icon: "pen", accent: "peach", items: ["logoIdentity", "brandGuidelines"] },
  { icon: "camera", accent: "butter", items: ["photography", "videography", "videoEditing"] },
  { icon: "horn", accent: "mint", items: ["metaAds", "googleAds", "social"] },
  { icon: "shop", accent: "blue", items: ["printSignage", "localCampaigns", "events"] },
];

/** Services offered in the enquiry form. */
export const formServices: OfferKey[] = [
  "brandStrategy",
  "pricingStrategy",
  "branding",
  "photography",
  "videography",
  "videoEditing",
  "metaAds",
  "googleAds",
  "social",
  "offline",
];

export const whySymbols = ["thread", "compass", "frame", "chat"] as const;

export const workFilters: ("All" | WorkKind)[] = ["All", "Video", "Branding", "Photography"];

// Vertical reels. Video URLs are configured in src/config/videos.ts.
export const work: WorkItem[] = [
  {
    id: "cafexo-chennai",
    title: "Cafexo Chennai",
    kind: "Video",
    duration: "0:37",
    poster: cafePoster,
    sourceUrl: "https://www.instagram.com/cafexo_chennai/",
  },
  {
    id: "decode-detailing-studio",
    title: "Decode Detailing Studio",
    kind: "Video",
    duration: "0:27",
    poster: detailingPoster,
    sourceUrl: "https://www.instagram.com/reel/DdTuo_wvPA6/",
  },
  {
    id: "ohmybaby-photography",
    title: "Oh My Baby Photography",
    kind: "Video",
    duration: "0:56",
    poster: ohmybabyPoster,
    sourceUrl: "https://www.instagram.com/ohmybaby_photography/",
  },
  {
    id: "padhmavathy-cafe",
    title: "Padhmavathy Cafe",
    kind: "Video",
    duration: "0:36",
    poster: padhmavathyPoster,
    sourceUrl: "https://www.instagram.com/reels/DgARAUIOPwn/",
  },
];

// Brands in the "worked with" strip. Add a logo import for each new entry.
export const clients: ClientItem[] = [
  {
    name: "Padhmavathy",
    logo: padhmaLogo,
    surface: "cream",
    url: "https://www.instagram.com/padhmavathy_cafe/reels/",
  },
  {
    name: "MVR Photography",
    logo: mvrLogo,
    surface: "rose",
    url: "https://www.instagram.com/mvr_photography31/",
  },
  { name: "Cafexo Chennai", logo: cafeLogo, surface: "plum", url: "https://www.instagram.com/cafexo_chennai/" },
  {
    name: "Decode Detailing Studio",
    logo: decodeLogo,
    surface: "charcoal",
    url: "https://www.instagram.com/decode_detailing_studio/reels/",
  },
  { name: "Smart Home Interiors", logo: smartHomeLogo, surface: "silver" },
];

// Add verified client testimonials here when approved quotes or video links are available.
export const stories: StoryItem[] = [];
