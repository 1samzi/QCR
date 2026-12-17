// Saskatchewan taxes: GST 5% + PST 6%, each calculated on the pre-tax subtotal and rounded to the cent.
export const GST_RATE = 0.05;
export const PST_RATE = 0.06;

export type Totals = { subtotal: number; gst: number; pst: number; total: number };

/** All amounts in cents. */
export function calcTotals(subtotal: number): Totals {
  const gst = Math.round(subtotal * GST_RATE);
  const pst = Math.round(subtotal * PST_RATE);
  return { subtotal, gst, pst, total: subtotal + gst + pst };
}

const fmt = new Intl.NumberFormat("en-CA", { style: "currency", currency: "CAD" });
export function formatCAD(cents: number): string {
  return fmt.format(cents / 100);
}
