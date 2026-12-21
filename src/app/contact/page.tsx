import type { Metadata } from "next";
import { PageHero } from "@/components/ui";
import { FacebookIcon, InstagramIcon } from "@/components/icons";
import { photos } from "@/data/photos";
import { site } from "@/lib/site";
import { ContactForm } from "./contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Queen City Roundnet in Regina. Send a message or find us on Instagram and Facebook.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Get in touch" title="Contact" photo={photos.qcrBall}>
        Questions about games, orders or returns? Send us a message.
      </PageHero>
      <div className="container-x grid gap-12 py-14 md:grid-cols-[1fr_320px]">
        <section aria-labelledby="form-h">
          <h2 id="form-h" className="display mb-6 text-3xl">Send a message</h2>
          <ContactForm />
        </section>
        <aside className="on-dark h-fit bg-ink p-8 text-white">
          <h2 className="display text-2xl">Find us online</h2>
          <p className="mt-2 text-sm text-crest">The fastest way to reach us, or to set up a pickup game, is an Instagram DM.</p>
          <ul className="mt-4 space-y-2">
            <li>
              <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center gap-3 font-semibold hover:underline">
                <InstagramIcon /> {site.instagram.handle}
              </a>
            </li>
            <li>
              <a href={site.facebook.url} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center gap-3 font-semibold hover:underline">
                <FacebookIcon /> {site.facebook.name}
              </a>
            </li>
          </ul>
        </aside>
      </div>
    </>
  );
}
