import { BRAND, SITE_NAME } from "@/lib/site";
import { CtaLink } from "./Cta";

const NAV = [
  ["/forbidden-china-wealth", "Overview"],
  ["/forbidden-china-wealth-review", "Review"],
  ["/is-forbidden-china-wealth-legit", "Is it legit?"],
  ["/how-does-forbidden-china-wealth-work", "How it works"],
  ["/forbidden-china-wealth-price", "Price"],
  ["/forbidden-china-wealth-faq", "FAQ"],
] as const;

const RESEARCH = [
  ["/forbidden-china-wealth", "Product overview"],
  ["/forbidden-china-wealth-review", "Review"],
  ["/is-forbidden-china-wealth-legit", "Is it legit?"],
  ["/how-does-forbidden-china-wealth-work", "How it works"],
  ["/forbidden-china-wealth-price", "Price and refund"],
  ["/forbidden-china-wealth-benefits", "Benefits"],
  ["/forbidden-china-wealth-complaints", "Concerns"],
  ["/forbidden-china-wealth-frequency-explained", "Story fact-check"],
  ["/forbidden-china-wealth-faq", "FAQ"],
] as const;

const ABOUT = [
  ["/about", "About"],
  ["/contact", "Contact"],
  ["/affiliate-disclosure", "Affiliate disclosure"],
  ["/editorial-policy", "Editorial policy"],
  ["/privacy-policy", "Privacy policy"],
  ["/terms-and-conditions", "Terms and conditions"],
  ["/disclaimer", "Disclaimer"],
] as const;

export function DisclosureBar() {
  return (
    <div className="bg-navy px-4 py-2 text-center text-xs text-slate-200 md:text-sm">
      Independent affiliate publisher, not the creator or owner of Forbidden China Wealth. We may earn a commission if you buy through our links, at no extra cost to you.{" "}
      <a href="/affiliate-disclosure" className="!text-gold-light underline">
        Disclosure
      </a>
    </div>
  );
}

export function Header({ source }: { source: string }) {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-white/95 backdrop-blur">
      <div className="wrap flex h-16 items-center justify-between gap-2 sm:gap-4">
        <a href="/" className="min-w-0 truncate font-serif text-base font-bold text-navy no-underline sm:text-lg">
          {BRAND}
        </a>
        <nav aria-label="Primary" className="hidden gap-5 text-sm lg:flex">
          {NAV.map(([h, n]) => (
            <a key={h} href={h} className="font-medium text-ink no-underline hover:underline">
              {n}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <CtaLink location="header" source={source} label="View offer" className="btn-cta !min-h-[44px] !whitespace-nowrap !px-3 !py-2 text-sm" />
          <details className="relative lg:hidden">
            <summary className="flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-lg border border-line text-xl" aria-label="Menu">
              &#9776;
            </summary>
            <nav aria-label="Mobile" className="absolute right-0 mt-2 w-64 rounded-xl border border-line bg-white p-2 shadow-xl">
              <a href="/" className="block rounded-lg px-3 py-3 text-ink no-underline hover:bg-cream">
                Home
              </a>
              {NAV.map(([h, n]) => (
                <a key={h} href={h} className="block rounded-lg px-3 py-3 text-ink no-underline hover:bg-cream">
                  {n}
                </a>
              ))}
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="mt-16 bg-navy text-slate-300">
      <div className="wrap grid gap-8 py-10 md:grid-cols-3">
        <div>
          <p className="font-serif text-lg font-bold text-white">{SITE_NAME}</p>
          <p className="mt-2 max-w-sm text-sm">
            Independent research on Forbidden China Wealth, a digital audio program marketed for abundance. We are an independent affiliate publisher and are not the creator or owner of the product.
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-white">Research</p>
          <ul className="mt-2 space-y-1 text-sm">
            {RESEARCH.map(([h, n]) => (
              <li key={h}>
                <a href={h} className="!text-slate-300 hover:!text-white">
                  {n}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-white">About this site</p>
          <ul className="mt-2 space-y-1 text-sm">
            {ABOUT.map(([h, n]) => (
              <li key={h}>
                <a href={h} className="!text-slate-300 hover:!text-white">
                  {n}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-slate-400">
        &copy; 2026 {SITE_NAME}. No income is promised or implied. Not financial advice.
      </div>
    </footer>
  );
}
