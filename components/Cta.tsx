import { AFFILIATE_URL } from "@/lib/site";

type Props = { location: string; source: string; label?: string; className?: string };

/** The only place affiliate links are rendered: always the exact link, always rel="sponsored". */
export function CtaLink({ location, source, label = "Check the current offer", className = "btn-cta" }: Props) {
  return (
    <a
      className={className}
      href={AFFILIATE_URL}
      rel="sponsored noopener"
      target="_blank"
      data-affiliate-cta=""
      data-cta-location={location}
      data-source-page={source}
    >
      {label}
    </a>
  );
}

export function CtaBox({ source, index }: { source: string; index: number }) {
  return (
    <aside className="cta-box" aria-label="Official offer">
      <p className="t">See the seller&apos;s current terms</p>
      <p className="d">Prices, bonuses and the refund promise can change. Read them on the seller&apos;s own page before deciding.</p>
      <CtaLink location={`inline-${index}`} source={source} label="View official program" />
      <p className="disc">Affiliate link: we may earn a commission if you buy, at no extra cost to you. We are not the creator or owner of the product.</p>
    </aside>
  );
}
