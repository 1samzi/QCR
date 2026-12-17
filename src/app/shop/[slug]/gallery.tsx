"use client";

import Image from "next/image";
import { useState } from "react";

export function Gallery({ images }: { images: { src: string; alt: string }[] }) {
  const [active, setActive] = useState(0);
  const img = images[active];
  return (
    <div>
      <div className="relative aspect-square bg-mist">
        <Image src={img.src} alt={img.alt} fill priority sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
      </div>
      {images.length > 1 && (
        <ul className="mt-3 grid grid-cols-4 gap-3">
          {images.map((im, i) => (
            <li key={im.src}>
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-label={`Show image ${i + 1}: ${im.alt}`}
                aria-pressed={i === active}
                className="relative block aspect-square w-full border-2 border-transparent bg-mist aria-pressed:border-ink"
              >
                <Image src={im.src} alt="" fill sizes="120px" className="object-cover" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
