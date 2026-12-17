// Site-wide settings. Anything marked TODO still needs real information.

export const site = {
  name: "Queen City Roundnet",
  shortName: "QCR",
  tagline: "Regina's roundnet community.",
  description:
    "Queen City Roundnet is a registered roundnet (Spikeball) club in Regina, Saskatchewan. Weekly pickup games in season, SpikeFest, and the official club shop.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  instagram: { handle: "@queencityroundnet", url: "https://www.instagram.com/queencityroundnet/" },
  facebook: { name: "QueenCityRoundnet", url: "https://www.facebook.com/QueenCityRoundnet" },
  gstNumber: "TODO: GST registration number",
  offSeasonMessage:
    "We're in the off-season. Regina winters are too cold for roundnet. Back on the courts in May/June. The shop is open now.",
  leadTimeNote:
    "Shirts are made and shipped from Pakistan in batches. Expect several weeks. Custom name/number shirts are $75.",
};

export const partner = {
  name: "Godspeed",
  instagram: { handle: "@weargodspeed", url: "https://www.instagram.com/weargodspeed/" },
  logo: "/godspeed.png", // TODO: replace with the real Godspeed logo
  address: "TODO: Godspeed street address, Regina, SK", // TODO
};

export const FULFILMENT = {
  pickup: {
    label: "Pick up at Godspeed",
    description: "Collect your order yourself at Godspeed once we tell you it's ready.",
  },
  deliver: {
    label: "Deliver to Godspeed",
    description: "We bring your order to Godspeed for you, then let you know it's there.",
  },
} as const;
export type FulfilmentMethod = keyof typeof FULFILMENT;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/events", label: "Events" },
  { href: "/shop", label: "Shop" },
  { href: "/contact", label: "Contact" },
];
