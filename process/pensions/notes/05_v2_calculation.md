# v2 calculation: shared prices for the main viz and the pensions (Claude chat, 2026-11-26)

## Files (all NEW; receipts.js, receipt_lines.csv, story_v1.html untouched)
- scripts/prepare_prices_v2.py -> viz/data/prices_prepared_v2.csv (12,006 rows, every printed price)
- scripts/viz_prepare_data_v2.py -> viz/data/receipts_v2.js / receipts_v2.json / receipt_lines_v2.csv
- scripts/pensions/basket_cost_by_year_v1.py -> pensions/data/basket_cost_by_year_v1.csv
- config: viz/config/product_corrections_v1.csv, product_groups_v2.csv (+ buckwheat, saltpetre,
  candles, lamp oil), household_varieties_v1.csv, plausible_prices_v1.csv (bounds to review)

## Method (viz/DECISIONS.md "v6")
list value (cheapest household grade for flour/beef/pork, else median) -> identical reprints in the
same city-month count once -> city-month MEDIAN -> year MEDIAN of city-months -> period MEDIAN of years
(changed from mean: one bad year moved the mean too much, e.g. war sugar). Yearly values shown too.

## Corrections found while checking v2 against v1
- 302 rows: unit filled as "lb" by the database (unit_candidate) but the price is per cwt -> /112
  (mostly sugar, war years). 58 + 31 rows: cents stored as dollars -> /100. All labelled, needs_review.
- Values still outside range are left out of medians (732 rows, kept in the file with the reason).
- Errors that ARE IN THE PUBLISHED v1: South 1800-10 butter $28/lb, soap $10.50/lb, candles $11.35/lb
  (cents read as dollars). v2 gives butter $0.29/lb, soap $0.105/lb, candles $0.20/lb.
- candles/oil split into candles (lb) and lamp oil (quart). Flour middlings / ship stuff = lower grade
  (not the household line, not the dearer line). Dearer grade compared only within the same lists.

## Baskets with the same rule on recovered data
New England 8 -> 31 products (recovered Boston/Portland tables); Mid-Atlantic + buckwheat, candles,
lamp oil; South + candles, hemp, salt, turpentine, wheat, whiskey; Britain + 4. To discuss: many New
England lines will be empty most months (only 9 monthly receipts).

## First pension result (PRELIMINARY: basket without linen and fuel)
Mid-Atlantic, Allen basket for a family (x3, +5% rent), retail = wholesale +25%:
| year | family cost/yr | $60 full invalid pension covers |
|---|---|---|
| 1792 | $20.88 | 2.87 baskets |
| 1793 | $24.96 | 2.40 |
| 1796 | $35.48 | 1.69 |
| 1800 | $31.50 | 1.90 |
Only these 4 years have all 7 priced items. Fuel (firewood) is a large share of Allen's basket, so
these ratios are TOO HIGH until fuel and linen are added. A one-third pension ($20/yr) covered about
0.96 baskets in 1792 and 0.56 in 1796.
