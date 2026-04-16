export type ServiceSlug =
  | "brand-photography"
  | "video-production"
  | "visual-branding"
  | "social-media"
  | "fashion-photography"
  | "corporate-photography";

export type ServiceRecord = {
  slug: ServiceSlug;
  title: string;
  image: string;
  /** Short line for cards & teasers */
  summary: string;
  /** Opening paragraph on the services page */
  intro: string;
  /** Optional second paragraph */
  body?: string;
  /** What clients receive */
  deliverables: string[];
  /** Who it fits */
  idealFor: string[];
};

export const SERVICES: ServiceRecord[] = [
  {
    slug: "brand-photography",
    title: "Brand Photography",
    image: "/Images/Service_BrandPhotography.png",
    summary:
      "Campaign lookbooks and hero imagery built to carry your brand world with clarity, texture, and intent.",
    intro:
      "Your brand deserves imagery that feels authored—not stock. We build visual systems for campaigns, launches, and evergreen channels, with lighting and art direction tuned to your positioning.",
    body:
      "From concept boards to set design, every shoot is planned so the final library works across web, print, and social without losing cohesion.",
    deliverables: [
      "Creative direction & shot lists",
      "Campaign & hero imagery libraries",
      "Lookbooks and seasonal drops",
      "Color-graded, retouched masters",
    ],
    idealFor: [
      "Rebrands & launches",
      "DTC & lifestyle brands",
      "Agencies needing a consistent visual voice",
    ],
  },
  {
    slug: "video-production",
    title: "Video Production",
    image: "/Images/Service_VideoProduction.png",
    summary:
      "Cinematic promos, story-led edits, and social cutdowns—crafted for impact without losing polish.",
    intro:
      "We produce film-forward content that holds up on a screen of any size—brand films, product stories, interviews, and platform-native edits with clear narrative structure.",
    body:
      "Pre-production through color grade: scripts, casting support, location planning, crew, and delivery specs matched to your channels.",
    deliverables: [
      "Treatments & storyboards",
      "Commercial & brand films",
      "Social reels & cutdowns",
      "Sound design & grade-ready masters",
    ],
    idealFor: [
      "Campaign launches",
      "Founder & product stories",
      "Paid social & YouTube",
    ],
  },
  {
    slug: "visual-branding",
    title: "Visual Branding",
    image: "/Images/Service_VisualBranding.png",
    summary:
      "Art direction and visual systems that translate across print, digital, and every customer touchpoint.",
    intro:
      "Beyond a single shoot—we define how your brand looks and feels in imagery: mood, palette, typography pairings, and rules that keep teams aligned.",
    body:
      "We partner with your marketing and design leads to ensure photography, motion, and layout language reinforce the same story everywhere.",
    deliverables: [
      "Visual identity guidelines for imagery",
      "Art direction for campaigns",
      "Shoot style references & shot libraries",
      "Collaboration with design & web teams",
    ],
    idealFor: [
      "Scaling brands",
      "Multi-market rollouts",
      "Organizations unifying a fragmented look",
    ],
  },
  {
    slug: "social-media",
    title: "Social Media Content",
    image: "/Images/Service_SocialMedia.png",
    summary:
      "Thumb-stopping reels, monthly creative, and consistent storytelling built for feeds that move fast.",
    intro:
      "Social rewards consistency and speed. We produce batches of on-brand stills and short-form video designed for algorithms—without looking templated or cheap.",
    body:
      "Monthly retainers or campaign bursts: we plan, shoot, and deliver platform-ready assets with captions and crop guidance when you need them.",
    deliverables: [
      "Reels, shorts & static sets",
      "Content calendars & themes",
      "Platform-specific crops & ratios",
      "Optional motion graphics hooks",
    ],
    idealFor: [
      "Consumer & lifestyle brands",
      "Founders building personal brands",
      "Teams without in-house production",
    ],
  },
  {
    slug: "fashion-photography",
    title: "Fashion Photography",
    image: "/Images/Service_FashioPhotography.png",
    summary:
      "Editorial sets and lookbooks with refined styling—lighting, mood, and silhouette in perfect balance.",
    intro:
      "Editorial energy with commercial clarity. We shoot lookbooks, e-commerce sets, and campaign stories where fabric, silhouette, and attitude read instantly.",
    body:
      "We collaborate with stylists and talent to shape a cohesive narrative—whether it is runway-adjacent drama or clean catalogue precision.",
    deliverables: [
      "Editorial & lookbook shoots",
      "E-commerce & ghost mannequin partners (on request)",
      "Casting & styling coordination",
      "High-res assets for print & digital",
    ],
    idealFor: [
      "Fashion & apparel labels",
      "Jewellery & accessories",
      "Editorial & magazine partnerships",
    ],
  },
  {
    slug: "corporate-photography",
    title: "Corporate Photography",
    image: "/Images/Service_CorporateProject.png",
    summary:
      "Leadership portraits, teams, and polished visuals that signal trust, culture, and credibility.",
    intro:
      "Corporate work does not have to feel stiff. We photograph leadership, teams, and workplaces with lighting that flatters and direction that puts people at ease—so your brand feels human and competent.",
    body:
      "Ideal for annual reports, websites, pitch decks, and internal campaigns where first impressions matter.",
    deliverables: [
      "Executive & team portraits",
      "Office & culture photography",
      "Event coverage (select dates)",
      "Brand-safe retouching & usage rights clarity",
    ],
    idealFor: [
      "Professional services & finance",
      "Tech & B2B brands",
      "Institutions refreshing their public image",
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceRecord | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
