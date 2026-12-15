# Visualization decisions (v4, agreed 2026-11-07)

Do not change these without asking the project owner.

## Structure
| Topic | Decision |
|---|---|
| Language | All page text in English. |
| Main idea | **4 regional baskets** (New England 8, Mid-Atlantic 51, South 26, Britain 17 products; `db/baskets_by_region_v28.csv`). Everything starts from a region. |
| Cities | Inside each region. Every receipt header shows **city, date and region**. Cities can be used as a filter (sub-buttons) inside a region. |
| Region additions | `viz/config/region_map_additions.csv`: Richmond → South, Marblehead → New England, Brandywine Mills → Mid-Atlantic. New Orleans, Portsmouth and Port Republican → "Other ports", marked for review (Port Republican overrides `db/region_map.csv` for the visualization only). |
| Other ports | Cities outside the 4 regions (Bermuda, Cadiz, St. Thomas, New Orleans…) appear as torn "scrap" receipts with only what they quote. Nothing is hidden. |

## Time and aggregation
| Topic | Decision |
|---|---|
| One receipt | **Region + city + month.** Prices barely move inside a month (median change 4% between issues of the same item), so a month is a fair snapshot. |
| Price on a line | **Median** of that month's values. Not the mean: misread numbers distort it (e.g. Philadelphia iron Nov 1800: mean $10.10, median $0.13). |
| Ranges | A "from X to Y" price counts as its midpoint. |
| Zoom levels | **Periods** (5: Colonial 1770–75, War 1776–83, Confederation 1784–89, 1790s, 1800–1810) → **Years** → **Months**. Period and year views use one summary receipt per region (median of all values); the month view shows the monthly receipts. |
| Missing data | A basket product not quoted → that line blurred. A region-year or region-period with nothing → whole receipt blurred. |
| Change | Monthly: vs the last earlier receipt of the same city that priced the product. Year/period: vs the previous year/period. |
| Warnings (⚠) | `warn`: the month's max is > 1.5× its min (mixed varieties or possible misreading). `jump`: change > 100% (often a misread number). Shown, never removed or corrected. Hover shows min–max, varieties and number of quotes. |
| Repeated lists | Counted once (first appearance). |

## Money and units
| Topic | Decision |
|---|---|
| Money | Everything in U.S. dollars (`usd_low`/`usd_high`). The printed text appears on hover. |
| Provisional | Shown with "≈" and lighter ink (converted from local currency at legal rates). |
| Units | Each region line uses the region's most common unit for that product; prices in other units are not converted and not used on that line. |

## General baskets (extra comparison, the regional baskets stay)
| Basket | Products | Regions |
|---|---|---|
| **Household** | flour (barrel), wheat (bushel), rice (cwt), beef (barrel), pork (barrel), fish (barrel), butter (lb), sugar (cwt), coffee (lb), tea (lb), rum (gallon) | New England, Mid-Atlantic, South. **Britain shows only flour, wheat, rice, sugar, tea** with the note "Only household goods quoted in Liverpool and London." |
| **Atlantic trade goods** | cotton (lb), indigo (lb), iron/metal (ton), pitch (barrel), tar (barrel) | All 4 regions |

By period and by year. TOTAL only when every line has a price; otherwise "N of M items priced". Full TOTALs exist only in a few periods (household: New England 1790s, Mid-Atlantic 1790s and 1800s; trade: New England 1790s, Mid-Atlantic 1790s, Britain 1800s).

## Visualizations (each its own page)
1. **Scroll story** – choose a region; scrolling moves through its monthly receipts in time order; prices change with ▲▼; empty stretches pass as blurred receipts.
2. **Explorer** – region buttons, city sub-buttons, zoom Period / Year / Month, mini timeline on every line, "Other ports" group.
3. **General baskets** – Household and Atlantic trade, regions side by side, by period or year.
4. **Map** – cities as dots colored by region; cities to review listed, not placed by guess.
5. **Index** – title, intro, links, data limits.

## Known limits (say so on the pages)
- About 3,100 distinct observations; Philadelphia is the backbone. New England has 4 years with data, the South 8.
- About 20% of monthly lines carry ⚠ and 9% of changes are jumps > 100%: the source text comes from a vision model that misreads numbers, and products group several varieties.
- Britain's wheat is quoted per "bushel (70 lb)", a different measure from the American bushel, so it stays blurred in the household basket.

## v4 changes (agreed 2026-11-07, evening)
| Topic | Decision |
|---|---|
| Product groups | `viz/config/product_groups.csv`. **Household** (shown by default): grains & flour, meats, dairy, fish, coffee, tea, chocolate, sugar, molasses, salt, spices, starch, drinks, candles/oil, soap, **tobacco, potash, flax, cotton, wax, cordage/canvas**. **Trade goods** (shown on request, "Show trade goods"): pitch, tar, rosin, turpentine (naval stores families made to sell or exchange), staves, shingles, timber/dyewood, iron/metal, hemp, flaxseed, indigo, lime/bricks, leather/hides, other goods. Purpose: also see whether exchange goods lost value. Nothing removed from the data. |
| Missing lines | Not drawn as rows anymore. Priced lines first; then a short blurred-ink paragraph: "Also in the <region> basket, not quoted this <when>: butter, cheese, …" so readers know the basket is bigger. Same inside the trade-goods section. |
| Hand-drawn lines | No rough.js overlay lines across the receipt (they misalign when fonts load). Column rule = CSS double border. rough.js only where positions don't depend on text (scrap edges, charts, map). |
| Mini timeline | Removed from the lines. Instead: **click a product → popover chart** of its price over time in that region (x = date, `obs.y`), current period/year/month highlighted. |
| Other ports | Own **5th button "Other ports"**. Not shown under the regions anymore. |
| Period panel | A box on the right (below the controls on phones) listing the 5 periods with a short historical text (`viz/config/periods_text.json`, approved by the owner); the current one highlighted; clicking one jumps there. |
| Map | Region selector at the top of the Explorer. Made in 3 steps: (1) `viz/map_guide.html` draws an exact reference map (1790s groupings on modern borders, cities, Britain inset) and exports a PNG; (2) the owner traces it in Procreate in her style → `viz/assets/map_drawing.jpg`, same size; (3) the Explorer shows her drawing with invisible clickable regions and city dots in the same projection (`viz/assets/map_projection.js`). |

## v5 changes (2026-11-24) — files explorer_v3.html, style_v3.css, receipt_v3.js
v2 files are kept unchanged (explorer_v2.html, style_v2.css, receipt_v2.js).

| Topic | Decision |
|---|---|
| Other ports | **Removed from the page** (decided with the professor, 2026-11-21: little data, few products). Replaces the "Other ports" rows above (v4 5th button, torn "scrap" receipts). Removed: the "Other ports" zoom button and its view, the scraps section under the region receipts, the hint text, and the dots and labels of Other-ports cities on the map (only cities of the 4 regions are drawn; clicking a city never opens Other ports). Unused code deleted: `drawScrap` in receipt_v3.js, `.scrap*` / `.r-scrap*` / `.port-group*` / `.lbl-city--other` in style_v3.css. |
| Data | **Nothing deleted.** `viz/data/receipts.js` still holds `scraps` and `other_ports` (13 scrap receipts, 10 cities: Barbadoes, Bermuda, Bristol, Cadiz, Kingston, Lisbon, New Orleans, Port Republican, Portsmouth, St. Thomas; 61 price lines in total). Earlier notes said 76 rows; difference not yet explained (to check). These regions are separate, so removing them does not change any median of the 4 regions. |
| Kept on purpose | The `--op` colour and the `'op'` fallback in `regionClass()` stay: they are the fallback for any city without a known region. The "Other" line group on receipts is the product group "other goods", not the region. |
| Still to do | Data-limits note on the page should say that ports outside the 4 regions are not shown. `viz/config/region_map_additions.csv` still assigns New Orleans, Portsmouth and Port Republican to "Other ports" (left as is; review pending). |

## v6 decisions (2026-11-26, agreed in the pension chat) — NOT built yet
New files only: scripts/viz_prepare_data_v2.py -> viz/data/receipts_v2.js. receipts.js, story_v1.html
and the published page stay unchanged until I review v2.

| Topic | Decision |
|---|---|
| Reprints | Kept. A reprinted list means the price was still printed that week. Identical reprints inside the same city-month count once; a reprint in a later month gives that month a price. |
| Calculation by layers | 1) each distinct list once per city-month; 2) city-month = MEDIAN of its lists (robust to misread numbers); 3) year = MEDIAN of the city-months of that year (each month weighs the same); 4) period = MEAN of the years of the period (each year weighs the same, peaks are not hidden), shown next to the yearly values. Replaces "median of all values pooled" (v1), which let years with many lists dominate. |
| Varieties | One household variety per product (e.g. common/fine flour, not superfine; mess/prime meat as printed for retail use) instead of mixing all varieties in one median. Chosen product by product (list to be prepared). Other varieties kept in the data. |
| Household units | Prices also shown per household unit: lb (+ kg) and quart (+ litre), instead of barrel, bushel, cwt. Factors only with a source (pensions/data/units_conversion_v*.csv); the printed unit and price stay visible; no source = not converted. |
| Product corrections | viz/config/product_corrections_v1.csv: 51 rows re-mapped by rule on item_as_printed (db unchanged): 20 pork -> bacon/hams (shoulders, hams, bacon), 12 wheat -> buckwheat, 11 salt -> saltpetre, 3 candles/oil -> other goods (white lead, handkerchiefs), 5 "(check on image)" where two printed lines merged. New file viz/config/product_groups_v2.csv = v1 + buckwheat and saltpetre (household; saltpetre group to confirm). Applied in v2 only. |
| Status 2026-11-26 | v2 DATA built: viz/data/receipts_v2.js (+ .json, receipt_lines_v2.csv) by scripts/viz_prepare_data_v2.py from viz/data/prices_prepared_v2.csv (scripts/prepare_prices_v2.py). Period = MEDIAN of years (mean was too sensitive). candles/oil split into candles and lamp oil. Published v1 errors fixed in v2 (South 1800s butter $28/lb etc.). The page still uses receipts.js: switching needs a new page copy and a check of receipt_v4.js (new fields: dearer, years, converted, printed_units). Details: pensions/notes/05_v2_calculation.md. |
| Page v2 (2026-11-26) | NEW viz/story_v2.html (copy of story_v1.html) loads data/receipts_v2.js and assets/receipt_v5.js (copy of receipt_v4.js): prices below 10 cents shown with 3 decimals ($0.032 per lb); unit tooltip says the printed unit and that it was converted; the dearer grade drawn as a small second line under the household line; empty-receipt placeholder units lb/quart. story_v1.html, receipt_v4.js, story_v1.css and _deploy/ unchanged. Baskets FIXED as v28 (Sara). |
| Correction (2026-11-26, later) | story_v2.html + receipt_v5.js are a DATA CHECK page only (old story layout). They are NOT the design: the main viz direction is the newspaper edition (viz/sketches/edition_sketch.*, see claude/main_viz_status.md) and the bread balance (bread_view1_status.md). Also: no red/green for up/down anywhere (arrows in dark ink). receipts_v2.js is the data the edition should read. |
| Edition v1 (2026-11-26, main-viz chat) | Task for Claude Code: viz/tasks/edition_v1_build.md (new files edition_v1.html + assets/edition_v1.*, data receipts_v2.js). Sara: (1) the page computes nothing: the equal-weight basket % is removed; the comparison returns as the bill of parcels computed in the script. Main viz = periods; a SECOND newspaper page will let readers search by region by month and year (later). (2) Britain is a region: all its data goes in the dateline. (3) Bread column provisional (link to bread_v1.html) until the balance is built. Per-good ▲▼ = pct_change from the script vs the immediately previous period, dark ink. |
| Gaps and basket % (2026-11-30, main-viz chat) | Sara: every region/period must have prices. Empty ones are filled with PUBLISHED historical series (first candidate: Harrison 2023, openICPSR 182670, compiling Cole 1938, Bezanson, Taylor...), labelled with their source on the page; nothing interpolated. If a gap cannot be filled, that option DISAPPEARS from the dateline (no "no data" pages). Coverage check: viz/tasks/external_coverage_v1.md. Basket %: returns with the bill of parcels: the script gives each line's cost (Allen quantity x price) now and in the previous period; the page only SUMS the lines not struck out (Sara OK). Year by year: recover the class-version chart (receipt_v4.js drawChartSVG, RECEIPTS.timelines: every printed price by year/month, period medians, gaps visible). Section VI pensions: the pension chat prepares a page data file (e.g. viz/data/pensions_v1.js); the edition gets a slot that reads it. |
| Basket summary and Allen (2026-12-01, main-viz chat) | Sara: the Allen et al. basket (quantities per person, retail markups) is ONLY for the pension station (section VI: "same pension, smaller basket"). The main viz uses OUR regional baskets and printed prices (household units per lb/quart where a sourced factor exists, printed unit shown). "Your Market" no longer waits for the pension basket script. Summary line computed in the script per region/period: of the goods printed in both this and the previous period, how many rose / fell and the MEDIAN pct_change ("Of 14 goods printed in both periods, 9 rose and 5 fell; the typical change was +12%"). No dollar total (no quantities). Striking out goods RECALCULATES the line in the page: count and median of the script's pct_change values of the goods not struck out (no price is computed in the page). Test: with nothing struck out the page must equal the script for all 20 region/period pairs. |
