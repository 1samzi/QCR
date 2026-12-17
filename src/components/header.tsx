"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, site } from "@/lib/site";
import { CartIcon, CloseIcon, MenuIcon } from "./icons";
import { useCart, useHydrated } from "./cart-store";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const items = useCart();
  const hydrated = useHydrated();
  const count = items.reduce((n, i) => n + i.quantity, 0);

  // Close the mobile menu on Escape.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="on-dark sticky top-0 z-40 border-b border-white/10 bg-ink text-white">
      <div className="container-x flex h-16 items-center gap-4 md:h-20">
        <Link href="/" className="flex shrink-0 items-center gap-3" aria-label={`${site.name} home`} onClick={() => setOpen(false)}>
          {/* Badge-only white crest for the black header (see scripts/process-crest.mjs) */}
          <Image src="/crest-badge-light.png" alt="" width={60} height={60} className="h-12 w-12 md:h-[60px] md:w-[60px]" priority />
          <span className="display hidden text-xl sm:block">
            Queen City <span className="text-crest">Roundnet</span>
          </span>
        </Link>

        <nav aria-label="Main" className="ml-auto hidden md:block">
          <ul className="flex items-center">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className="relative flex h-20 items-center px-4 font-display text-[15px] font-semibold uppercase tracking-wider text-crest hover:text-white aria-[current=page]:text-white aria-[current=page]:after:absolute aria-[current=page]:after:inset-x-4 aria-[current=page]:after:bottom-0 aria-[current=page]:after:h-1 aria-[current=page]:after:bg-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex items-center md:ml-2">
          <Link
            href="/cart"
            className="relative flex h-11 w-11 items-center justify-center hover:bg-white/10"
            aria-label={`Cart, ${hydrated ? count : 0} ${count === 1 ? "item" : "items"}`}
          >
            <CartIcon />
            {hydrated && count > 0 && (
              <span className="absolute right-0.5 top-0.5 flex h-5 min-w-5 items-center justify-center bg-white px-1 text-xs font-bold text-ink">
                {count}
              </span>
            )}
          </Link>
          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center hover:bg-white/10 md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="border-t border-white/10 md:hidden">
          <ul className="container-x py-2">
            {nav.map((item) => (
              <li key={item.href} className="border-b border-white/10 last:border-0">
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className="display flex min-h-14 items-center text-2xl text-crest aria-[current=page]:text-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
