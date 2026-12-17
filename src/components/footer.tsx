import Image from "next/image";
import Link from "next/link";
import { cacheLife } from "next/cache";
import { partner, site } from "@/lib/site";
import { ArrowUpIcon, FacebookIcon, InstagramIcon } from "./icons";

export function PartnersStrip() {
  return (
    <section aria-labelledby="partners-heading" className="border-t border-crest bg-white">
      <div className="container-x flex flex-col items-center gap-6 py-10 sm:flex-row sm:justify-between">
        <h2 id="partners-heading" className="display text-2xl">
          Official Partners
        </h2>
        <ul className="flex flex-wrap items-center justify-center gap-8">
          <li>
            <a
              href={partner.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block p-1 grayscale transition hover:grayscale-0"
            >
              {/* TODO: replace /public/godspeed.png with the real Godspeed logo */}
              <Image src={partner.logo} alt={`${partner.name}, official partner (opens Instagram)`} width={180} height={60} />
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}

const useful = [
  { href: "/shop", label: "Shop" },
  { href: "/events", label: "Events" },
  { href: "/about", label: "About the club" },
  { href: "/policies", label: "Refunds, pickup & taxes" },
  { href: "/contact", label: "Contact" },
];

async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

export function Footer() {
  return (
    <footer className="on-dark bg-ink text-white">
      <div className="container-x grid gap-10 py-12 md:grid-cols-3">
        <div>
          <Link href="/" className="inline-flex items-center gap-3">
            <Image src="/crest-light.png" alt="" width={88} height={88} />
            <span className="display text-2xl">
              Queen City
              <br />
              Roundnet
            </span>
          </Link>
          <p className="mt-4 max-w-xs text-sm text-crest">{site.tagline} A registered roundnet club in Regina, Saskatchewan.</p>
        </div>

        <nav aria-labelledby="footer-links">
          <h2 id="footer-links" className="eyebrow mb-3 text-crest">
            Useful links
          </h2>
          <ul>
            {useful.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="inline-flex min-h-11 items-center hover:underline">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="eyebrow mb-3 text-crest">Follow us</h2>
          <ul className="space-y-1">
            <li>
              <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-3 hover:underline">
                <InstagramIcon /> Instagram {site.instagram.handle}
              </a>
            </li>
            <li>
              <a href={site.facebook.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-3 hover:underline">
                <FacebookIcon /> Facebook {site.facebook.name}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/15">
        <div className="container-x flex flex-col-reverse items-start justify-between gap-2 py-4 text-sm text-crest sm:flex-row sm:items-center">
          <p>&copy; <CopyrightYear /> {site.name}. All rights reserved.</p>
          <a href="#top" className="inline-flex min-h-11 items-center gap-2 font-display font-semibold uppercase tracking-wider text-white hover:underline">
            Back to top <ArrowUpIcon />
          </a>
        </div>
      </div>
    </footer>
  );
}
