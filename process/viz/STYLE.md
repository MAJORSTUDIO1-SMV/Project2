# Visual style

References: `viz/reference/sketch_receipt.jpg`, `viz/reference/sketch_map_and_bread.jpg`, `viz/reference/period_receipts.png`.

**Idea:** an old merchant's receipt, drawn by hand. A mix of the owner's sketches (simple ink drawings, small product icons, hatched color) and real period bill-heads (aged paper, letterpress header, ruled columns). Friendly and a bit cartoon-like, but serious, never silly. **No cursive or script fonts.**

## Paper and ink
- Paper `#f1e6cf`, darker edge `#e4d3b0`, stains as 2–3 soft radial gradients `rgba(150,110,60,.12)`. Torn zig-zag bottom edge.
- Ink `#2b2118` (printed in dollars), faded ink `#7d6b58` (provisional ≈).
- Page background `#d9cdb4` (light) / `#1f1a15` (dark mode; the paper stays light).

## Lettering
- Bill-head: `IM Fell English SC`, capitals, centered. Everything else: `Patrick Hand` (hand-printed, not cursive). Prices right-aligned.

## Receipt header (every receipt)
- "Bought of THE PHILADELPHIA MARKET" (city), below: region in small caps with its color dot ("Mid-Atlantic"), and the date on a dotted line ("……… May 1792"). Period/year summaries: "MID-ATLANTIC REGION", "……… 1790s".
- Small line under the header: "3 issues · 2 newspapers" (monthly) or "14 of 51 items priced".

## Receipt columns
Item | Qty (unit, e.g. "1 barrel") | Timeline 1770–1810 | Price. Double vertical rules like the period receipts. Section headers (Grain & Flour, Meat…) in small caps with a short rough underline.

## Mini timeline (every line)
- Thin hand-drawn baseline 1770–1810 (~120px; on phones under the item name). One small dot per observation from `timelines[region][product].obs`; filled = printed in dollars, hollow = provisional.
- The current month/year/period highlighted as a soft band in the region color (25% opacity).
- Hover a dot: date, city, newspaper, printed text, USD value.

## Marks
- "≈" before provisional prices, faded ink. Footnote: "≈ converted to dollars from local currency at the legal rate; provisional."
- ▲ up (ink red `#9a3b2e`) / ▼ down (ink green `#3d6b3a`) with "+12%". Nothing if there is no earlier price.
- ⚠ small, in faded ink, next to the price when `warn` or `jump` is true. Hover text: warn → "Prices this month range from $X to $Y (mixed varieties or possible misreading)"; jump → "Change of +683% vs <prev month>: check, possibly a misread number".
- Hover on a line: min–max, `varieties`, number of quotes, cities.

## Missing data (the key effect)
- Missing line: product and unit readable; the price is a smudge ("$0.00" with `filter: blur(4px)`, `opacity:.6`, `aria-label="no price recorded"`). The mini timeline stays sharp.
- Receipt with no data: whole receipt `filter: blur(5px)` with a sharp note on top: "No price list found for <region>, <when>".
- `transition: filter .4s`.

## Scraps (other ports)
- Small torn pieces of paper (irregular rough.js edges, rotated −3° to 3°, more yellowed `#ead9b5`), city + month header, only their lines. If `needs_review`: a small pencil note "location to be checked".

## Scroll story
- Receipts enter one by one as the reader scrolls (IntersectionObserver), stacked like papers on a desk, slightly rotated.
- A thin sticky timeline at the top (1770–1810) with a marker on the current receipt's date and ticks for every receipt of the region.
- Long gaps with no receipts appear as a single blurred receipt "No price lists, 1784–1786".
- Respect `prefers-reduced-motion` (no movement, just appear).

## Drawing
- Lines, boxes, rules and scrap edges with rough.js (`roughness` 0.8–1.2, `bowing` 1). Read colors with `getComputedStyle(document.documentElement).getPropertyValue('--ink')` (rough.js does not understand `var(--ink)`). Create the `<svg>` first, then `rough.svg(svg)`.
- Small simple line icons as inline SVG in the same ink. Charts: rough.js lines and hatched bars.

## Region colors
- New England `#7c9cc4` · Mid-Atlantic `#e39a5c` · South `#8fae7c` · Britain `#a86a73` · Other ports `#9b8f7a`. Always also labeled in text.

## Layout
- Receipt max width 520px; the page scrolls (no small inner scroll boxes). Side-by-side receipts wrap on small screens.
- Phone width: 16px side margin, no sideways scroll.

## v4 additions
- **Receipt body:** priced lines only, grouped by section. Under them, a paragraph in faded ink (`opacity:.7`, slight `filter: blur(.4px)`), e.g. *"Also in the Mid-Atlantic basket, not quoted this period: butter, cheese, fish…"*.
- **Trade goods:** a dashed-ruled sub-section at the bottom, closed by default: button "Show trade goods (8 of 13 quoted)". Same line format.
- **Column rule:** `border-left: 3px double var(--ink)` on the price column. No full-height rough lines.
- **Line click:** popover chart (rough.js axes, dots: filled = printed in dollars, hollow = provisional; current period as a soft band in the region color). Title "<product> · <region> · per <unit>".
- **Period panel:** paper card on the right (≥ 900px wide) or below the controls (phones). 5 small entries (title + text); the current one in full ink with a region-color left border, others faded and collapsed to their title.
- **Map (Explorer top):** the owner's drawing as background; regions get a light hachure hover in their color; selected region outlined; city dots in ink with labels on hover. Britain as an inset box. A small note: "Regions drawn on modern borders, grouped as in the 1790s."
