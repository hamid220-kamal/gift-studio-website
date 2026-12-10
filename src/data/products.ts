export type CategoryIconKey =
  | "gift"
  | "flower"
  | "gem"
  | "cake"
  | "rings"
  | "wedding"
  | "user"
  | "star";

export interface ProductCategory {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  icon: CategoryIconKey;
  /** Replace with your uploaded category cover image inside /public/images/categories/ */
  coverImage: string;
  imageAlt: string;
}

export interface ProductItem {
  id: string;
  categoryId: string;
  name: string;
  description: string;
  /** Replace with your uploaded product photo inside /public/images/ */
  image: string;
  imageAlt: string;
  customizableOptions: string[];
}

export const PRODUCTS_SECTION_CONTENT = {
  eyebrow: "OUR PRODUCTS",
  heading: "Thoughtful Gifts for Every Occasion",
  subtitle:
    "From custom hampers to stunning bouquets, we craft the perfect surprise for your special moments.",
  exploreAllLabel: "Explore All Products",
  closeCatalogLabel: "Hide Product Grid",
} as const;

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: "gift-hampers",
    slug: "gift-hampers",
    name: "Gift Hampers",
    subtitle:
      "Signature multi-piece hampers curated with keepsakes, treats, and satin ribbon styling.",
    icon: "gift",
    coverImage: "/images/categories/gift-hampers.jpg",
    imageAlt:
      "Burgundy luxury gift hamper with chocolates, plush teddy bear, and satin ribbon",
  },
  {
    id: "bouquets",
    slug: "bouquets",
    name: "Bouquets",
    subtitle:
      "Fresh floral bouquets styled with layered wrapping, baby's breath, and personal tags.",
    icon: "flower",
    coverImage: "/images/categories/bouquets.jpg",
    imageAlt:
      "Deep red rose bouquet with baby's breath wrapped in burgundy paper and ribbon",
  },
  {
    id: "custom-gift-boxes",
    slug: "custom-gift-boxes",
    name: "Custom Gift Boxes",
    subtitle:
      "Bespoke keepsake boxes built around your preferred colors, items, and greeting tag.",
    icon: "gem",
    coverImage: "/images/categories/custom-gift-boxes.jpg",
    imageAlt:
      "Blush ivory gift box tied with a champagne satin ribbon and Custom Gifts tag",
  },
  {
    id: "birthday-gifts",
    slug: "birthday-gifts",
    name: "Birthday Gifts",
    subtitle:
      "Celebration hampers and clear showcase boxes crafted for joyful birthday surprises.",
    icon: "cake",
    coverImage: "/images/categories/birthday-gifts.jpg",
    imageAlt:
      "Clear birthday presentation box with cake, teddy bear, fairy lights, and Happy Birthday card",
  },
  {
    id: "anniversary-gifts",
    slug: "anniversary-gifts",
    name: "Anniversary Gifts",
    subtitle:
      "Romantic hatboxes, rose arrangements, and keepsake sets made for milestone moments.",
    icon: "rings",
    coverImage: "/images/categories/anniversary-gifts.jpg",
    imageAlt:
      "Cream hatbox filled with red roses, burgundy ribbon, and Happy Anniversary card",
  },
  {
    id: "wedding-hampers",
    slug: "wedding-hampers",
    name: "Wedding Hampers",
    subtitle:
      "Grand wedding gift baskets and ceremonial packaging designed for couples and families.",
    icon: "wedding",
    coverImage: "/images/categories/wedding-hampers.jpg",
    imageAlt:
      "Woven wedding gift hamper basket with champagne ribbon, dried florals, and Best Wishes card",
  },
  {
    id: "personalized-gifts",
    slug: "personalized-gifts",
    name: "Personalized Gifts",
    subtitle:
      "Photo frames, custom mugs, and engraved keepsakes tailored with names and memories.",
    icon: "user",
    coverImage: "/images/categories/personalized-gifts.jpg",
    imageAlt:
      "Custom ceramic mug, gold couple photo frame, and mini blush gift boxes",
  },
  {
    id: "special-surprises",
    slug: "special-surprises",
    name: "Special Surprises",
    subtitle:
      "Illuminated rose domes, keepsake arrangements, and custom surprise setups.",
    icon: "star",
    coverImage: "/images/categories/special-surprises.jpg",
    imageAlt:
      "Illuminated red rose inside a fairy-lit glass dome with Just for You card",
  },
];

export const PRODUCTS: ProductItem[] = [
  // Gift Hampers
  {
    id: "signature-burgundy-hamper",
    categoryId: "gift-hampers",
    name: "Signature Burgundy Keepsake Hamper",
    description:
      "An open luxury hamper styled with assorted chocolates, a plush keepsake bear, satin ribbon bow, and custom message card.",
    image: "/images/categories/gift-hampers.jpg",
    imageAlt: "Signature burgundy keepsake hamper with chocolates and plush bear",
    customizableOptions: ["Custom note card", "Ribbon color choice", "Curated add-ons"],
  },
  {
    id: "velvet-blush-studio-hamper",
    categoryId: "gift-hampers",
    name: "Blush Silk & Candle Gift Hamper",
    description:
      "A coordinated ensemble pairing a scented candle, pink roses, pralines, and a satin-tied keepsake box.",
    image: "/images/hero-gift-arrangement.jpg",
    imageAlt: "Blush silk and candle gift hamper with roses and chocolates",
    customizableOptions: ["Custom gift tag", "Floral pairing", "Personalized note"],
  },

  // Bouquets
  {
    id: "crimson-rose-signature-bouquet",
    categoryId: "bouquets",
    name: "Crimson Rose & Baby's Breath Bouquet",
    description:
      "Hand-tied crimson roses nestled with delicate white baby's breath in structured burgundy wrap and satin ribbon.",
    image: "/images/categories/bouquets.jpg",
    imageAlt: "Crimson rose and baby's breath bouquet wrapped in burgundy paper",
    customizableOptions: ["Wrap palette", "Custom message tag", "Ribbon finish"],
  },
  {
    id: "blush-pink-rose-bouquet",
    categoryId: "bouquets",
    name: "Blush Pink Rose Studio Bouquet",
    description:
      "Soft pastel pink roses layered with airy tissue wrap and baby's breath for gentle, heartfelt gifting.",
    image: "/images/hero-gift-arrangement.jpg",
    imageAlt: "Blush pink rose bouquet with soft tissue paper wrap",
    customizableOptions: ["Bouquet size", "Tissue wrap color", "Personal card"],
  },

  // Custom Gift Boxes
  {
    id: "ivory-satin-custom-box",
    categoryId: "custom-gift-boxes",
    name: "Ivory Ribbon Custom Gift Box",
    description:
      "Rigid presentation box finished with a wide satin bow and bespoke hang-tag, packed to your chosen theme.",
    image: "/images/categories/custom-gift-boxes.jpg",
    imageAlt: "Ivory gift box with champagne satin ribbon and Custom Gifts tag",
    customizableOptions: ["Custom contents", "Box & ribbon shade", "Monogram tag"],
  },
  {
    id: "bespoke-ribbon-keepsake-box",
    categoryId: "custom-gift-boxes",
    name: "Bespoke Studio Presentation Box",
    description:
      "Tailored gift packaging built to hold keepsakes, fragrances, treats, or personal items with editorial finishing.",
    image: "/images/hero-gift-arrangement.jpg",
    imageAlt: "Ivory presentation box wrapped with deep burgundy ribbon",
    customizableOptions: ["Custom sizing", "Studio tag", "Layered tissue lining"],
  },

  // Birthday Gifts
  {
    id: "acrylic-birthday-celebration-box",
    categoryId: "birthday-gifts",
    name: "Crystal Showcase Birthday Box",
    description:
      "Clear acrylic display box crowned with a satin bow, styled for petite celebration cakes, plushies, and warm fairy lights.",
    image: "/images/categories/birthday-gifts.jpg",
    imageAlt: "Clear acrylic birthday box with cake, teddy bear, and fairy lights",
    customizableOptions: ["Birthday card message", "Fairy lights", "Plush companion"],
  },
  {
    id: "birthday-surprise-hamper",
    categoryId: "birthday-gifts",
    name: "Celebration Birthday Hamper",
    description:
      "A joyful birthday arrangement combining sweet treats, a soft keepsake teddy, and a personalized celebration note.",
    image: "/images/categories/gift-hampers.jpg",
    imageAlt: "Birthday celebration hamper with chocolates and teddy bear",
    customizableOptions: ["Age or name tag", "Theme colors", "Custom treats"],
  },

  // Anniversary Gifts
  {
    id: "crimson-rose-hatbox",
    categoryId: "anniversary-gifts",
    name: "Crimson Rose Anniversary Hatbox",
    description:
      "Round keepsake hatbox overflowing with red roses, finished with a deep-burgundy satin bow and anniversary card.",
    image: "/images/categories/anniversary-gifts.jpg",
    imageAlt: "Cream hatbox overflowing with crimson roses and anniversary card",
    customizableOptions: ["Milestone card", "Rose palette", "Hatbox ribbon"],
  },
  {
    id: "romantic-candlelight-ensemble",
    categoryId: "anniversary-gifts",
    name: "Candlelight & Rose Anniversary Set",
    description:
      "An intimate pairing of fresh pink blooms, scented candlelight, and boxed pralines for quiet evenings together.",
    image: "/images/hero-gift-arrangement.jpg",
    imageAlt: "Romantic candle, pink roses, and chocolate box arrangement",
    customizableOptions: ["Heart label candle", "Personal letter", "Ribbon wrap"],
  },

  // Wedding Hampers
  {
    id: "grand-wicker-wedding-hamper",
    categoryId: "wedding-hampers",
    name: "Grand Wicker Wedding Hamper",
    description:
      "Generously proportioned woven wedding basket styled with dried florals, glass jar treats, satin bow, and Best Wishes card.",
    image: "/images/categories/wedding-hampers.jpg",
    imageAlt: "Woven wicker wedding hamper basket with satin bow and Best Wishes card",
    customizableOptions: ["Couple name tag", "Large basket styling", "Ceremony palette"],
  },
  {
    id: "ceremonial-wedding-packaging",
    categoryId: "wedding-hampers",
    name: "Large Wedding Gift Packaging",
    description:
      "Bespoke large-format wedding packaging and family hampers dressed with coordinated ribbons, florals, and blessing tags.",
    image: "/images/categories/custom-gift-boxes.jpg",
    imageAlt: "Large wedding gift packaging with satin ribbon and florals",
    customizableOptions: ["Bulk family sets", "Custom monogram", "Color coordination"],
  },

  // Personalized Gifts
  {
    id: "framed-memory-mug-set",
    categoryId: "personalized-gifts",
    name: "Framed Memory & Custom Mug Set",
    description:
      "A bespoke keepsake pairing a custom-printed ceramic mug with a brushed gold photo frame and mini ribboned boxes.",
    image: "/images/categories/personalized-gifts.jpg",
    imageAlt: "Custom printed ceramic mug and gold photo frame with mini gift boxes",
    customizableOptions: ["Custom photo print", "Name or quote", "Gift box wrap"],
  },
  {
    id: "custom-monogram-keepsake-box",
    categoryId: "personalized-gifts",
    name: "Personalized Keepsake Box",
    description:
      "Custom-labeled gift box curated around personal photographs, favorite quotes, and meaningful keepsake accents.",
    image: "/images/categories/custom-gift-boxes.jpg",
    imageAlt: "Personalized gift box with custom tag and ribbon",
    customizableOptions: ["Custom tag text", "Photo enclosure", "Curated contents"],
  },

  // Special Surprises
  {
    id: "enchanted-fairy-rose-dome",
    categoryId: "special-surprises",
    name: "Enchanted Fairy-Light Rose Dome",
    description:
      "A preserved crimson rose illuminated by warm fairy lights inside a clear glass cloche, paired with a Just for You card.",
    image: "/images/categories/special-surprises.jpg",
    imageAlt: "Illuminated red rose inside a glass bell dome with fairy lights",
    customizableOptions: ["Personal note card", "Warm fairy glow", "Gift presentation"],
  },
  {
    id: "bespoke-studio-surprise",
    categoryId: "special-surprises",
    name: "Custom Studio Surprise Arrangement",
    description:
      "One-of-a-kind gift arrangement crafted from scratch around your story, occasion, and recipient's favorite details.",
    image: "/images/hero-gift-arrangement.jpg",
    imageAlt: "Custom Surprise Gift Studio luxury gift arrangement",
    customizableOptions: ["Tailored theme", "Custom items", "Handwritten note"],
  },
];
