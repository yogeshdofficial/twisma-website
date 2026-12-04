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
    title: "Cafexo — Dessert film",
    kind: "Video",
    note: "Food and beverage · Short-form video",
    description:
      "A vertical dessert reel following the preparation and presentation of Cafexo’s tiramisu.",
    mediaType: "video",
    mediaUrl: "/videos/cafexo_chennai.mp4",
    poster: cafePoster.src,
    ratio: "portrait",
    artwork: "cafe",
    company: "Cafexo Chennai",
  },
  {
    id: "decode-detailing-studio",
    title: "Yamaha XSR155 — Paint protection",
    kind: "Video",
    note: "Automotive · Detailing and PPF",
    description:
      "A red Yamaha XSR155 finished with Saint-Gobain Norshield paint-protection film, shown through close-up detailing shots.",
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
      "A portrait-led film capturing a maternity session and intimate family moments in a traditional setting.",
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
    note: "Interior design · Brand identity",
    description:
      "A visual feature for an interiors brand, paired with the supplied Smart Home Interiors identity.",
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
    description:
      "Explore the MVR Photography portfolio and its approach to visual storytelling.",
    mediaType: "profile",
    ratio: "landscape",
    artwork: "mvr",
    sourceUrl: "https://www.instagram.com/mvr_photography312/",
    company: "MVR Photography",
  },
];

export const faqs = [
  [
    "We are just starting out. Is it too early to talk?",
    "No. The early stage is a good time to think through positioning, pricing, identity and the first content a business will need.",
  ],
  [
    "Do I have to use every service?",
    "Not at all. You can choose one service or bring several together. The scope should fit what your business needs.",
  ],
  [
    "How does pricing work?",
    "Pricing depends on the scope, deliverables and timeline. After understanding the brief, Twisma can outline the work and quote before anything begins.",
  ],
  [
    "Who owns the photos, videos and designs?",
    "Ownership and handover should be agreed in the project scope, including the final files and any third-party assets or licences.",
  ],
  [
    "Do you only work with businesses in Chennai?",
    "The business is based in Chennai. Some services can be delivered remotely; production and on-location work depend on the project.",
  ],
  [
    "How soon will I hear back?",
    "Send an enquiry with a little context about your business and what you need. The team can follow up to understand the project and next steps.",
  ],
];
