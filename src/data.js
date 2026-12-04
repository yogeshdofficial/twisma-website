// Twisma site content. Replace the media paths and proof placeholders with approved assets.
// Media paths should point to files inside /public, e.g. '/media/brand-film.mp4'.
export const contact = {
  whatsapp: "919003323062", // Replace with the business WhatsApp number, country code + number, no "+".
  phoneDisplay: "+91 90033 23062",
  phoneHref: "+919003323062",
  email: "hello@twisma.in", // Confirm this address before publishing.
  city: "Chennai, Tamil Nadu",
  social: { instagram: "#", youtube: "#", linkedin: "#" }, // Add real profile URLs.
};

// Empty `src` values intentionally render designed media placeholders.
export const images = {
  team: {
    src: "",
    alt: "Creative team collaborating around a table",
    label: "The Twisma studio",
    visual: "studio",
  },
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

export const services = [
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

export const process = [
  ["Understand", "Get to know your business, goals and market."],
  ["Strategise", "Plan the right direction, positioning and pricing."],
  ["Create", "Build your brand and produce the content you need."],
  ["Promote", "Run ads, manage social media and reach your audience."],
  ["Grow", "Keep supporting your business as it evolves."],
];

// Testimonial slots are intentionally empty. Add approved client details, quotes and media here.
// Keep portrait and landscape videos together when a client has both formats.
export const stories = [
  {
    id: "brand-foundation",
    tab: "Brand building",
    focus: "Brand strategy · Identity · Launch",
    company: "",
    logo: "",
    name: "",
    role: "",
    photo: "",
    quote: "",
    body: "",
    services: "Brand strategy · Pricing · Branding",
    videos: [
      { ratio: "portrait", src: "", poster: "", caption: "Portrait client testimonial · 9:16" },
      { ratio: "landscape", src: "", poster: "", caption: "Brand story or launch film · 16:9" },
    ],
  },
  {
    id: "creative-production",
    tab: "Creative production",
    focus: "Photography · Videography · Editing",
    company: "",
    logo: "",
    name: "",
    role: "",
    photo: "",
    quote: "",
    body: "",
    services: "Photography · Videography · Video editing",
    videos: [
      { ratio: "portrait", src: "", poster: "", caption: "Portrait customer reaction · 9:16" },
      {
        ratio: "landscape",
        src: "",
        poster: "",
        caption: "Behind-the-scenes or campaign film · 16:9",
      },
    ],
  },
  {
    id: "marketing-partnership",
    tab: "Marketing partnership",
    focus: "Advertising · Social media · Offline",
    company: "",
    logo: "",
    name: "",
    role: "",
    photo: "",
    quote: "",
    body: "",
    services: "Meta Ads · Google Ads · Social media management",
    videos: [
      { ratio: "portrait", src: "", poster: "", caption: "Portrait client testimonial · 9:16" },
      { ratio: "landscape", src: "", poster: "", caption: "Campaign or business story · 16:9" },
    ],
  },
];

export const why = [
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

// Portfolio placeholders: replace the titles, descriptions and `src` values with approved work.
// No client names or completed-project claims are fabricated here.
export const workFilters = [
  "All",
  "Strategy",
  "Branding",
  "Photography",
  "Video",
  "Ads",
  "Offline",
];
export const work = [
  {
    id: "brand-identity",
    title: "Brand identity system",
    kind: "Branding",
    note: "Logo direction · Visual language · Guidelines",
    ratio: "4/5",
    tone: "plum",
    visual: "identity",
    mark: "01",
  },
  {
    id: "strategy-foundation",
    title: "Brand strategy and positioning",
    kind: "Strategy",
    note: "Audience · Market position · Pricing direction",
    ratio: "5/4",
    tone: "lilac",
    visual: "identity",
    mark: "02",
  },
  {
    id: "packaging",
    title: "Packaging and print",
    kind: "Branding",
    note: "Packaging · Labels · Print direction",
    ratio: "5/4",
    tone: "peach",
    visual: "packaging",
    mark: "03",
  },
  {
    id: "product-photo",
    title: "Product photography",
    kind: "Photography",
    note: "Product styling · Studio stills · Campaign assets",
    ratio: "4/5",
    tone: "butter",
    visual: "product",
    mark: "04",
  },
  {
    id: "food-photo",
    title: "Food and beverage",
    kind: "Photography",
    note: "Menu photography · Lifestyle content",
    ratio: "5/4",
    tone: "mint",
    visual: "food",
    mark: "05",
  },
  {
    id: "brand-film",
    title: "Brand film and reels",
    kind: "Video",
    note: "Short-form video · Editing · Campaign films",
    ratio: "4/5",
    tone: "blue",
    visual: "video",
    mark: "06",
  },
  {
    id: "social-content",
    title: "Social content system",
    kind: "Ads",
    note: "Content planning · Creative · Paid social",
    ratio: "5/4",
    tone: "lilac",
    visual: "social",
    mark: "07",
  },
  {
    id: "campaign-creative",
    title: "Campaign creative",
    kind: "Ads",
    note: "Meta Ads · Google Ads · Ad creative",
    ratio: "4/5",
    tone: "rose",
    visual: "campaign",
    mark: "08",
  },
  {
    id: "retail-presence",
    title: "Retail and local presence",
    kind: "Offline",
    note: "Signage · In-store · Local campaigns",
    ratio: "5/4",
    tone: "sage",
    visual: "retail",
    mark: "09",
  },
  {
    id: "cafe-brand",
    title: "Hospitality brand world",
    kind: "Branding",
    note: "Brand identity · Photography · Social",
    ratio: "5/4",
    tone: "warm",
    visual: "hospitality",
    mark: "10",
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
