import { randomBytes } from "node:crypto";
import type Stripe from "stripe";
import { getProduct } from "@/data/products";
import { unitPrice, validateItem, type CartItem } from "@/lib/cart";
import { getStripe, getTaxRateIds, stripeConfigured } from "@/lib/stripe";
import { FULFILMENT, site } from "@/lib/site";

type Body = {
  items?: CartItem[];
  fulfilment?: string;
  customer?: { name?: string; email?: string; phone?: string };
};

const bad = (error: string, status = 400) => Response.json({ error }, { status });

export async function POST(request: Request) {
  if (!stripeConfigured()) {
    return bad("Payments aren't set up yet (missing Stripe keys). Please try again later.", 503);
  }

  let body: Body;
  try {
    body = (await request.json()) as Body;
  } catch {
    return bad("Invalid request.");
  }

  const items = Array.isArray(body.items) ? body.items.slice(0, 50) : [];
  if (items.length === 0) return bad("Your cart is empty.");
  for (const item of items) {
    const problem = validateItem(item);
    if (problem) return bad(problem);
  }

  const fulfilment = body.fulfilment;
  if (!fulfilment || !(fulfilment in FULFILMENT)) return bad("Please choose a pickup option.");

  const name = (body.customer?.name ?? "").trim().slice(0, 80);
  const email = (body.customer?.email ?? "").trim().slice(0, 120);
  const phone = (body.customer?.phone ?? "").trim().slice(0, 25);
  if (!name) return bad("Please enter your name.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return bad("Please enter a valid email.");
  if (phone.replace(/\D/g, "").length < 7) return bad("Please enter a valid phone number.");

  const stripe = getStripe();
  const tax = await getTaxRateIds();
  const orderNumber = `QCR-${randomBytes(4).toString("hex").toUpperCase()}`;

  const line_items: Stripe.Checkout.SessionCreateParams.LineItem[] = items.map((item) => {
    const product = getProduct(item.productId)!;
    const details = [`Size ${item.size}`];
    if (item.custom) details.push(`Name: ${item.name}`, `Number: ${item.number}`, "Final sale");
    return {
      quantity: item.quantity,
      tax_rates: [tax.gst, tax.pst],
      price_data: {
        currency: "cad",
        unit_amount: unitPrice(item), // always from our product data, never from the client
        tax_behavior: "exclusive",
        product_data: {
          name: item.custom ? `${product.name} (custom)` : product.name,
          description: details.join(" | "),
          images: [new URL(product.images[0].src, site.url).toString()].filter((u) => u.startsWith("https://")),
          metadata: {
            product_id: product.id,
            product_name: product.name,
            size: item.size,
            custom: String(item.custom),
            name_on_back: item.custom ? item.name! : "",
            number: item.custom ? String(item.number) : "",
          },
        },
      },
    };
  });

  const origin = request.headers.get("origin") || site.url;
  const metadata = {
    order_number: orderNumber,
    customer_name: name,
    customer_phone: phone,
    fulfilment,
    has_custom: String(items.some((i) => i.custom)),
  };

  try {
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items,
      customer_email: email,
      client_reference_id: orderNumber,
      metadata,
      payment_intent_data: { metadata, description: `${site.name} order ${orderNumber}` },
      locale: "en",
      success_url: `${origin}/order/confirmation?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/checkout`,
    });
    if (!session.url) return bad("Couldn't start checkout. Please try again.", 502);
    return Response.json({ url: session.url });
  } catch (err) {
    console.error("[checkout] Stripe error", err);
    return bad("Couldn't start checkout. Please try again.", 502);
  }
}
