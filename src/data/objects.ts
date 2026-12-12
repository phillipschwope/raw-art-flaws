/**
 * Objects — the product register.
 *
 * Two chairs, both real, both photographed in `public/media/objects/`.
 *
 * Only facts supplied by the operator are recorded here: variant, price,
 * production mode and production time. Material and dimensions are NOT
 * stated, because they have not been supplied — see the TODO on each object.
 * Do not fill them in from what the photograph appears to show.
 *
 * `commerce` carries the price but is marked unavailable: V1 has no cart, so
 * the price is displayed and the call to action stays "view object". Flipping
 * `available` to true is the only change the UI needs once a checkout exists.
 */

export type ObjectStatus = "made to order" | "in development" | "in production" | "released" | "archived";

export interface ObjectImage {
  /** Path under /public. */
  src?: string;
  /** Intrinsic pixel size, so the box is reserved exactly and never crops. */
  width?: number;
  height?: number;
  alt?: string;
  /** Placeholder seed — also a stable render key. */
  seed: string;
  orientation: "portrait" | "landscape" | "square";
  /** Short technical caption shown beside detail images. */
  caption?: string;
}

/** The commerce layer. Present but deliberately not shoppable in V1. */
export interface ObjectCommerce {
  /** Backend product handle, e.g. a Shopify product handle. */
  handle: string;
  price: { amount: number; currency: string } | null;
  available: boolean;
  edition: { of: number; remaining: number } | null;
}

export interface RafObject {
  /** URL segment: /objects/<slug> */
  slug: string;
  /** Display reference, e.g. "object 001". */
  ref: string;
  /** One word. "chair", "table", "lamp". */
  type: string;
  /** Colourway or version. Rendered as "chair / yellow". */
  variant?: string;
  status: ObjectStatus;
  place: string;
  /** Ordered specification, rendered as a metadata column. */
  spec: { label: string; value: string }[];
  /** Two or three sentences at most. */
  text?: string[];
  hero: ObjectImage;
  /** Further views. Empty until more photography exists. */
  images: ObjectImage[];
  commerce: ObjectCommerce | null;
}

/** Both chairs share these terms. */
const PRODUCTION = [
  { label: "production", value: "made to order" },
  { label: "production time", value: "6–8 weeks" },
];

export const objects: RafObject[] = [
  {
    // TODO: material and dimensions not supplied — do not guess them.
    slug: "object-001",
    ref: "object 001",
    type: "chair",
    variant: "yellow",
    status: "made to order",
    place: "munich",
    spec: PRODUCTION,
    hero: {
      src: "/media/objects/chair-yellow.jpg.JPG",
      width: 4096,
      height: 4096,
      alt: "folding chair with a polished tubular steel frame and a transparent yellow seat and back",
      seed: "o_001_hero",
      orientation: "square",
    },
    images: [],
    commerce: {
      handle: "object-001-chair-yellow",
      price: { amount: 2200, currency: "EUR" },
      available: false,
      edition: null,
    },
  },
  {
    // TODO: material and dimensions not supplied — do not guess them.
    slug: "object-002",
    ref: "object 002",
    type: "chair",
    variant: "blue",
    status: "made to order",
    place: "munich",
    spec: PRODUCTION,
    hero: {
      src: "/media/objects/chair-blue.jpg.PNG",
      width: 1564,
      height: 1538,
      alt: "armchair with a polished tubular steel frame and a transparent blue seat",
      seed: "o_002_hero",
      orientation: "square",
    },
    images: [],
    commerce: {
      handle: "object-002-chair-blue",
      price: { amount: 2200, currency: "EUR" },
      available: false,
      edition: null,
    },
  },
];

const bySlug = new Map(objects.map((o) => [o.slug, o]));

export function getObject(slug: string): RafObject | undefined {
  return bySlug.get(slug);
}

/**
 * The object given the large plate on the homepage (screen 09).
 * Deliberately the second chair: the first already leads the objects section
 * further up, so this way each piece gets one large moment on the page.
 */
export const featuredObjectSlug = "object-002";

export function getFeaturedObject(): RafObject {
  const object = bySlug.get(featuredObjectSlug);
  if (!object) throw new Error(`objects: unknown slug "${featuredObjectSlug}"`);
  return object;
}

/** "chair / yellow" — the line used wherever an object is named. */
export function objectLine(object: RafObject): string {
  return object.variant ? `${object.type} / ${object.variant}` : object.type;
}

/* --- commerce seam -------------------------------------------------------
   The only place the rest of the app asks about buying. ----------------- */

export function isPurchasable(object: RafObject): boolean {
  return object.commerce?.available === true && object.commerce.price !== null;
}

/** Formats as "2.200 EUR" — no cents, currency spelled as a code. */
export function formatPrice(object: RafObject): string | null {
  const price = object.commerce?.price;
  if (!price) return null;
  const amount = new Intl.NumberFormat("de-DE", { maximumFractionDigits: 0 }).format(price.amount);
  return `${amount} ${price.currency}`;
}
