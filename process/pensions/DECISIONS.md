# Decisions — Pension files station

## 2026-11-26
- The station is built on RevolutionCrossroads/nara_revolutionary_war_pension_files
  (Hugging Face) plus the prices I already extracted from the Hugging Face newspapers. Outside sources are only a
  measuring stick (subsistence basket) or an index/check (Penn list).
- Section VI has two parts:
  1. DURING (1792–1810): invalid (disabled) soldiers' pensions. Before 1818 only disabled
     soldiers were pensioned; a private's full pension was at most $5 a month (raised to $8
     in 1816). We CROSS, not mix, the pensions with our prices: how many subsistence
     baskets (or days of the soldier's ration) a pension bought in each region and period,
     "if it were his only income". The pension stayed fixed while prices moved.
     Exploratory list: highest/lowest, rank, disability, state, militia vs Continental.
  2. AFTER (1820, epilogue, clearly dated "forty years later"): property schedules.
     The Act of 1 May 1820 required a sworn schedule of property valued by a court; the
     Secretary of War struck those he judged not in need. The law sets NO dollar threshold,
     so any threshold must be found by comparing people kept and people struck off.
     These values are NOT compared with 1770–1810 prices; they share only the receipt-like
     design (flip card: front = what he was awarded, back = what he owned).
- Same people may link both parts (a 1790s invalid pensioner whose file later has a
  schedule or a widow's claim).
- Units: I will show price-current quantities in household units (lb + kg, quarts/pints +
  litres), not barrels or bushels. Conversion factors go in a separate file with a SOURCE
  for every factor; the printed price is never changed; no source = not converted.
- Measuring stick: Allen, Murphy & Schneider bare bones basket (IGIER WP 402, 2011, Table 2),
  per person per year: maize 165 kg, beans/peas 20 kg, meat 5 kg, butter 3 kg, soap 1.3 kg,
  linen/cotton 3 m, candles 1.3 kg, lamp oil 1.3 l, fuel 2.0 million BTU; family = x3, +5% rent.
  Checks: Continental ration of 4 Nov 1775; Billy G. Smith, The "Lower Sort" (to verify).

## What we know about the data (Claude chat, 2026-11-25/26, read-only via the HF API)
- 2,195,663 rows = pages; ~82,000 files; 12 parquet files, 2.45 GB; CC0.
- No date column (logicalDate is empty); the state is only inside `title`.
- "To what pension entitled" in the 1794–95 invalid lists is a FRACTION of the full pension
  (e.g. Nathan Hawley, Conn., S. 20,779: "One third"), not dollars.
- Pages with "schedule" in transcriptionText: 11,202; with "invalid pension": 1,220
  (pages, not people).
- Example schedule: Joseph Brockman, Va., S. 40,031 (1821): "a set of Shoemakers Tools",
  total certified Five Dollars. The Chandra OCR got two numbers wrong on that page.

## 2026-11-26 (afternoon)
- Prices for the pension basket must be as close as possible to what a family really paid.
  The price currents are WHOLESALE port prices, so the basket needs a retail adjustment
  (Allen et al. use +25% on Philadelphia wholesale maize). Any adjustment is labelled and sourced.
- The basket will NOT be left incomplete. Missing goods are filled first from other sourced
  price series; only if none exists, with a labelled estimate (e.g. Allen's rule: beans = 150%
  of maize). Estimates live in their own columns/files, never mixed with printed prices.
- This basket belongs to the pension section only. The main viz keeps showing only printed prices.
- Finding: human transcription covers only SOME pages of a file (Joseph Brockman S. 40,031:
  12 pages, only page 4 transcribed). Other pages need the OCR text + a check on the image.

## 2026-11-26 Reprints
- I keep reprinted price lists: if a list was printed again, that price was still being printed
  that week. All appearances stay in pensions/data/basket_prices_v1.csv (is_reprint = yes/no).
- In calculations each city-month counts once (median of the month first, then of the period), so
  a list reprinted 20 times does not weigh 20 times. Long runs of identical reprints get flagged.
- This applies to the pension basket. Changing the main viz is a separate decision.

## 2026-11-26 Calculation method (applies to the pensions AND the main viz)
- Layers: each distinct list once per city-month -> city-month MEDIAN -> year = MEDIAN of city-months
  -> basket cost per YEAR (Allen quantities x yearly prices) -> period = MEAN of years (if needed).
- Pensions are shown year by year (the pension was fixed; prices moved).
- One household variety per product (not superfine flour etc.); chosen product by product.
- Household units (lb/kg, quart/litre) with sourced factors only.
- I gave permission to apply this to the main viz too, in NEW files (viz/DECISIONS.md "v6").

## 2026-11-26 Confirmed
- Varieties: pension basket = common grade only (page says dearer grades were also sold); main viz
  receipts = common grade AND the dearer grade as a second line when a list prints both.
- Saltpetre = household (home curing of hams and bacon in the 1790s).

## 2026-11-26 (night) Step 8 — extraction
- Hugging Face is the main source: more invalid entries come from more HF parquet files, not from outside lists
  (an outside list may still be used as a check, never as data).
- Invalid entries: fields copied as written; the fraction stays text, its decimal is a labelled inference.
  If Remarks say "not comprehended by the laws", the row is flagged; the fraction is not treated as paid.
- 1820 schedules: keep the oath page AND the page after it; skip NARA's introduction pages. Items and values
  are parsed only after reading a pilot sample against the images.
- All machine text (OCR) needs an image check before any value or quote is used on the page.

