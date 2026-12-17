"use client";

import { useEffect } from "react";
import { cart } from "@/components/cart-store";

/** Empties the cart once the order is confirmed as paid. */
export function ClearCart() {
  useEffect(() => {
    cart.clear();
  }, []);
  return null;
}
