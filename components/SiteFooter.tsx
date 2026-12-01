import Image from "next/image";
import Link from "next/link";
import { TrackedPhoneLink } from "@/components/TrackedPhoneLink";
import {
  ADDRESS,
  CONTACT,
  DATES,
  DISCLAIMER,
  formatDate,
  NAV_LINKS,
  PROJECT,
  RELATED_COMMUNITIES,
} from "@/lib/project";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-forest text-white">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        {/* Top invitation row */}
        <div className="flex flex-col justify-between gap-8 border-b border-white/15 pb-12 md:flex-row md:items-end">
          <div>
            <Image
              src="/images/orchard-park-wordmark-white.png"
              alt={PROJECT.longName}
              width={154}
              height={72}
              className="h-12 w-auto"
            />
            <p className="mt-4 max-w-md text-sm leading-relaxed text-sage/85">
              {PROJECT.homeTypes} by {PROJECT.builderLegal} near{" "}
              {ADDRESS.intersection} in {ADDRESS.municipality},{" "}
              {ADDRESS.regionName}. {PROJECT.tagline}
            </p>
          </div>
          <div className="md:text-right">
            <p className="eyebrow text-lime">Your next chapter in Caledon</p>
            <Link
              href="/#register"
              className="mt-2 inline-block font-serif text-3xl font-medium text-white transition-colors hover:text-lime sm:text-4xl"
            >
              Join the Orchard Park VIP list ↗
            </Link>
          </div>
        </div>

        {/* Multi-column navigation + Cross-linked GTA Communities */}
        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <nav aria-label="Footer navigation">
            <p className="eyebrow text-lime">Explore Orchard Park</p>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-lime"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/#buyer-resources" className="transition-colors hover:text-lime">
                  Floor Plans, Price List &amp; Site Plan
                </Link>
              </li>
              <li>
                <a
                  href={PROJECT.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-lime"
                >
                  Official Caivan Orchard Park Page ↗
                </a>
              </li>
            </ul>
          </nav>

          <nav aria-label="Related Caivan and GTA communities">
            <p className="eyebrow text-lime">Related GTA Communities</p>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              {RELATED_COMMUNITIES.map((community) => (
                <li key={community.url}>
                  <a
                    href={community.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-lime"
                  >
                    {community.name} ({community.city}) ↗
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={CONTACT.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-lime"
                >
                  Team Arora Pre-Construction Hub ↗
                </a>
              </li>
            </ul>
          </nav>

          <div>
            <p className="eyebrow text-lime">Buyer Comparisons</p>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              <li>
                <Link
                  href="/blog/orchard-park-caledon-by-caivan-complete-buyers-guide"
                  className="transition-colors hover:text-lime"
                >
                  Orchard Park Complete Buyer’s Guide
                </Link>
              </li>
              <li>
                <Link
                  href="/blog/orchard-park-caledon-vs-five-oaks-oakville-caivan"
                  className="transition-colors hover:text-lime"
                >
                  Orchard Park vs. Five Oaks Oakville
                </Link>
              </li>
              <li>
                <Link
                  href="/blog/orchard-park-caledon-vs-aura-lakeview-village-mississauga"
                  className="transition-colors hover:text-lime"
                >
                  Orchard Park vs. Aura Lakeview Village
                </Link>
              </li>
              <li>
                <Link
                  href="/blog/orchard-park-caledon-vs-navera-mayfield-village-brampton"
                  className="transition-colors hover:text-lime"
                >
                  Orchard Park vs. Navera at Mayfield Village
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="eyebrow text-lime">Independent Representation</p>
            <p className="mt-4 text-sm font-semibold text-white">
              {CONTACT.agent} · {CONTACT.team}
            </p>
            <p className="mt-1 text-xs text-sage/85">{CONTACT.brokerage}</p>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <TrackedPhoneLink
                  placement="footer"
                  className="font-semibold text-lime hover:underline"
                >
                  {CONTACT.phoneDisplay}
                </TrackedPhoneLink>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="text-white/80 transition-colors hover:text-lime"
                >
                  {CONTACT.email}
                </a>
              </li>
            </ul>
            <p className="mt-4 text-xs text-sage/75">
              Community reference: {ADDRESS.intersection},{" "}
              {ADDRESS.municipality}, {ADDRESS.region}
            </p>
          </div>
        </div>

        {/* Legal & freshness bar */}
        <div className="mt-12 border-t border-white/15 pt-8">
          <p className="max-w-5xl text-[11px] leading-relaxed text-sage/75">
            {DISCLAIMER}
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 text-[11px] text-sage/75">
            <div className="flex flex-wrap gap-5">
              <Link href="/privacy-policy" className="underline underline-offset-4 hover:text-lime">
                Privacy Policy
              </Link>
              <Link href="/terms-of-use" className="underline underline-offset-4 hover:text-lime">
                Terms of Use
              </Link>
              <Link href="/sitemap.xml" className="underline underline-offset-4 hover:text-lime">
                Sitemap
              </Link>
            </div>
            <p>
              Information checked{" "}
              <time dateTime={DATES.modified}>{formatDate(DATES.modified)}</time>{" "}
              · © 2026 {CONTACT.team}.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
