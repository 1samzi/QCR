import type { Metadata } from "next";
import { CheckoutForm } from "./checkout-form";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Check out your Queen City Roundnet order. Pick up at Godspeed in Regina.",
  robots: { index: false },
};

export default function CheckoutPage() {
  return (
    <div className="container-x py-10 md:py-14">
      <h1 className="display mb-8 text-5xl md:text-6xl">Checkout</h1>
      <CheckoutForm />
    </div>
  );
}
