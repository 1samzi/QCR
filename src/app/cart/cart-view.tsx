"use client";

import Image from "next/image";
import Link from "next/link";
import { cart, useCart, useHydrated } from "@/components/cart-store";
import { QuantityInput } from "@/components/quantity-input";
import { TotalsTable } from "@/components/totals";
import { FinalSaleBadge } from "@/components/ui";
import { getProduct } from "@/data/products";
import { lineKey, MAX_QTY, subtotalOf, unitPrice } from "@/lib/cart";
import { formatCAD } from "@/lib/money";
import { site } from "@/lib/site";

export function CartView() {
  const items = useCart();
  const hydrated = useHydrated();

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

  const subtotal = subtotalOf(items);

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_380px]">
      <section aria-label="Cart items">
        <ul className="divide-y-2 divide-crest border-y-2 border-ink">
          {items.map((item) => {
            const p = getProduct(item.productId);
            if (!p) return null;
            const key = lineKey(item);
            const unit = unitPrice(item);
            return (
              <li key={key} className="grid grid-cols-[88px_1fr] gap-4 py-5 sm:grid-cols-[120px_1fr_auto]">
                <div className="relative aspect-square bg-mist">
                  <Image src={p.images[0].src} alt={p.images[0].alt} fill sizes="120px" className="object-cover" />
                </div>
                <div>
                  <h2 className="display text-xl">
                    <Link href={`/shop/${p.slug}`} className="hover:underline">
                      {p.name}
                    </Link>
                  </h2>
                  <p className="mt-1 text-sm">Size: {item.size}</p>
                  {item.custom && (
                    <>
                      <p className="text-sm">
                        Name on back: <strong>{item.name}</strong> &middot; Number: <strong>{item.number}</strong>
                      </p>
                      <p className="mt-1">
                        <FinalSaleBadge />
                      </p>
                    </>
                  )}
                  <p className="mt-1 text-sm text-neutral-600">{formatCAD(unit)} each</p>
                  <div className="mt-3 flex flex-wrap items-center gap-4">
                    <QuantityInput
                      value={item.quantity}
                      max={MAX_QTY}
                      label={`Quantity for ${p.name}, size ${item.size}`}
                      onChange={(n) => cart.setQuantity(key, n)}
                    />
                    <button type="button" className="min-h-11 text-sm font-semibold underline" onClick={() => cart.remove(key)}>
                      Remove<span className="sr-only"> {p.name}, size {item.size}</span>
                    </button>
                  </div>
                </div>
                <p className="col-start-2 text-lg font-bold sm:col-start-3 sm:text-right">{formatCAD(unit * item.quantity)}</p>
              </li>
            );
          })}
        </ul>
        <p className="mt-6 border-l-4 border-ink bg-mist px-4 py-3 text-sm">{site.leadTimeNote}</p>
      </section>

      <aside aria-label="Order summary" className="h-fit border-2 border-ink p-6">
        <h2 className="display mb-4 text-2xl">Summary</h2>
        <TotalsTable subtotal={subtotal} />
        <Link href="/checkout" className="btn btn-primary mt-6 w-full">
          Checkout
        </Link>
        <p className="mt-4 text-sm text-neutral-600">
          Pick up at Godspeed in Regina. No home shipping yet. See our <Link href="/policies" className="underline">policies</Link>.
        </p>
      </aside>
    </div>
  );
}
