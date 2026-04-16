export type PortfolioCategory = "brand" | "fashion" | "corporate" | "product";

export type PortfolioFilter = "all" | PortfolioCategory;

export type PortfolioProject = {
  id: string;
  slug: string;
  title: string;
  src: string;
  category: PortfolioCategory;
  badge: string;
  alt: string;
  /** One line under the title on the portfolio page */
  summary: string;
  /** Short paragraph for expanded card / detail feel */
  description: string;
};

export const PORTFOLIO_ITEMS: PortfolioProject[] = [
  {
    id: "brand-1",
    slug: "signature-gold-campaign",
    title: "Signature Gold Campaign",
    src: "/Images/Portfolio_BrandCampaign.png",
    category: "brand",
    badge: "Brand Campaigns",
    alt: "Luxury watch campaign — gold timepiece on dark set",
    summary: "Hero stills and lookbook frames for a prestige launch.",
    description:
      "A restrained, high-contrast study in metal and light—built for OOH, digital hero units, and a nationwide rollout.",
  },
  {
    id: "fashion-1",
    slug: "silk-editorial-ss",
    title: "Silk & Co — SS Editorial",
    src: "/Images/Portfolio_FashionEditorial.png",
    category: "fashion",
    badge: "Fashion",
    alt: "Fashion editorial — flowing fabric and studio lighting",
    summary: "Editorial story led by movement, texture, and silhouette.",
    description:
      "Seasonal lookbook energy with runway-adjacent lighting—crafted for print spreads and paid social cutdowns.",
  },
  {
    id: "corp-1",
    slug: "apex-leadership",
    title: "Apex — Leadership Suite",
    src: "/Images/Portfolio_CorporateProject.png",
    category: "corporate",
    badge: "Corporate",
    alt: "Corporate office at night — city view through glass",
    summary: "Environmental and leadership imagery for trust-led positioning.",
    description:
      "Board-ready stills that balance polish with atmosphere—website, pitch decks, and annual review.",
  },
  {
    id: "product-1",
    slug: "nocturne-parfums",
    title: "Nocturne Parfums",
    src: "/Images/Portfolio_ProductPhotography.png",
    category: "product",
    badge: "Product",
    alt: "Perfume bottle under dramatic spotlight on marble",
    summary: "Sculpted light, reflection control, and shelf-ready masters.",
    description:
      "Product hero set with a single-source key—built for PDP, retail displays, and campaign thumbnails.",
  },
  {
    id: "fashion-2",
    slug: "liquid-light-study",
    title: "Liquid Light Study",
    src: "/Images/Portfolio_AbstractArt.png",
    category: "fashion",
    badge: "Fashion",
    alt: "Abstract golden light rays — editorial texture",
    summary: "Abstract editorial piece for a limited capsule drop.",
    description:
      "Texture-forward frames that flex as key art, motion stills, and social teasers without repeating product shots.",
  },
  {
    id: "brand-2",
    slug: "campaign-xii-bts",
    title: "Campaign XII — BTS",
    src: "/Images/Portfolio_BehindTheScene.png",
    category: "brand",
    badge: "Brand Campaigns",
    alt: "Behind the scenes — cinema camera and lighting on set",
    summary: "On-set production stills for investor and culture channels.",
    description:
      "Authentic BTS coverage—crew, lighting, and craft—so audiences see the rigor behind the gloss.",
  },
];

export const PORTFOLIO_TABS: { label: string; value: PortfolioFilter }[] = [
  { label: "All", value: "all" },
  { label: "Brand Campaigns", value: "brand" },
  { label: "Fashion", value: "fashion" },
  { label: "Corporate", value: "corporate" },
  { label: "Product", value: "product" },
];
