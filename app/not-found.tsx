import type { Metadata } from "next";

export const metadata: Metadata = { title: "Page not found", robots: { index: false, follow: true } };

export default function NotFound() {
  return (
    <main id="main" className="measure sec text-center">
      <p style={{fontSize:"4rem",fontWeight:700,color:"var(--color-gold-deep)"}}>404</p>
      <h1 >We could not find that page</h1>
      <p >It may have moved or never existed. These are the main pages:</p>
      <ul style={{listStyle:"none",padding:0}}>
        <li><a href="/forbidden-china-wealth">Forbidden China Wealth overview</a></li>
        <li><a href="/forbidden-china-wealth-review">Review</a></li>
        <li><a href="/is-forbidden-china-wealth-legit">Is it legit?</a></li>
        <li><a href="/forbidden-china-wealth-price">Price and refund</a></li>
        <li><a href="/forbidden-china-wealth-faq">FAQ</a></li>
      </ul>
      <p className="mt-8"><a href="/" className="btn-ghost">Back to the homepage</a></p>
    </main>
  );
}
