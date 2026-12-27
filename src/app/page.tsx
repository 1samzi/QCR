import Image from "next/image";
import Link from "next/link";
import { ProductCard } from "@/components/product-card";
import { CoverPhoto, SectionHeading } from "@/components/ui";
import { InstagramIcon } from "@/components/icons";
import { products } from "@/data/products";
import { events } from "@/data/events";
import { photos } from "@/data/photos";
import { partner, site } from "@/lib/site";

export default function Home() {
  const featured = products.filter((p) => p.featured).slice(0, 4);

  return (
    <>
      {/* Hero: photo above the text on mobile, full-bleed behind it from md up. */}
      <section className="on-dark relative overflow-hidden bg-ink text-white">
        <div className="relative aspect-[4/3] md:absolute md:inset-0 md:aspect-auto">
          <CoverPhoto photo={photos.summerRally} sizes="100vw" priority />
          <div
            aria-hidden="true"
            className="absolute inset-0 hidden bg-linear-to-r from-ink/85 via-ink/55 via-35% to-transparent to-60% md:block"
          />
        </div>
        <div className="container-x relative py-10 md:py-28 lg:py-36">
          <div>
            <p className="eyebrow mb-4 text-crest">Regina, Saskatchewan</p>
            <h1 className="display text-6xl sm:text-7xl lg:text-8xl">
              Queen City
              <br />
              Roundnet
            </h1>
            <p className="mt-5 text-xl text-crest md:text-2xl">{site.tagline}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/shop" className="btn btn-light">
                Shop the kit
              </Link>
              <Link href="/about#play" className="btn btn-ghost-light">
                Join a game
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Off-season notice */}
      <section className="container-x -mt-px py-10">
        <div className="grid gap-4 border-2 border-ink p-6 md:grid-cols-[auto_1fr_auto] md:items-center md:p-8">
          <p className="display text-3xl">Off-season</p>
          <p className="text-lg md:border-l-2 md:border-crest md:pl-6">
            Regina winters are too cold for roundnet. We&apos;re back on the courts in <strong>May/June</strong>. The shop is open now.
          </p>
          <Link href="/shop" className="btn btn-primary">
            Shop now
          </Link>
        </div>
      </section>

      {/* Featured shirts */}
      <section className="container-x py-10" aria-label="Featured shirts">
        <SectionHeading title="Godspeed x QCR" href="/shop" linkLabel="Shop all" />
        <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
        <p className="mt-6 text-sm text-neutral-600">{site.leadTimeNote}</p>
      </section>

      {/* About teaser */}
      <section className="mt-10 bg-crest">
        <div className="container-x grid gap-8 py-16 md:grid-cols-2 md:items-center">
          <div className="relative aspect-[3/2]">
            <CoverPhoto photo={photos.group} sizes="(min-width: 768px) 50vw, 100vw" />
          </div>
          <div>
            <h2 className="display mb-5 text-5xl md:text-6xl">About the club</h2>
            <p className="text-lg leading-relaxed">
              We&apos;re a diverse group united by a passion for roundnet. In season we run weekly pickup games, often at Kiwanis Park.
              Beginners and seasoned players are all welcome.
            </p>
            <Link href="/about" className="btn btn-primary mt-6">
              More about us
            </Link>
          </div>
        </div>
      </section>

      {/* Godspeed partner */}
      <section className="container-x py-16" aria-labelledby="partner-heading">
        <div className="grid items-center gap-8 border-2 border-ink md:grid-cols-2">
          <div className="flex h-full items-center justify-center bg-white p-10">
            <Image
              src={partner.logo}
              alt={`${partner.name} logo`}
              width={1200}
              height={463}
              sizes="(min-width: 768px) 480px, 80vw"
              className="h-auto w-full max-w-[480px]"
            />
          </div>
          <div className="on-dark h-full bg-ink p-8 text-white md:p-12">
            <p className="eyebrow mb-3 text-crest">Our partner</p>
            <h2 id="partner-heading" className="display text-4xl md:text-5xl">
              {partner.name}
            </h2>
            <p className="mt-4 text-lg text-crest">Proud partner of Queen City Roundnet. Pick up your order at Godspeed.</p>
            <a href={partner.instagram.url} target="_blank" rel="noopener noreferrer" className="btn btn-light mt-6">
              <InstagramIcon /> {partner.instagram.handle}
            </a>
          </div>
        </div>
      </section>

      {/* Recent events */}
      <section className="container-x pb-16" aria-label="Recent events">
        <SectionHeading title="Recent events" href="/events" linkLabel="All events" />
        <ul className="grid gap-6 md:grid-cols-3">
          {events.map((e) => (
            <li key={e.id} className={`flex flex-col ${e.status === "upcoming" ? "on-dark bg-ink text-white" : "border-2 border-ink"}`}>
              <div className="relative aspect-[3/2]">
                <CoverPhoto photo={e.photo} sizes="(min-width: 768px) 33vw, 100vw" />
              </div>
              <div className="p-6">
                <p className={`eyebrow ${e.status === "upcoming" ? "text-crest" : "text-steel"}`}>
                  {e.status === "upcoming" ? "Coming" : "Wrapped"} &middot; {e.when}
                </p>
                <h3 className="display mt-2 text-3xl">{e.title}</h3>
                <p className={`mt-3 ${e.status === "upcoming" ? "text-crest" : "text-neutral-700"}`}>{e.summary}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Instagram CTA */}
      <section className="on-dark bg-ink text-white">
        <div className="container-x flex flex-col items-start gap-6 py-14 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="eyebrow mb-2 text-crest">Follow the club</p>
            <h2 className="display text-4xl md:text-5xl">{site.instagram.handle}</h2>
            <p className="mt-3 text-crest">Game times, events and new kit drops. DM us to play.</p>
          </div>
          <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="btn btn-light">
            <InstagramIcon /> Follow on Instagram
          </a>
        </div>
        <ul className="grid grid-cols-3">
          {[photos.legislatureRally, photos.jumpHit, photos.parkPickup].map((photo) => (
            <li key={photo.src.src} className="relative aspect-square md:aspect-[4/3]">
              <CoverPhoto photo={photo} sizes="33vw" />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
