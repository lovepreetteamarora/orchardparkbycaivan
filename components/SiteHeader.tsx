"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { trackPhoneClick } from "@/components/AnalyticsPageViews";
import { CONTACT, NAV_LINKS, PROJECT } from "@/lib/project";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/15 bg-canopy/95 text-white backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link
          href="/"
          aria-label={`${PROJECT.longName} — Home`}
          className="flex items-center gap-3 transition-opacity hover:opacity-90"
        >
          <Image
            src="/images/orchard-park-wordmark-white.png"
            alt="Orchard Park by Caivan"
            width={118}
            height={55}
            priority
            className="h-9 w-auto sm:h-10"
          />
          <span className="hidden border-l border-white/25 pl-3 text-[11px] font-medium tracking-[0.14em] text-sage uppercase xl:inline-block">
            by Caivan · Caledon
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-6 lg:flex">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-[13px] font-medium text-white/85 transition-colors hover:text-lime"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={`tel:${CONTACT.phone}`}
            onClick={() => trackPhoneClick("header")}
            className="hidden items-center gap-1.5 text-[13px] font-semibold text-sage transition-colors hover:text-white sm:inline-flex"
          >
            <span>{CONTACT.phoneDisplay}</span>
          </a>
          <Link
            href="/#register"
            className="inline-flex items-center gap-1.5 rounded-sm bg-lime px-4 py-2.5 text-[11px] font-bold tracking-[0.14em] text-forest uppercase transition-colors hover:bg-lime-bright"
          >
            <span>VIP Access</span>
            <span aria-hidden="true">↗</span>
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex items-center justify-center rounded-sm border border-white/30 px-3 py-2 text-xs font-semibold text-white transition-colors hover:border-lime hover:text-lime lg:hidden"
          >
            {menuOpen ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="border-t border-white/15 bg-forest px-5 py-6 lg:hidden"
        >
          <ul className="space-y-3.5">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="block py-1 text-base font-medium text-white/90 hover:text-lime"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-col gap-3 border-t border-white/15 pt-5">
            <a
              href={`tel:${CONTACT.phone}`}
              onClick={() => trackPhoneClick("mobile_menu")}
              className="text-sm font-semibold text-lime"
            >
              Call Team Arora: {CONTACT.phoneDisplay}
            </a>
            <Link
              href="/#register"
              onClick={() => setMenuOpen(false)}
              className="inline-flex justify-center rounded-sm bg-lime px-4 py-3 text-xs font-bold tracking-[0.14em] text-forest uppercase"
            >
              Register for Floor Plans & Pricing ↗
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
