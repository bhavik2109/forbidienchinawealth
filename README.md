# forbidienchinawealth-next

Independent affiliate bridge site for **Forbidden China Wealth** (`https://forbidienchinawealth.com`). Next.js 16 static export, React 19, TypeScript, Tailwind CSS 4. The official product site is a different domain (`forbiddenchinawealth.com`); never swap them.

## Commands

```bash
npm install
npm run build      # static export to ./out
npm run typecheck
npm run verify     # post-build checks (run after build)
```

## Where things live

| Path | What |
|---|---|
| `lib/site.ts` | Domain, exact affiliate link, publisher **placeholders**, check dates, GA4 id |
| `lib/pages.ts` | All page content (title, description, body HTML, FAQs) |
| `app/<slug>/page.tsx` | One tiny route file per page (new pages: add content to `lib/pages.ts` and a matching route file) |
| `components/` | Header/footer, CTA components (the only place the affiliate link is rendered), sticky CTA, GA4 |
| `vercel.json` | Redirects, cleanUrls, headers (static export cannot do redirects itself) |
| `docs/` | Research, audits, reports. Not deployed (only `out/` is). |

## Before publishing

1. Replace `[PLACEHOLDER: ...]` publisher details (see `lib/site.ts`, `lib/pages.ts` about/contact). `npm run verify` lists pages still containing placeholders.
2. Re-check seller facts (price, refund, bonuses, upsells) and update `VERIFIED_ON` and page text.
3. Set `NEXT_PUBLIC_GA4_ID` to enable GA4 (event: `affiliate_cta_click`).
4. Test redirects on a Vercel preview. See `docs/UNRESOLVED-ISSUES.md`.

No push or deployment has been done.
