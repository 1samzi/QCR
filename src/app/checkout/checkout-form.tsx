"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { useCart, useHydrated } from "@/components/cart-store";
import { RefundPolicyList } from "@/components/refund-policy";
import { TotalsTable } from "@/components/totals";
import { FinalSaleBadge } from "@/components/ui";
import { getProduct } from "@/data/products";
import { lineKey, subtotalOf, unitPrice } from "@/lib/cart";
import { formatCAD } from "@/lib/money";
import { FULFILMENT, partner, site, type FulfilmentMethod } from "@/lib/site";

export function CheckoutForm() {
  const items = useCart();
  const hydrated = useHydrated();
  const [fulfilment, setFulfilment] = useState<FulfilmentMethod | "">("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  if (!hydrated) return <p className="text-neutral-600">Loading your cart...</p>;
  if (items.length === 0) {
    return (
      <div className="border-2 border-dashed border-crest p-10 text-center">
        <p className="mb-6 text-lg">Your cart is empty.</p>
        <Link href="/shop" className="btn btn-primary">
          Shop the kit
        </Link>
      </div>
    );
  }

  const hasCustom = items.some((i) => i.custom);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) return;
    if (!fulfilment) return setError("Please choose a pickup option.");
    const data = new FormData(form);
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items,
          fulfilment,
          customer: {
            name: String(data.get("name") ?? ""),
            email: String(data.get("email") ?? ""),
            phone: String(data.get("phone") ?? ""),
          },
        }),
      });
      const json = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !json.url) throw new Error(json.error || "Something went wrong. Please try again.");
      window.location.href = json.url;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-10 lg:grid-cols-[1fr_400px]">
      <div className="space-y-10">
        <section aria-labelledby="contact-h">
          <h2 id="contact-h" className="display mb-4 text-3xl">
            1. Your details
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label htmlFor="co-name" className="label">Full name *</label>
              <input id="co-name" name="name" className="field" required autoComplete="name" maxLength={80} />
            </div>
            <div>
              <label htmlFor="co-email" className="label">Email *</label>
              <input id="co-email" name="email" type="email" className="field" required autoComplete="email" maxLength={120} />
            </div>
            <div>
              <label htmlFor="co-phone" className="label">Phone *</label>
              <input id="co-phone" name="phone" type="tel" className="field" required autoComplete="tel" minLength={7} maxLength={25} />
            </div>
          </div>
        </section>

        <section aria-labelledby="fulfil-h">
          <h2 id="fulfil-h" className="display mb-4 text-3xl">
            2. Pickup at Godspeed
          </h2>
          <fieldset>
            <legend className="mb-3 text-sm">
              Choose one (required). No shipping to home addresses yet. {partner.name}: {partner.address}
            </legend>
            <div className="grid gap-3 sm:grid-cols-2">
              {(Object.keys(FULFILMENT) as FulfilmentMethod[]).map((key) => (
                <label key={key} className="relative block cursor-pointer">
                  <input
                    type="radio"
                    name="fulfilment"
                    value={key}
                    required
                    checked={fulfilment === key}
                    onChange={() => setFulfilment(key)}
                    className="peer sr-only"
                  />
                  <span className="block h-full border-2 border-crest p-4 peer-checked:border-ink peer-checked:bg-ink peer-checked:text-white peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink hover:border-ink">
                    <span className="display block text-xl">{FULFILMENT[key].label}</span>
                    <span className="mt-1 block text-sm opacity-80">{FULFILMENT[key].description}</span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
        </section>

        <section aria-labelledby="refund-h" className="border-2 border-ink p-5">
          <h2 id="refund-h" className="display mb-3 text-2xl">
            Refund policy
          </h2>
          <RefundPolicyList compact />
          {hasCustom && (
            <label className="mt-4 flex cursor-pointer items-start gap-3 font-semibold">
              <input type="checkbox" required className="mt-0.5 h-6 w-6 shrink-0 accent-ink" />
              <span>I understand the custom shirts in my order are final sale and can&apos;t be refunded.</span>
            </label>
          )}
        </section>
      </div>

      <aside aria-label="Order summary" className="h-fit border-2 border-ink p-6 lg:sticky lg:top-28">
        <h2 className="display mb-4 text-2xl">Your order</h2>
        <ul className="mb-5 divide-y divide-crest">
          {items.map((item) => {
            const p = getProduct(item.productId)!;
            return (
              <li key={lineKey(item)} className="flex justify-between gap-3 py-3 text-sm">
                <div>
                  <p className="font-semibold">
                    {item.quantity} x {p.name}
                  </p>
                  <p>Size {item.size}</p>
                  {item.custom && (
                    <>
                      <p>
                        {item.name} #{item.number}
                      </p>
                      <FinalSaleBadge />
                    </>
                  )}
                </div>
                <p className="font-semibold">{formatCAD(unitPrice(item) * item.quantity)}</p>
              </li>
            );
          })}
        </ul>
        <TotalsTable subtotal={subtotalOf(items)} />
        <div aria-live="assertive" className="empty:hidden">
          {error && <p className="mt-4 border-l-4 border-ink bg-mist px-3 py-2 text-sm font-semibold">{error}</p>}
        </div>
        <button type="submit" className="btn btn-primary mt-6 w-full" disabled={submitting}>
          {submitting ? "Redirecting to payment..." : "Pay securely with Stripe"}
        </button>
        <p className="mt-3 text-xs text-neutral-600">
          You&apos;ll be taken to Stripe to pay. {site.leadTimeNote}
        </p>
      </aside>
    </form>
  );
}
