import { BRAND, SITE_NAME } from "@/lib/site";
import { CtaLink } from "./Cta";
import { MobileMenu } from "./MobileMenu";

const NAV = [
  ["/forbidden-china-wealth", "Overview"],
  ["/forbidden-china-wealth-review", "Review"],
  ["/is-forbidden-china-wealth-legit", "Is it legit?"],
  ["/how-does-forbidden-china-wealth-work", "How it works"],
  ["/forbidden-china-wealth-price", "Price"],
  ["/forbidden-china-wealth-faq", "FAQ"],
] as const;

const MOBILE_NAV = [["/", "Home"], ...NAV, ["/about", "About"], ["/contact", "Contact"]] as const;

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
    <p className="topbar">
      Independent affiliate publisher, not the creator or owner of Forbidden China Wealth. We may earn a commission if you buy through our links, at no extra cost to you. <a href="/affiliate-disclosure">Disclosure</a>
    </p>
  );
}

export function Header({ source }: { source: string }) {
  return (
    <header className="site-header">
      <div className="wrap bar">
        <a href="/" className="brand">
          {BRAND}
        </a>
        <nav aria-label="Primary" className="nav-desktop">
          {NAV.map(([h, n]) => (
            <a key={h} href={h}>
              {n}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <CtaLink location="header" source={source} label="View offer" className="btn-cta sm" />
          <MobileMenu items={MOBILE_NAV} />
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer" data-site-footer="">
      <div className="wrap">
        <div className="cols">
          <div>
            <p className="brandline">{SITE_NAME}</p>
            <p>
              Independent research on Forbidden China Wealth, a digital audio program marketed for abundance. We are an independent affiliate publisher and are not the creator or owner of the product.
            </p>
          </div>
          <nav aria-label="Research pages">
            <h2>Research</h2>
            <ul>
              {RESEARCH.map(([h, n]) => (
                <li key={h}>
                  <a href={h}>{n}</a>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="About this site">
            <h2>About this site</h2>
            <ul>
              {ABOUT.map(([h, n]) => (
                <li key={h}>
                  <a href={h}>{n}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="legal">&copy; 2026 {SITE_NAME}. No income is promised or implied. Not financial advice.</p>
      </div>
    </footer>
  );
}
