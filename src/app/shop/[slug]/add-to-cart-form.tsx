"use client";

import Link from "next/link";
import { useId, useState, type FormEvent } from "react";
import type { Product, Size } from "@/data/products";
import { MAX_QTY, NAME_MAX, normaliseName, validateItem, type CartItem } from "@/lib/cart";
import { formatCAD } from "@/lib/money";
import { cart } from "@/components/cart-store";
import { ShirtBackPreview } from "@/components/shirt-back-preview";
import { SizeGuideButton } from "@/components/size-guide";
import { QuantityInput } from "@/components/quantity-input";

export function AddToCartForm({ product }: { product: Product }) {
  const id = useId();
  const [size, setSize] = useState<Size | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [custom, setCustom] = useState(false);
  const [name, setName] = useState("");
  const [number, setNumber] = useState("");
  const [ack, setAck] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [added, setAdded] = useState<string | null>(null);

  const canCustomize = product.customPrice != null;
  const unit = product.price + (custom && product.customPrice ? product.customPrice : 0);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    setAdded(null);
    if (!size) return setError("Please choose a size.");
    const item: CartItem = { productId: product.id, size, quantity, custom };
    if (custom) {
      item.name = name.trim().replace(/\s+/g, " ");
      item.number = number === "" ? NaN : Number(number);
    }
    const problem = validateItem(item);
    if (problem) return setError(problem);
    if (custom && !ack) return setError("Please tick the box to confirm custom shirts can't be refunded.");
    cart.add(item);
    setError(null);
    setAdded(
      `${quantity} x ${product.name} (${size}${custom ? `, ${item.name} #${item.number}` : ""}) added to your cart.`,
    );
    if (custom) {
      // Reset custom fields so the next shirt starts fresh (it becomes its own cart line).
      setName("");
      setNumber("");
      setAck(false);
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate className="mt-6 space-y-6">
      <p className="text-3xl font-bold" aria-live="polite">
        {formatCAD(unit)} <span className="text-base font-normal text-neutral-600">CAD, before tax</span>
      </p>

      <fieldset>
        <div className="mb-2 flex items-center justify-between">
          <legend className="eyebrow">Size</legend>
          <SizeGuideButton />
        </div>
        <div className="grid grid-cols-6 gap-2">
          {product.sizes.map((s) => (
            <label key={s} className="relative">
              <input
                type="radio"
                name={`${id}-size`}
                value={s}
                checked={size === s}
                onChange={() => {
                  setSize(s);
                  setError(null);
                }}
                className="peer sr-only"
              />
              <span className="flex min-h-12 cursor-pointer items-center justify-center border-2 border-crest font-display font-semibold peer-checked:border-ink peer-checked:bg-ink peer-checked:text-white peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink hover:border-ink">
                {s}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      {canCustomize && (
        <fieldset className="border-2 border-ink p-4">
          <legend className="sr-only">Customization</legend>
          <div className="flex flex-wrap items-start justify-between gap-3">
            <label className="flex min-h-11 cursor-pointer items-center gap-3 font-semibold">
              <input
                type="checkbox"
                checked={custom}
                onChange={(e) => {
                  setCustom(e.target.checked);
                  setError(null);
                }}
                className="h-6 w-6 accent-ink"
              />
              Add name and number on back (+{formatCAD(product.customPrice!)})
            </label>
            <span className="bg-ink px-2 py-1 font-display text-xs font-semibold uppercase tracking-wider text-white">
              Custom shirts are final sale, no refunds
            </span>
          </div>

          {custom && (
            <div className="mt-4 grid gap-6 sm:grid-cols-2">
              <div className="space-y-4">
                <div>
                  <label htmlFor={`${id}-name`} className="label">
                    Name on back <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id={`${id}-name`}
                    className="field uppercase"
                    required
                    aria-required="true"
                    maxLength={NAME_MAX}
                    autoComplete="off"
                    value={name}
                    onChange={(e) => setName(normaliseName(e.target.value))}
                    aria-describedby={`${id}-name-hint`}
                  />
                  <p id={`${id}-name-hint`} className="mt-1 text-xs text-neutral-600">
                    Letters and spaces, max {NAME_MAX} characters ({NAME_MAX - name.length} left).
                  </p>
                </div>
                <div>
                  <label htmlFor={`${id}-number`} className="label">
                    Number <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id={`${id}-number`}
                    className="field"
                    inputMode="numeric"
                    required
                    aria-required="true"
                    autoComplete="off"
                    value={number}
                    onChange={(e) => {
                      const digits = e.target.value.replace(/\D/g, "").slice(0, 2);
                      setNumber(digits === "" ? "" : String(Math.min(99, Number(digits))));
                    }}
                    aria-describedby={`${id}-number-hint`}
                  />
                  <p id={`${id}-number-hint`} className="mt-1 text-xs text-neutral-600">
                    0 to 99.
                  </p>
                </div>
                <label className="flex cursor-pointer items-start gap-3 text-sm">
                  <input type="checkbox" checked={ack} onChange={(e) => setAck(e.target.checked)} className="mt-0.5 h-6 w-6 shrink-0 accent-ink" required />
                  <span>I understand custom shirts can&apos;t be refunded.</span>
                </label>
              </div>
              <ShirtBackPreview body={product.preview.body} ink={product.preview.ink} name={name} number={number} />
            </div>
          )}
        </fieldset>
      )}

      <div className="flex flex-wrap items-end gap-4">
        <div>
          <span className="eyebrow mb-2 block" id={`${id}-qty`}>
            Quantity
          </span>
          <QuantityInput value={quantity} onChange={setQuantity} max={MAX_QTY} labelledBy={`${id}-qty`} />
        </div>
        <button type="submit" className="btn btn-primary min-h-12 flex-1">
          Add to cart &middot; {formatCAD(unit * quantity)}
        </button>
      </div>

      <div aria-live="assertive" className="empty:hidden">
        {error && <p className="border-l-4 border-ink bg-mist px-4 py-3 font-semibold">{error}</p>}
      </div>
      <div aria-live="polite" className="empty:hidden">
        {added && (
          <div className="on-dark flex flex-wrap items-center justify-between gap-3 bg-ink px-4 py-3 text-white">
            <p>{added}</p>
            <Link href="/cart" className="btn btn-light min-h-11 py-1">
              View cart
            </Link>
          </div>
        )}
      </div>
    </form>
  );
}
