export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export type FeatureIconKey = "gift" | "gem" | "heart" | "star";

export interface FeatureItem {
  id: string;
  lines: [string, string];
  icon: FeatureIconKey;
}

export const NAV_ITEMS: NavItem[] = [
  { id: "home", label: "Home", href: "#home" },
  { id: "products", label: "Our Products", href: "#products" },
  { id: "about", label: "About Us", href: "#about" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export const HERO_CONTENT = {
  brandName: "Surprise",
  brandTagline: "GIFT STUDIO",
  eyebrowScript: "Make Every Moment a",
  headline: "Surprise.",
  supportingText:
    "Thoughtful gifts, beautiful surprises and memories made special.",
  primaryCta: {
    label: "Explore Our Collection",
    href: "#products",
  },
  whatsappCta: {
    label: "Enquire on WhatsApp",
    href: "#contact",
  },
  // Temporary local placeholder visual until official studio product photography is added
  heroImage: {
    src: "/images/hero-gift-placeholder.jpg",
    alt: "Curated luxury gift box with burgundy satin ribbon, pink roses, scented candle, chocolates, and plush teddy bear",
  },
} as const;

export const FEATURE_ITEMS: FeatureItem[] = [
  {
    id: "hampers",
    lines: ["Premium", "Gift Hampers"],
    icon: "gift",
  },
  {
    id: "personalized",
    lines: ["Personalized", "Gifts"],
    icon: "gem",
  },
  {
    id: "occasions",
    lines: ["Perfect for", "Every Occasion"],
    icon: "heart",
  },
  {
    id: "magic",
    lines: ["A Touch of", "Magic"],
    icon: "star",
  },
];
