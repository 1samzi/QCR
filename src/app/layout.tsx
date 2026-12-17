import type { Metadata, Viewport } from "next";
import { Inter, Oswald } from "next/font/google";
import { Header } from "@/components/header";
import { Footer, PartnersStrip } from "@/components/footer";
import { site } from "@/lib/site";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const oswald = Oswald({ variable: "--font-oswald", subsets: ["latin"], weight: ["500", "600", "700"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | ${site.tagline}`, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_CA",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: `${site.name} crest` }],
  },
  twitter: { card: "summary_large_image", images: ["/og.png"] },
};

export const viewport: Viewport = { themeColor: "#111111" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-CA" id="top" className={`${inter.variable} ${oswald.variable} antialiased`}>
      <body className="flex min-h-screen flex-col font-sans">
        <a
          href="#main"
          className="sr-only z-50 bg-white px-4 py-3 font-semibold text-ink focus:not-sr-only focus:fixed focus:left-2 focus:top-2"
        >
          Skip to content
        </a>
        <div role="note" className="on-dark bg-ink text-white">
          <p className="container-x border-b border-white/15 py-2 text-center text-xs leading-snug text-crest sm:text-sm">
            {site.offSeasonMessage}
          </p>
        </div>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <PartnersStrip />
        <Footer />
      </body>
    </html>
  );
}
