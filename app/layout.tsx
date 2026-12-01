import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import {
  GoogleTagManagerNoScript,
  GoogleTracking,
} from "@/components/GoogleTracking";
import { analyticsConfig } from "@/lib/analytics-config";
import { PROJECT, SITE_URL } from "@/lib/project";

const jakarta = localFont({
  src: "./fonts/jakarta-variable.woff2",
  weight: "400 700",
  style: "normal",
  variable: "--font-jakarta",
  display: "swap",
});

const cormorant = localFont({
  src: [
    {
      path: "./fonts/cormorant-variable.woff2",
      weight: "400 700",
      style: "normal",
    },
    {
      path: "./fonts/cormorant-italic-variable.woff2",
      weight: "400 700",
      style: "italic",
    },
  ],
  variable: "--font-cormorant",
  display: "swap",
});

const defaultTitle = PROJECT.seoTitle;
const defaultDescription = "Orchard Park by Caivan is bringing new townhomes and detached homes to Caledon. Request floor plans, the price list, site plan and deposit details from Team Arora.";

export const viewport: Viewport = {
  themeColor: "#243419",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: defaultTitle,
    template: `%s | ${PROJECT.longName}`,
  },
  description: defaultDescription,
  keywords: [
    "Orchard Park by Caivan",
    "Orchard Park Caledon",
    "Caivan Caledon",
    "Orchard Park Homes",
    "new homes Mayfield and Chinguacousy",
    "Caledon pre-construction townhomes",
    "Caledon pre-construction detached homes",
    "South Caledon new homes",
    "Caivan Communities GTA",
    "Orchard Park Caledon floor plans",
    "Orchard Park Caledon prices",
    "Team Arora Caledon",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: PROJECT.longName,
    title: defaultTitle,
    description: defaultDescription,
    locale: "en_CA",
    images: [
      {
        url: "/images/orchard-park-aerial.jpg",
        width: 1920,
        height: 1265,
        alt: "Orchard Park by Caivan community rendering in Caledon showing pond, trails, and family homes",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
    images: ["/images/orchard-park-aerial.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  ...(analyticsConfig.googleSiteVerification
    ? {
        verification: {
          google: analyticsConfig.googleSiteVerification,
        },
      }
    : {}),
  category: "real estate",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en-CA"
      data-scroll-behavior="smooth"
      className={`${jakarta.variable} ${cormorant.variable}`}
    >
      <body className="min-h-screen bg-paper text-ink antialiased">
        <GoogleTagManagerNoScript />
        <GoogleTracking />
        <a className="skip-link" href="#main-content">
          Skip to main content
        </a>
        <div id="main-content">{children}</div>
      </body>
    </html>
  );
}
