import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BlogCard } from "@/components/BlogGrid";
import { RegisterForm } from "@/components/RegisterForm";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { BlogPostSchema } from "@/components/StructuredData";
import {
  getPostBySlug,
  POSTS,
  type PostBlock,
  type RichParagraph,
} from "@/lib/posts";
import { CONTACT, formatDate, PROJECT, SITE_URL } from "@/lib/project";

export function generateStaticParams() {
  return POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};

  const url = `${SITE_URL}/blog/${post.slug}`;

  return {
    title: post.title,
    description: post.description,
    keywords: post.keywords,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      url,
      title: post.title,
      description: post.description,
      publishedTime: post.publishedAt,
      modifiedTime: post.modifiedAt,
      authors: [CONTACT.team],
      section: post.category,
      images: [
        {
          url: post.image,
          width: 1920,
          height: 1265,
          alt: post.imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: [post.image],
    },
  };
}

function renderRichParagraph(content: RichParagraph) {
  if (typeof content === "string") return content;

  return content.map((span, idx) => {
    if (!span.href) {
      return <span key={idx}>{span.text}</span>;
    }
    if (span.external) {
      return (
        <a
          key={idx}
          href={span.href}
          target="_blank"
          rel="noopener noreferrer"
        >
          {span.text}
        </a>
      );
    }
    return (
      <Link key={idx} href={span.href}>
        {span.text}
      </Link>
    );
  });
}

function renderBlock(block: PostBlock, idx: number) {
  switch (block.type) {
    case "h2":
      return (
        <h2 key={idx} id={block.id}>
          {block.text}
        </h2>
      );
    case "h3":
      return <h3 key={idx}>{block.text}</h3>;
    case "p":
      return <p key={idx}>{renderRichParagraph(block.content)}</p>;
    case "ul":
      return (
        <ul
          key={idx}
          className="my-5 space-y-3 pl-1 text-base leading-relaxed text-muted"
        >
          {block.items.map((item, i) => (
            <li key={i} className="flex items-start gap-3">
              <span
                aria-hidden="true"
                className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-orchard"
              />
              <span>{renderRichParagraph(item)}</span>
            </li>
          ))}
        </ul>
      );
    case "callout":
      return (
        <aside
          key={idx}
          className="my-7 rounded-sm border-l-4 border-orchard bg-mist p-5"
        >
          <p className="eyebrow text-orchard">{block.title}</p>
          <p className="!mt-2 !mb-0 text-sm leading-relaxed text-ink">
            {block.text}
          </p>
        </aside>
      );
    case "table":
      return (
        <div
          key={idx}
          role="region"
          tabIndex={0}
          aria-labelledby={`article-table-caption-${idx}`}
          className="my-7 overflow-x-auto rounded-sm border border-orchard/20 bg-white"
        >
          <table className="w-full min-w-[540px] border-collapse text-left text-sm">
            <caption
              id={`article-table-caption-${idx}`}
              className="border-b border-orchard/15 bg-mist/70 px-4 py-3 text-left text-xs font-semibold text-muted"
            >
              {block.caption}
            </caption>
            <thead className="bg-canopy text-white">
              <tr>
                {block.headers.map((header) => (
                  <th
                    key={header}
                    scope="col"
                    className="px-4 py-3 text-xs font-bold tracking-wider uppercase"
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-orchard/15">
              {block.rows.map((row, rIdx) => (
                <tr key={rIdx} className="hover:bg-paper">
                  {row.map((cell, cIdx) => (
                    <td
                      key={cIdx}
                      className={`px-4 py-3.5 align-top ${
                        cIdx === 0 ? "font-semibold text-ink" : "text-muted"
                      }`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "image":
      return (
        <figure key={idx} className="my-8">
          <div className="overflow-hidden rounded-sm border border-orchard/15 bg-mist">
            <Image
              src={block.src}
              alt={block.alt}
              width={block.width}
              height={block.height}
              sizes="(max-width: 1024px) 100vw, 760px"
              className="h-auto w-full"
            />
          </div>
          <figcaption className="mt-2.5 text-xs leading-relaxed text-muted">
            {block.caption}
          </figcaption>
        </figure>
      );
  }
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const headings = post.body.filter(
    (block): block is Extract<PostBlock, { type: "h2" }> => block.type === "h2",
  );
  const relatedPosts = POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      <BlogPostSchema post={post} />
      <SiteHeader />

      <main>
        {/* Article Hero */}
        <header className="bg-canopy py-14 text-white sm:py-20">
          <div className="mx-auto max-w-5xl px-5 sm:px-8">
            <nav aria-label="Breadcrumb" className="mb-5 text-xs text-sage">
              <Link href="/" className="hover:text-lime">
                Home
              </Link>{" "}
              <span aria-hidden="true">/</span>{" "}
              <Link href="/blog" className="hover:text-lime">
                Blog & Guides
              </Link>{" "}
              <span aria-hidden="true">/</span>{" "}
              <span className="text-white/80">{post.category}</span>
            </nav>

            <span className="inline-block rounded-sm bg-lime px-3 py-1 text-[10px] font-bold tracking-[0.16em] text-forest uppercase">
              {post.category}
            </span>

            <h1 className="mt-4 font-serif text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
              {post.title}
            </h1>

            <p className="mt-5 max-w-3xl text-base leading-relaxed text-white/85 sm:text-lg">
              {post.description}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-white/15 pt-5 text-xs text-sage">
              <span>By {CONTACT.team}</span>
              <span aria-hidden="true">·</span>
              <time dateTime={post.publishedAt}>
                Published {formatDate(post.publishedAt)}
              </time>
              <span aria-hidden="true">·</span>
              <span>{post.readMinutes} min read</span>
            </div>
          </div>
        </header>

        {/* Article Body + Sticky Sidebar */}
        <section className="py-14 sm:py-16">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-[minmax(0,1fr)_380px] lg:items-start">
            <article className="article-prose max-w-3xl">
              <div className="mb-8 overflow-hidden rounded-sm border border-orchard/15 bg-mist">
                <Image
                  src={post.image}
                  alt={post.imageAlt}
                  width={1920}
                  height={1265}
                  priority
                  sizes="(max-width: 1024px) 100vw, 760px"
                  className="h-auto w-full"
                />
              </div>

              {headings.length > 0 && (
                <nav
                  aria-label="In this guide"
                  className="mb-8 rounded-sm border border-orchard/20 bg-white p-5"
                >
                  <p className="eyebrow text-orchard">In this guide</p>
                  <ol className="mt-3 space-y-2 text-sm">
                    {headings.map((h) => (
                      <li key={h.id}>
                        <a
                          href={`#${h.id}`}
                          className="!font-medium !text-ink !no-underline hover:!text-orchard hover:!underline"
                        >
                          {h.text}
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              )}

              {post.body.map((block, idx) => renderBlock(block, idx))}

              <p className="mt-10 border-t border-orchard/15 pt-6 text-xs leading-relaxed text-muted">
                Independent real estate guide prepared by {CONTACT.team} (
                {CONTACT.brokerage}) for {PROJECT.longName}. Prices, releases,
                and community specifications are set by the builder and subject
                to change without notice. E.&O.E.
              </p>
            </article>

            <aside className="space-y-6 lg:sticky lg:top-28">
              <RegisterForm
                variant="light"
                compact
                formName="blog"
                heading="Get Orchard Park Pricing & Plans"
                subheading="Register with Team Arora for VIP updates when Caivan releases Orchard Park in Caledon."
              />

              <div className="rounded-sm border border-orchard/20 bg-white p-5">
                <p className="eyebrow text-orchard">Explore More Communities</p>
                <ul className="mt-3 space-y-2.5 text-sm">
                  <li>
                    <a
                      href="https://fiveoaksoakville.co"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-ink hover:text-orchard"
                    >
                      Five Oaks Oakville by Caivan ↗
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://www.auralakeviewvillage.org/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-ink hover:text-orchard"
                    >
                      Aura at Lakeview Village (Mississauga) ↗
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://naveraatmayfieldvillage.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-ink hover:text-orchard"
                    >
                      Navera at Mayfield Village (Brampton) ↗
                    </a>
                  </li>
                </ul>
              </div>
            </aside>
          </div>
        </section>

        {/* Related Posts */}
        <section className="bg-mist py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="eyebrow text-orchard">Continue Reading</p>
                <h2 className="mt-2 font-serif text-3xl font-semibold text-ink sm:text-4xl">
                  More Orchard Park & GTA Buyer Guides
                </h2>
              </div>
              <Link
                href="/blog"
                className="text-sm font-bold text-orchard underline underline-offset-4 hover:text-canopy"
              >
                All articles ↗
              </Link>
            </div>
            <div className="mt-10 grid gap-8 md:grid-cols-3">
              {relatedPosts.map((related) => (
                <BlogCard key={related.slug} post={related} />
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
