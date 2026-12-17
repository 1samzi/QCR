import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { getOrder } from "@/lib/orders";
import { stripeConfigured } from "@/lib/stripe";
import { formatCAD } from "@/lib/money";
import { partner, site } from "@/lib/site";
import { TotalsTable } from "@/components/totals";
import { FinalSaleBadge } from "@/components/ui";
import { ClearCart } from "./clear-cart";

export const metadata: Metadata = {
  title: "Order confirmed",
  description: "Your Queen City Roundnet order confirmation.",
  robots: { index: false, follow: false },
};

export default function ConfirmationPage({ searchParams }: PageProps<"/order/confirmation">) {
  return (
    <div className="container-x max-w-3xl py-10 md:py-14">
      <Suspense fallback={<p>Loading your order...</p>}>
        <OrderDetails searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

async function OrderDetails({ searchParams }: { searchParams: PageProps<"/order/confirmation">["searchParams"] }) {
  const sp = await searchParams;
  const sessionId = typeof sp.session_id === "string" ? sp.session_id : "";
  const order = sessionId && stripeConfigured() ? await getOrder(sessionId) : null;

  if (!order) {
    return (
      <>
        <h1 className="display mb-4 text-5xl">Order not found</h1>
        <p className="mb-6">
          We couldn&apos;t find that order. If you&apos;ve just paid, check your email for a receipt, or{" "}
          <Link href="/contact" className="underline">contact us</Link>.
        </p>
        <Link href="/shop" className="btn btn-primary">Back to the shop</Link>
      </>
    );
  }

  return (
    <>
      {order.paid && <ClearCart />}
      <p className="eyebrow text-steel">{order.paid ? "Payment received" : "Payment pending"}</p>
      <h1 className="display mt-2 text-5xl md:text-6xl">Thanks, {order.customer.name.split(" ")[0]}!</h1>
      <p className="mt-4 text-lg">
        Order number <strong>{order.orderNumber}</strong>. A receipt is on its way to <strong>{order.customer.email}</strong>.
      </p>

      <div className="on-dark mt-8 bg-ink p-6 text-white">
        <p className="eyebrow text-crest">{order.fulfilmentLabel}</p>
        <p className="display mt-2 text-2xl">We&apos;ll email you when your order is ready at Godspeed.</p>
        <p className="mt-2 text-sm text-crest">
          {partner.name}, {partner.address}. {site.leadTimeNote}
        </p>
      </div>

      <section aria-labelledby="items-h" className="mt-10">
        <h2 id="items-h" className="display mb-4 text-3xl">Your order</h2>
        <ul className="divide-y divide-crest border-y-2 border-ink">
          {order.items.map((it, i) => (
            <li key={i} className="flex justify-between gap-4 py-4">
              <div>
                <p className="font-semibold">{it.quantity} x {it.productName}</p>
                <p className="text-sm">Size {it.size}</p>
                {it.custom && (
                  <>
                    <p className="text-sm">Name on back: <strong>{it.nameOnBack}</strong> &middot; Number: <strong>{it.number}</strong></p>
                    <FinalSaleBadge />
                  </>
                )}
              </div>
              <p className="font-semibold">{formatCAD(it.lineSubtotal)}</p>
            </li>
          ))}
        </ul>
        <div className="mt-6 max-w-sm sm:ml-auto">
          <TotalsTable totals={{ subtotal: order.subtotal, gst: order.gst, pst: order.pst, total: order.total }} />
        </div>
        <p className="mt-6 text-xs text-neutral-600">GST registration number: {site.gstNumber}</p>
      </section>

      <div className="mt-10 flex flex-wrap gap-3">
        <Link href="/shop" className="btn btn-primary">Keep shopping</Link>
        <Link href="/policies" className="btn btn-outline">Refund policy</Link>
      </div>
    </>
  );
}
