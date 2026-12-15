# Task: Section VI "The pension" in the edition (pensions_section_v1)

Written by Claude (pension chat), 2026-12-01. For the VIZ terminal (Claude Code) and the main-viz chat.
Agreed with Sara: pensions are an ADDITIONAL overview, built with the data we have. Allen's basket is used ONLY here
(viz/DECISIONS.md, row "Basket summary and Allen", 2026-12-01).

## Rules (as always)
- New files only. Do NOT edit edition_v1.html, receipts*.js, raw/, db/, viz/_deploy/.
- The page computes NOTHING: every number comes from the data file. Texts below are final English copy; keep them
  word for word, except the {placeholders}, which are filled from the data file.
- Show the printed evidence (terminal output), not a recap. Stop after each step.

## Input (already built and checked by the pension chat)
- pensions/data/pension_overview_v3.json (and .csv), made by scripts/pensions/pension_overview_v3.py from
  viz/data/receipts_v2.json (md5 bd081f56c55a0f1546a04cb5a4ab4d52). 66 rows.
  - `meta`: pension, basket, retail, fuel, excluded (strings).
  - `regions[region][period]` = list of rows. kind = "good" (what $60 bought of one good, retail) or
    "basket" (Mid-Atlantic only: family basket without cloth). status = ok / incomplete / no_price / excluded.

## Step 1 — page data file
Create viz/data/pensions_v1.js containing exactly: `window.PENSIONS = ` + the content of
pensions/data/pension_overview_v3.json + `;`. Print: file size, and `node -e` check that loads it and prints
the number of regions and, for Mid-Atlantic, the basket rows (period, status, pension_60_buys). Expected:
confederation incomplete 2.43; 1790s ok 2.11; 1800s ok 1.73. Stop.

## Step 2 — section slot
In a NEW copy of the current edition page (e.g. edition_v2.html + its own js/css copies), add section VI for the
selected region and period. Show it only when PENSIONS has at least one row with status "ok" for that
region/period (no "no data" pages). Today that means: Mid-Atlantic 1790s and 1800s; New England 1790s and 1800s;
South 1800s. Other combinations: section VI is simply not shown.

Content of the section:
1. Kicker, headline, dek (always).
2. Mid-Atlantic only: the basket line (from the kind="basket" row) + the basket note.
3. "What $60 bought": one line per kind="good" row with status "ok", in basket order:
   "{pension_60_buys} {unit} of {item}" (unit "lb" or "quart"; round to whole numbers on the page is NOT allowed —
   use the value as given). Under each line, small: "{n_obs} printed prices; {cities}".
4. The region note (New England / South) when that region is selected.
5. Rows with status "excluded" or "no_price": listed once, small: "Not shown: {items} — {reason}".
6. Method note and sources (always, small type).
Design: same receipt style as the rest of the edition (Sara decides details in the main-viz chat).

## Step 3 — test
Playwright test (like viz/tests/edition_v1): for each of the 5 region/period pairs above, the section shows,
and every number on the page equals the data file. For one pair without data (e.g. South 1790s) the section
is absent. Screenshot Mid-Atlantic 1790s and South 1800s. Stop and show.

## English copy

Kicker: VI · The pension

Headline: Same pension, smaller basket

Dek: A private disabled in the Revolution and granted a full invalid pension received $5 a month, $60 a year. The sum did not change until 1816. Prices did.

Basket line (Mid-Atlantic, status ok): In {period_label}, $60 bought {pension_60_buys} minimal subsistence baskets for a family of three.

Basket line (status incomplete, Confederation; show greyed, after the others): Before 1790 — incomplete, without lamp oil or firewood: {pension_60_buys} baskets.

Basket note: A minimal subsistence basket (Allen et al. 2011): for each person, a year's maize, beans or peas, a little meat and butter, soap, candles, lamp oil and firewood. Cloth is left out. A family is three persons, plus 5% for rent.

"What $60 bought" heading: What $60 bought in {period_label}

New England note: Our New England papers print only one of the basket's goods by the pound: beef. And beef got cheaper. The same $60 bought more of it in 1800–1810 than in the 1790s.
(Show the New England note only if the 1800s beef value is larger than the 1790s value in the data file; it is today: 574.2 lb → 782.1 lb.)

South note: For the South our papers give usable prices for four of the basket's goods in 1800–1810. Maize, the largest item, is left out: its printed prices are unclear in our sources and may mix barrels and bushels. Beans or peas and lamp oil are not printed.

Excluded reason (South maize): price unclear in our sources
No-price reason: no usable printed price in this region and period

Method note: Prices are the medians of our printed price currents (wholesale), raised to shop prices with Allen et al.'s retail mark-ups: meat +78%, soap +58%, candles +40%, butter +31%, maize +25%. For beans and peas we also use +25% (our assumption). Firewood: Philadelphia household purchases and newspaper quotes compiled by Muller (2025), at 0.1 cord (2 million Btu) per person a year. These are estimates for comparison, not what any family actually spent.

Sources: Robert C. Allen, Tommy E. Murphy and Eric B. Schneider, "The colonial origins of the divergence in the Americas: a labour market approach", IGIER Working Paper 402 (2011), basket and retail mark-ups. · Muller (2025), NBER Working Paper 33974, replication data: Philadelphia firewood (Benjamin Chew's receipt book; Pennsylvania Gazette; Independent Gazetteer). · U.S. Energy Information Administration: 1 cord of wood = 20 million Btu. · Prices: our price currents (Library of Congress, Chronicling America, via Hugging Face).

## Known limits (do not hide; the pension chat will work on them this week)
- South maize excluded (likely mixed units). New England: only beef by the pound.
- Mid-Atlantic 1800–1810 rests on few prices for some goods (n_obs = 1 for butter, soap, candles, lamp oil). Shown via the "{n_obs} printed prices" line.
- Cloth left out of the basket everywhere.
