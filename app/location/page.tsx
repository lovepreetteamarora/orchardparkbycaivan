import type { Metadata } from "next";
import Link from "next/link";
import { AmenityExplorer } from "@/components/AmenityExplorer";
import { RegisterForm } from "@/components/RegisterForm";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { BreadcrumbSchema } from "@/components/StructuredData";
import { ADDRESS, PROJECT, SITE_URL } from "@/lib/project";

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
              Review Caivan Communities’ official November 24, 2026 Amenity Map
              showing 100+ parks, conservation areas, grocery stores, schools,
              recreation centres, healthcare facilities, Highway 410, GO Train
              access, and the planned Future Highway 413 corridor.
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

        {/* Commute & Registration */}
        <section className="py-16 sm:py-20">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_0.95fr] lg:items-start">
            <div className="space-y-6">
              <p className="eyebrow text-orchard">Neighbourhood Due Diligence</p>
              <h2 className="font-serif text-4xl font-semibold text-ink">
                How to evaluate South Caledon before release day.
              </h2>
              <p className="text-base leading-relaxed text-muted">
                Because {PROJECT.longName} sits directly on the Caledon side of
                Mayfield Road along Chinguacousy Road, residents enjoy a rare
                hybrid: Caledon’s low-density natural setting and Escarpment
                recreation to the north, paired with Mount Pleasant GO, Longo’s,
                Fortinos, FreshCo, Walmart Supercentre, and Brampton Civic
                Hospital immediately south.
              </p>
              <ul className="space-y-3 text-sm text-muted">
                <li className="flex gap-2.5">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-orchard" />
                  <span>
                    <strong className="text-ink">Test your weekday commute:</strong>{" "}
                    Drive Chinguacousy Rd to Mount Pleasant GO or Mayfield Rd to
                    Highway 410 during peak morning hours before selecting a lot.
                  </span>
                </li>
                <li className="flex gap-2.5">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-orchard" />
                  <span>
                    <strong className="text-ink">Verify school boundaries:</strong>{" "}
                    Confirm assigned public and Catholic schools directly with
                    PDSB and DPCDSB once lot civic addresses are established.
                  </span>
                </li>
                <li className="flex gap-2.5">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-orchard" />
                  <span>
                    <strong className="text-ink">Compare neighboring corridors:</strong>{" "}
                    Read our guides comparing Orchard Park with{" "}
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
                  </span>
                </li>
              </ul>
            </div>

            <RegisterForm
              variant="light"
              formName="location"
              heading="Request Site Plan & Release Updates"
              subheading="Be the first to receive Orchard Park’s site plan, lot release map, and pricing package from Team Arora."
            />
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
