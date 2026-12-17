import { calcTotals, formatCAD } from "@/lib/money";

/** Subtotal, GST (5%), PST (6%) and Total as separate lines. Amounts in cents. */
export function TotalsTable({ subtotal, totals }: { subtotal?: number; totals?: ReturnType<typeof calcTotals> }) {
  const t = totals ?? calcTotals(subtotal ?? 0);
  return (
    <dl className="space-y-2">
      <div className="flex justify-between">
        <dt>Subtotal</dt>
        <dd>{formatCAD(t.subtotal)}</dd>
      </div>
      <div className="flex justify-between">
        <dt>GST (5%)</dt>
        <dd>{formatCAD(t.gst)}</dd>
      </div>
      <div className="flex justify-between">
        <dt>PST (6%)</dt>
        <dd>{formatCAD(t.pst)}</dd>
      </div>
      <div className="flex justify-between border-t-2 border-ink pt-3 text-xl font-bold">
        <dt>Total (CAD)</dt>
        <dd>{formatCAD(t.total)}</dd>
      </div>
    </dl>
  );
}
