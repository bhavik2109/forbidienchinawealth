import type { Metadata } from "next";

export const metadata: Metadata = { title: "Page not found", robots: { index: false, follow: true } };

export default function NotFound() {
  return (
    <main id="main" className="narrow py-20 text-center">
      <p className="font-serif text-6xl font-bold text-gold-deep">404</p>
      <h1 className="mt-2 text-3xl">We could not find that page</h1>
      <p className="mt-3 text-muted">It may have moved or never existed. These are the main pages:</p>
      <ul className="mt-6 space-y-2">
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
