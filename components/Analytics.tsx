"use client";
import Script from "next/script";
import { useEffect } from "react";
import { GA4_ID } from "@/lib/site";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

/** Loads GA4 only if NEXT_PUBLIC_GA4_ID is set. Sends `affiliate_cta_click` with location and source page only. */
export function Analytics() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[data-affiliate-cta]") as HTMLElement | null;
      if (!a || !window.gtag) return;
      window.gtag("event", "affiliate_cta_click", {
        cta_location: a.dataset.ctaLocation ?? "unknown",
        source_page: a.dataset.sourcePage ?? window.location.pathname,
      });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  if (!GA4_ID) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`} strategy="afterInteractive" />
      <Script id="ga4-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${GA4_ID}');`}
      </Script>
    </>
  );
}
