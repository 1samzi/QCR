// Product catalogue. Edit prices (in CAD cents, before tax), names and images here.
// TODO: replace placeholder images in /public/products with real product photos.

export const SIZES = ["XS", "S", "M", "L", "XL", "XXL"] as const;
export type Size = (typeof SIZES)[number];

export const CATEGORIES = ["Shirts"] as const;
export type Category = (typeof CATEGORIES)[number];

export type Product = {
  id: string;
  slug: string;
  name: string;
  category: Category;
  /** Base price in cents (CAD, before tax). */
  price: number;
  /** Extra cost in cents for name + number on the back. null = not customizable. */
  customPrice: number | null;
  sizes: Size[];
  colour: string;
  /** Colours for the live back-of-shirt preview. */
  preview: { body: string; ink: string };
  images: { src: string; alt: string }[];
  description: string;
  /** Short facts shown as a list on the product page. */
  details: string[];
  featured?: boolean;
};

const POLO_DETAILS = ["65% polyester, 35% cotton", "Loose fit", "Collared"];

export const products: Product[] = [
  {
    id: "vintage-polo-black",
    slug: "vintage-polo-black",
    name: "Godspeed x QCR Vintage Polo - Black",
    category: "Shirts",
    price: 6000,
    customPrice: 1500,
    sizes: [...SIZES],
    colour: "Black",
    preview: { body: "#111111", ink: "#FFFFFF" },
    images: [
      { src: "/products/vintage-polo-black-front.jpg", alt: "Black Godspeed x QCR vintage polo, front (placeholder drawing)" },
      { src: "/products/vintage-polo-black-back.jpg", alt: "Black Godspeed x QCR vintage polo, back (placeholder drawing)" },
    ],
    description:
      "Two Regina names, one shirt. Godspeed and Queen City Roundnet teamed up on a vintage polo with a proper collar and a loose, easy fit that moves when you do. In black, it goes from the net to the night out without missing a point.",
    details: POLO_DETAILS,
    featured: true,
  },
  {
    id: "vintage-polo-white",
    slug: "vintage-polo-white",
    name: "Godspeed x QCR Vintage Polo - White",
    category: "Shirts",
    price: 6000,
    customPrice: 1500,
    sizes: [...SIZES],
    colour: "White",
    preview: { body: "#FFFFFF", ink: "#111111" },
    images: [
      { src: "/products/vintage-polo-white-front.jpg", alt: "White Godspeed x QCR vintage polo, front (placeholder drawing)" },
      { src: "/products/vintage-polo-white-back.jpg", alt: "White Godspeed x QCR vintage polo, back (placeholder drawing)" },
    ],
    description:
      "Old-school court style, made for the park. The Godspeed x QCR vintage polo in crisp white: collared, loose and ready for golden-hour games. Dive for everything. Grass stains are just proof you got there.",
    details: POLO_DETAILS,
    featured: true,
  },
  {
    id: "vintage-polo-grey",
    slug: "vintage-polo-grey",
    name: "Godspeed x QCR Vintage Polo - Grey",
    category: "Shirts",
    price: 6000,
    customPrice: 1500,
    sizes: [...SIZES],
    colour: "Grey",
    preview: { body: "#CFCFCD", ink: "#111111" },
    images: [
      { src: "/products/vintage-polo-grey-front.jpg", alt: "Grey Godspeed x QCR vintage polo, front (placeholder drawing)" },
      { src: "/products/vintage-polo-grey-back.jpg", alt: "Grey Godspeed x QCR vintage polo, back (placeholder drawing)" },
    ],
    description:
      "The quiet flex. The Godspeed x QCR vintage polo in grey, the colour of our club crest, with a clean collar and a loose fit you'll reach for on game day and every day after.",
    details: POLO_DETAILS,
    featured: true,
  },
];

export function getProduct(slugOrId: string): Product | undefined {
  return products.find((p) => p.slug === slugOrId || p.id === slugOrId);
}

/** Garment measurements in inches, from the manufacturer's size chart. Chest is the width laid flat, side to side. */
export const SIZE_GUIDE: { size: Size; chestWidth: number; length: number }[] = [
  { size: "XS", chestWidth: 20, length: 26 },
  { size: "S", chestWidth: 21, length: 27 },
  { size: "M", chestWidth: 22, length: 28 },
  { size: "L", chestWidth: 23, length: 29 },
  { size: "XL", chestWidth: 24, length: 30 },
  { size: "XXL", chestWidth: 25, length: 31 },
];
