import Image from "next/image";
import Link from "next/link";
import { AmenityExplorer } from "@/components/AmenityExplorer";
import { BlogCard } from "@/components/BlogGrid";
import { BuyerResources } from "@/components/BuyerResources";
import { FaqAccordion } from "@/components/FaqAccordion";
import { RegisterForm } from "@/components/RegisterForm";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { HomeStructuredData } from "@/components/StructuredData";
import { TrackedPhoneLink } from "@/components/TrackedPhoneLink";
import { POSTS } from "@/lib/posts";
import {
  ADDRESS,
  BUYER_PILLARS,
  CONTACT,
  DATES,
  HOME_COLLECTIONS,
  KEY_FACTS,
  PROJECT,
  RELATED_COMMUNITIES,
} from "@/lib/project";

export default function HomePage() {
  const featuredPosts = POSTS.slice(0, 3);

  return (
    <>
      <HomeStructuredData />
      <SiteHeader />

      <main id="top">
        {/* ------------------------------------------------------------ Hero */}
        <section className="relative isolate overflow-hidden bg-forest text-white">
          <Image
            src="/images/orchard-park-aerial.jpg"
            alt="Artist’s aerial concept of Orchard Park by Caivan in Caledon showing community pond, walking trails, homes, and surrounding green space"
            fill
            priority
            sizes="100vw"
            className="-z-20 object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-linear-to-b from-forest/85 via-forest/75 via-40% to-canopy/40 lg:bg-linear-to-r lg:from-forest/90 lg:via-canopy/75 lg:via-50% lg:to-canopy/25"
          />

          <div className="mx-auto grid max-w-7xl gap-12 px-5 pt-14 pb-16 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:py-20">
            <div>
              <p className="inline-flex items-center gap-2.5 rounded-sm border border-sage/45 bg-canopy/75 px-3.5 py-1.5 text-[11px] font-bold tracking-[0.18em] text-ivory uppercase backdrop-blur-sm">
                <span aria-hidden="true" className="h-2 w-2 rounded-full bg-sage" />
                {PROJECT.status}
              </p>

              <h1 className="mt-6 font-serif text-5xl font-semibold leading-[0.98] tracking-tight text-white sm:text-6xl lg:text-7xl">
                Orchard Park{" "}
                <span className="block font-normal italic text-ivory">
                  Caledon by Caivan
                </span>
              </h1>

              <p className="mt-5 font-serif text-2xl leading-snug text-sage sm:text-3xl">
                Singles & Townhomes near Mayfield & Chinguacousy.
              </p>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-white/85">
                Welcome to Orchard Park — a thoughtfully designed new Caivan
                community in South Caledon built for modern family living, with
                parkland trails, a landscaped pond, and everyday convenience at
                your doorstep.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#collections"
                  className="inline-flex items-center gap-2 rounded-sm border border-ivory bg-forest/50 px-6 py-3.5 text-xs font-bold tracking-[0.14em] text-ivory uppercase transition-colors hover:bg-ivory hover:text-forest"
                >
                  <span>Explore Singles & Towns</span>
                  <span aria-hidden="true">↓</span>
                </a>
                <Link
                  href="/location"
                  className="inline-flex items-center gap-2 rounded-sm border border-ivory/65 bg-forest/40 px-6 py-3.5 text-xs font-bold tracking-[0.14em] text-ivory uppercase backdrop-blur-sm transition-colors hover:border-ivory hover:bg-forest/75"
                >
                  <span>View Amenity Map</span>
                  <span aria-hidden="true">↗</span>
                </Link>
              </div>

              <p className="mt-8 text-[11px] text-white/85">
                Artist’s concept by Caivan Communities. Subject to change.
                Independent brokerage site by {CONTACT.team}.
              </p>
            </div>

            <div className="scroll-mt-24">
              <RegisterForm
                variant="dark"
                compact
                formName="hero"
                heading="Register for VIP Release Access"
                subheading="Get Orchard Park floor plans, lot widths, and first-release pricing from Team Arora the moment Caivan announces them."
              />
            </div>
          </div>
        </section>

        {/* -------------------------------------------- Key Facts */}
        <section
          aria-label="Orchard Park key facts"
          className="border-b border-orchard/20 bg-mist text-forest"
        >
          <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-forest/15 px-5 py-7 sm:grid-cols-2 sm:divide-y-0 sm:px-8 lg:grid-cols-4 lg:divide-x">
            {KEY_FACTS.map((fact) => (
              <div
                key={fact.label}
                className="py-3 sm:px-5 lg:py-1 lg:first:pl-0 lg:last:pr-0"
              >
                <p className="eyebrow text-forest">{fact.label}</p>
                <p className="mt-1 font-serif text-2xl font-semibold leading-tight text-forest sm:text-3xl">
                  {fact.value}
                </p>
                <p className="mt-1 text-xs text-forest/80">{fact.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ------------------------------------------------ Community Overview */}
        <section id="overview" className="py-20 sm:py-24">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
            <div>
              <p className="eyebrow text-orchard">Discover Orchard Park</p>
              <h2 className="mt-3 font-serif text-4xl font-semibold leading-[1.06] text-ink sm:text-5xl lg:text-6xl">
                Room for the things that matter most.
              </h2>
              <p className="mt-5 text-sm text-muted">
                Checked against Caivan’s official Orchard Park release page on{" "}
                {DATES.checkedLabel}.
              </p>
            </div>

            <div className="space-y-5">
              <p className="font-serif text-2xl leading-relaxed text-ink sm:text-3xl">
                Open skies, winding trails, and quiet South Caledon streets —
                just across Mayfield Road from Brampton’s shops, transit, and
                everyday essentials.
              </p>
              <p className="text-base leading-relaxed text-muted">
                <strong>Orchard Park by Caivan</strong> brings a brand-new
                master-planned community of{" "}
                <strong>Single Detached Homes and Townhomes</strong> to{" "}
                {ADDRESS.intersection} in Caledon. Designed around green space
                and a scenic stormwater pond with multi-use trails, the
                neighbourhood offers families space to settle in for the long
                term while staying connected to Highway 410, Mount Pleasant GO,
                and the planned Future Highway 413 corridor.
              </p>
              <p className="text-base leading-relaxed text-muted">
                Because Caivan has not yet published Orchard Park’s first
                official price list or floor-plan portfolio, early registration
                is the smartest step you can take. Registering with{" "}
                <strong>{CONTACT.team}</strong> gives you independent buyer
                representation, objective side-by-side comparisons across Peel
                and Halton, and immediate release-day notifications.
              </p>
              <div className="flex flex-wrap gap-6 pt-2">
                <a
                  href="#register"
                  className="inline-flex items-center gap-1.5 border-b-2 border-orchard pb-1 text-sm font-bold text-orchard transition-colors hover:border-canopy hover:text-canopy"
                >
                  Join VIP release alerts ↗
                </a>
                <Link
                  href="/blog/orchard-park-caledon-by-caivan-complete-buyers-guide"
                  className="inline-flex items-center gap-1.5 border-b border-muted/50 pb-1 text-sm font-semibold text-ink transition-colors hover:border-orchard hover:text-orchard"
                >
                  Read the complete buyer’s guide ↗
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ------------------------------------ Full-bleed Orchard Park Illustration Banner */}
        <section className="relative isolate min-h-[460px] overflow-hidden bg-orchard sm:min-h-[540px]">
          <Image
            src="/images/orchard-park-landscape.jpg"
            alt="Caivan Orchard Park illustrated green hillside with family cycling along sunlit meadow trails"
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="relative mx-auto flex min-h-[460px] max-w-7xl items-end px-5 py-10 sm:min-h-[540px] sm:px-8">
            <div className="max-w-lg rounded-sm bg-orchard/95 p-7 text-white shadow-2xl backdrop-blur-sm sm:p-10">
              <p className="eyebrow text-lime">Modern Caledon Living</p>
              <h2 className="mt-2 font-serif text-3xl font-semibold leading-tight sm:text-4xl">
                A new South Caledon neighbourhood shaped by nature.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/90">
                Weekend bike rides, conservation trails at Heart Lake and Forks
                of the Credit, and family-friendly parks right outside your
                front door.
              </p>
              <p className="mt-4 text-[11px] text-sage">
                Artwork © Caivan Communities · Orchard Park Caledon concept.
              </p>
            </div>
          </div>
        </section>

        {/* -------------------------------------------- Home Collections (Singles & Towns) */}
        <section id="collections" className="bg-mist py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="eyebrow text-orchard">Planned Home Collections</p>
                <h2 className="mt-2 font-serif text-4xl font-semibold leading-tight text-ink sm:text-5xl">
                  Singles & Townhomes coming soon to Orchard Park.
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-muted">
                Exact model names, lot frontages, square footages, and starting
                prices will be announced at Caivan’s first release. Choose your
                preferred format below to get notified first.
              </p>
            </div>

            <div className="mt-12 grid gap-8 lg:grid-cols-2">
              {HOME_COLLECTIONS.map((col) => (
                <article
                  key={col.id}
                  className="flex flex-col justify-between rounded-sm border border-orchard/20 bg-white p-7 shadow-sm transition-colors hover:border-orchard sm:p-9"
                >
                  <div>
                    <span className="inline-block rounded-sm bg-canopy px-3 py-1 text-[10px] font-bold tracking-[0.16em] text-lime uppercase">
                      {col.badge}
                    </span>
                    <h3 className="mt-4 font-serif text-3xl font-semibold text-ink sm:text-4xl">
                      {col.name}
                    </h3>
                    <p className="mt-2 font-serif text-xl italic text-orchard">
                      {col.headline}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                      {col.description}
                    </p>

                    <div className="mt-6 border-t border-orchard/15 pt-5">
                      <p className="eyebrow text-orchard">Best Suited For</p>
                      <p className="mt-1 text-sm font-medium text-ink">
                        {col.idealFor}
                      </p>
                    </div>

                    <ul className="mt-5 space-y-2.5">
                      {col.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-muted"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-lime ring-2 ring-orchard"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 border-t border-orchard/15 pt-6">
                    <a
                      href="#register"
                      className="inline-flex items-center gap-2 rounded-sm bg-orchard px-5 py-3 text-xs font-bold tracking-[0.14em] text-white uppercase transition-colors hover:bg-canopy"
                    >
                      <span>Request {col.interestValue} Release Package</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <BuyerResources />

        {/* -------------------------------------------- Why Orchard Park Pillars */}
        <section className="py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="max-w-2xl">
              <p className="eyebrow text-orchard">Why Caledon Buyers Are Watching</p>
              <h2 className="mt-2 font-serif text-4xl font-semibold leading-tight text-ink sm:text-5xl">
                Four reasons Orchard Park stands out in Peel Region.
              </h2>
            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {BUYER_PILLARS.map((pillar) => (
                <div
                  key={pillar.eyebrow}
                  className="rounded-sm border-t-4 border-orchard bg-white p-6 shadow-sm"
                >
                  <p className="eyebrow text-orchard">{pillar.eyebrow}</p>
                  <h3 className="mt-3 font-serif text-2xl font-semibold text-ink">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {pillar.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ------------------------------------ Location & Official Amenity Map */}
        <section id="location" className="bg-mist py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="eyebrow text-orchard">
                  {ADDRESS.intersection} · {ADDRESS.municipality}
                </p>
                <h2 className="mt-2 font-serif text-4xl font-semibold leading-tight text-ink sm:text-5xl">
                  Location, transit & official Amenity Map.
                </h2>
              </div>
              <Link
                href="/location"
                className="inline-flex items-center gap-1.5 border-b-2 border-orchard pb-1 text-sm font-bold text-orchard transition-colors hover:border-canopy hover:text-canopy"
              >
                Open full Caledon location & transit guide ↗
              </Link>
            </div>

            <AmenityExplorer />
          </div>
        </section>

        {/* -------------------------------------------- About Caivan Communities */}
        <section id="builder" className="bg-canopy py-20 text-white sm:py-24">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
            <div className="border-l-4 border-lime pl-6">
              <p className="eyebrow text-lime">The Builder</p>
              <p className="mt-3 font-serif text-5xl tracking-[0.14em] text-white uppercase sm:text-7xl">
                CAIVAN
              </p>
              <p className="mt-3 text-xs tracking-wider text-sage uppercase">
                Integrated Land Development · Architecture · Design Studio
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="font-serif text-4xl font-semibold leading-tight text-white sm:text-5xl">
                Crafted by Caivan Communities across the GTA & Ottawa.
              </h2>
              <p className="text-base leading-relaxed text-white/85">
                Caivan Communities is one of Ontario’s fastest-growing
                master-planned community developers, integrating land acquisition,
                community planning, advanced building construction (ABIC
                Builds), and its curated Design Studio under one roof.
              </p>
              <p className="text-base leading-relaxed text-white/80">
                In the Greater Toronto Area, Caivan’s footprint spans Caledon
                (Orchard Park, Summer Valley, Oak Valley, Winding Walk),
                Brampton (Arbor West), Oakville (Five Oaks, Bronte Trails), and
                Mississauga (Aura at Lakeview Village).
              </p>
              <div className="pt-2">
                <a
                  href={PROJECT.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border-b border-lime pb-1 text-sm font-semibold text-lime transition-colors hover:text-white"
                >
                  View Caivan’s official Orchard Park community page ↗
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* --------------------------- Cross-Links: Related Caivan & Team Arora Communities */}
        <section id="communities" className="py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="eyebrow text-orchard">
                  Compare GTA West Pre-Construction Communities
                </p>
                <h2 className="mt-2 font-serif text-4xl font-semibold leading-tight text-ink sm:text-5xl">
                  Also exploring Oakville, Mississauga, or Brampton?
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-muted">
                Compare Orchard Park Caledon side by side with our sister Caivan
                and Mayfield-corridor pre-construction websites operated by{" "}
                {CONTACT.team}.
              </p>
            </div>

            <div className="mt-12 grid gap-7 lg:grid-cols-3">
              {RELATED_COMMUNITIES.map((item) => (
                <article
                  key={item.url}
                  className="flex flex-col justify-between rounded-sm border border-orchard/20 bg-white p-7 shadow-sm transition-all hover:border-orchard hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-sm bg-mist px-2.5 py-1 text-[10px] font-bold tracking-[0.14em] text-orchard uppercase">
                        {item.city}
                      </span>
                      <span className="text-xs font-medium text-muted">
                        {item.builder}
                      </span>
                    </div>
                    <h3 className="mt-4 font-serif text-3xl font-semibold text-ink">
                      {item.name}
                    </h3>
                    <p className="mt-1 text-xs font-semibold text-orchard">
                      {item.intersection} · {item.homeTypes}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-muted">
                      {item.highlight}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-col gap-3 border-t border-orchard/15 pt-5">
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-between rounded-sm bg-canopy px-4 py-2.5 text-xs font-bold tracking-[0.12em] text-lime uppercase transition-colors hover:bg-orchard hover:text-white"
                    >
                      <span>{item.ctaLabel}</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                    <Link
                      href={`/blog/${item.comparisonSlug}`}
                      className="text-xs font-semibold text-orchard underline underline-offset-4 hover:text-canopy"
                    >
                      Read Orchard Park vs. {item.name} guide →
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* -------------------------------------------- Orchard Park Blog & Buyer Guides */}
        <section id="blog" className="bg-mist py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="eyebrow text-orchard">The Orchard Park Journal</p>
                <h2 className="mt-2 font-serif text-4xl font-semibold leading-tight text-ink sm:text-5xl">
                  Caledon buyer guides & community comparisons.
                </h2>
              </div>
              <Link
                href="/blog"
                className="inline-flex items-center gap-1.5 border-b-2 border-orchard pb-1 text-sm font-bold text-orchard transition-colors hover:border-canopy hover:text-canopy"
              >
                Explore all {POSTS.length} guides & articles ↗
              </Link>
            </div>

            <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {featuredPosts.map((post) => (
                <BlogCard key={post.slug} post={post} />
              ))}
            </div>
          </div>
        </section>

        {/* ------------------------------------------------ FAQ Section */}
        <section id="faq" className="py-20 sm:py-24">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.75fr_1.25fr]">
            <div>
              <p className="eyebrow text-orchard">Clear, Honest Answers</p>
              <h2 className="mt-2 font-serif text-4xl font-semibold leading-tight text-ink sm:text-5xl">
                Orchard Park Caledon FAQ.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                Factual answers based on Caivan’s published Orchard Park
                information and November 2026 Amenity Map — without invented
                prices or unverified guesses.
              </p>
              <div className="mt-6">
                <a
                  href="#register"
                  className="inline-flex items-center gap-1.5 border-b-2 border-orchard pb-1 text-sm font-bold text-orchard hover:text-canopy"
                >
                  Have a specific question? Ask Team Arora ↗
                </a>
              </div>
            </div>

            <FaqAccordion />
          </div>
        </section>

        {/* ------------------------------------ Final Orchard Green Registration Band */}
        <section
          id="register"
          className="scroll-mt-20 bg-orchard py-20 text-white sm:py-24"
        >
          <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
            <div>
              <p className="eyebrow text-lime">VIP First-Release Priority</p>
              <h2 className="mt-3 font-serif text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
                Register for Orchard Park by Caivan.
              </h2>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-white/90">
                Tell Team Arora whether you are looking for a Townhome or Single
                Detached Home near Mayfield & Chinguacousy. We will send you
                official Caivan floor plans, price lists, deposit schedules, and
                incentive details the moment they are released.
              </p>

              <div className="mt-8 space-y-2 border-t border-white/25 pt-6 text-sm">
                <p className="font-semibold text-lime">
                  {CONTACT.agent} · {CONTACT.team}
                </p>
                <p className="text-white/80">{CONTACT.brokerage}</p>
                <p className="pt-2">
                  Direct:{" "}
                  <TrackedPhoneLink
                    placement="register_section"
                    className="font-bold text-lime underline underline-offset-4"
                  >
                    {CONTACT.phoneDisplay}
                  </TrackedPhoneLink>
                </p>
                <p>
                  Email:{" "}
                  <a
                    href={`mailto:${CONTACT.email}`}
                    className="underline underline-offset-4 hover:text-lime"
                  >
                    {CONTACT.email}
                  </a>
                </p>
              </div>
            </div>

            <RegisterForm
              variant="dark"
              formName="register"
              heading="Request the Orchard Park VIP Package"
              subheading="Complete this form to receive launch alerts, floor plans, pricing, and independent buyer guidance from Team Arora."
            />
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
