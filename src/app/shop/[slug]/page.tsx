import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct, products } from "@/data/products";
import { formatCAD } from "@/lib/money";
import { site } from "@/lib/site";
import { RefundPolicyList } from "@/components/refund-policy";
import { Gallery } from "./gallery";
import { AddToCartForm } from "./add-to-cart-form";

// Every product page is prerendered from the data file, so blocking on params is fine.
export const instant = false;

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/shop/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  return {
    title: product.name,
    description: `${product.name}: ${formatCAD(product.price)} CAD, or ${formatCAD(product.price + (product.customPrice ?? 0))} with your name and number. Pick up at Godspeed, Regina.`,
    openGraph: { images: [{ url: product.images[0].src, alt: product.images[0].alt }] },
  };
}

export default async function ProductPage({ params }: PageProps<"/shop/[slug]">) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  return (
    <div className="container-x py-8 md:py-12">
      <nav aria-label="Breadcrumb" className="mb-6 text-sm">
        <ol className="flex flex-wrap items-center gap-2 text-neutral-600">
          <li>
            <Link href="/" className="hover:underline">Home</Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href="/shop" className="hover:underline">Shop</Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="font-semibold text-ink">{product.name}</li>
        </ol>
      </nav>

      <div className="grid gap-10 lg:grid-cols-2">
        <Gallery images={product.images} />

        <div>
          <p className="eyebrow text-steel">{product.category}</p>
          <h1 className="display mt-1 text-4xl md:text-5xl">{product.name}</h1>
          <p className="mt-4 text-neutral-700">{product.description}</p>
          <ul className="mt-4 list-disc space-y-1 pl-5 text-neutral-700">
            {product.details.map((d) => (
              <li key={d}>{d}</li>
            ))}
            <li>Colour: {product.colour}</li>
          </ul>

          <AddToCartForm product={product} />

          <p className="mt-6 border-l-4 border-ink bg-mist px-4 py-3 text-sm">{site.leadTimeNote}</p>

          <details className="group mt-6 border-y-2 border-ink">
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between font-display text-lg font-semibold uppercase tracking-wider">
              Refund policy <span aria-hidden="true" className="text-2xl group-open:rotate-45 transition-transform">+</span>
            </summary>
            <div className="pb-5">
              <RefundPolicyList compact />
            </div>
          </details>
          <details className="group border-b-2 border-ink">
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between font-display text-lg font-semibold uppercase tracking-wider">
              Pickup at Godspeed <span aria-hidden="true" className="text-2xl group-open:rotate-45 transition-transform">+</span>
            </summary>
            <p className="pb-5 text-sm">
              No home shipping yet. Choose &quot;Pick up at Godspeed&quot; or &quot;Deliver to Godspeed&quot; at checkout and we&apos;ll email you
              when your order is ready. <Link href="/policies#pickup" className="underline">Pickup details</Link>
            </p>
          </details>
        </div>
      </div>
    </div>
  );
}
