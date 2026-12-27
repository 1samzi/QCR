import type { Metadata } from "next";
import { PageHero } from "@/components/ui";
import { ShopGrid } from "./shop-grid";
import { photos } from "@/data/photos";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Shop",
  description: "The Godspeed x QCR Vintage Polo in black, white and grey. $60, or $75 with your name and number on the back. Pick up at Godspeed in Regina.",
};

export default function ShopPage() {
  return (
    <>
      <PageHero eyebrow="Official club store" title="Shop" photo={photos.jumpHit}>
        The Godspeed x QCR Vintage Polo, from $60. Add your name and number on the back for $75. All orders are picked up at Godspeed in Regina.
      </PageHero>
      <div className="container-x py-10">
        <p className="mb-8 border-l-4 border-ink bg-mist px-4 py-3 text-sm">{site.leadTimeNote}</p>
        <ShopGrid />
      </div>
    </>
  );
}
