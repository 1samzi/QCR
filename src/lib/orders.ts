import "server-only";
import type Stripe from "stripe";
import { getStripe } from "./stripe";
import { calcTotals } from "./money";
import { FULFILMENT, type FulfilmentMethod } from "./site";

export type OrderItem = {
  productId: string;
  productName: string;
  size: string;
  custom: boolean;
  nameOnBack: string;
  number: string;
  quantity: number;
  unitAmount: number;
  lineSubtotal: number;
};

export type Order = {
  sessionId: string;
  orderNumber: string;
  createdAt: Date;
  paid: boolean;
  customer: { name: string; email: string; phone: string };
  fulfilment: FulfilmentMethod;
  fulfilmentLabel: string;
  items: OrderItem[];
  subtotal: number;
  gst: number;
  pst: number;
  total: number;
};

function toItem(li: Stripe.LineItem): OrderItem {
  const product = li.price?.product;
  const meta = (product && typeof product === "object" && "metadata" in product ? product.metadata : {}) as Record<string, string>;
  const quantity = li.quantity ?? 1;
  return {
    productId: meta.product_id ?? "",
    productName: meta.product_name ?? li.description ?? "Item",
    size: meta.size ?? "",
    custom: meta.custom === "true",
    nameOnBack: meta.name_on_back ?? "",
    number: meta.number ?? "",
    quantity,
    unitAmount: li.price?.unit_amount ?? Math.round(li.amount_subtotal / quantity),
    lineSubtotal: li.amount_subtotal,
  };
}

function toOrder(session: Stripe.Checkout.Session, lineItems: Stripe.LineItem[]): Order {
  const m = session.metadata ?? {};
  const fulfilment = (m.fulfilment in FULFILMENT ? m.fulfilment : "pickup") as FulfilmentMethod;
  const subtotal = session.amount_subtotal ?? lineItems.reduce((s, l) => s + l.amount_subtotal, 0);
  // Prefer the tax amounts Stripe actually recorded; fall back to our own calculation.
  const expected = calcTotals(subtotal);
  let gst = expected.gst;
  let pst = expected.pst;
  const taxes = session.total_details?.breakdown?.taxes;
  if (taxes?.length) {
    const byName = (n: string) =>
      taxes.filter((t) => typeof t.rate === "object" && t.rate.display_name === n).reduce((s, t) => s + t.amount, 0);
    gst = byName("GST");
    pst = byName("PST");
  }
  return {
    sessionId: session.id,
    orderNumber: m.order_number ?? session.client_reference_id ?? session.id.slice(-8),
    createdAt: new Date(session.created * 1000),
    paid: session.payment_status === "paid",
    customer: {
      name: m.customer_name || session.customer_details?.name || "",
      email: session.customer_details?.email ?? session.customer_email ?? "",
      phone: m.customer_phone || session.customer_details?.phone || "",
    },
    fulfilment,
    fulfilmentLabel: FULFILMENT[fulfilment].label,
    items: lineItems.map(toItem),
    subtotal,
    gst,
    pst,
    total: session.amount_total ?? subtotal + gst + pst,
  };
}

async function lineItemsFor(sessionId: string): Promise<Stripe.LineItem[]> {
  const stripe = getStripe();
  const items: Stripe.LineItem[] = [];
  for await (const li of stripe.checkout.sessions.listLineItems(sessionId, { limit: 100, expand: ["data.price.product"] })) {
    items.push(li);
  }
  return items;
}

export async function getOrder(sessionId: string): Promise<Order | null> {
  if (!/^cs_[A-Za-z0-9_]+$/.test(sessionId)) return null;
  const stripe = getStripe();
  try {
    const session = await stripe.checkout.sessions.retrieve(sessionId, { expand: ["total_details.breakdown"] });
    if (!session.metadata?.order_number) return null;
    return toOrder(session, await lineItemsFor(session.id));
  } catch {
    return null;
  }
}

/** All completed shop orders, newest first. */
export async function listOrders(max = 500): Promise<Order[]> {
  const stripe = getStripe();
  const sessions: Stripe.Checkout.Session[] = [];
  for await (const s of stripe.checkout.sessions.list({ status: "complete", limit: 100, expand: ["data.total_details.breakdown"] })) {
    if (s.metadata?.order_number) sessions.push(s);
    if (sessions.length >= max) break;
  }
  return Promise.all(sessions.map(async (s) => toOrder(s, await lineItemsFor(s.id))));
}

export type BatchRow = { product: string; size: string; nameOnBack: string; number: string; quantity: number; orders: string[] };

/** Groups paid order items by product, size, name and number for the manufacturer batch order. */
export function batchRows(orders: Order[]): BatchRow[] {
  const map = new Map<string, BatchRow>();
  for (const o of orders) {
    if (!o.paid) continue;
    for (const it of o.items) {
      const key = [it.productName, it.size, it.nameOnBack, it.number].join("|");
      const row = map.get(key) ?? { product: it.productName, size: it.size, nameOnBack: it.nameOnBack, number: it.number, quantity: 0, orders: [] };
      row.quantity += it.quantity;
      if (!row.orders.includes(o.orderNumber)) row.orders.push(o.orderNumber);
      map.set(key, row);
    }
  }
  const sizeOrder = ["XS", "S", "M", "L", "XL", "XXL"];
  return [...map.values()].sort(
    (a, b) =>
      a.product.localeCompare(b.product) ||
      sizeOrder.indexOf(a.size) - sizeOrder.indexOf(b.size) ||
      a.nameOnBack.localeCompare(b.nameOnBack) ||
      Number(a.number || -1) - Number(b.number || -1),
  );
}
