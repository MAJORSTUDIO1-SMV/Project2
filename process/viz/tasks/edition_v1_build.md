# Task: edition_v1 — connect the newspaper edition to receipts_v2.js

Written by Claude (chat) 2026-11-26 for Claude Code. Sara decides. Do ONE step at a time, then stop and
report the evidence asked for. Do not start the next step until Sara says so.

## Rules (always)
- NEW files only: viz/edition_v1.html, viz/assets/edition_v1.css, viz/assets/edition_v1.js.
- Do NOT edit: viz/sketches/*, receipts*.js, receipt_v*.js, story_*.html, bread_*, raw/, db/, viz/_deploy/.
- The page never computes prices or baskets. It only shows values that are in window.RECEIPTS.
- No red/green for up/down. Direction = arrow shape (▲ ▼) in dark ink (var(--ink)). Red (var(--red)) stays
  only as the editorial accent (dateline words, selected region on the map).
- Page text in English. Never invent numbers, quotes or news text.
- Before writing, check with `ls` that the file you write is the new one. After each step: grep the change.

## Data you read (window.RECEIPTS, from viz/data/receipts_v2.js)
- `periods`: 5 items {id, label, start, end, title, text}. `text` = the Intelligence paragraph.
- `regions`: 4 items {name, cities, basket_household, basket_trade, ...}: New England, Mid-Atlantic, South, Britain.
- `by_period`: 20 items {region, period (= periods[].id), status 'ok'|'no_data', lines:[...]}.
- line: {product, section, group 'household'|'trade', unit ('lb','quart',...), status 'ok'|'missing',
  price_usd, price_min, price_max, n_obs, converted, printed_units, varieties, cities, years,
  pct_change, dearer?{price_usd, n_obs, varieties}}.
- `pct_change` is made by the script (with_change in scripts/viz_prepare_data_v2.py): change vs the
  IMMEDIATELY previous period of the same region; null when that period has no price for the good.

## Step 1 — copies and paths
Copy sketches/edition_sketch.html → edition_v1.html, sketches/edition_sketch.css → assets/edition_v1.css,
sketches/edition_sketch.js → assets/edition_v1.js. In edition_v1.html: css href assets/edition_v1.css;
before the page script load `data/receipts_v2.js`; page script src `assets/edition_v1.js`. Keep d3/topojson CDN.
Evidence: `ls -la` of the 3 files; `grep -n "href=\|src=" edition_v1.html`.

## Step 2 — state, dateline, URL
- Regions and periods come from RECEIPTS.regions / RECEIPTS.periods (all 4 regions, all 5 periods always
  selectable; remove the AV "available" limits). Year span = start–end of the period.
- Map caption: "Main ports: " + cities of the region joined with ", " (from data). Remove the "(sketch: ...)" text.
- Read ?region=&period= (period id) from the URL at load; update the URL (history.replaceState) on change.
- updateEdition() calls one function renderEdition() that redraws everything that depends on region/period.
Evidence: grep of AV, PORTS (must be gone), replaceState.

## Step 3 — the receipt from data (replace `const D` and buildReceipt)
- buildReceipt(region, periodId): lines of that by_period record with status 'ok', grouped by `section`,
  in the data order. Household lines first; trade lines after a heading "Trade goods".
- Title "Price Current"; sub = cities of the lines (unique) + " · " + year span.
- Name = product; "bread" is ship bread → show "ship bread". Unit = line.unit ("lb", "qt" for quart).
- Price: copy fmtUSD() from assets/receipt_v5.js (3 decimals below $0.10). No "≈" unless receipt_v5 uses it.
- Converted lines: unit gets a title (tooltip) and a small grey text: "printed per barrel" (from printed_units),
  same wording as receipt_v5.js line 71.
- Dearer grade: a small second line under the household line, as receipt_v5.js drawDearer (lines 110–127).
- Change: from line.pct_change only. ▲/▼/= + abs % rounded, class "c" only (delete the 'red' class logic).
  pct_change null → small "—" with title "not printed in the previous period". First period (colonial): no mark.
- Footer (replace the old text): "US dollars. Median of the printed prices: month, then year, then period.
  ▲▼ against the previous period. Click a name to strike it out, a price to see it period by period."
- Strike-out stays visual only (class toggle). No total, no %.
Evidence: grep that `const D`, `'red'`, `toFixed(2)` are gone from edition_v1.js; number of lines rendered
for Mid-Atlantic/confederation vs count of status 'ok' lines in receipts_v2.json (print both).

## Step 4 — remove the page basket
Delete basket() and its calls (it computed an equal-weight % in the page: against the rule).
In #big show nothing; #bt: "The cost of one family's purchase, compared with the previous period, will be
shown here (in preparation)."; #lo empty. Evidence: grep basket( → 0 hits.

## Step 5 — click a price: the good period by period
hist(product): for the same region, the 5 periods; value = price_usd of that product's line (status ok);
missing periods drawn as a gap with "not printed". Use fmtUSD for labels; selected period in var(--ink) bold
(not red). Same unit as the receipt line. Evidence: grep hist; no toFixed(2).

## Step 6 — periods without data
by_period status 'no_data' (6 cases + Britain colonial/war): receipt shows only title + one line:
"No prices were printed for this region in this period in our sources." Dateline still allows all periods.
(Provisional: Sara decides later between greyed periods and jumping to another region.)
Evidence: list of the region/period pairs that show this message (computed from the json, not by hand).

## Step 7 — bread balance in the right column, and Year by year
(Updated 2026-11-30: the bread chat built the balance; use it instead of a provisional box.)
- In edition_v1.html, before assets/edition_v1.js, load `data/bread_v2.js`, `assets/bread_balance_v1.js`
  and the stylesheet `assets/bread_balance_v1.css`. Do NOT edit any bread_balance_* or bread_v* file.
- Right column: remove the sketch loaves code (#l1, #l2, drawLoaves, coins) and put one `<div id="bread">`.
- Mount once: `bb = BreadBalance.mount(document.getElementById('bread'), {region: slug, period: periodId,
  style: 'old'})`. In renderEdition(): `bb.set({region: slug, period: periodId, city: null})`.
- slug: find in BreadBalance.REGIONS the item whose `label` equals the receipts region name
  (e.g. 'Mid-Atlantic' → 'mid-atlantic'). Period ids are the same in both files (colonial, war, confederation, 1790s, 1800s).
- No bread: if the region is not in BreadBalance.REGIONS (Britain) or BreadBalance.hasNotices(slug, periodId) is false,
  hide #bread and show one line: "No assize of bread notices for this region in this period."
- Check for CSS conflicts between bread_balance_v1.css and edition_v1.css (same class names); report them, do not rename
  classes in the bread files.
- Year by year (#evo): leave the svg empty with a line "Year by year: in preparation." (built in a later task).
Evidence: grep drawLoaves/l1/l2 gone; grep BreadBalance.mount and bb.set; list of the 20 region/period pairs with
"balance shown" or "no notices" (from BreadBalance.hasNotices in the browser, not by hand).

## Step 8 — test (evidence, no fixes without telling)
- `node --check assets/edition_v1.js`.
- Playwright (as in bread/tests/view1/): open edition_v1.html via a local server for all 20 ?region=&period=
  pairs; report for each: console errors (must be 0), receipt lines shown, count of status 'ok' lines in the
  json (must match), and whether the no-data message is shown. Save the script in viz/tests/edition_v1/.
- One screenshot: Mid-Atlantic/confederation, saved in viz/tests/edition_v1/.
Then STOP. Sara checks in Live Server.

## Step 9 — old style only (Sara, 2026-11-28: OLD STYLE IS THE FINAL LOOK)
Remove the Contemporary style and the style switch (setStyle, the switch button, ?style=). Keep only the old-style
rules: cream #f4edda, ink #241c14, IM Fell Double Pica / IM Fell English / IM Fell English SC + EB Garamond,
double rules, drop caps, dark red #8e1d13 as the single accent. Remove unused font families from the Google Fonts link.
Evidence: grep setStyle / Instrument Serif / Newsreader → 0; screenshot Mid-Atlantic/confederation.

## Progress
- 2026-11-30: Steps 1–9 done (Sara).

## Later tasks (not now, in this order; each gets its own task file)
1. Periods without data: Sara decides (greyed with a note, or jump to a region with data).
2. "Your Market" as a bill of parcels: receipt QUANTITIES = Allen et al. poor-family basket (same quantities as the
   pension station, see pensions/DECISIONS.md); quantity x price = line total; period total; the SAME purchase
   compared with the previous period. Computed in scripts/ (new script or v3 of viz_prepare_data), never in the page.
   Read the pension chat decisions first so both use the same quantities and prices.
3. Year by year section from the `years` values.
4. Second newspaper page: search by region by month and year (RECEIPTS.monthly / yearly).
5. Section VI pensions: slot in the edition for the pension station (pension chat builds it); linked to item 2
   (pension amount vs the same basket).
6. Publish (copy into _deploy, upload to GitHub /docs) only when Sara says.
