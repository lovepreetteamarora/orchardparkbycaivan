"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { analyticsConfig } from "@/lib/analytics-config";
import { captureCurrentAttribution } from "@/lib/attribution";

type TrackingWindow = Window & {
  dataLayer?: Record<string, unknown>[];
  gtag?: (...args: unknown[]) => void;
};

/**
 * 1. Persists first-touch / last-touch Google Ads & UTM attribution on landing.
 * 2. Fires clean SPA `page_view` events to GA4 and `dataLayer` on every route change.
 */
export function AnalyticsPageViews() {
  const pathname = usePathname();
  const previousPath = useRef<string | null>(null);

  useEffect(() => {
    if (!pathname) return;

    captureCurrentAttribution();

    if (previousPath.current === pathname) return;
    previousPath.current = pathname;

    const win = window as TrackingWindow;
    const pageLocation = window.location.href;
    const pageTitle = document.title;

    win.dataLayer ??= [];
    win.dataLayer.push({
      event: "virtual_page_view",
      page_path: pathname,
      page_location: pageLocation,
      page_title: pageTitle,
      project: "orchard-park-by-caivan",
    });

    if (analyticsConfig.gaId && win.gtag) {
      win.gtag("event", "page_view", {
        page_path: pathname,
        page_title: pageTitle,
        page_location: pageLocation,
        send_to: analyticsConfig.gaId,
      });
    }
  }, [pathname]);

  return null;
}

export function trackPhoneClick(placement: string) {
  try {
    const win = window as TrackingWindow;
    win.dataLayer ??= [];
    win.dataLayer.push({
      event: "phone_click",
      project: "orchard-park-by-caivan",
      placement,
      phone: "416-910-8923",
    });

    if (analyticsConfig.gaId && win.gtag) {
      win.gtag("event", "phone_click", {
        event_category: "lead",
        event_label: placement,
        send_to: analyticsConfig.gaId,
      });
    }

    if (
      analyticsConfig.googleAdsId &&
      analyticsConfig.googleAdsPhoneLabel &&
      win.gtag
    ) {
      win.gtag("event", "conversion", {
        send_to: `${analyticsConfig.googleAdsId}/${analyticsConfig.googleAdsPhoneLabel}`,
      });
    }
  } catch {
    // Analytics must never interrupt dialing.
  }
}

export function trackResourceDownload(resource: string) {
  try {
    const win = window as TrackingWindow;
    win.dataLayer ??= [];
    win.dataLayer.push({
      event: "amenity_map_download",
      project: "orchard-park-by-caivan",
      resource,
    });

    if (analyticsConfig.gaId && win.gtag) {
      win.gtag("event", "file_download", {
        file_name: resource,
        project: "orchard-park-by-caivan",
        send_to: analyticsConfig.gaId,
      });
    }
  } catch {
    // Ignore tracking failures.
  }
}
