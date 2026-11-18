# Vendor Design Analysis

Measured **2026-11-18** with Chromium (Playwright) on the official pages at 1440, 1366, 768, 390 and 360 px. Method: computed styles, element geometry and `document.fonts`, read from the rendered DOM. No vendor images, logos or copy were copied or hotlinked. Screenshots were taken for analysis only and are **not** stored in this repository (they contain vendor artwork). Applied system: [DESIGN-SYSTEM.md](DESIGN-SYSTEM.md). Comparison: [VISUAL-QA-REPORT.md](VISUAL-QA-REPORT.md).

## Pages inspected

| Page | Result |
|---|---|
| `/tsl` (text sales letter, plain URL, no tracking parameters) | Fully measured at 5 viewports. Height 58,904 px at 1440 and 68,438 px at 390 |
| `/vsl` | Renders almost nothing without the video: height equals the viewport (1000 px); no `video`/`iframe` element was found in the DOM, so the player could not be measured. Only the dark base `rgb(10,7,5)` and black/white areas were captured |
| `/es` (`/fr`, `/de`, `/pt`, `/it` return the same English page) | A short lead page, 1,778 px high at 1440; measured: H1 34px, H2 24px, body 18px |
| Root `/` | **Not inspected**: it 302-redirects to a third-party tracking domain, which was deliberately not followed |

The TSL, the lead page and the VSL do not share one layout: the TSL is a long single column; the lead page is a short two-block page; the VSL is a dark page built around a video. The TSL is the primary reference.

## Colour (measured)

| Element | HEX | RGB | Where |
|---|---|---|---|
| Body/heading text | `#1A120B` | 26,18,11 | 590 text nodes; all headings by default |
| Callout text | `#3A2B14` | 58,43,20 | callouts |
| Secondary text | `#5A4E3E` | 90,78,62 | muted text |
| White section | `#FFFFFF` | 255,255,255 | `.sec-white` |
| Cream section | `#FAF4E6` | 250,244,230 | `.sec-cream` |
| Callout/pull-quote | `#FDF8ED` to white gradient | 253,248,237 | `.callout`, `.pull-quote` |
| Alt cream | `#F5F1E6` | 245,241,230 | minor blocks |
| Hero H1 | `#F5E6C8` | 245,230,200 | hero |
| Hero paragraph | `#D4BE8E` | 212,190,142 | hero |
| Dark base | `#0A0705` | 10,7,5 | hero, dark bands, lead page |
| Footer bg / text | `#0F0A06` / `#8B7D6A` | 15,10,6 / 139,125,106 | footer |
| Gold border/glow | `#D4A843` | 212,168,67 | Prev/Next border, radial glow (alpha .45) |
| Gold accent text | `#B8892E`, `#8B6914` | 184,137,46 / 139,105,20 | emphasis headings |
| Red emphasis | `#B91C1C` | 185,28,28 | some H2s |
| Green positive | `#16A34A` | 22,163,74 | check marks |
| CTA gradient | `#4ADE40`, `#22C55E`, `#16A34A`, `#15803D` | 0%, 30%, 70%, 100% | "Order Now" |

## Typography (measured)

Fonts come from **Google Fonts**: `Lora` (400-700, italic 400/700) for headings and body, `Inter` (400-900) for buttons and UI. Both are open-licence fonts and may be used.

| Element | Family | 1440 px | 768 px | 390 px | Weight | Line height |
|---|---|---|---|---|---|---|
| H1 | Lora | 44px / 55px | 32.3px / 40.3px | 24px / 30px | 700 | 1.25, letter-spacing -0.44px, centred, colour `#F5E6C8` |
| H2 | Lora | 30px / 39px | 22px / 28.6px | 22px / 28.6px | 700 | 1.3, letter-spacing -0.3px, centred |
| H3 | Lora | 28px / 36.4px | 22px | 22px | 700 | 1.3, left |
| Body | Lora | 22px / 34.1px | 18.4px / 28.6px | 16px / 24.8px | 400 | 1.55 |
| CTA | Inter | 30px | 20px | 20px | 900 | uppercase, letter-spacing 1.5px (1px on mobile) |
| Prev/Next | Inter | 14px | 14px | 14px | 600 | |
| Footer | Inter | 13px | | | | |

The scaling is continuous (the 768 px values are between 390 and 1440), which is what `clamp()` reproduces.

## Layout (measured)

| Component | Measurement |
|---|---|
| H1 | max-width 860px, centred; margin-bottom 22px |
| Hero sub-paragraph | max-width 720px |
| Prose column | `max-width: 780px`, side padding 22px (desktop) / 18px (mobile) => text width 736px at 1440, 732px at 768, 354px at 390, 324px at 360 |
| Section rhythm | alternating white / cream `<section class="sec">`, padding 36px top (first) or 24px top, 20px bottom; testimonials 70px |
| Hero | padding 40px/56px desktop, 30px/40px mobile; height 416px desktop, 302px mobile |
| Images | rounded 10px; mobile images 346px wide inside the 22px gutter; zig-zag text+image blocks on desktop stack on phones |
| Paragraph spacing | margin-bottom 22px (10px for the hero sub-line) |
| Footer | padding 50px 22px 30px; 13px text; height 101px at 1440 |

## Components (measured)

| Component | Measurement |
|---|---|
| Primary CTA ("Order Now") | 320x95 px desktop (padding 22px 60px, 30px text), 206x70 px mobile (padding 18px 36px, 20px); radius **6px**; gradient above; shadow `0 6px 24px rgba(34,197,94,.4), inset 0 2px 0 rgba(255,255,255,.2), inset 0 -2px 0 rgba(0,0,0,.15)` |
| Secondary buttons (Prev/Next) | 96x41 px; white; 2px solid `#D4A843`; radius 6px; padding 10px 22px; Inter 600 14px |
| Hero | Radial gold glow `radial-gradient(70% 60% at 50% 0%, rgba(212,168,67,.45), transparent 65%)` over the dark base; a second gradient is cut off in the data (not reproduced) |
| Callout / pull-quote | cream-to-white vertical gradient, 20-22px vertical padding |
| Testimonials | carousel on a cream gradient (`#FDF8ED` to `#FAF1DC`), 70px padding |
| Dark offer band | radial gold glow `rgba(212,168,67,.42)` at 50% 20% on the dark base |
| Exit pop-up | a fixed overlay `rgba(8,3,1,.72)`; **we do not replicate it** |
| Header / navigation | None found (`header`/`nav` absent); the TSL starts with the hero |
| Sticky bars | None besides the exit pop-up |
| Images | WebP, e.g. 1254x1254 and 692x692 squares, an "As seen on" strip 1200x100 |

## Responsive behaviour observed

| Viewport | Observation |
|---|---|
| 1440 / 1366 | One centred 780px column, 44px H1, 22px body |
| 768 | Column fills width with 22px gutters; H1 32px; body 18.4px |
| 390 / 360 | 18px gutters; H1 24px; H2 22px; body 16px; hero 30px/40px; zig-zag blocks stack; CTA narrows to 206px |
| Horizontal overflow | 0 at every viewport (document width equals viewport) |

## Limits

- The VSL player and spoken video were not measurable (no player in the DOM).
- The second hero gradient and some shadows were truncated in the extraction; they are not reproduced.
- Hover states were not measured (no pointer simulation); our hover effects are our own.
- Hero/offer backgrounds partly use vendor images, which we did not copy; we use our own SVG art.
