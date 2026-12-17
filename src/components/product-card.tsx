import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/data/products";
import { formatCAD } from "@/lib/money";

export function ProductCard({ product }: { product: Product }) {
  const img = product.images[0];
  return (
    <article className="group relative flex flex-col bg-white">
      <div className="relative aspect-square overflow-hidden bg-mist">
        <Image
          src={img.src}
          alt={img.alt}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col gap-1 pt-4">
        <p className="eyebrow text-steel">{product.category}</p>
        <h3 className="display text-xl">
          <Link href={`/shop/${product.slug}`} className="after:absolute after:inset-0">
            {product.name}
          </Link>
        </h3>
        <p className="text-lg font-semibold">{formatCAD(product.price)}</p>
        {product.customPrice != null && (
          <p className="text-sm text-neutral-600">Name &amp; number: {formatCAD(product.price + product.customPrice)}</p>
        )}
        <span className="btn btn-primary relative z-10 mt-3 w-full pointer-events-none" aria-hidden="true">
          Add to cart
        </span>
      </div>
    </article>
  );
}
