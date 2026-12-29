export type AbayaCategory = "All" | "Open Abayas" | "Bisht" | "Kimono";

/**
 * Single place to update your WhatsApp business number.
 * International format without '+' or spaces (e.g. "923001234567").
 */
export const WHATSAPP_NUMBER = "923000000000";
export const WHATSAPP_DISPLAY = "+92 300 000 0000";
export const INSTAGRAM_HANDLE = "@pardaandpearls";
export const BRAND_EMAIL = "hello@pardaandpearls.pk";

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function formatPKR(pricePKR: number): string {
  return `Rs. ${Math.round(pricePKR).toLocaleString("en-US")}`;
}

export interface AbayaProduct {
  id: string;
  slug: string;
  code: string;
  name: string;
  shortFabric: string;
  subtitle: string;
  category: Exclude<AbayaCategory, "All">;
  pricePKR: number;
  image: string;
  hoverImage: string;
  colorName: string;
  colorHex: string;
  fabric: string;
  includesShayla: boolean;
  includesInnerSlip: boolean;
  description: string;
  highlights: string[];
  care: string;
  /** Temporary lookbook imagery pending final studio product photos */
  isPlaceholderPhoto?: boolean;
}

export interface LookbookFrame {
  index: string;
  title: string;
  fabric: string;
  image: string;
  productSlug: string;
}

export interface GuideArticle {
  slug: string;
  title: string;
  excerpt: string;
  image: string;
  body: string[];
}

export const PRODUCTS: AbayaProduct[] = [
  {
    id: "pp-01",
    slug: "marjan-open-abaya",
    code: "PP-01",
    name: "Marjan",
    shortFabric: "Maroon Silk-Crepe",
    subtitle: "Open abaya with pearl cuff buttons & ivory inner slip",
    category: "Open Abayas",
    pricePKR: 28500,
    image: "/images/abaya-oxblood.jpg",
    hoverImage: "/images/craft-pearls.jpg",
    colorName: "Deep Maroon",
    colorHex: "#3D0814",
    fabric: "Silk-Crepe",
    includesShayla: true,
    includesInnerSlip: true,
    isPlaceholderPhoto: true,
    description:
      "A deep maroon open abaya with a clean, straight fall over a soft ivory inner slip. Small pearls along the cuffs keep the look neat and graceful without overdoing it.",
    highlights: [
      "Soft, breathable silk-crepe that does not cling",
      "Hand-sewn pearl buttons on both cuffs",
      "Comes with matching maroon hijab and ivory inner slip",
      "Neatly finished stitching inside and out",
    ],
    care: "Dry clean recommended. Steam gently on low heat from the inside.",
  },
  {
    id: "pp-02",
    slug: "noor-ivory-bisht",
    code: "PP-02",
    name: "Noor",
    shortFabric: "Ivory Silk-Crepe",
    subtitle: "Flowing lined bisht with soft gold cuff stitching",
    category: "Bisht",
    pricePKR: 32000,
    image: "/images/abaya-ivory.jpg",
    hoverImage: "/images/craft-fabric.jpg",
    colorName: "Ivory",
    colorHex: "#EDE5D8",
    fabric: "Matte Silk-Crepe",
    includesShayla: true,
    includesInnerSlip: true,
    isPlaceholderPhoto: true,
    description:
      "Soft ivory silk-crepe with a full lining so you never have to worry about coverage. The wide bisht cut moves easily and carries delicate gold threadwork at the wrists.",
    highlights: [
      "Double-lined for complete coverage",
      "Relaxed wide bisht shape with smooth drape",
      "Subtle champagne gold thread along sleeve borders",
      "Matching ivory hijab included",
    ],
    care: "Dry clean only. Store hung inside a cotton garment bag.",
  },
  {
    id: "pp-03",
    slug: "layl-black-nida",
    code: "PP-03",
    name: "Layl",
    shortFabric: "Black Korean Nida",
    subtitle: "Double-layer matte Nida with pearl cuff trim",
    category: "Open Abayas",
    pricePKR: 26500,
    image: "/images/abaya-noir.jpg",
    hoverImage: "/images/campaign-noir.jpg",
    colorName: "Classic Black",
    colorHex: "#151213",
    fabric: "Korean Nida",
    includesShayla: true,
    includesInnerSlip: false,
    isPlaceholderPhoto: true,
    description:
      "Two light layers of matte Korean Nida give this black abaya a rich look with zero cheap shine. A neat row of small pearls at each cuff finishes it cleanly.",
    highlights: [
      "Cool, lightweight matte Korean Nida",
      "Double-layered hem flows smoothly when walking",
      "Hand-stitched ivory pearls along both sleeves",
      "Matching black chiffon hijab included",
    ],
    care: "Cold hand wash or dry clean. Hang to dry out of direct sunlight.",
  },
  {
    id: "pp-04",
    slug: "sahar-organza-set",
    code: "PP-04",
    name: "Sahar",
    shortFabric: "Champagne Organza",
    subtitle: "Two-piece organza open coat with solid inner dress",
    category: "Open Abayas",
    pricePKR: 34500,
    image: "/images/abaya-champagne.jpg",
    hoverImage: "/images/craft-fabric.jpg",
    colorName: "Champagne",
    colorHex: "#B8A693",
    fabric: "Silk-Organza & Crepe",
    includesShayla: true,
    includesInnerSlip: true,
    isPlaceholderPhoto: true,
    description:
      "Light champagne organza layered over a solid sand-coloured inner dress. Easy to wear together as a complete set or style the inner piece on its own.",
    highlights: [
      "Includes solid opaque crepe inner dress",
      "Clean hand-rolled hems for a neat finish",
      "Breathable, airy outer layer with wide sleeves",
      "Matching champagne hijab included",
    ],
    care: "Dry clean only. Light vertical steam; avoid direct iron contact.",
  },
  {
    id: "pp-05",
    slug: "qamar-espresso-kimono",
    code: "PP-05",
    name: "Qamar",
    shortFabric: "Espresso Matte Crepe",
    subtitle: "Clean kimono cut with pockets & pearl wrist button",
    category: "Kimono",
    pricePKR: 24500,
    image: "/images/abaya-espresso.jpg",
    hoverImage: "/images/craft-fabric.jpg",
    colorName: "Dark Espresso",
    colorHex: "#362722",
    fabric: "Heavy Matte Crepe",
    includesShayla: true,
    includesInnerSlip: false,
    isPlaceholderPhoto: true,
    description:
      "Made to stay neat from morning to night. Thick matte crepe holds its shape, resists wrinkles, and includes hidden side pockets with a pearl clasp on each sleeve.",
    highlights: [
      "Wrinkle-resistant opaque matte crepe",
      "Hidden side pockets on both sides",
      "Structured kimono sleeves with single pearl button",
      "Matching espresso hijab included",
    ],
    care: "Dry clean or gentle cold wash. Hang on a padded hanger.",
  },
  {
    id: "pp-06",
    slug: "mah-e-gul-plum",
    code: "PP-06",
    name: "Mah-e-Gul",
    shortFabric: "Plum Silk-Crepe",
    subtitle: "Velvet-trim abaya with hand-sewn pearl bell cuffs",
    category: "Open Abayas",
    pricePKR: 38500,
    image: "/images/abaya-plum.jpg",
    hoverImage: "/images/craft-pearls.jpg",
    colorName: "Wine Plum",
    colorHex: "#4D1B2A",
    fabric: "Silk-Crepe & Velvet Trim",
    includesShayla: true,
    includesInnerSlip: true,
    isPlaceholderPhoto: true,
    description:
      "Deep plum silk-crepe framed with soft velvet down the front and scattered hand-sewn pearls across wide cuffs. Refined, warm, and comfortable to wear for long hours.",
    highlights: [
      "Soft velvet strips tailored along the front",
      "Hand-sewn ivory pearls on wide bell cuffs",
      "Matching inner slip and hijab included",
      "Full coverage with smooth fluid drape",
    ],
    care: "Dry clean only. Do not press directly on velvet or pearls.",
  },
];

export const LOOKBOOK_FRAMES: LookbookFrame[] = [
  { index: "01", title: "Marjan", fabric: "Maroon Silk-Crepe", image: "/images/abaya-oxblood.jpg", productSlug: "marjan-open-abaya" },
  { index: "02", title: "Noor", fabric: "Ivory Silk-Crepe", image: "/images/abaya-ivory.jpg", productSlug: "noor-ivory-bisht" },
  { index: "03", title: "Layl", fabric: "Black Korean Nida", image: "/images/abaya-noir.jpg", productSlug: "layl-black-nida" },
  { index: "04", title: "Sahar", fabric: "Champagne Organza", image: "/images/abaya-champagne.jpg", productSlug: "sahar-organza-set" },
  { index: "05", title: "Qamar", fabric: "Espresso Matte Crepe", image: "/images/abaya-espresso.jpg", productSlug: "qamar-espresso-kimono" },
  { index: "06", title: "Mah-e-Gul", fabric: "Plum Velvet Trim", image: "/images/abaya-plum.jpg", productSlug: "mah-e-gul-plum" },
];

export const FABRIC_NOTES = [
  {
    id: "silk-crepe",
    name: "Silk-Crepe",
    feel: "Smooth matte finish with a soft, straight fall",
    detail:
      "Breathable, opaque, and comfortable in Pakistan's weather. It stays neat without heavy shine or clinging.",
  },
  {
    id: "korean-nida",
    name: "Korean Nida",
    feel: "Cool, airy, and soft against the skin",
    detail:
      "A calm matte weave that moves lightly as you walk and holds deep black and maroon tones cleanly.",
  },
  {
    id: "silk-organza",
    name: "Silk-Organza",
    feel: "Light layered sheer paired with a solid slip",
    detail:
      "Worn strictly over full-coverage crepe slips so you get graceful movement while staying completely covered.",
  },
];

export const GUIDE_ARTICLES: GuideArticle[] = [
  {
    slug: "pearl-stitching-and-care",
    title: "How We Keep Pearls Secure",
    excerpt: "Hand-sewn stitching lasts much longer than glued beads — and won't snag your hijab.",
    image: "/images/craft-pearls.jpg",
    body: [
      "Glued beads catch on chiffon scarves and fall off after a few wears. Every pearl on our cuffs is stitched by hand with strong thread so it stays firmly in place.",
      "To keep your abaya looking fresh, avoid rubbing perfume directly onto pearls and steam lightly from the reverse side.",
    ],
  },
  {
    slug: "nida-vs-silk-crepe",
    title: "Nida or Silk-Crepe: Which Suits You?",
    excerpt: "A quick comparison of weight, breathability, and fall so picking feels easy.",
    image: "/images/craft-fabric.jpg",
    body: [
      "Korean Nida feels lighter and cooler, which makes it an effortless pick if you prefer minimal weight and fluid movement.",
      "Silk-crepe has slightly more weight and holds a clean straight line from shoulder to hem, giving a polished tailored finish.",
    ],
  },
  {
    slug: "styling-maroon-and-ivory",
    title: "Easy Ways to Pair Maroon & Ivory",
    excerpt: "Two timeless shades that work across your whole wardrobe with very little effort.",
    image: "/images/hero-editorial.jpg",
    body: [
      "Ivory and deep maroon pair naturally together. A solid ivory slip looks calm and clean beneath a maroon open abaya, or wears neatly on its own under a soft shawl.",
      "Keeping your colours refined makes getting ready simple and timeless every time.",
    ],
  },
];
