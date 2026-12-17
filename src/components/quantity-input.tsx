"use client";

export function QuantityInput({
  value,
  onChange,
  max = 20,
  labelledBy,
  label,
}: {
  value: number;
  onChange: (n: number) => void;
  max?: number;
  labelledBy?: string;
  label?: string;
}) {
  const clamp = (n: number) => Math.max(1, Math.min(max, Math.floor(n) || 1));
  const btn = "flex h-12 w-12 items-center justify-center text-xl font-bold hover:bg-mist disabled:opacity-30";
  return (
    <div role="group" aria-labelledby={labelledBy} aria-label={label} className="inline-flex items-center border-2 border-ink">
      <button type="button" className={btn} aria-label="Decrease quantity" disabled={value <= 1} onClick={() => onChange(clamp(value - 1))}>
        &minus;
      </button>
      <input
        type="number"
        inputMode="numeric"
        min={1}
        max={max}
        value={value}
        aria-label="Quantity"
        onChange={(e) => onChange(clamp(Number(e.target.value)))}
        className="h-12 w-12 border-x-2 border-ink text-center font-semibold [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
      />
      <button type="button" className={btn} aria-label="Increase quantity" disabled={value >= max} onClick={() => onChange(clamp(value + 1))}>
        +
      </button>
    </div>
  );
}
