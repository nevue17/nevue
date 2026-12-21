"use client";

import Script from "next/script";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useRef } from "react";

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag: (...args: unknown[]) => void;
  }
}

const measurementId = process.env.NEXT_PUBLIC_GA_ID;

function trackPageView(pagePath: string) {
  if (typeof window.gtag !== "function") return false;

  window.gtag("event", "page_view", {
    page_path: pagePath,
    page_location: window.location.href,
    page_title: document.title,
  });
  return true;
}

export default function GoogleAnalytics() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const lastTrackedPath = useRef<string | null>(null);
  const query = searchParams.toString();
  const pagePath = query ? `${pathname}?${query}` : pathname;

  useEffect(() => {
    if (!measurementId || lastTrackedPath.current === pagePath) return;

    const tryTrack = () => {
      if (!trackPageView(pagePath)) return;
      lastTrackedPath.current = pagePath;
    };

    tryTrack();
    window.addEventListener("nevue:ga-ready", tryTrack);
    return () => window.removeEventListener("nevue:ga-ready", tryTrack);
  }, [pagePath]);

  if (!measurementId) return null;

  return (
    <>
      <Script id="google-analytics-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
window.gtag = window.gtag || function(){window.dataLayer.push(arguments);};
window.gtag('js', new Date());
window.gtag('config', '${measurementId}', { send_page_view: false });`}
      </Script>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`}
        strategy="afterInteractive"
        onLoad={() => window.dispatchEvent(new Event("nevue:ga-ready"))}
      />
    </>
  );
}
