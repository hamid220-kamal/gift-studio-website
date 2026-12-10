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

export interface CollectionCategory {
  id: string;
  title: string;
  subtitle: string;
  icon: FeatureIconKey;
  enquiryTopic: string;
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
  // Configure official studio WhatsApp number (digits only, e.g. "919876543210") when available
  whatsappNumber: "",
  heroImage: {
    src: "/images/hero-gift-arrangement.jpg",
    alt: "Curated luxury gift box with burgundy satin ribbon and Surprise Gift Studio tag, pink rose bouquet, lit heart-label candle, gold-wrapped chocolates, and plush teddy bear",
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

export const COLLECTION_CATEGORIES: CollectionCategory[] = [
  {
    id: "hampers",
    title: "Premium Gift Hampers",
    subtitle:
      "Curated gift boxes wrapped in deep satin ribbons with thoughtful keepsakes and treats.",
    icon: "gift",
    enquiryTopic: "Premium Gift Hampers",
  },
  {
    id: "personalized",
    title: "Personalized Gifts",
    subtitle:
      "Custom notes, tags, and bespoke combinations tailored to the person you are celebrating.",
    icon: "gem",
    enquiryTopic: "Personalized Gifts",
  },
  {
    id: "occasions",
    title: "Perfect for Every Occasion",
    subtitle:
      "Thoughtful arrangements suited for birthdays, anniversaries, milestones, and warm gestures.",
    icon: "heart",
    enquiryTopic: "Occasion Gift Arrangement",
  },
  {
    id: "magic",
    title: "A Touch of Magic",
    subtitle:
      "Finishing touches with fresh florals, soft candlelight, and presentation made memorable.",
    icon: "star",
    enquiryTopic: "Custom Surprise Arrangement",
  },
];
