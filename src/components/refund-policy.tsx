import Link from "next/link";

/** The refund policy, reused on the Policies page, product pages and checkout. */
export function RefundPolicyList({ compact = false }: { compact?: boolean }) {
  return (
    <ul className={`list-disc space-y-1.5 pl-5 ${compact ? "text-sm" : "text-base"}`}>
      <li>Plain shirts: returns accepted within 15 days of pickup.</li>
      <li>Tags must not be removed.</li>
      <li>Items must be returned in the same condition they were received.</li>
      <li>
        <strong>Custom shirts (name and/or number on back) are final sale</strong> and cannot be refunded or returned.
      </li>
      <li>
        Contact us via the <Link href="/contact" className="underline">contact form</Link> or Instagram DM to start a return.
      </li>
      <li>Refunds include the GST and PST that was charged.</li>
    </ul>
  );
}
