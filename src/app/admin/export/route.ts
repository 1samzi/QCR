import { isAdmin } from "@/lib/admin-auth";
import { batchRows, listOrders } from "@/lib/orders";
import { stripeConfigured } from "@/lib/stripe";

const cell = (v: string | number) => {
  const s = String(v);
  // Quote everything and neutralise spreadsheet formula injection.
  const safe = /^[=+\-@\t\r]/.test(s) ? `'${s}` : s;
  return `"${safe.replace(/"/g, '""')}"`;
};
const toCsv = (rows: (string | number)[][]) => rows.map((r) => r.map(cell).join(",")).join("\r\n") + "\r\n";

export async function GET(request: Request) {
  if (!(await isAdmin())) return new Response("Unauthorized", { status: 401 });
  if (!stripeConfigured()) return new Response("Stripe not configured", { status: 503 });

  const type = new URL(request.url).searchParams.get("type") === "orders" ? "orders" : "batch";
  const orders = await listOrders();
  const date = new Date().toISOString().slice(0, 10);

  let csv: string;
  if (type === "batch") {
    csv = toCsv([
      ["Product", "Size", "Name on back", "Number", "Quantity", "Order numbers"],
      ...batchRows(orders).map((r) => [r.product, r.size, r.nameOnBack, r.number, r.quantity, r.orders.join(" ")]),
    ]);
  } else {
    csv = toCsv([
      ["Order", "Date", "Paid", "Customer", "Email", "Phone", "Fulfilment", "Product", "Size", "Name on back", "Number", "Custom", "Qty", "Line subtotal", "Order subtotal", "GST", "PST", "Total"],
      ...orders.flatMap((o) =>
        o.items.map((it) => [
          o.orderNumber,
          o.createdAt.toISOString(),
          o.paid ? "yes" : "no",
          o.customer.name,
          o.customer.email,
          o.customer.phone,
          o.fulfilmentLabel,
          it.productName,
          it.size,
          it.nameOnBack,
          it.number,
          it.custom ? "yes" : "no",
          it.quantity,
          (it.lineSubtotal / 100).toFixed(2),
          (o.subtotal / 100).toFixed(2),
          (o.gst / 100).toFixed(2),
          (o.pst / 100).toFixed(2),
          (o.total / 100).toFixed(2),
        ]),
      ),
    ]);
  }

  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="qcr-${type}-${date}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
