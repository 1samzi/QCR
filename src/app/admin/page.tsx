import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import { adminConfigured, isAdmin } from "@/lib/admin-auth";
import { batchRows, listOrders, type Order } from "@/lib/orders";
import { stripeConfigured } from "@/lib/stripe";
import { formatCAD } from "@/lib/money";
import { FinalSaleBadge } from "@/components/ui";
import { LoginForm } from "./login-form";
import { logout } from "./actions";

export const metadata: Metadata = { title: "Admin", robots: { index: false, follow: false } };

export default function AdminPage() {
  return (
    <div className="container-x py-10">
      <h1 className="display mb-8 text-5xl">Orders admin</h1>
      <Suspense fallback={<p>Loading...</p>}>
        <AdminContent />
      </Suspense>
    </div>
  );
}

async function AdminContent() {
  await connection(); // always render per request: auth and orders are live data
  if (!adminConfigured()) {
    return <p className="border-l-4 border-ink bg-mist px-4 py-3">Set ADMIN_PASSWORD in your environment to enable the admin page.</p>;
  }
  if (!(await isAdmin())) return <LoginForm />;
  if (!stripeConfigured()) {
    return <p className="border-l-4 border-ink bg-mist px-4 py-3">Set STRIPE_SECRET_KEY to load orders from Stripe.</p>;
  }

  let orders: Order[];
  try {
    orders = await listOrders();
  } catch (err) {
    console.error("[admin] could not load orders", err);
    return <p className="border-l-4 border-ink bg-mist px-4 py-3">Couldn&apos;t load orders from Stripe. Check your keys and try again.</p>;
  }
  const batch = batchRows(orders);
  const paid = orders.filter((o) => o.paid);
  const revenue = paid.reduce((s, o) => s + o.total, 0);

  return (
    <div className="space-y-12">
      <div className="flex flex-wrap items-center gap-3">
        <a href="/admin/export?type=batch" className="btn btn-primary">Export batch CSV</a>
        <a href="/admin/export?type=orders" className="btn btn-outline">Export orders CSV</a>
        <form action={logout} className="ml-auto">
          <button type="submit" className="btn btn-outline">Sign out</button>
        </form>
      </div>

      <dl className="grid gap-4 sm:grid-cols-3">
        {[
          ["Paid orders", String(paid.length)],
          ["Shirts", String(batch.reduce((s, r) => s + r.quantity, 0))],
          ["Revenue (incl. tax)", formatCAD(revenue)],
        ].map(([k, v]) => (
          <div key={k} className="border-2 border-ink p-4">
            <dt className="eyebrow text-steel">{k}</dt>
            <dd className="display mt-1 text-4xl">{v}</dd>
          </div>
        ))}
      </dl>

      <section>
        <h2 className="display mb-4 text-3xl">Batch for manufacturer</h2>
        <p className="mb-3 text-sm text-neutral-600">Paid orders, grouped by product, size, name and number.</p>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead>
              <tr className="bg-ink text-white">
                {["Product", "Size", "Name on back", "Number", "Qty", "Orders"].map((h) => (
                  <th key={h} scope="col" className="p-2">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {batch.map((r) => (
                <tr key={[r.product, r.size, r.nameOnBack, r.number].join("|")} className="border-b border-crest">
                  <td className="p-2">{r.product}</td>
                  <td className="p-2">{r.size}</td>
                  <td className="p-2 font-semibold">{r.nameOnBack || "-"}</td>
                  <td className="p-2 font-semibold">{r.number || "-"}</td>
                  <td className="p-2">{r.quantity}</td>
                  <td className="p-2 text-xs">{r.orders.join(", ")}</td>
                </tr>
              ))}
              {batch.length === 0 && (
                <tr><td colSpan={6} className="p-4 text-center">No paid orders yet.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h2 className="display mb-4 text-3xl">All orders</h2>
        <ul className="space-y-4">
          {orders.map((o) => (
            <li key={o.sessionId} className="border-2 border-ink p-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="display text-2xl">{o.orderNumber}</p>
                <p className="text-sm">
                  {o.createdAt.toLocaleString("en-CA", { timeZone: "America/Regina" })} &middot;{" "}
                  <strong>{o.paid ? "Paid" : "Unpaid"}</strong> &middot; {o.fulfilmentLabel}
                </p>
              </div>
              <p className="mt-1 text-sm">
                {o.customer.name} &middot; <a className="underline" href={`mailto:${o.customer.email}`}>{o.customer.email}</a> &middot;{" "}
                <a className="underline" href={`tel:${o.customer.phone}`}>{o.customer.phone}</a>
              </p>
              <ul className="mt-3 space-y-1 text-sm">
                {o.items.map((it, i) => (
                  <li key={i}>
                    {it.quantity} x {it.productName}, {it.size}
                    {it.custom && (
                      <>
                        {" "}| <strong>{it.nameOnBack} #{it.number}</strong> <FinalSaleBadge />
                      </>
                    )}
                  </li>
                ))}
              </ul>
              <p className="mt-2 text-sm">
                Subtotal {formatCAD(o.subtotal)} &middot; GST {formatCAD(o.gst)} &middot; PST {formatCAD(o.pst)} &middot;{" "}
                <strong>Total {formatCAD(o.total)}</strong>
              </p>
            </li>
          ))}
          {orders.length === 0 && <li>No orders yet.</li>}
        </ul>
      </section>
    </div>
  );
}
