"use client";

import { useRef } from "react";
import { SIZE_GUIDE } from "@/data/products";
import { CloseIcon } from "./icons";

const inches = (n: number) => `${n} in (${Math.round(n * 2.54)} cm)`;

export function SizeGuideButton() {
  const ref = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button type="button" className="min-h-11 text-sm font-semibold underline" onClick={() => ref.current?.showModal()}>
        Size guide
      </button>
      <dialog
        ref={ref}
        aria-labelledby="size-guide-title"
        className="m-auto w-[min(92vw,560px)] p-0 backdrop:bg-black/70"
        onClick={(e) => e.target === ref.current && ref.current?.close()}
      >
        <div className="p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 id="size-guide-title" className="display text-3xl">
              Size guide
            </h2>
            <button type="button" aria-label="Close size guide" className="flex h-11 w-11 items-center justify-center hover:bg-mist" onClick={() => ref.current?.close()}>
              <CloseIcon className="h-6 w-6" />
            </button>
          </div>
          <table className="w-full border-collapse text-left text-sm">
            <caption className="sr-only">Shirt measurements by size</caption>
            <thead>
              <tr className="bg-ink text-white">
                <th scope="col" className="p-2">Size</th>
                <th scope="col" className="p-2">Chest width</th>
                <th scope="col" className="p-2">Length</th>
              </tr>
            </thead>
            <tbody>
              {SIZE_GUIDE.map((r) => (
                <tr key={r.size} className="border-b border-crest">
                  <th scope="row" className="p-2">{r.size}</th>
                  <td className="p-2">{inches(r.chestWidth)}</td>
                  <td className="p-2">{inches(r.length)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-4 text-sm text-neutral-600">These are shirt measurements, not body measurements. Chest width is measured flat, from side to side. Length is from the top of the shoulder to the bottom hem. To find your size, lay a shirt you like flat and compare.</p>
        </div>
      </dialog>
    </>
  );
}
