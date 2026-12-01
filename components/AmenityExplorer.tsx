"use client";

import Image from "next/image";
import { useState } from "react";
import { trackResourceDownload } from "@/components/AnalyticsPageViews";
import { AMENITY_CATEGORIES } from "@/lib/project";

export function AmenityExplorer() {
  const [activeId, setActiveId] = useState<string>(AMENITY_CATEGORIES[0].id);
  const [mapZoomOpen, setMapZoomOpen] = useState(false);

  const activeCategory =
    AMENITY_CATEGORIES.find((cat) => cat.id === activeId) ??
    AMENITY_CATEGORIES[0];

  return (
    <div className="grid gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:items-start">
      {/* Official Caivan Amenity Map visual + PDF download */}
      <div className="rounded-sm border border-orchard/20 bg-white p-4 shadow-sm sm:p-5">
        <button
          type="button"
          onClick={() => setMapZoomOpen(true)}
          className="group relative block w-full overflow-hidden rounded-sm bg-mist text-left"
          aria-label="Enlarge Caivan Orchard Park Amenity Map"
        >
          <Image
            src="/images/orchard-park-amenity-map.jpg"
            alt="Official Caivan Orchard Park Amenity Map showing Mayfield Road, Chinguacousy Road, Future Highway 413, Highway 410, GO Train line, Heart Lake Conservation Park, schools, parks, and shopping"
            width={2000}
            height={1305}
            sizes="(max-width: 1024px) 100vw, 55vw"
            className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.02]"
          />
          <span className="absolute right-3 bottom-3 rounded-sm bg-canopy/90 px-3 py-1.5 text-[11px] font-semibold tracking-wider text-lime uppercase backdrop-blur-sm">
            Click to Enlarge Map ⤢
          </span>
        </button>

        <div className="mt-4 flex flex-col justify-between gap-4 border-t border-orchard/15 pt-4 sm:flex-row sm:items-center">
          <div>
            <p className="eyebrow text-orchard">Official Builder Area Map</p>
            <p className="mt-1 text-xs text-muted">
              Caivan Orchard Park Amenity Map (November 24, 2026) · 100+ nearby
              parks, schools, transit & shopping landmarks.
            </p>
          </div>
          <a
            href="/documents/orchard-park-amenity-map.pdf"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackResourceDownload("orchard-park-amenity-map.pdf")
            }
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-sm bg-orchard px-4 py-2.5 text-xs font-bold tracking-[0.12em] text-white uppercase transition-colors hover:bg-canopy"
          >
            <span>Download Full PDF</span>
            <span aria-hidden="true">↓</span>
          </a>
        </div>
      </div>

      {/* Interactive tabbed directory */}
      <div className="rounded-sm border border-orchard/20 bg-white p-6 shadow-sm sm:p-7">
        <p className="eyebrow text-orchard">Verified Area Directory</p>
        <h3 className="mt-2 font-serif text-3xl font-semibold text-ink">
          Around Mayfield & Chinguacousy
        </h3>
        <p className="mt-2 text-sm text-muted">
          Explore destinations directly listed on Caivan’s Orchard Park Amenity
          Map across seven everyday categories.
        </p>

        {/* Category tabs */}
        <div
          role="tablist"
          aria-label="Nearby Orchard Park amenity categories"
          className="mt-5 flex flex-wrap gap-2"
        >
          {AMENITY_CATEGORIES.map((category) => {
            const isActive = category.id === activeCategory.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveId(category.id)}
                className={`rounded-sm px-3.5 py-2 text-xs font-semibold transition-colors ${
                  isActive
                    ? "bg-canopy text-lime"
                    : "bg-mist text-ink hover:bg-sage/45"
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        {/* Tab panel */}
        <div role="tabpanel" className="mt-6 border-t border-orchard/15 pt-5">
          <p className="text-sm font-medium text-ink">
            {activeCategory.summary}
          </p>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {activeCategory.items.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2 text-sm text-muted"
              >
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-orchard"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          {activeCategory.note && (
            <p className="mt-5 rounded-sm border-l-2 border-orchard bg-mist/80 p-3 text-xs leading-relaxed text-muted">
              {activeCategory.note}
            </p>
          )}
        </div>
      </div>

      {/* Fullscreen map modal */}
      {mapZoomOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Enlarged Orchard Park Amenity Map"
          className="fixed inset-0 z-50 flex items-center justify-center bg-forest/90 p-4 backdrop-blur-sm"
          onClick={() => setMapZoomOpen(false)}
        >
          <div
            className="relative max-h-[92vh] w-full max-w-6xl overflow-auto rounded-sm bg-white p-3 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between gap-4 border-b border-orchard/15 pb-2.5">
              <p className="text-sm font-semibold text-ink">
                Orchard Park by Caivan — Official Caledon Amenity Map
              </p>
              <div className="flex items-center gap-3">
                <a
                  href="/documents/orchard-park-amenity-map.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackResourceDownload("orchard-park-amenity-map.pdf")
                  }
                  className="rounded-sm bg-orchard px-3 py-1.5 text-xs font-bold text-white hover:bg-canopy"
                >
                  Open PDF with Legend ↗
                </a>
                <button
                  type="button"
                  onClick={() => setMapZoomOpen(false)}
                  className="rounded-sm border border-orchard/30 px-3 py-1.5 text-xs font-semibold text-ink hover:bg-mist"
                >
                  Close ✕
                </button>
              </div>
            </div>
            <Image
              src="/images/orchard-park-amenity-map.jpg"
              alt="Enlarged Caivan Orchard Park Amenity Map for Mayfield and Chinguacousy in Caledon"
              width={2000}
              height={1305}
              className="h-auto w-full"
            />
          </div>
        </div>
      )}
    </div>
  );
}
