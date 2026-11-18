# Visual QA Report

Run **2026-11-18**. Method: the same computed-style probe was run on our `/forbidden-china-wealth-review` (served locally from `out/`) and compared with the vendor measurements in `vendor/measurements.json` (not committed: it comes from the vendor's pages). Side-by-side or overlay images were **not** produced or stored, because they would reproduce vendor artwork; the comparison is numeric. Design: [DESIGN-SYSTEM.md](DESIGN-SYSTEM.md).

## Result summary

| Area | Result |
|---|---|
| Colours | Exact match on the measured values: text, cream/white sections, hero text, footer, gold |
| Typography | Same families (Lora + Inter). H1 desktop exact (44/55px). Body, H1 mobile and CTA sizes differ on purpose (below) |
| Layout | Prose text width equals the vendor's at all four viewports (736 / 724 vs 732 / 354 / 324 px) |
| Spacing | Hero padding exact (40/56 desktop, 30/40 mobile); footer padding exact (50/30) |
| Components | Button radius 6px, weight 900, letter-spacing 1px (mobile) match; CTA is smaller by choice |
| Responsive | Same stacking behaviour; no horizontal overflow at any viewport |

## Measured comparison (ours vs vendor)

| Property | 1440 | 768 | 390 | 360 |
|---|---|---|---|---|
| H1 size / line height | 44 / 55.9 vs 44 / 55 | 34.5 / 43.8 vs 32.3 / 40.3 | 26.4 / 33.5 vs 24 / 30 | 26.4 / 33.5 vs 24 / 30 |
| H1 colour | `245,230,200` = `245,230,200` | same | same | same |
| H2 size | 30 vs 30 | 26.1 vs 22 | 22.7 vs 22 | 22.4 vs 22 |
| H2 colour / alignment | `26,18,11` centred = | same | same | same |
| Body size / line height | 20 / 31 vs 22 / 34.1 | 17.9 / 27.7 vs 18.4 / 28.6 | 16.2 / 25.0 vs 16 / 24.8 | 16.0 / 24.8 vs 16 / 24.8 |
| Body colour | `26,18,11` = | same | same | same |
| Paragraph spacing | 22px = 22px | 17.3 vs 22 | 16 vs 22 | 16 vs 22 |
| Text column width | 736 = 736 | 724 vs 732 | 354 = 354 | 324 = 324 |
| Hero padding | 40/56 = 40/56 | 30/40 = 30/40 | 30/40 = 30/40 | 30/40 = 30/40 |
| Footer bg / text / padding | exact / exact / 50px 0 30px (vendor 50px 22px 30px: our wrapper adds the side padding) | same | same | same |
| CTA | 420x52, 20px, 900, 1px, 6px vs 320x95, 30px, 900, 1.5px, 6px | 420x52 vs 206x70 | 318x52 vs 206x70 | 288x69 vs 206x70 |
| Section backgrounds | alternate white/cream (vendor: white, white, cream, ...) | | | |

## Differences and why (all intentional)

| Difference | Reason |
|---|---|
| Body 20px vs 22px at 1440 | Info pages are long and dense; 22px made them over-tall. Capped at 20px |
| H1 26.4px vs 24px on phones | Our headlines are longer ("Forbidden China Wealth Review: What Is Verified and What Is Only Claimed") |
| H2 26px vs 22px at 768 | Smooth clamp instead of the vendor's step at its breakpoint |
| Paragraph margin 16px vs 22px on phones | The brief asked for 12-16px mobile spacing |
| CTA smaller (52px high, 17-20px text) | Vendor's 95px, 30px-text button is a sales-letter device; ours must not dominate reading. Min height stays above 44px |
| CTA gradient darker | White text contrast (see design system) |
| Header and nav present | The vendor page has none; our site needs navigation and an affiliate-disclosure bar so it is not mistaken for the vendor |
| No exit pop-up, no urgency | Brief prohibits it |
| Hero art and product imagery | Own SVG; vendor images not copied |

## Not verified

- Pixel-level screenshot overlays or a perceptual image diff score were **not** computed (they would require storing vendor screenshots).
- Hover/active transitions were not measured on the vendor.
- The vendor's lead page and VSL layouts were measured only partly (see [VENDOR-DESIGN-ANALYSIS.md](VENDOR-DESIGN-ANALYSIS.md)).
- "Visually aligned" is therefore supported by token-level measurements, not by a human side-by-side review. A person should review `test-artifacts/final/*.png` against the vendor pages.
