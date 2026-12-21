import Image from "next/image";
import type { Photo } from "@/data/photos";
import Link from "next/link";
import type { ReactNode } from "react";

/** A club photo that fills its (relative, sized) parent, cropped around the subject. */
export function CoverPhoto({ photo, sizes, priority }: { photo: Photo; sizes: string; priority?: boolean }) {
  return (
    <Image
      src={photo.src}
      alt={photo.alt}
      fill
      sizes={sizes}
      priority={priority}
      placeholder="blur"
      className="object-cover"
      style={{ objectPosition: photo.position }}
    />
  );
}

/** Page header band for inner pages: dark text panel, with an optional photo above (mobile) or to the right. */
export function PageHero({ eyebrow, title, photo, children }: { eyebrow?: string; title: string; photo?: Photo; children?: ReactNode }) {
  return (
    <section className="on-dark relative bg-ink text-white">
      {photo && (
        <div className="relative aspect-[4/3] md:absolute md:inset-y-0 md:right-0 md:aspect-auto md:w-5/12">
          <CoverPhoto photo={photo} sizes="(min-width: 768px) 42vw, 100vw" priority />
        </div>
      )}
      <div className={`container-x py-12 md:py-16 ${photo ? "md:flex md:min-h-[420px] md:items-center" : ""}`}>
        <div className={photo ? "md:w-7/12 md:pr-12" : ""}>
          {eyebrow && <p className="eyebrow mb-3 text-crest">{eyebrow}</p>}
          <h1 className="display text-5xl md:text-7xl">{title}</h1>
          {children && <div className="mt-4 max-w-2xl text-lg text-crest">{children}</div>}
        </div>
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
