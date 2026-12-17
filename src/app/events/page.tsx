import type { Metadata } from "next";
import { PageHero } from "@/components/ui";
import { events } from "@/data/events";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Events",
  description: "Queen City Roundnet seasons and SpikeFest. Season 4 starts May/June 2027.",
};

export default function EventsPage() {
  return (
    <>
      <PageHero eyebrow="Seasons & SpikeFest" title="Events" />
      <div className="container-x py-14">
        <section className="on-dark mb-12 grid gap-6 bg-ink p-8 text-white md:grid-cols-[1fr_auto] md:items-center md:p-12">
          <div>
            <p className="eyebrow text-crest">Next up</p>
            <h2 className="display mt-2 text-5xl md:text-6xl">Season 4 starts May/June 2027</h2>
            <p className="mt-3 text-crest">Followed by SpikeFest 2027. Exact dates go up on Instagram first.</p>
          </div>
          <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="btn btn-light">
            Get updates
          </a>
        </section>

        <ol className="divide-y-2 divide-crest border-y-2 border-ink">
          {events.map((e) => (
            <li key={e.id} className="grid gap-2 py-6 md:grid-cols-[200px_1fr_auto] md:items-baseline md:gap-8">
              <p className="eyebrow text-steel">{e.when}</p>
              <div>
                <h2 className="display text-3xl">{e.title}</h2>
                <p className="mt-2 text-neutral-700">{e.summary}</p>
              </div>
              <span
                className={`w-fit px-2 py-1 font-display text-xs font-semibold uppercase tracking-wider ${
                  e.status === "upcoming" ? "bg-ink text-white" : "border border-ink"
                }`}
              >
                {e.status === "upcoming" ? "Upcoming" : "Wrapped"}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </>
  );
}
