# Task: edition_v2 — Year by year chart + "Your Market" summary line

Written by Claude (chat) 2026-12-01 for Claude Code. Sara decides. One step at a time; stop after each step and
show the evidence (command output, grep, counts). Messages and files in English.

## Why (Sara, 2026-12-01 — see viz/DECISIONS.md, row "Basket summary and Allen (2026-12-01)")
- The bottom section of the edition must show again what the class version had: every printed price of a good
  by year and month, with the period medians and the gaps visible (story_v1.html + assets/receipt_v4.js,
  showPriceChart / periodMedians / drawChartSVG, lines 252–370). It replaces the sketch's "Year by Year · Flour" block.
- "Your Market" gets back a change against the previous period, from OUR baskets (NOT the Allen basket, which is
  only for the pension station): how many goods rose / fell and the MEDIAN pct_change. Striking out goods recalculates it.

## Rules
- NEW files only. Copy viz/edition_v1.html → viz/edition_v2.html, viz/assets/edition_v1.js → edition_v2.js,
  viz/assets/edition_v1.css → edition_v2.css (point edition_v2.html at the v2 assets). edition_v1.*, receipt_v4.js,
  story_v1.*, receipts_v2.*, bread files and viz/_deploy/ stay UNCHANGED.
- Data: viz/data/receipts_v2.js (window.RECEIPTS). The page computes NO prices. The only calculation allowed in the
  page: counting and taking the median of pct_change values that come from the data (Step 4).
- Old style only (cream, ink #241c14, IM Fell / EB Garamond, single accent dark red #8e1d13). No red/green for
  up/down: direction by arrow/sign and numbers, dark ink. Red only as the accent for "this edition".
- Prices with fmtUSD (3 decimals below $0.10), never toFixed(2).

## Step 1 — copies
Make the three v2 copies; edition_v2.html loads edition_v2.css / edition_v2.js. Also update the Progress section
of viz/tasks/edition_v1_build.md: "2026-11-30: steps 1–9 done (Sara)." (only that line).
Evidence: ls -la of the new files; diff edition_v1.html edition_v2.html (only the asset names differ).

## Step 2 — Year by year chart (bottom section, replaces the flour block)
- Section title: "Year by Year · <good>, US dollars per <unit>" (unit = the receipt line unit, e.g. lb).
- Which good: the first household line with status 'ok' of the current region/period by default; clicking a price
  in the receipt sets it (the existing hist() small chart stays as it is). Changing region/period keeps the chosen
  good if that region has a timeline for it, else falls back to the default.
- Data: RECEIPTS.timelines[region][product] (obs: d date, y decimal year, c city, v USD, p provisional, t printed
  text, n newspaper; same unit as the receipt line). Period medians = price_usd of that product's by_period line
  (status ok) for each of the 5 periods (as periodMedians in receipt_v4.js). Yearly values = the line's `years`.
- Drawing: port drawChartSVG from receipt_v4.js into edition_v2.js (d3 is already loaded), adapted to the edition:
  x = the 5 periods as bands (label + years under each), dots inside each band in date order; one dot per printed
  price (● printed in dollars, ○ converted/provisional), faint; period median as a short horizontal rule with its
  value above (fmtUSD); yearly values (`years`) as small ticks/points joined by a thin line within the period,
  broken where a year has no value; a period with no price says "no prices" (gap visible, nothing drawn).
  The current period band shaded, its median in the accent colour. Hover a dot: date · city · price, and
  "Printed: <t>". Width: the full width of the section (viewBox 1000 wide), height about 300.
- Legend line under the chart (small): "Each dot is one printed price (○ converted from local money, provisional).
  The rule is the period's median; the small marks are the yearly medians. Gaps: no list survives."
- Remove updateYearByYear()'s "in preparation" note and the old flour block text.
Evidence: grep that "Flour, a Barrel" and "in preparation" (year by year) are gone from edition_v2.*; grep
drawChart / timelines in edition_v2.js; for Mid-Atlantic/1790s/flour print: number of dots the chart will draw
(obs inside 1770–1810) vs len(timelines['Mid-Atlantic']['flour'].obs), and the 5 medians it will label.
STOP here and show the evidence. Sara checks the chart in Live Server before Step 3.

## Step 3 — summary file (script)
New script scripts/market_summary_v1.py: reads viz/data/receipts_v2.json (read only), writes
viz/data/market_summary_v1.js (window.MARKET_SUMMARY) + .json. Refuse to overwrite unless --overwrite.
For each region × period (20 pairs): take the by_period lines with group 'household', status 'ok' and pct_change
not null (pct_change is already "vs the immediately previous period"). Output: region, period, prev_period id,
n (goods compared), n_up (>0), n_down (<0), n_same (=0), median_pct (statistics.median, rounded to 1 decimal),
goods: [{product, pct_change}]. First period (colonial) or n = 0 → n 0 and median_pct null with a reason
("first period" / "no good printed in both periods" / "no data this period").
Evidence: print the 20 rows (region, period, n, n_up, n_down, median_pct); for Mid-Atlantic/1790s list the goods
and their pct_change so the median can be checked by hand.

## Step 4 — "Your Market" line in the page (recalculates on strike-out)
- edition_v2.html loads data/market_summary_v1.js. In #big: the median, e.g. "▲ 12%" / "▼ 4%" / "= 0%"
  (dark ink). In #bt: "Of 14 goods printed in both periods, 9 rose and 5 fell; the typical change (median) against
  <previous period label> was +12%." In #lo (small): "Median of each good's change; goods count the same, no
  quantities. Strike out a good to leave it out."
- Strike-out: when a household good is struck out (or restored), recompute from MARKET_SUMMARY goods minus the
  struck ones: count up/down/same and the median (same rule as Python statistics.median: even count → mean of the
  two middle values), round to 1 decimal. Trade goods do not enter. All struck out → "All goods struck out."
  n = 0 → the reason from the file, no number.
- Playwright (extend the existing test or a new tests file): for all 20 region/period pairs, with nothing struck out
  the page text in #big/#bt must equal the file; for Mid-Atlantic/1790s strike out 2 goods and check the page
  median equals the median computed in the test from the file.
Evidence: test output; grep that no price arithmetic was added (no basket(), no toFixed(2)).

## Later (not in this task)
Second page by region/month/year from RECEIPTS.monthly / yearly (the monthly receipts); external series for the
empty periods (viz/tasks/external_coverage_v1.md) → receipts_v3; then Step 3/4 rerun on receipts_v3.
