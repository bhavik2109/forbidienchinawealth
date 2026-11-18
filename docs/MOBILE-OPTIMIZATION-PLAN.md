# Mobile Optimization Plan

Derived from [MOBILE-AUDIT.md](MOBILE-AUDIT.md). Mobile was treated as the primary target (320-430 px first). Outcome: [MOBILE-QA-REPORT.md](MOBILE-QA-REPORT.md), [MOBILE-PERFORMANCE-REPORT.md](MOBILE-PERFORMANCE-REPORT.md).

| # | Priority | Workstream | Change | Files |
|---|---|---|---|---|
| 1 | Critical | Overflow | Prose column 780px max, 18px gutters; `overflow-wrap: break-word`; images `max-width: 100%`; tables become cards below 640px | `globals.css` |
| 2 | High | Tap targets | 44px minimum for brand, nav, footer links, breadcrumb, buttons, menu, FAQ summaries (48px) | `globals.css`, `Chrome.tsx` |
| 3 | High | Tables | `labelTables()` adds `data-label` to cells; CSS shows each row as a card with labels; thead visually hidden but kept for screen readers | `PageView.tsx`, `globals.css` |
| 4 | High | Navigation | `MobileMenu` client component: `aria-expanded`, `aria-controls`, Escape, outside tap, link tap; links 48px; compact 56px header | `MobileMenu.tsx`, `Chrome.tsx` |
| 5 | High | Conversion | Header CTA, hero CTA, inline CTA boxes with adjacent disclosure, sticky CTA that appears after about one screen, hides at the footer, respects the safe area, can be dismissed. Labels: "View offer", "View official program", "Explore the official program". No countdowns or urgency | `Cta.tsx`, `StickyCta.tsx` |
| 6 | High | Typography | Fluid `clamp()` scale from the vendor's measured 390 / 768 / 1440 values; body 16-20px; H1 26-44px; H2 22-30px; line height 1.55 | `globals.css` |
| 7 | High | LCP | Hero illustration becomes a CSS background shown from 900px; phones download no hero image, so the LCP element is the H1 text | `PageView.tsx`, `globals.css` |
| 8 | Medium | Fonts | `next/font/google`: self-hosted Lora and Inter, `display: swap`, variable fonts, no extra italic file | `layout.tsx` |
| 9 | Medium | Accessibility | Skip link, visible focus ring, `lang`, labelled landmarks, `prefers-reduced-motion`, contrast checks | `globals.css`, `layout.tsx` |
| 10 | Medium | Testing | `tests/mobile_audit.py` (144 probes), `tests/mobile_qa.py` (80 functional checks), Lighthouse runs | `tests/` |
| 11 | Low | Languages | None published. Layout rules (wrapping, `text-wrap: balance`, flexible buttons) were written to survive long words, but no translated page exists to test | n/a |

## Decisions and trade-offs

- **Sticky CTA kept** (phones only): it keeps a clear next action in view on long pages. Mitigations: delayed appearance, hidden at the footer, dismissible, 65px high.
- **Header CTA hidden below 360px**: protects the brand and menu button; other CTAs remain.
- **Tables to cards** (not horizontal scroll): preserves all information at readable size.
- **Plain `<a>` links, no client-side routing**: removed prefetch requests that 404 on static hosts and cut client JS; each navigation is a full page load, which is acceptable for article pages.
- **No heavy animation**; transitions are short and disabled under reduced motion.
- **Next.js runtime is the performance floor**: about 466 KB (uncompressed) of JavaScript is the framework. Cutting it further would mean leaving Next.js (an Astro-style zero-JS build), which the brief rules out.
