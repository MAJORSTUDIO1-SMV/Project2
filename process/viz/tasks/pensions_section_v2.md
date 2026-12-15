# Task: Section VI "The pension" in the edition (pensions_section_v2)

Written by Claude (pension chat), 2026-12-01. For the VIZ terminal (Claude Code) and the main-viz chat.
REPLACES viz/tasks/pensions_section_v1.md (not run; kept, do not use). Data: pension_overview_v4 (not v3).
Agreed with Sara: pensions are a COMPLEMENT that supports the main viz, built with the data we have.
Allen's basket is used ONLY here (viz/DECISIONS.md, row "Basket summary and Allen", 2026-12-01).

## Rules (as always)
- New files only. Do NOT edit edition_v1.html, receipts*.js, raw/, db/, viz/_deploy/.
- The page computes NOTHING: every number comes from the data file. The English copy below is final; keep it
  word for word, except the {placeholders}, filled from the data file.
- Show the printed terminal output, not a recap. Stop after each step.

## Input (built and checked by the pension chat)
pensions/data/pension_overview_v4.json (and .csv), made by scripts/pensions/pension_overview_v4.py from
viz/data/receipts_v2.json (md5 bd081f56c55a0f1546a04cb5a4ab4d52). 75 rows.
- `meta`: pension, basket, retail, fuel, excluded, partial (strings).
- `regions[region][period]` = list of rows:
  - kind="good": one line of the bill per basket good (maize, beans/peas, meat, butter, soap, candles, lamp oil,
    fuel). status "ok" -> has family_qty, family_qty_unit, family_cost_usd_per_year, price_retail_usd, unit,
    n_obs, cities, pension_60_buys (what $60 alone bought of that good; not for fuel). status "no_price" or
    "excluded" -> has family_qty and note only (GREY line).
  - kind="basket": the total. status "ok" (complete except cloth: has pension_60_buys) or "partial"
    (no pension_60_buys). Always: family_cost_usd_per_year, share_of_pension_pct, n_goods_priced,
    n_goods_total (8), priced_goods, missing_goods.
- Pairs with a basket today: Mid-Atlantic confederation (partial 6/8), 1790s (ok), 1800s (ok);
  New England 1790s and 1800s (partial 1/8, beef only); South 1800s (partial 4/8).
  No basket (section not shown): New England confederation, South confederation, South 1790s, all colonial/war.

## Step 1 — page data file
Create viz/data/pensions_v1.js = `window.PENSIONS = ` + content of pensions/data/pension_overview_v4.json + `;`.
Print its size and a `node -e` check that prints, for every region/period, the basket row:
status, n_goods_priced/n_goods_total, family_cost_usd_per_year, share_of_pension_pct, pension_60_buys.
Expected: MA confederation partial 6/8 24.71 41.2 -; MA 1790s ok 8/8 28.45 47.4 2.11; MA 1800s ok 8/8 34.7 57.8 1.73;
NE 1790s partial 1/8 3.63 6.0 -; NE 1800s partial 1/8 2.66 4.4 -; South 1800s partial 4/8 15.21 25.3 -. Stop.

## Step 2 — section slot
In a NEW copy of the current edition page (e.g. edition_v2.html with its own js/css copies), add section VI for
the selected region and period, shown only when PENSIONS has a kind="basket" row for that pair (no "no data" pages).

Layout = a small bill of parcels in the same receipt style as "Your Market":
1. Kicker, headline, dek.
2. One line per kind="good" row, in this order: maize, beans/peas, meat, butter, soap, candles, lamp oil, fuel.
   - status ok: "{item} · {family_qty} {family_qty_unit} · ${family_cost_usd_per_year}" and, small under it,
     "{n_obs} printed prices; {cities}".
   - status no_price / excluded: the SAME line in GREY, with "{item} · {family_qty} {family_qty_unit}" and,
     in place of the cost, the grey label (no_price -> "price not printed"; excluded -> "price unclear in our sources").
     ONLY these lines are grey; everything else in normal ink.
3. Total line: "A year, for a family of three (with rent): ${family_cost_usd_per_year} — {share_of_pension_pct}% of the pension".
4. Basket "ok": the headline figure "$60 bought {pension_60_buys} baskets". Basket "partial": the partial note instead.
5. Region note (New England / South) when that region is selected.
6. Basket note, method note and sources (always, small type).

## Step 3 — test
Playwright test (like viz/tests/edition_v1): for the 6 pairs listed above, the section shows; every number on the
page equals the data file; the number of grey lines equals the rows with status no_price/excluded; "partial" pairs
show no "baskets bought" figure. For one pair without a basket (South 1790s) the section is absent.
Screenshots: Mid-Atlantic 1790s, Mid-Atlantic confederation, South 1800s, New England 1800s. Stop and show.

## English copy

Kicker: VI · The pension

Headline: Same pension, smaller basket

Dek: A private disabled in the Revolution and granted a full invalid pension received $5 a month, $60 a year. The sum did not change until 1816. Prices did.

Total line: A year, for a family of three (with rent): ${family_cost_usd_per_year} — {share_of_pension_pct}% of the pension

Headline figure (basket ok): In {period_label}, $60 bought {pension_60_buys} minimal subsistence baskets for a family of three.

Partial note (basket partial): This basket is incomplete: our papers do not give usable prices for the goods in grey, so the total covers only the goods we have and the real cost was higher. We do not say how many baskets $60 bought.

Grey labels: price not printed · price unclear in our sources

Basket note: A minimal subsistence basket (Allen et al. 2011): for each person, a year's maize, beans or peas, a little meat and butter, soap, candles, lamp oil and firewood. Cloth is left out. A family is three persons, plus 5% for rent.

New England note: Our New England papers print only one of the basket's goods by the pound: beef. And beef got cheaper: the same $60 bought more of it in 1800–1810 than in the 1790s.
(Show the "beef got cheaper" sentence only if New England 1800s meat pension_60_buys > 1790s in the data file; today 574.2 lb -> 782.1 lb.)

South note: In the South, maize, the largest item, is left out: its printed prices are unclear in our sources and may mix barrels and bushels.

Method note: Prices are the medians of our printed price currents (wholesale), raised to shop prices with Allen et al.'s retail mark-ups: meat +78%, soap +58%, candles +40%, butter +31%, maize +25%. For beans and peas we also use +25% (our assumption). Firewood: Philadelphia household purchases and newspaper quotes compiled by Muller (2025), at 0.1 cord (2 million Btu) per person a year. Some lines rest on a single printed price. These are estimates for comparison, not what any family actually spent.

Sources: Robert C. Allen, Tommy E. Murphy and Eric B. Schneider, "The colonial origins of the divergence in the Americas: a labour market approach", IGIER Working Paper 402 (2011), basket and retail mark-ups. · Muller (2025), NBER Working Paper 33974, replication data: Philadelphia firewood (Benjamin Chew's receipt book; Pennsylvania Gazette; Independent Gazetteer). · U.S. Energy Information Administration: 1 cord of wood = 20 million Btu. · Prices: our price currents (historical newspapers, via Hugging Face; same sources as the rest of this edition).

## Known limits (shown, not hidden; the pension chat works on them this week)
- South maize excluded (likely mixed units). New England: only beef by the pound. Firewood: Philadelphia only.
- Cloth left out of the basket everywhere.
