import type { Metadata } from "next";
import Link from "next/link";
import { AmenityExplorer } from "@/components/AmenityExplorer";
import { RegisterForm } from "@/components/RegisterForm";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { BreadcrumbSchema } from "@/components/StructuredData";
import { ADDRESS, SITE_URL } from "@/lib/project";

export const metadata: Metadata = {
  title: "Location & Amenity Map — Mayfield & Chinguacousy, Caledon",
  description:
    "Explore Orchard Park by Caivan’s South Caledon location near Mayfield Road & Chinguacousy Road. View Caivan’s official Amenity Map, Highway 410 & Future 413 links, Mount Pleasant GO, parks, shopping, and schools.",
  alternates: { canonical: "/location" },
  openGraph: {
    title: "Orchard Park Caledon Location & Official Amenity Map",
    description:
      "Interactive amenity guide and downloadable November 2026 Caivan Amenity Map for Orchard Park near Mayfield & Chinguacousy in Caledon.",
    url: `${SITE_URL}/location`,
    images: [
      {
        url: "/images/orchard-park-amenity-map.jpg",
        width: 2000,
        height: 1305,
        alt: "Official Caivan Orchard Park Amenity Map in Caledon",
      },
    ],
  },
};

export default function LocationPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: SITE_URL },
          { name: "Location & Amenity Map", url: `${SITE_URL}/location` },
        ]}
      />
      <SiteHeader />

      <main>
        {/* Page Header */}
        <section className="bg-canopy py-16 text-white sm:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <nav aria-label="Breadcrumb" className="mb-5 text-xs text-sage">
              <Link href="/" className="hover:text-lime">
                Home
              </Link>{" "}
              <span aria-hidden="true">/</span>{" "}
              <span className="text-white">Location & Amenity Map</span>
            </nav>
            <p className="eyebrow text-lime">
              {ADDRESS.area} · Peel Region, Ontario
            </p>
            <h1 className="mt-3 max-w-4xl font-serif text-4xl font-semibold leading-tight sm:text-6xl">
              Orchard Park Location: Mayfield Road & Chinguacousy Road, Caledon
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/85">
              Caivan’s November 2026 amenity map shows the Orchard Park
              area on both sides of Mayfield Road. Use it to find the
              station, shops and parks you’d actually visit, then try those
              routes in person.
            </p>
            <div className="mt-7 flex flex-wrap gap-4">
              <a
                href={ADDRESS.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-sm bg-lime px-5 py-3 text-xs font-bold tracking-[0.14em] text-forest uppercase hover:bg-lime-bright"
              >
                Open Intersection in Google Maps ↗
              </a>
              <a
                href="/documents/orchard-park-amenity-map.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-sm border border-white/35 px-5 py-3 text-xs font-bold tracking-[0.14em] text-white uppercase hover:border-lime hover:text-lime"
              >
                Download Amenity Map PDF ↓
              </a>
            </div>
          </div>
        </section>

        {/* Interactive Explorer */}
        <section className="bg-mist py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <AmenityExplorer />
          </div>
        </section>

        <section aria-labelledby="caledon-resale" className="border-b border-orchard/15 py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <h2 id="caledon-resale" className="max-w-3xl font-serif text-3xl font-semibold text-ink sm:text-4xl">
              What homes are selling for across Caledon
            </h2>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted">
              In October 2026, 74 homes sold across the Town of Caledon
              through TRREB’s MLS® system. The median sale price was
              $982,500 and the average was $1,129,312. Those figures cover
              all home types across the town.
            </p>
            <p className="mt-3 max-w-3xl text-base leading-relaxed text-muted">
              If you’re deciding whether to wait for Orchard Park, compare
              recent sales of the same type of home near Mayfield Road with
              Caivan’s quote once it’s available. Include any upgrades you’d
              pay for and the time you’d spend waiting to move in.
            </p>
            <p className="mt-3 text-xs text-muted">
              Toronto Regional Real Estate Board, <cite>Market Watch</cite>,
              October 2026, all home types.
            </p>
          </div>
        </section>

        {/* Commute & Registration */}
        <section className="py-16 sm:py-20">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_0.95fr] lg:items-start">
            <div className="space-y-6">
              <h2 className="font-serif text-4xl font-semibold text-ink">
                Try your weekday route from Mayfield and Chinguacousy
              </h2>
              <p className="text-base leading-relaxed text-muted">
                Start at the intersection around the time you’d leave for
                work. If you take the train, try the drive to Mount Pleasant GO
                at 1600 Bovaird Drive West in Brampton. Include time to park
                and get to the platform. If you usually drive, time the trip
                from Mayfield Road to your usual Highway 410 entrance.
              </p>
              <ul className="space-y-3 text-sm text-muted">
                <li>
                  <h3 className="text-base font-semibold text-ink">Run one of your usual errands</h3>
                  <p className="mt-1">
                    Try the grocery stop or recreation centre you’d use on a
                    normal week. Start your timing at Mayfield and Chinguacousy
                    until you have the address and street access for a specific lot.
                  </p>
                </li>
                <li>
                  <h3 className="text-base font-semibold text-ink">Check the school by street address</h3>
                  <p className="mt-1">
                    Use the lot’s civic address once it’s assigned. Ask the
                    Peel District School Board or the Dufferin-Peel Catholic
                    District School Board which school serves that address
                    and whether there’s a bus.
                  </p>
                </li>
                <li>
                  <h3 className="text-base font-semibold text-ink">Test the same trip from other sites</h3>
                  <p className="mt-1">
                    If you’re choosing between Caledon, Brampton and Oakville,
                    compare the same commute from each location. Our guides
                    cover{" "}
                    <Link
                      href="/blog/orchard-park-caledon-vs-navera-mayfield-village-brampton"
                      className="font-semibold text-orchard underline"
                    >
                      Navera at Mayfield Village
                    </Link>{" "}
                    and{" "}
                    <Link
                      href="/blog/orchard-park-caledon-vs-five-oaks-oakville-caivan"
                      className="font-semibold text-orchard underline"
                    >
                      Five Oaks Oakville
                    </Link>
                    .
                  </p>
                </li>
              </ul>
            </div>

            <RegisterForm
              variant="light"
              formName="location"
              heading="Request Site Plan & Release Updates"
              subheading="Tell Team Arora what you’d like to see and we’ll follow up as Caivan makes the release documents available."
            />
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
