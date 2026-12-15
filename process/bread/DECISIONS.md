# Decisions — Assize of Bread station (v1, agreed 2026-11-18)

Do not change these without asking me.

## The idea
- Title: "Same price, different loaf".
- Under the assize of bread, a city fixed the PRICE of a loaf (e.g. a sixpenny loaf)
  and changed its WEIGHT according to the price of flour. When flour got expensive,
  the loaf got smaller.
- The station shows the weight of a fixed-price loaf by city and period, next to the
  price of flour. It does NOT show "loaves per dollar".

## What we measure
| Topic | Decision |
|---|---|
| Unit | Weight (lb and oz, stored also as total oz) of a loaf of a fixed price, as printed in the assize notice. |
| Place | The assize was set by each CITY. Data is by city; the region only gives the color. Label example: "Mid-Atlantic · Philadelphia". |
| Bread type | Assize notices list several breads (white, wheaten, household…). Never mix types. Which type to show is decided after the search (step 4). |
| Time | Same 5 periods as the explorer: Colonial 1770–75, War 1776–83, Confederation 1784–89, 1790s, 1800–1810. Year detail can come later. |
| Flour line | Median flour price per barrel for the same region and period, taken from viz/data/receipts.js (already computed). Not recalculated. |
| Missing data | Shown as "?" — never filled in. |
| "bread per cwt" in our database | Ship bread / biscuit. NOT the city loaf. Do not use it here. |

## Sources
- First: our own database (db/prices_with_usd_v28.csv), read only.
- Then: Chronicling America newspapers 1770–1810 on Hugging Face,
  dataset RevolutionCrossroads/loc_chronicling_america_1770-1810 (searched through the
  public Hugging Face datasets-server API; nothing downloaded in bulk).
- 2026-11-19: the HF datasets-server /search endpoint failed (500, 502, 500). Decision: download
  the 6 parquet files of RevolutionCrossroads/loc_chronicling_america_1770-1810 (1.77 GB) ONCE,
  outside the project, and search them locally with DuckDB. Search both RevX_OCR_text (preferred)
  and ca_ocr_text. Data folder:
  "$HOME/Documents/00. DATA VIZ/02. MAJOR STUDIO/PROJECT2/hf_data/loc_chronicling_america_1770-1810/"
  (outside price_currents_project, so backups stay small). Never inside raw/ or db/.
- Plan B (only if I approve after step 4): estimate weights from the flour price
  using an OFFICIAL assize table of the time, with its source. Estimates go in a separate
  file, marked "estimated". No estimate without a sourced formula.

## Visual design (from my sketch, 2026-11-18)
- Five loaves on a shelf, one per period, same shape, different size.
- Loaf AREA proportional to weight (width and height scale with the square root of the
  weight), so a loaf twice as heavy does not look four times bigger.
- The same coin ("6d" or the printed price) under every loaf: the price never changes.
- Flour price line above, dotted lines from each point to its loaf.
- Region tabs (New England, Mid-Atlantic, South, Britain) and the city name.
- Hover on a loaf: weight as printed, date, link to the newspaper page.
- Footnote: "The price never changes, only the bread. When flour goes ▲, the loaf gets smaller."
- Colors and fonts follow the map redesign (palette and label font still pending; see
  the project context doc). Until then, use style_v2.css and region ink. No sepia, no
  texture, no handwriting fonts.

## Findings
- 2026-11-18, step 1: first assize notice found inside a New York price-current block
  (record R05459, sn83030137_1787-02-13_1.pdf): "A Wheaten Loaf, of fine Flour to weigh
  2lb. 20oz. for seven coppers: a loaf of like Flour to weigh 1lb. 20oz. for four coppers."
- New York priced loaves in "coppers", not pence.
- "20oz." is impossible (16 oz = 1 lb): probable OCR error, must be checked on the page image.
- Assize notices may NOT contain the word "assize"; they can appear next to price currents.

## Scope (step 4, 2026-11-19)
- Collect ALL printed bread prices and regulations 1770–1810, in every place, not only the assize.
- Every row gets a type:
  assize_weight (fixed price, weight varies; e.g. New York 1775–88),
  assize_price (fixed weight, price varies; e.g. Alexandria 1800s, Charleston 1782),
  price_ceiling (maximum price set by an authority; e.g. Newport 1779),
  market_price (bread in a price current or a sale advertisement),
  ship_bread (pilot/navy/ship bread, biscuit; already in our price database — keep, but mark).
- Never mix types in one line of the visualization. What to show is decided after extraction.
- Each notice is counted ONCE: reprints of the same notice (same text or same "Published" date) are grouped.
- Measure: everything as printed + a derived "ounces per unit of money" (copper, penny, cent) only when both weight and price are printed. Money units are never converted across cities in this step.
- Flour price: use the one printed in the notice when present.
