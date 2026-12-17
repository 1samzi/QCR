import type { Metadata } from "next";
import { CartView } from "./cart-view";

export const metadata: Metadata = {
  title: "Cart",
  description: "Your Queen City Roundnet shop cart.",
  robots: { index: false },
};

export default function CartPage() {
  return (
    <div className="container-x py-10 md:py-14">
      <h1 className="display mb-8 text-5xl md:text-6xl">Your cart</h1>
      <CartView />
    </div>
  );
}
