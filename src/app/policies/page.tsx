import type { Metadata } from "next";
import { PageHero } from "@/components/ui";
import { RefundPolicyList } from "@/components/refund-policy";
import { FULFILMENT, partner, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Policies: refunds, pickup and taxes",
  description: "Queen City Roundnet shop policies: refunds and returns, pickup at Godspeed, and Saskatchewan GST and PST.",
};

export default function PoliciesPage() {
  return (
    <>
      <PageHero eyebrow="Shop" title="Policies" />
      <div className="container-x max-w-3xl space-y-12 py-14">
        <section id="refunds" className="scroll-mt-28">
          <h2 className="display mb-4 text-3xl">Refunds &amp; returns</h2>
          <RefundPolicyList />
        </section>

        <section id="pickup" className="scroll-mt-28">
          <h2 className="display mb-4 text-3xl">Pickup at Godspeed</h2>
          <p className="mb-4">
            All shop orders are collected at our partner {partner.name}. We don&apos;t ship to home addresses yet. At checkout, choose one:
          </p>
          <ul className="mb-4 space-y-3">
            {Object.values(FULFILMENT).map((f) => (
              <li key={f.label} className="border-l-4 border-ink pl-4">
                <strong>{f.label}.</strong> {f.description}
              </li>
            ))}
          </ul>
          <p className="mb-2">
            <strong>Address:</strong> {partner.address}
          </p>
          <p>
            {site.leadTimeNote} We&apos;ll email you when your order is ready at Godspeed.
          </p>
        </section>

        <section id="taxes" className="scroll-mt-28">
          <h2 className="display mb-4 text-3xl">Taxes</h2>
          <p className="mb-3">
            Queen City Roundnet is a registered business. All prices are in Canadian dollars and shown before tax. We charge Saskatchewan
            taxes on every order:
          </p>
          <ul className="mb-3 list-disc space-y-1 pl-5">
            <li>GST 5%</li>
            <li>PST 6%</li>
          </ul>
          <p className="mb-3">Each tax is calculated on the pre-tax subtotal and rounded to the cent, and shown on its own line.</p>
          <p>
            <strong>GST registration number:</strong> {site.gstNumber}
          </p>
        </section>
      </div>
    </>
  );
}
