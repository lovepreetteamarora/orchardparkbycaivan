import type { Metadata } from "next";
import Link from "next/link";
import { FilterableBlogGrid } from "@/components/BlogGrid";
import { RegisterForm } from "@/components/RegisterForm";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { BreadcrumbSchema } from "@/components/StructuredData";
import { POSTS } from "@/lib/posts";
import { PROJECT, SITE_URL } from "@/lib/project";

export const metadata: Metadata = {
  title: "Blog & Caledon Pre-Construction Buyer Guides",
  description:
    "In-depth guides to Orchard Park by Caivan in Caledon: pre-construction buying checklists, Mayfield & Chinguacousy neighbourhood insights, and comparisons with Five Oaks Oakville, Aura Lakeview Village, and Navera.",
  alternates: { canonical: "/blog" },
  openGraph: {
    title: `Blog & Buyer Guides | ${PROJECT.longName}`,
    description:
      "Read factual buyer guides and community comparisons for Orchard Park by Caivan in South Caledon.",
    url: `${SITE_URL}/blog`,
  },
};

export default function BlogIndexPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: SITE_URL },
          { name: "Blog & Guides", url: `${SITE_URL}/blog` },
        ]}
      />
      <SiteHeader />

      <main>
        <section className="bg-canopy py-16 text-white sm:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <nav aria-label="Breadcrumb" className="mb-5 text-xs text-sage">
              <Link href="/" className="hover:text-lime">
                Home
              </Link>{" "}
              <span aria-hidden="true">/</span>{" "}
              <span className="text-white">Blog & Guides</span>
            </nav>
            <p className="eyebrow text-lime">The Orchard Park Journal</p>
            <h1 className="mt-3 max-w-3xl font-serif text-4xl font-semibold leading-tight sm:text-6xl">
              Orchard Park Caledon Buyer Guides & Community Comparisons
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/85">
              Fact-checked articles covering Caivan’s upcoming Orchard Park
              community near Mayfield & Chinguacousy, Ontario pre-construction
              due diligence, and direct comparisons with Five Oaks Oakville,
              Aura at Lakeview Village, and Navera at Mayfield Village.
            </p>
          </div>
        </section>

        <section className="py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <FilterableBlogGrid posts={POSTS} />
          </div>
        </section>

        <section className="bg-mist py-16 sm:py-20">
          <div className="mx-auto max-w-3xl px-5 sm:px-8">
            <RegisterForm
              variant="light"
              formName="blog"
              heading="Want Orchard Park Floor Plans & Pricing First?"
              subheading="Register with Team Arora to receive Caivan’s official Orchard Park brochure, floor plans, and price list as soon as they launch."
            />
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
