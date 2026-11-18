"use client";
import { useEffect, useState } from "react";
import { AFFILIATE_URL } from "@/lib/site";

/** Mobile-only bottom CTA. Appears after the first screens, hides while the footer is on screen (never covers
 *  footer links), respects the iOS safe area, and can be dismissed. */
export function StickyCta({ source }: { source: string }) {
  const [scrolled, setScrolled] = useState(false);
  const [footerVisible, setFooterVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > Math.max(700, window.innerHeight * 0.9));
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const footer = document.querySelector("[data-site-footer]");
    let io: IntersectionObserver | undefined;
    if (footer && "IntersectionObserver" in window) {
      io = new IntersectionObserver(([e]) => setFooterVisible(e.isIntersecting), { threshold: 0 });
      io.observe(footer);
    }
    return () => {
      window.removeEventListener("scroll", onScroll);
      io?.disconnect();
    };
  }, []);

  if (!scrolled || footerVisible || dismissed) return null;
  return (
    <div className="sticky-cta" role="region" aria-label="Official offer" data-sticky-cta="">
      <div className="row">
        <p>Affiliate link. We may earn a commission at no cost to you.</p>
        <a
          className="btn-cta sm"
          href={AFFILIATE_URL}
          rel="sponsored noopener"
          target="_blank"
          data-affiliate-cta=""
          data-cta-location="sticky-mobile"
          data-source-page={source}
        >
          View offer
        </a>
        <button type="button" className="x" onClick={() => setDismissed(true)} aria-label="Dismiss offer bar">
          &times;
        </button>
      </div>
    </div>
  );
}
