import Link from "next/link";
import type { ReactNode } from "react";

/** Dark full-width page header band, used at the top of inner pages. */
export function PageHero({ eyebrow, title, children }: { eyebrow?: string; title: string; children?: ReactNode }) {
  return (
    <section className="on-dark bg-ink text-white">
      <div className="container-x py-12 md:py-16">
        {eyebrow && <p className="eyebrow mb-3 text-crest">{eyebrow}</p>}
        <h1 className="display text-5xl md:text-7xl">{title}</h1>
        {children && <div className="mt-4 max-w-2xl text-lg text-crest">{children}</div>}
      </div>
    </section>
  );
}

export function SectionHeading({ title, href, linkLabel }: { title: string; href?: string; linkLabel?: string }) {
  return (
    <div className="mb-6 flex items-end justify-between gap-4 border-b-4 border-ink pb-3">
      <h2 className="display text-3xl md:text-4xl">{title}</h2>
      {href && (
        <Link href={href} className="inline-flex min-h-11 items-center font-display font-semibold uppercase tracking-wider hover:underline">
          {linkLabel ?? "View all"} <span aria-hidden="true">&nbsp;&rarr;</span>
        </Link>
      )}
    </div>
  );
}

export function FinalSaleBadge() {
  return (
    <span className="inline-block bg-ink px-2 py-0.5 font-display text-xs font-semibold uppercase tracking-wider text-white">
      Final sale
    </span>
  );
}

export function TodoNote({ children }: { children: ReactNode }) {
  return (
    <span className="inline-block border border-dashed border-steel bg-mist px-1.5 text-xs font-semibold text-ink">{children}</span>
  );
}
