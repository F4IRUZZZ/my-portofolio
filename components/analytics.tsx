"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/** Optional, privacy-friendly pageview beacon. Inert until endpoint is configured. */
export function Analytics() {
  const pathname = usePathname();

  useEffect(() => {
    const endpoint = process.env.NEXT_PUBLIC_ANALYTICS_ENDPOINT;
    if (!endpoint) return;
    const body = JSON.stringify({ path: pathname, referrer: document.referrer || null });
    navigator.sendBeacon(endpoint, new Blob([body], { type: "application/json" }));
  }, [pathname]);

  return null;
}
