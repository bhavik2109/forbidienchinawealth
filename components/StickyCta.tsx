"use client";
import { useEffect, useState } from "react";
import { AFFILIATE_URL } from "@/lib/site";

export function StickyCta({ source }: { source: string }) {
  const [show, setShow] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  if (!show || dismissed) return null;
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 px-3 py-2 shadow-[0_-6px_20px_rgba(16,24,39,.12)] backdrop-blur md:hidden"
      role="region"
      aria-label="Official offer"
    >
      <div className="flex items-center gap-2">
        <p className="min-w-0 flex-1 text-xs leading-snug text-muted">Affiliate link. We may earn a commission at no cost to you.</p>
        <a
          className="btn-cta !min-h-[44px] !px-4 !py-2 text-sm"
          href={AFFILIATE_URL}
          rel="sponsored noopener"
          target="_blank"
          data-affiliate-cta=""
          data-cta-location="sticky-mobile"
          data-source-page={source}
        >
          View offer
        </a>
        <button type="button" onClick={() => setDismissed(true)} aria-label="Dismiss" className="h-11 w-11 shrink-0 text-2xl leading-none text-muted">
          &times;
        </button>
      </div>
    </div>
  );
}
