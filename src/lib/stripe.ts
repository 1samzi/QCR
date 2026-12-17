import "server-only";
import Stripe from "stripe";

let client: Stripe | null = null;

export function stripeConfigured(): boolean {
  return Boolean(process.env.STRIPE_SECRET_KEY);
}

export function getStripe(): Stripe {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) throw new Error("STRIPE_SECRET_KEY is not set. Add it to .env.local (see .env.example).");
  if (!client) client = new Stripe(key, { appInfo: { name: "queen-city-roundnet" } });
  return client;
}

let taxRateIds: { gst: string; pst: string } | null = null;

/**
 * Fixed, exclusive Stripe tax-rate objects for Saskatchewan: GST 5% and PST 6%.
 * Uses STRIPE_TAX_RATE_GST / STRIPE_TAX_RATE_PST if set; otherwise finds (or creates once) matching active rates.
 */
export async function getTaxRateIds(): Promise<{ gst: string; pst: string }> {
  if (taxRateIds) return taxRateIds;
  const envGst = process.env.STRIPE_TAX_RATE_GST;
  const envPst = process.env.STRIPE_TAX_RATE_PST;
  if (envGst && envPst) return (taxRateIds = { gst: envGst, pst: envPst });

  const stripe = getStripe();
  const existing = await stripe.taxRates.list({ active: true, inclusive: false, limit: 100 });
  const find = (name: string, pct: number) =>
    existing.data.find((r) => r.display_name === name && r.percentage === pct && r.country === "CA" && r.metadata?.qcr === "true");

  const gst =
    find("GST", 5) ??
    (await stripe.taxRates.create({
      display_name: "GST",
      description: "Canada GST 5%",
      percentage: 5,
      inclusive: false,
      country: "CA",
      state: "SK",
      jurisdiction: "CA",
      tax_type: "gst",
      metadata: { qcr: "true" },
    }));
  const pst =
    find("PST", 6) ??
    (await stripe.taxRates.create({
      display_name: "PST",
      description: "Saskatchewan PST 6%",
      percentage: 6,
      inclusive: false,
      country: "CA",
      state: "SK",
      jurisdiction: "SK",
      tax_type: "pst",
      metadata: { qcr: "true" },
    }));
  return (taxRateIds = { gst: gst.id, pst: pst.id });
}
