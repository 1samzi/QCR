import type { Metadata } from "next";
import Link from "next/link";
import { CoverPhoto, PageHero } from "@/components/ui";
import { InstagramIcon } from "@/components/icons";
import { photos } from "@/data/photos";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Queen City Roundnet is a diverse group united by a passion for roundnet (Spikeball), with weekly pickup games at Kiwanis Park, Regina.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="The club" title="About us" photo={photos.legislatureRally}>
        A registered roundnet club in Regina, Saskatchewan.
      </PageHero>

      <div className="container-x grid gap-12 py-14 md:grid-cols-3">
        <section className="md:col-span-2">
          <h2 className="display mb-4 text-3xl">Who we are</h2>
          <div className="prose-club text-lg">
            <p>
              We are a diverse group united by a passion for roundnet (you might know it as Spikeball). Whether you&apos;ve never touched a
              net or you&apos;re chasing tournament wins, there&apos;s a spot for you.
            </p>
            <p>
              In season we run weekly pickup games, often at <strong>Kiwanis Park, Regina</strong>. We also host SpikeFest, our yearly
              tournament. TODO: add a little more club history (founded, members, achievements).
            </p>
          </div>

          <div className="relative mt-8 aspect-[16/9]">
            <CoverPhoto photo={photos.group} sizes="(min-width: 768px) 66vw, 100vw" />
          </div>

          <h2 id="play" className="display mb-4 mt-12 scroll-mt-28 text-3xl">
            Want to play?
          </h2>
          <div className="prose-club text-lg">
            <p>
              Want to play, or set up a pickup game? DM us on Instagram at{" "}
              <a href={site.instagram.url} className="font-semibold underline" target="_blank" rel="noopener noreferrer">
                {site.instagram.handle}
              </a>
              . We&apos;re in the off-season right now and back on the courts in May/June.
            </p>
          </div>
          <div className="mt-2 flex flex-wrap gap-3">
            <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              <InstagramIcon /> DM us on Instagram
            </a>
            <Link href="/events" className="btn btn-outline">
              See events
            </Link>
          </div>
        </section>

        <aside className="on-dark h-fit bg-ink text-white">
          <div className="relative aspect-[4/3]">
            <CoverPhoto photo={photos.parkRally} sizes="(min-width: 768px) 33vw, 100vw" />
          </div>
          <div className="p-8">
            <h2 className="display text-2xl">At a glance</h2>
            <dl className="mt-4 space-y-4">
              <div>
                <dt className="eyebrow text-crest">Where</dt>
                <dd>Kiwanis Park, Regina (in season)</dd>
              </div>
              <div>
                <dt className="eyebrow text-crest">When</dt>
                <dd>Weekly pickup, May/June to fall</dd>
              </div>
              <div>
                <dt className="eyebrow text-crest">Who</dt>
                <dd>Everyone. All levels welcome.</dd>
              </div>
            </dl>
          </div>
        </aside>
      </div>
    </>
  );
}
