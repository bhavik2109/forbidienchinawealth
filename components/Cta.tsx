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
    <aside className="my-8 rounded-2xl bg-navy p-6 text-white md:flex md:items-center md:justify-between md:gap-6" aria-label="Official offer">
      <div>
        <p className="font-serif text-xl font-bold text-white">See the seller&apos;s current terms</p>
        <p className="mt-1 text-sm text-slate-200">
          Prices, bonuses and the refund promise can change. Read them on the seller&apos;s own page before deciding.
        </p>
        <p className="mt-2 text-xs text-slate-300">
          Affiliate link: we may earn a commission if you buy, at no extra cost to you. We are not the creator or owner of the product.
        </p>
      </div>
      <div className="mt-4 shrink-0 md:mt-0">
        <CtaLink location={`inline-${index}`} source={source} label="View the official program" />
      </div>
    </aside>
  );
}
