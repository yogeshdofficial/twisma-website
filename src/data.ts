import smartHomeLogo from "./assets/images/smart-home-interiors-logo.webp";
import cafePoster from "./assets/images/posters/cafexo_chennai.webp";
import detailingPoster from "./assets/images/posters/decode_detailing_studio.webp";
import ohmybabyPoster from "./assets/images/posters/ohmybaby_photography.webp";
import type { ContactInfo, ServiceItem, StoryItem, WorkItem } from "./types";

// Public contact details. Phone and WhatsApp are the supplied business number.
export const contact: ContactInfo = {
  whatsapp: "918925037074",
  phoneDisplay: "+91 89250 37074",
  phoneHref: "+918925037074",
  email: "twisma.smma@gmail.com",
  city: "Chennai, Tamil Nadu",
  social: { instagram: "#", youtube: "#", linkedin: "#" },
};

export const availability = "Taking on new projects";
export const glance = [
  "Brand strategy",
  "Branding",
  "Photo and video",
  "Meta and Google Ads",
  "Social media",
  "Offline marketing",
];
export const marquee = [
  "Brand strategy",
  "Pricing strategy",
  "Branding",
  "Photography",
  "Videography",
  "Video editing",
  "Meta Ads",
  "Google Ads",
  "Social media management",
  "Offline marketing",
];

export const services: ServiceItem[] = [
  {
    title: "Strategy and business foundation",
    blurb: "Get clear on who you serve, what makes you different and how to price what you offer.",
    icon: "layers",
    accent: "lilac",
    items: ["Brand strategy", "Pricing strategy"],
  },
  {
    title: "Branding and identity",
    blurb:
      "Build a recognisable identity with a look, voice and direction that feel like your business.",
    icon: "pen",
    accent: "peach",
    items: ["Logo and visual identity", "Brand guidelines"],
  },
  {
    title: "Creative production",
    blurb:
      "Create thoughtful photo and video content, planned for the places your audience will see it.",
    icon: "camera",
    accent: "butter",
    items: ["Photography", "Videography", "Video editing"],
  },
  {
    title: "Digital marketing",
    blurb: "Put your brand in front of the right people and keep your social presence moving.",
    icon: "horn",
    accent: "mint",
    items: ["Meta Ads", "Google Ads", "Social media management"],
  },
  {
    title: "Offline marketing",
    blurb:
      "Bring your brand into the real world through print, signage, events and local campaigns.",
    icon: "shop",
    accent: "blue",
    items: ["Print and signage", "Local campaigns", "Events and activations"],
  },
];

export const process: [string, string][] = [
  ["Understand", "Get to know your business, goals and market."],
  ["Strategise", "Plan the right direction, positioning and pricing."],
  ["Create", "Build your brand and produce the content you need."],
  ["Promote", "Run ads, manage social media and reach your audience."],
  ["Grow", "Keep supporting your business as it evolves."],
];

// Add verified client testimonials here when approved quotes or video links are available.
export const stories: StoryItem[] = [];

export const why: [string, string][] = [
  [
    "One team, one thread",
    "Strategy shapes the creative, the creative feeds the campaigns. The parts work together instead of getting lost between different providers.",
  ],
  [
    "We start before the logo",
    "Positioning and pricing come first. A strong identity is easier to build when you know who it is for and what it needs to communicate.",
  ],
  [
    "Content made to be used",
    "Photography and video are planned around the posts, ads and materials you actually need, not just a good-looking shoot.",
  ],
  [
    "Plain talk, clear scope",
    "You should know what is being done, why it matters and what it costs, without having to decode agency jargon.",
  ],
];

export const workFilters = ["All", "Video", "Branding", "Photography"] as const;

// Real vertical Reels supplied for the Twisma portfolio. Poster frames are extracted
// from each video; the remaining identity pieces are typographic / vector artwork.
export const work: WorkItem[] = [
  {
    id: "cafexo-chennai",
    title: "Tiramisu reel for Cafexo",
    kind: "Video",
    note: "Food and beverage · Short-form video",
    description:
      "A behind-the-scenes look at Cafexo's signature tiramisu, capturing every layer, detail and finishing touch in a film made for Instagram.",
    duration: "0:37",
    mediaType: "video",
    mediaUrl: "/videos/cafexo_chennai.mp4",
    poster: cafePoster.src,
    ratio: "portrait",
    artwork: "cafe",
    company: "Cafexo Chennai",
  },
  {
    id: "decode-detailing-studio",
    title: "Yamaha XSR155 paint protection",
    kind: "Video",
    note: "Automotive · Detailing and PPF",
    description:
      "A detailed visual showcase of a red Yamaha XSR155, highlighting its finish, craftsmanship and the precision behind its paint protection treatment.",
    duration: "0:27",
    mediaType: "video",
    mediaUrl: "/videos/decode_detailing_studio.mp4",
    poster: detailingPoster.src,
    ratio: "portrait",
    artwork: "detailing",
    sourceUrl: "https://www.instagram.com/reel/DdTuo_wvPA6/",
    company: "Decode Detailing Studio",
  },
  {
    id: "ohmybaby-photography",
    title: "Maternity and family portraits",
    kind: "Video",
    note: "Photography · Maternity and family",
    description:
      "An intimate portrait film celebrating motherhood, capturing the quiet emotions, personal details and beautiful moments of a maternity session.",
    duration: "0:56",
    mediaType: "video",
    mediaUrl: "/videos/ohmybaby_photography.mp4",
    poster: ohmybabyPoster.src,
    ratio: "portrait",
    artwork: "maternity",
    company: "Oh My Baby Photography",
  },
  {
    id: "smart-home-interiors",
    title: "Smart Home Interiors",
    kind: "Branding",
    note: "Interior design · Branding",
    description:
      "A reel feature for an interior design brand, shown alongside the Smart Home Interiors identity.",
    mediaType: "instagram",
    sourceUrl: "https://www.instagram.com/reel/DeO4o1pBona/",
    ratio: "landscape",
    artwork: "smart-home",
    logo: smartHomeLogo,
    company: "Smart Home Interiors",
  },
  {
    id: "mvr-photography",
    title: "MVR Photography",
    kind: "Photography",
    note: "Photography · Visual storytelling",
    description: "A look at MVR Photography’s portfolio and its approach to visual storytelling.",
    mediaType: "profile",
    ratio: "landscape",
    artwork: "mvr",
    sourceUrl: "https://www.instagram.com/mvr_photography312/",
    company: "MVR Photography",
  },
];

export const faqs = [
  [
    "We’re just starting out. Is it too early to talk?",
    "Not at all. The early stage is the best time to settle your positioning, pricing and identity, and to plan the first content you’ll need.",
  ],
  [
    "Do I have to use every service?",
    "No. Choose a single service or combine several. We scope the work around what your business needs.",
  ],
  [
    "How does pricing work?",
    "Pricing depends on scope, deliverables and timeline. Once we understand your brief, we send a clear quote before any work begins.",
  ],
  [
    "Who owns the photos, videos and designs?",
    "Ownership and the handover of final files are agreed upfront in the project scope, including any third-party assets or licences.",
  ],
  [
    "Do you only work with businesses in Chennai?",
    "We’re based in Chennai and work with brands anywhere. Many services can be delivered remotely; on-location production depends on the project.",
  ],
  [
    "How soon will I hear back?",
    "Send an enquiry with a little context about your business and what you need. We’ll follow up to talk through the project and next steps.",
  ],
];
