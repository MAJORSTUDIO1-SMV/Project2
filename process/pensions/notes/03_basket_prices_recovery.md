# Basket prices: separation and recovery (Claude chat, 2026-11-26)

Script: scripts/pensions/extract_basket_prices_v1.py (tests: scripts/pensions/test_parse_v1.py, 17/17 pass).
Input (read only): db/prices_with_usd_v28.csv, db/region_map.csv, viz/config/region_map_additions.csv.
Output: pensions/data/basket_prices_v1.csv — 3,904 rows, one per printed price, ALL appearances.

Products: corn (Indian), meal, beans/peas, beef, pork, bacon/hams, butter, lard, soap,
candles/oil (split by printed text into candles 63 / oil 138 / tallow 48 / unclear 2), flour,
wheat, rice, salt. Regions: New England, Mid-Atlantic, South. Years 1770–1810.

## Recovery rules (each row says which one in recovery_rule)
- unit_from_candidate: unit missing -> the database's unit_candidate (most common unit of that
  product in that market). needs_review if its share < 0.8.
- currency_from_same_list: currency unknown -> currency of the other rows of the same printed list.
- price_reparsed: price not parsed by the database -> new parser for dollar formats
  ("8 50", "7 | 25—7 50", "75 (cents column)", "5d 50c"). Single numbers >= 10 for lb/bushel/gallon
  read as cents. High price dropped if < low or > 3x low (likely OCR error). ALWAYS needs_review.
- price_reparsed_lsd: shillings/pence parsed and converted with the rate the database used for
  other rows of the same city and year.
- Sanity check: recovered prices outside 1/3–3x of the decade median (same product, region,
  unit) are flagged (17 rows; e.g. "Whale 24 26" read as $24.26 per lb).

## Result
- 3,779 rows with a dollar price (3,601 from the database, 173 reparsed dollars, 5 reparsed lsd);
  125 still without price (kept, needs_review).
- Reprints kept: 2,306 rows (is_reprint = yes). needs_review: 415 rows.
- Distinct city-months with a price, before -> now (examples):
  Mid-Atlantic War: corn 25->70, beef 22->72, pork 3->65.
  Mid-Atlantic 1790s: corn 11->20, butter 12->21, soap 6->16, candles 3->8, oil 13->17.
  South 1800–1810: corn 2->26, pork 3->11, butter 1->9.
  New England 1800–1810: corn 0->3, butter 0->3, oil 1->3.

## Still missing (NOT in our database at all -> search the Hugging Face newspapers)
- Mid-Atlantic 1800–1810: only 1 city-month per item (one Philadelphia list, 1800).
- South 1790s: no rows of any product.
- New England before 1790: none.
- Firewood (4 rows, no product), linen (0 rows).

## Changes later on 2026-11-26 (after preparing the image check)
- Parser: two numbers for a lb/bushel/gallon ("50 85", "35 40") = a range in cents, not $50.85.
- Sanity check now runs on ALL rows (database rows too; flag only, values not changed) and compares
  with the median of the same PERIOD (not decade). 297 rows flagged; most are New York 1776–83
  (real wartime rises within the period). Real database errors found: Alexandria 1808 candles
  "20 21", "19 20", Spermaceti "50 53" stored as dollars per lb (they are cents).
- Oil split by kind: oil (lamp) 46, olive/sweet 37, linseed 35, kind unclear 20. Only "oil (lamp)"
  counts for Allen's lamp oil. Some "candles/oil" rows are not oil at all (white lead in oil,
  handkerchiefs) -> database product mapping to fix later.
- Image check list: pensions/tasks/04c_image_check.csv (32 rows, 1790–1810).
