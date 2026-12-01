import type { Metadata } from "next";
import Link from "next/link";
import { LeadConversion } from "@/components/LeadConversion";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { TrackedPhoneLink } from "@/components/TrackedPhoneLink";
import { CONTACT, PROJECT, RELATED_COMMUNITIES } from "@/lib/project";

export const metadata: Metadata = {
  title: "Thank You — VIP Registration Received",
  description:
    "Your Orchard Park by Caivan VIP registration has been received by Team Arora.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function ThankYouPage() {
  return (
    <>
      <LeadConversion />
      <SiteHeader />

      <main className="py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <div className="rounded-sm border border-orchard/25 bg-white p-8 shadow-sm sm:p-12">
            <span className="inline-block rounded-sm bg-lime px-3 py-1 text-[10px] font-bold tracking-[0.16em] text-forest uppercase">
              VIP Registration Confirmed
            </span>
            <h1 className="mt-4 font-serif text-4xl font-semibold text-ink sm:text-5xl">
              Thank you for registering for {PROJECT.longName}.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-muted">
              {CONTACT.team} has received your request for Orchard Park in South
              Caledon. We’ll follow up with the information you requested as
              Caivan Communities makes it available.
            </p>

            {/* Immediate resources */}
            <div className="mt-8 grid gap-4 border-t border-orchard/15 pt-8 sm:grid-cols-2">
              <a
                href="/documents/orchard-park-amenity-map.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-sm bg-orchard px-5 py-4 text-xs font-bold tracking-[0.12em] text-white uppercase transition-colors hover:bg-canopy"
              >
                <span>Download Caivan Amenity Map (PDF)</span>
                <span aria-hidden="true">↓</span>
              </a>
              <Link
                href="/blog/orchard-park-caledon-by-caivan-complete-buyers-guide"
                className="flex items-center justify-between rounded-sm border border-orchard/30 bg-mist px-5 py-4 text-xs font-bold tracking-[0.12em] text-ink uppercase transition-colors hover:border-orchard"
              >
                <span>Read the Complete Buyer’s Guide</span>
                <span aria-hidden="true">↗</span>
              </Link>
            </div>

            <div className="mt-8 rounded-sm bg-paper p-5 text-sm text-muted">
              <p className="font-semibold text-ink">
                Want to speak with {CONTACT.agent} today?
              </p>
              <p className="mt-1">
                Call{" "}
                <TrackedPhoneLink
                  placement="thank_you"
                  className="font-bold text-orchard underline underline-offset-4"
                >
                  {CONTACT.phoneDisplay}
                </TrackedPhoneLink>{" "}
                or email{" "}
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="font-semibold text-orchard underline underline-offset-4"
                >
                  {CONTACT.email}
                </a>
                .
              </p>
            </div>

            {/* Sister projects */}
            <div className="mt-10 border-t border-orchard/15 pt-8">
              <p className="eyebrow text-orchard">
                While you wait for Orchard Park’s launch
              </p>
              <h2 className="mt-2 font-serif text-2xl font-semibold text-ink">
                Explore already-released sister communities
              </h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-3">
                {RELATED_COMMUNITIES.map((community) => (
                  <a
                    key={community.url}
                    href={community.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-sm border border-orchard/20 p-4 transition-colors hover:border-orchard hover:bg-mist/60"
                  >
                    <p className="text-xs font-bold text-orchard uppercase">
                      {community.city}
                    </p>
                    <p className="mt-1 font-serif text-xl font-semibold text-ink">
                      {community.name} ↗
                    </p>
                    <p className="mt-1 text-xs text-muted">
                      {community.homeTypes}
                    </p>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>

      <SiteFooter />
    </>
  );
}
