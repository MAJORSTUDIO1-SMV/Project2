# TASK for Claude Code — pension_overview_v6 (written by Claude chat, 2026-12-07)

Sara approved (2026-12-07): fill missing basket goods from Cole and Bezanson, and ESTIMATE the goods no source has, labelled "estimated".
Work ONE step at a time. After each step, show the evidence asked for (command output). Do not guess.

## Rules (always)
- New files only. Do NOT edit `scripts/pensions/pension_overview_v5.py`, anything in `db/` or `raw/`, or any existing data file.
- Run from the project folder: `cd "$HOME/Documents/00. DATA VIZ/02. MAJOR STUDIO/PROJECT2/price_currents_v28/price_currents_project"`
- Never invent a number. Every price line must say where it comes from (`price_source`).

## Inputs (read only)
- `scripts/pensions/pension_overview_v5.py` (copy it; it is the base)
- `pensions/data/cole_basket_prices_v1.csv` (columns: region, period, item, unit, price_wholesale_usd, n_city_months, n_years, years, cities, source)
- `pensions/data/bezanson_1951_specie_usd_v1.csv` (columns: year, month, good, price_as_printed, money_unit, per_printed, paper_per_specie, ratio_source, usd_specie, usd_per)

## Step 1 — copy
`cp scripts/pensions/pension_overview_v5.py scripts/pensions/pension_overview_v6.py`
In v6 change: docstring first line to "Pension overview v6 (from v5): Cole + Bezanson fills, estimated goods.", OUT_CSV/OUT_JSON to `pension_overview_v6.*`, `written_by` and `date` (2026-12-07) in meta.
Evidence: `diff scripts/pensions/pension_overview_v5.py scripts/pensions/pension_overview_v6.py | head -40`

## Step 2 — add the war period
`PERIODS = ['war', 'confederation', '1790s', '1800s']`. `period_of()` already returns 'war' for 1776–1783.

## Step 3 — fill from Cole, ONLY where our own line has no price (status would be 'no_price')
Load `cole_basket_prices_v1.csv` into a dict keyed (region, period, item). Allowed fills:
- South: maize, meat, butter, candles (any period).
- Mid-Atlantic: candles, lamp oil (any period). NOT meat (the digitized Cole file has wrong money units for Philadelphia beef 1784–1790).
When filling, build the line exactly like an 'ok' line of v5 (same mark-up from BASKET, same family_cost formula) with:
`price_source = 'Cole (1938), Wholesale Commodity Prices in the US, Statistical Supplement (digitized by H. Yilmazkuday): ' + cities + ', ' + years`, `source_kind='cole'`, `n_obs = n_city_months`.
For South + war add `note = 'Charleston under British occupation 1780-82; prices converted from sterling'`.
Our own printed prices always win: never replace an 'ok' line.

## Step 4 — Mid-Atlantic war from Bezanson (Philadelphia, in specie)
From `bezanson_1951_specie_usd_v1.csv`, years 1776–1783:
- maize: rows good=='corn' (usd_per 'bushel'): median by year, then median of the years, divided by 52.28 (lb per bushel, as units_conversion_v2) -> $/lb.
- meat: rows good=='beef' (usd_per 'lb'): median by year, then median of the years -> $/lb.
`price_source = 'Bezanson (1951), Prices and Inflation during the American Revolution, Appendix Table 1 (Philadelphia), converted to specie with her Table 3'`, `source_kind='bezanson'`.
Do NOT use our New York war rows for Mid-Atlantic war (occupied city; see pensions/notes/bezanson_1951_notes_v1.md).
So for Mid-Atlantic war: skip `groups` lookups entirely; only these two goods are priced from sources, the rest go to Step 5.

## Step 5 — estimate the missing goods (shares of the complete Mid-Atlantic 1790s basket)
1. Compute SHARES once, from the v6 Mid-Atlantic 1790s lines (it is complete: 8 goods incl. fuel): share[item] = family_cost[item] / sum of the 8 family_costs. Print them. Expected roughly: maize ~0.59, beans/peas ~0.09, meat ~0.07, butter ~0.12, soap ~0.03, candles ~0.05, lamp oil ~0.01, fuel ~0.04.
2. For every (region, period) basket: P = priced items (own, Cole or Bezanson), M = missing items (fuel included when no firewood price).
   - Only estimate if maize is in P AND sum(share[P]) >= 0.60. Otherwise keep v5 behaviour (partial, no baskets-bought figure).
   - goods_total = sum(family_cost[P]) / sum(share[P])
   - each missing item: family_cost = round(goods_total * share[item], 2), `status='estimated'`, `price_source='estimated: its share of the complete Mid-Atlantic 1790s basket'`, `source_kind='estimated'`.
3. Basket row: family_cost_usd_per_year = (sum of all 8 family_costs) * RENT; `status` = 'ok' if nothing estimated, else 'estimated'; add `estimated_goods` (list) and `estimated_share_pct` = round(100*sum(share[M]),1); pension_60_buys = round(60 / family_cost, 2) for 'ok' AND 'estimated'.

## Step 6 — run and show
`python3 scripts/pensions/pension_overview_v6.py`
Evidence to paste back: the SHARES line, every BASKET line (region, period, status, family $, $60 buys, estimated goods, estimated %), and every line whose source_kind is cole or bezanson.
CHECK: Mid-Atlantic 1790s must stay 28.40 and status 'ok' (same as v5). If not, STOP and report.

## Step 7 — page data (new file)
Write `viz/data/pensions_v3.js` = `window.PENSIONS = ` + the v6 JSON (same shape as pensions_v2.js). Do NOT change pensions_v2.js.
Evidence: `head -c 400 viz/data/pensions_v3.js` and `node -e "global.window={};require('./viz/data/pensions_v3.js');console.log(Object.keys(window.PENSIONS.regions))"`

Then stop and tell Sara: "listo, pásale la salida a Claude (chat)". The page change (showing 'estimated' lines) is done by Claude chat.
