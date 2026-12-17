import { getProduct, SIZES, type Size } from "@/data/products";

export type CartItem = {
  productId: string;
  size: Size;
  quantity: number;
  custom: boolean;
  /** Name on back (uppercase), only when custom. */
  name?: string;
  /** Number on back (0-99), only when custom. */
  number?: number;
};

export const NAME_MAX = 12;
export const NAME_PATTERN = /^[A-Z ]+$/;
export const MAX_QTY = 20;

export function lineKey(item: Pick<CartItem, "productId" | "size" | "custom" | "name" | "number">): string {
  return [item.productId, item.size, item.custom ? "c" : "p", item.name ?? "", item.number ?? ""].join("|");
}

/** Unit price in cents, always derived from the product data (never trust the client). */
export function unitPrice(item: Pick<CartItem, "productId" | "custom">): number {
  const p = getProduct(item.productId);
  if (!p) return 0;
  return p.price + (item.custom && p.customPrice ? p.customPrice : 0);
}

export function normaliseName(raw: string): string {
  return raw.toUpperCase().replace(/[^A-Z ]/g, "").slice(0, NAME_MAX);
}

/** Validates one item. Returns an error message or null. */
export function validateItem(item: CartItem): string | null {
  const p = getProduct(item.productId);
  if (!p) return "Unknown product.";
  if (!SIZES.includes(item.size) || !p.sizes.includes(item.size)) return "Please choose a size.";
  if (!Number.isInteger(item.quantity) || item.quantity < 1 || item.quantity > MAX_QTY)
    return `Quantity must be between 1 and ${MAX_QTY}.`;
  if (item.custom) {
    if (p.customPrice == null) return "This product can't be customized.";
    const name = (item.name ?? "").trim();
    if (!name) return "Enter a name for the back.";
    if (name.length > NAME_MAX) return `Name must be ${NAME_MAX} characters or fewer.`;
    if (!NAME_PATTERN.test(name)) return "Name can only contain letters and spaces.";
    if (!Number.isInteger(item.number) || item.number! < 0 || item.number! > 99)
      return "Number must be between 0 and 99.";
  }
  return null;
}

export function subtotalOf(items: CartItem[]): number {
  return items.reduce((sum, i) => sum + unitPrice(i) * i.quantity, 0);
}
