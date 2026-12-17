import Image from "next/image";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-x py-24 text-center">
      <Image src="/crest.png" alt="" width={160} height={160} className="mx-auto mb-6" />
      <p className="eyebrow text-steel">404</p>
      <h1 className="display mt-2 text-6xl">Out of bounds</h1>
      <p className="mt-4 text-lg">That page doesn&apos;t exist.</p>
      <div className="mt-8 flex justify-center gap-3">
        <Link href="/" className="btn btn-primary">Home</Link>
        <Link href="/shop" className="btn btn-outline">Shop</Link>
      </div>
    </div>
  );
}
