"use client";

import { useState } from "react";
import { ProductCard } from "@/components/product-card";
import { CATEGORIES, products, SIZES, type Category, type Size } from "@/data/products";

export function ShopGrid() {
  const [category, setCategory] = useState<Category | "All">("All");
  const [size, setSize] = useState<Size | "All">("All");

  const visible = products.filter(
    (p) => (category === "All" || p.category === category) && (size === "All" || p.sizes.includes(size)),
  );

  const chip =
    "min-h-11 min-w-11 border-2 px-3 font-display text-sm font-semibold uppercase tracking-wider transition-colors aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-white border-crest bg-white text-ink hover:border-ink";

  return (
    <div className="grid gap-10 lg:grid-cols-[220px_1fr]">
      <aside aria-label="Filters" className="space-y-6">
        <fieldset>
          <legend className="eyebrow mb-2">Category</legend>
          <div className="flex flex-wrap gap-2">
            {(["All", ...CATEGORIES] as const).map((c) => (
              <button key={c} type="button" className={chip} aria-pressed={category === c} onClick={() => setCategory(c)}>
                {c}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="eyebrow mb-2">Size</legend>
          <div className="flex flex-wrap gap-2">
            {(["All", ...SIZES] as const).map((s) => (
              <button key={s} type="button" className={chip} aria-pressed={size === s} onClick={() => setSize(s)}>
                {s}
              </button>
            ))}
          </div>
        </fieldset>
      </aside>

      <section aria-label="Products">
        <p className="mb-4 text-sm text-neutral-600" aria-live="polite">
          {visible.length} {visible.length === 1 ? "product" : "products"}
        </p>
        {visible.length ? (
          <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 xl:grid-cols-3">
            {visible.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        ) : (
          <p className="border-2 border-dashed border-crest p-10 text-center">No products match those filters.</p>
        )}
      </section>
    </div>
  );
}
