import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="py-24">
        <div className="mx-auto max-w-2xl px-5 text-center sm:px-8">
          <p className="eyebrow text-orchard">404 · Page Not Found</p>
          <h1 className="mt-3 font-serif text-5xl font-semibold text-ink">
            We couldn’t find that page.
          </h1>
          <p className="mt-4 text-base text-muted">
            Explore Orchard Park by Caivan’s main overview, official Caledon
            amenity map, or our pre-construction buyer guides.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/"
              className="rounded-sm bg-orchard px-6 py-3 text-xs font-bold tracking-[0.14em] text-white uppercase hover:bg-canopy"
            >
              Back to Home
            </Link>
            <Link
              href="/blog"
              className="rounded-sm border border-orchard/30 bg-white px-6 py-3 text-xs font-bold tracking-[0.14em] text-ink uppercase hover:border-orchard"
            >
              Read Buyer Guides
            </Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
