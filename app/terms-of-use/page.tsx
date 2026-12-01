import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { CONTACT, DATES, formatDate, PROJECT, SITE_URL } from "@/lib/project";

export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "Independent brokerage disclosures, accuracy notices, and terms of use for orchardparkbycaivan.com.",
  alternates: { canonical: "/terms-of-use" },
};

export default function TermsOfUsePage() {
  return (
    <>
      <SiteHeader />
      <main className="py-16 sm:py-20">
        <div className="article-prose mx-auto max-w-3xl px-5 sm:px-8">
          <p className="eyebrow text-orchard">Legal & Brokerage Disclosure</p>
          <h1 className="mt-2 font-serif text-4xl font-semibold text-ink sm:text-5xl">
            Terms of Use
          </h1>
          <p className="mt-3 text-xs text-muted">
            Last reviewed:{" "}
            <time dateTime={DATES.modified}>{formatDate(DATES.modified)}</time> ·{" "}
            {SITE_URL}
          </p>

          <h2>1. Independent real estate website</h2>
          <p>
            <strong>orchardparkbycaivan.com</strong> is operated independently
            by{" "}
            <strong>
              {CONTACT.agent}, {CONTACT.team} ({CONTACT.brokerage})
            </strong>
            . We do not represent the developer, {PROJECT.builderLegal}, and
            this website is not an official builder website. All trademarks,
            logos, and community artwork remain the property of their respective
            owners.
          </p>

          <h2>2. Information accuracy & artist’s concepts</h2>
          <p>
            All community descriptions, renderings, amenity maps, and buyer
            guides are provided for general informational purposes only.
            Renderings and area maps are artist’s concepts. Pricing, floor
            plans, lot availability, deposit structures, incentives, school
            boundaries, infrastructure projects (including Future Highway 413),
            and closing dates are subject to change without notice by the
            builder or relevant authorities.
          </p>

          <h2>3. No property reservation or legal advice</h2>
          <p>
            Submitting a form on this website requests information and buyer
            representation follow-up from {CONTACT.team}. It does not reserve a
            lot, guarantee VIP allocation, or establish an Agreement of Purchase
            and Sale. Nothing on this site constitutes legal, mortgage, or tax
            advice — consult qualified Ontario professionals before purchasing
            pre-construction real estate.
          </p>

          <h2>4. Non-solicitation</h2>
          <p>
            This website is not intended to solicit buyers or sellers currently
            under an active representation agreement with another real estate
            brokerage. E.&O.E.
          </p>

          <p className="pt-4">
            <Link href="/">← Return to Orchard Park by Caivan</Link>
          </p>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
