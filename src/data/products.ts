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
  featured?: boolean;
};

export const products: Product[] = [
  {
    id: "club-shirt-black",
    slug: "club-shirt-black",
    name: "Club Shirt - Black",
    category: "Shirts",
    price: 6000,
    customPrice: 1500,
    sizes: [...SIZES],
    colour: "Black",
    preview: { body: "#111111", ink: "#FFFFFF" },
    images: [
      { src: "/products/club-shirt-black-front.jpg", alt: "Black Queen City Roundnet club shirt, front" },
      { src: "/products/club-shirt-black-back.jpg", alt: "Black Queen City Roundnet club shirt, back" },
    ],
    description:
      "The official Queen City Roundnet playing shirt. Lightweight, breathable and built for long pickup sessions at Kiwanis Park. TODO: add fabric and fit details.",
    featured: true,
  },
  {
    id: "club-shirt-white",
    slug: "club-shirt-white",
    name: "Club Shirt - White",
    category: "Shirts",
    price: 6000,
    customPrice: 1500,
    sizes: [...SIZES],
    colour: "White",
    preview: { body: "#FFFFFF", ink: "#111111" },
    images: [
      { src: "/products/club-shirt-white-front.jpg", alt: "White Queen City Roundnet club shirt, front" },
      { src: "/products/club-shirt-white-back.jpg", alt: "White Queen City Roundnet club shirt, back" },
    ],
    description:
      "The away version of the club shirt. Same cut and fabric, clean white with black club detailing. TODO: add fabric and fit details.",
    featured: true,
  },
  {
    id: "club-shirt-grey",
    slug: "club-shirt-grey",
    name: "Club Shirt - Crest Grey",
    category: "Shirts",
    price: 6000,
    customPrice: 1500,
    sizes: [...SIZES],
    colour: "Grey",
    preview: { body: "#CFCFCD", ink: "#111111" },
    images: [
      { src: "/products/club-shirt-grey-front.jpg", alt: "Crest grey Queen City Roundnet club shirt, front" },
      { src: "/products/club-shirt-grey-back.jpg", alt: "Crest grey Queen City Roundnet club shirt, back" },
    ],
    description:
      "Crest grey club shirt, taken straight from the colours of the club badge. TODO: add fabric and fit details.",
    featured: true,
  },
];

export function getProduct(slugOrId: string): Product | undefined {
  return products.find((p) => p.slug === slugOrId || p.id === slugOrId);
}

export const SIZE_GUIDE: { size: Size; chest: string; length: string }[] = [
  // TODO: confirm measurements with the manufacturer.
  { size: "XS", chest: "86-91 cm (34-36 in)", length: "66 cm (26 in)" },
  { size: "S", chest: "91-97 cm (36-38 in)", length: "69 cm (27 in)" },
  { size: "M", chest: "97-102 cm (38-40 in)", length: "71 cm (28 in)" },
  { size: "L", chest: "102-107 cm (40-42 in)", length: "74 cm (29 in)" },
  { size: "XL", chest: "107-117 cm (42-46 in)", length: "76 cm (30 in)" },
  { size: "XXL", chest: "117-127 cm (46-50 in)", length: "79 cm (31 in)" },
];
