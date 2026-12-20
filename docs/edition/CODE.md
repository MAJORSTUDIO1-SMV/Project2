# How the code of the edition is organized

`index.html` is **edition_v44**. It loads **30 stylesheets and 27 scripts** (2 libraries, 5 data files from `data/`, 20 code files from `assets/`) **in a fixed order**. This file is a map of that order: what each file does and where to look for each part of the page.

## Why there are so many files

I never rewrote a file that worked. Each new version of the page kept the files of the version before and **added** one or two small files on top (`layout_v17` over `layout_v16`, `fix_v43b` over `edition_v41`, …). The file name says the version in which it was added; the first line of every file says what it changes and over which file.

Two rules follow from this:
- **The later file wins.** If two files style the same thing, the one loaded later (lower in the lists below) is the one you see. When a later file could not win by order alone, it used `!important`; that is why there are 35 of them.
- **To find why something looks the way it does, read the list from the bottom up.** The last file that mentions the element is the one in charge.

The page is always laid out as a 1500px newspaper sheet and scaled to the window (`fit_v44.js`). The old small-screen rules are switched off (`fit_v43.js`).

## Stylesheets (in load order)

| # | File | What it does |
|---|---|---|
| | **Base and frame** | |
| 1 | `edition_v16.css` | Base: fonts, colours, the 7 type sizes, columns, rules. |
| 2 | `layout_v16.css` | Section menu, top bands, edition bar, engravings, IV The Pension frame. |
| 3 | `layout_v17.css` | The 1500px newspaper sheet: rows of cells divided by rules, stories under a double rule. |
| 4 | `layout_v18.css` | Top of the page after my sketch: dateline, masthead, menu, map, *To the Reader*, *How to Explore*. |
| 5 | `layout_v19.css` | Smaller region names on the map. |
| 6 | `layout_v20.css` | Notices in the side columns with the engravings. |
| 7 | `layout_v22.css` | Top row, first version. |
| 8 | `layout_v23.css` | Top row after my drawing: How to Explore · Your Edition (map + period) · ship. |
| 11 | `layout_v24.css` | Detail box fits any window; basket engraving under *How to Explore*. |
| | **Sections** | |
| 9 | `money_v21.css` | I · The Money (periods other than the war). |
| 10 | `money_v24.css` | The Money: lines stay inside their column. |
| 12 | `bread_v25.css` | III · Bread: the balance never wider than 520px. |
| 13–15 | `pension_v31.css` → `v33` → `v35` | IV · The Pension as a ledger; estimated goods; note for Kesselbach. |
| 16 | `bread_balance_v1.css` | The bread balance drawing. |
| 17 | `edition_v41.css` | v41: sticky bar, The Money in dollars, bread in dollars, bread detail with axes. |
| | **Tour and welcome** | |
| 18–21 | `tour_v1.css` → `v2` → `v3` → `v7` | The guided tour: frame, slip, buttons; v7 dims everything outside the framed part. |
| 24–25 | `tour_v7c.css`, `tour_v7d.css` | During the tour the estimated loaves are drawn in full ink. |
| 27 | `welcome_v1.css` | Welcome card (*Read the paper* / *Take the tour*). |
| | **Fixes** | |
| 22 | `fix_v43b.css` | Bread: smaller side boxes, less space under the balance. |
| 23 | `fix_v43d.css` | Bread: loaf row no longer under the white fade. |
| 26 | `fix_v43h.css` | Section menu dividers meet the column rules. |
| 28 | `fix_v41b.css` | Continental title and short explainer. |
| 29 | `fix_v41c.css` | Side columns lighter; map names readable. |
| 30 | `fix_v44.css` | No horizontal scroll bar. |

(Numbers = position in `index.html`. Some fixes load after the welcome card because they were added in that order.)

## Scripts (in load order)

| # | File | What it does |
|---|---|---|
| | **Libraries** (from a CDN) | |
| 1–2 | `d3`, `topojson-client` | Charts and the map. |
| | **Data** (made by the Python scripts in `/scripts`; not edited by hand) | |
| 3 | `data/receipts_v2.js` | `window.RECEIPTS`: median prices by region and period (Prices Current). |
| 4 | `data/market_summary_v1.js` | `window.MARKET_SUMMARY`: % change against the period before (*Your Market*). |
| 5 | `data/bread_v2.js` | `BREAD_DATA`: the 336 assize notices. |
| 6 | `data/bread_estimated_v3.js` | `BREAD_ESTIMATED`: loaves worked out from the flour price (estimates). |
| 9 | `data/pensions_v4.js` | `window.PENSIONS`: the three soldiers, their pensions and the basket. |
| | **The page engine** | |
| 10 | `edition_v41.js` | **The core.** `window.EditionState` (the chosen region and period); draws the map, the receipt, *Your Market*, the compare chart and the sticky bar, and tells the other files when the edition changes. |
| 11 | `masthead_v9.js` | Period buttons in the masthead. |
| 12–13 | `money_v11.js`, `money_v41.js` | I · The Money: *Not worth a Continental* slider (war) and coin cards in dollars (other periods). |
| 7–8 | `bread_balance_v41.js`, `bread_detail_v41.js` | III · Bread: the balance and loaf row; the detail box with its charts. |
| 17 | `pension_v40.js` | IV · The Pension: the ledger, wounds, basket. |
| 14 | `news_v16.js` | *News of the Times* in the left column. |
| 15 | `zoom_v9.js` | Opens a section large over the darkened page (*Open* buttons). |
| 16 | `per_v16.js` | Period chooser in *Your Edition*. |
| 18 | `top_v24.js` | Top row; first version of the page scaling (replaced by `fit_v44.js`). |
| | **Tour and welcome** | |
| 19 | `tour_v7c.js` | `window.Tour`: the guided tour, step by step. |
| 23 | `welcome_v1.js` | Welcome card. |
| | **Fixes** | |
| 20 | `fit_v43.js` | Switches off the old small-screen rules. |
| 21 | `fix_v43b.js` | Bread intro text; balance drawing cropped. |
| 22 | `fix_v43c.js` | Bread box: "in this notice". |
| 24 | `fix_v41b.js` | Period menu labels; Continental explainer. |
| 25 | `fix_v41c.js` | Map region names smaller, beside their region. |
| 26 | `fix_v43k.js` | Period list and region legend work even when the map loads slowly. |
| 27 | `fit_v44.js` | Scales the sheet to the visible width (no horizontal scroll bar). |

(Here the numbers count every `<script>` in `index.html`, the two libraries included; the rows are grouped by job, so the numbers are not in order.)

## Where to look

| To change… | Look at (last one wins) |
|---|---|
| Fonts, colours, type sizes | `edition_v16.css` |
| The top of the page (masthead, map, period) | `layout_v18` → `v23` → `v24.css`, `top_v24.js`, `per_v16.js`, `fix_v43k.js` |
| The side columns (news, notices) | `layout_v20.css`, `fix_v41c.css`, `news_v16.js` |
| I · The Money | `money_v21/v24.css`, `edition_v41.css`, `fix_v41b.css`, `money_v11.js`, `money_v41.js` |
| II · Prices Current | `edition_v41.js` (receipt, Your Market, chart), `data/receipts_v2.js`, `data/market_summary_v1.js` |
| III · The Assize of Bread | `bread_v25.css`, `bread_balance_v1.css`, `fix_v43b/d.css`, `bread_balance_v41.js`, `bread_detail_v41.js`, `fix_v43b/c.js` |
| IV · The Pension | `pension_v31/33/35.css`, `pension_v40.js`, `data/pensions_v4.js` |
| The tour | `tour_v1/2/3/7/7c/7d.css`, `tour_v7c.js` |
| Page size and scaling | `fit_v43.js`, `fit_v44.js`, `fix_v44.css` |

## Next step

A cleaner version will merge these layers into one stylesheet and one script per section, keeping the same look (see `README.md` → *Known limits*).
