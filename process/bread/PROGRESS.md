# Progress — Assize of Bread station

Do ONLY the next unchecked step. Show evidence. Then tick the box and add a Log line.

## Phase 1 — Does the data exist? (read only)

- [x] 1. Search our database.
  Create scripts/bread/explore_assize_db.py (csv module). Read db/prices_with_usd_v28.csv
  with csv.DictReader. Print the total number of rows. In the column item_as_printed,
  search as WHOLE WORDS, case-insensitive: assize, affize, aflize, assise, loaf, loaves,
  ounce, ounces, oz, weigh, weight. For each term print the number of matching rows.
  For up to 40 matches print: item_as_printed, product, market_best, issue_date, unit_norm.
  If item_as_printed does not exist, print the column names and stop.
  Save the full printed output to bread/notes/01_db_search.md.

- [x] 2. Learn the structure of the newspaper dataset (no bulk download).
  With curl or urllib, call the public Hugging Face datasets-server API for
  RevolutionCrossroads/loc_chronicling_america_1770-1810:
  https://datasets-server.huggingface.co/info?dataset=RevolutionCrossroads/loc_chronicling_america_1770-1810
  and
  https://datasets-server.huggingface.co/first-rows?dataset=RevolutionCrossroads/loc_chronicling_america_1770-1810&config=default&split=train
  (use the config and split names that /info returns if they differ).
  Save the raw responses to bread/raw_search/00_info.json and 00_first_rows.json.
  In bread/notes/02_dataset_columns.md list: every column name and type, the number of
  rows, and which columns hold the newspaper title, place, date, page link and page text.
  Do not use any token.

- [x] 3. Search the newspapers for assize notices.
  3a. Tools: make DuckDB available (Python package or CLI). I approve the install first.
  3b. Download the 6 parquet files listed by the /parquet endpoint into the data folder above.
      Verify each file size matches the /parquet listing. Show the sizes.
  3c. Create scripts/bread/search_assize_hf.py (DuckDB). Case-insensitive search in RevX_OCR_text
      and ca_ocr_text.
      Specific terms (all matches): assize, affize, aflize, assise, affise (whole words),
      "wheaten loaf", "price of bread", "to weigh".
      Broad terms (counts only): loaf, coppers.
      Outputs: bread/notes/03_assize_hits.csv (one row per unique page: newspaper_title,
      place_of_publication, issue_date, pdf_url, matched terms, 300-character snippet around the
      first match, which OCR column matched) and bread/notes/03_assize_hits.md (hits per term,
      counts by place and by year, first 30 rows of the table).
      Do not interpret or transcribe weights yet.
  3d. Create scripts/bread/filter_bread_weights.py (DuckDB, read the parquet files only).
      Find pages where, within 150 characters, there is
      a bread word: bread, loaf, loaves, wheaten, rye loaf, household bread
      AND a weight with a number: e.g. "2 lb", "2lb.", "3 oz", "14 ounces", "1 pound" (regex, case-insensitive),
      in RevX_OCR_text or ca_ocr_text. Exclude snippets that contain "sugar" within 50 characters of the match.
      Normalize place_of_publication for counting (remove brackets, hyphens and state abbreviations, so "New-York [N.Y.]" and "New York [N.Y.]" count as New York).
      Outputs: bread/notes/03d_bread_weight_hits.csv (newspaper_title, place_raw, place_norm, issue_date, pdf_url, ocr_column, snippet of 300 characters around the match) and bread/notes/03d_bread_weight_hits.md (number of pages, counts by place_norm and by year, and 15 random rows with a fixed seed).
  3e. Create scripts/bread/classify_assize.py (read 03d_bread_weight_hits.csv and, when needed, the full text from the parquet files).
      Mark each page as:
        - "assize" if the text near the match contains assize (any spelling: assize, affize, aflize, assise, affise, assizl)
          OR the pattern "loaf ... to weigh <number> lb/oz"
          OR the pattern "<number> cent loaf" / "<number> penny loaf";
        - "ship_bread" if the snippet contains pilot, navy, ship, biscuit, per 100lb, per cwt, hds;
        - "other" otherwise.
      Write bread/notes/03e_assize_pages.csv (all columns of 03d + class + the FULL notice text: 600 characters starting 100 characters before the match, copied exactly, no "..." and no shortening).
      Write bread/notes/03e_assize_pages.md with:
        a) number of pages per class;
        b) for class "assize": a table place_norm × period (Colonial 1770–75, War 1776–83, Confederation 1784–89, 1790s, 1800–1810), counts of pages;
        c) for class "assize": the list of newspapers per place with first and last date;
        d) 20 random "assize" rows (fixed seed) with the FULL notice text.
  3f. Create scripts/bread/coverage_and_loose_search.py (DuckDB, read the parquet files).
      1. Coverage: for every place_norm, pages per period and newspapers with first/last issue_date (1770–1810).
      2. Loose search: pages containing assize spellings, "price/weight/regulation of bread", bakers, loaves, wheaten, "white/brown/rye/household loaf" — exclude "loaf sugar", "loaf fugar", court, sessions, judges within 80 chars. Table place_norm × period with counts; 3 snippets for places not in 03e assize.
      3. Pick up to 6 pages from uncovered places/periods (not NY 1775–88, not Alexandria/Richmond 1800–10) that look like bread regulations.
      Output: bread/notes/03f_coverage_and_loose_search.md.

- [x] 4. STOP — my review.
  I read 03_assize_hits.md and decide: which cities, which bread type, which
  years, and whether there is enough to continue (or Plan B). Record the decision in
  DECISIONS.md (me or Claude in chat), then continue.

## Phase 2 — Build the data (only after step 4)

- [x] 5. Extract bread observations.
  Create scripts/bread/extract_bread.py. Input: the pages of 03e (class assize) and 03f (loose search), full text from the parquet files.
  For each notice write one row to bread/data/bread_observations_v1.csv with:
  obs_id, place_norm, place_raw, newspaper_title, issue_date, published_date_as_printed, pdf_url, ocr_column,
  type, bread_type_as_printed, price_as_printed, price_number, price_unit (copper/penny/shilling/cent/other),
  weight_as_printed, weight_lb, weight_oz, weight_total_oz,
  flour_price_as_printed, oz_per_money_unit, notice_text (exact, up to 600 characters),
  repeat_group (same notice reprinted), is_first_appearance, needs_review, review_reason.
  A notice with several loaves gives one row per loaf.
  If a field cannot be read with certainty: leave it empty, needs_review = yes, explain why. Never guess.
  Report: rows by type; table place_norm × period (first appearances only); number of needs_review rows; 20 random rows (fixed seed).
- [x] 6. Verification: I check a sample of rows against the page images; record results
  in bread/notes/06_verification.md. Include there the checklist 3g.
- [x] 7. Create scripts/bread_prepare.py → viz/data/bread.js: per city × period, median
  weight_total_oz (printed rows only), number of notices, list of source links, and the
  flour median for the same region × period read from viz/data/receipts.js. Status:
  printed / missing.

## Phase 3 — Draw (only after step 7)

- [ ] 8. Create viz/bread_v1.html + viz/assets/bread_v1.js (SVG), following DECISIONS.md
  "Visual design". Link style_v2.css; do not edit it.
- [ ] 9. Check in the browser with Live Server; I review; fix only what I ask.
- [ ] 10. (Later) link the station from the explorer — ask me first.

## Log
- 2026-11-18 · Package created (AGENT.md, DECISIONS.md, PROGRESS.md). No data touched.
- 2026-11-18 · Step 1: Database searched (13,813 rows). No assize-of-bread entries found. All "loaf" matches are loaf sugar. One wheaten bread weight entry (NY 1787) mis-categorized as sugar. Output saved to bread/notes/01_db_search.md.
- 2026-11-19 · Documentation updates: DECISIONS.md Findings added; PROGRESS.md step 3 queries expanded; bread/notes/db_issues.md created for R05459.
- 2026-11-19 · Step 2: HF dataset info + first-rows fetched. 77,793 rows, 14 columns. Key columns: newspaper_title, place_of_publication, issue_date, pdf_url, ca_ocr_text, RevX_OCR_text. Raw JSON saved to bread/raw_search/00_info.json and 00_first_rows.json. Notes saved to bread/notes/02_dataset_columns.md.
- 2026-11-19 · Step 3 rewritten per my instruction: test search endpoint first; specific vs. broad query strategy; RevX_OCR_text for snippets; du -sh at end.
- 2026-11-19 · DECISIONS.md Sources updated: HF /search failed; local parquet + DuckDB plan. PROGRESS.md step 3 replaced (3a tools, 3b download, 3c search_assize_hf.py).
- 2026-11-19 · Step 3a: Tools check — DuckDB 2.0.0 and PyArrow 26.0.1 already installed (Python 3.13.3, Homebrew 7.0.7). No install needed.
- 2026-11-19 · Step 3b: DONE. All 6 parquet files downloaded to $HOME/Documents/00. DATA VIZ/02. MAJOR STUDIO/PROJECT2/hf_data/loc_chronicling_america_1770-1810/. Every file size matches the /parquet listing exactly. Total: 1,858,603,419 bytes (1.77 GB).
- 2026-11-19 · Step 3c: DONE. Script scripts/bread/search_assize_hf.py ran in 7.8s (8.0s wall). Searched 77,793 rows. Unique pages with specific-term matches: 2,495. CSV + MD written to bread/notes/03_assize_hits.{csv,md}. Hits per term: assize=1367, affize=213, aflize=109, assise=89, affise=12, wheaten loaf=143, price of bread=176, to weigh=1503. Broad terms: loaf=22,779, coppers=2,633. Top places: New-York [N.Y.]=613, Alexandria [Va.]=312, Richmond, Va.=221. Years covered: 1770–1810 (peaks 1787=177, 1788=224, 1806=120, 1807=154).
- 2026-11-19 · Step 3d: DONE. Script scripts/bread/filter_bread_weights.py ran in 144.5s (2:25 wall). Searched 77,793 rows. Bread+weight matches (before dedup): 9,036. Unique pages with matches: 1,747. CSV + MD written to bread/notes/03d_bread_weight_hits.{csv,md}. Top normalized places: New York=581, Alexandria=308, Norfolk=216. Years: 1770–1810 (peaks 1805=158, 1806=153, 1807=134). 15 random rows (seed=42) include clear assize notices (NY 1775, 1777, 1778, 1787) and price currents with bread weights.
- 2026-11-19 · Step 3e: DONE. Script scripts/bread/classify_assize.py ran in 3.6s. Classified 1,747 pages: assize=638, ship_bread=733, other=376. Assize pages by place×period: New York=451 (Colonial 53, War 283, Confederation 115), Alexandria=146 (1800–1810), Richmond=29 (1800–1810). 6 newspapers in NY (1775–1788), 3 in Alexandria (1800–1810), 2 in Richmond (1804–1809). 20 random assize rows (seed=42) show full notices with weights (e.g., NY 1775: 1lb 13oz for 4 coppers; NY 1777: 3lb 4oz for 14 coppers; Richmond 1809: 27oz superfine).
- 2026-11-19 · Step 3f: DONE. Script scripts/bread/coverage_and_loose_search.py ran in 44.5s. Coverage: 45 places, 77,793 pages. Top by volume: Alexandria=9459, New York=6272, Richmond=6532, Norfolk=3900, Washington City=5575, Philadelphia=7268. Loose search: 8,191 pages after exclusions. Top: New York=1215, Philadelphia=939, Alexandria=823, Richmond=623, Washington City=543, Norfolk=474. Snippets for new places: Charles Town SC (1782 affize regulation with prices), Charleston SC (1784 affize of bread), Burlington NJ (1781 baker regulation), Newport RI (1779 price notice). 6 candidate pages for review: all from ". (The royal gazette)" 1782 War period — "Regulations established for ascertaining the affize and price of Bread" with flour at 40-50s/cwt.
- 2026-11-19 · Step 4: Decision recorded. Scope expanded to ALL bread prices/regulations 1770–1810. Five types defined (assize_weight, assize_price, price_ceiling, market_price, ship_bread). No money conversion. Flour price from notice. PROGRESS.md step 5 replaced with extract_bread.py.
- 2026-11-19 · Voice rewrite: AGENT.md, DECISIONS.md, PROGRESS.md rewritten in first person ("me"/"I"). "Owner" → "me" throughout. Added rule: Decision:/Task: messages are mine and approved.
- 2026-11-20 · Step 5 v2: Script scripts/bread/extract_bread_v2.py ran in 105s. Processed 8,245 pages (638 assize + 7,607 loose). Extracted 3,034 observations to bread/data/bread_observations_v2.csv. Types: assize_weight=468 (was 10), assize_price=42, price_ceiling=5, market_price=1,416, ship_bread=1,103. Loose candidates: 7,607 written to bread/notes/05_loose_candidates.csv. Needs review: 2,632 rows (bread type missing=1,095, oz>=16=2,032, oz_per_money outlier=92). NY distinct notices per year: 1775=21, 1776=15, 1777=17, 1778=12, 1779=16, 1780=18, 1781=9, 1787=43, 1788=57, 1790=1, 1791=5, 1792=1.
- 2026-11-20 · Step 5 v3: Script scripts/bread/extract_bread_v3.py ran in 41.7s. Processed 638 assize pages only (loose pages not used for observations per new scope). Extracted 737 observations to bread/data/bread_observations_v3.csv. Types: assize_weight=447, assize_price=288, price_ceiling=1, market_price=1, ship_bread=0. Loose candidates: 7,607 written to bread/notes/05_loose_candidates.csv. Needs review: 2 rows (oz_part_next_to_lb>=16). NY distinct notices per year (first appearances): 1775=10, 1776=12, 1777=3, 1778=8, 1779=5, 1780=11, 1781=2, 1787=24, 1788=1. NY 1777: 3 distinct notices (2 with same price/weight differ only by OCR missing published date; 1 with price 10s vs 30s). No NY 1790-1792 notices exist in data. Weight tests all pass.
- 2026-11-20 · Step 5 v4: Script scripts/bread/extract_bread_v4.py ran in 299.3s. Processed 638 assize + 91 loose pages (7,611 loose candidates filtered by bread+price/weight in same sentence, weight 4oz–20lb). Extracted 1,075 observations to bread/data/bread_observations_v4.csv. Types: assize_weight=649, assize_price=77, price_ceiling=6, market_price=343, ship_bread=0. Loose candidates: 7,611 written to bread/notes/05_loose_candidates_v4.csv. Needs review: 2 rows (oz_part_next_to_lb>=16). Both weight and price tests pass. NY distinct notices per year (first appearances): 1775=5, 1776=4, 1777=1, 1778=3, 1779=4, 1780=7, 1781=1, 1787=19, 1788=3, 1791=1. NY 1777: 1 distinct notice (14 coppers, 3lb 4oz). Charleston/Charles Town: 1 row (1782 assize_price, 4 pence). Newport: 2 rows (1802 assize_weight, 10 cent, 1lb 2oz). NY 1790–1792: 1 row (1791, bread type, 12 penny, no weight). NY price units: copper=432, shilling=0.
- 2026-11-21 · Format inventory: Created bread/notes/04_formats.md documenting 8 notice formats (F1–F8) from 03e/03d/03f/05_loose_candidates. F1 (NY war): 38 distinct, correct. F2 (two loaves): 0 found. F3 (words): 1 Charleston 1782, weight not parsed. F4 (table do.): 1 Newport 1802, only first row captured. F5 (weight first): ~5 Alexandria 1806, unit missing, multi-loaf not split. F6 (price first): ~3 Alexandria 1805, multi-loaf not split. F7 (ounces+Do.): ~8 Wash DC/Richmond 1804–08, multi-loaf not split. F8 (price ceiling): 1 Alexandria 1809, unit missing. Key gap: multi-loaf notices produce only 1 observation each.
- 2026-11-22 step 5 done in Claude chat: scripts/bread/extract_bread_v5_chat.py (47/47 tests pass) → bread/data/bread_observations_v5.csv (1,948 loaves), assize_notices_v5.csv (497 notices). Do not use extract_bread_v5.py or extract_bread_v5_clean.py (broken).
- 2026-11-24 step 6 done: sample checked against page images (bread/data/06_check_sample_reviewed.csv); Philadelphia transcribed by hand (philadelphia_assize_transcribed_v1.csv); v6 data from scripts/bread/extract_bread_v6_chat.py (47/47 tests pass) → bread_observations_v6.csv (2,130 rows), assize_notices_v6.csv (564). Use v6 from now on.
- 2026-11-24 step 7 done: bread_observations_v7.csv → scripts/bread/build_bread_viz_v3.py → bread/data/bread_viz_v3.csv (371 rows, 336 shown) → scripts/bread/build_bread_js_v1.py → viz/data/bread_v1.js (336 notices, 8 cities). Price per lb in local money and in USD (cents exact, pence at legal rates, NY coppers provisional 112/$, 1777 paper not converted).
- 2026-11-24 step 7c: scripts/bread/build_bread_js_v2.py → viz/data/bread_v2.js (336 notices, flour fields added). Verified: all 336 rows matched.
- 2026-11-24 view1_build Step 1: Analyzed viz/data/bread_v2.js. BREAD_DATA = object by city (8 cities, 336 total). 25 fields per notice. Money units: cent/copper/penny. USD statuses: 6 values. Flour sources: 6 values. Empty usd_per_lb: Williamsburg=1, Charleston=6, Portland=1. Empty flour_number: Alexandria=136, NY=40, Richmond=6, others=0-2. Has n_appearances, last_date, flour_unit. Region inks: --ink-2=#33404f (only one found in CSS). Fonts: Libre Caslon Text/Display + Courier Prime via Google Fonts @import.
- 2026-11-24 view1_build Step 2: Region inks found in viz/assets/style_v2.css lines 21–25: --ne=#6b4768 (New England), --ma=#60867b (Mid-Atlantic), --so=#c18f38 (South), --br=#b25b78 (Britain), --op=#5f6b78 (Other). Fonts loaded at line 5. Per-city analysis: Philadelphia (penny, white, shillings/cwt/PA currency, 0 est); New York (copper/penny, white/wheaten/wheat/superfine, shillings/cwt/NY currency + none, 0 est); Williamsburg (penny, null, none, 0 est); Charleston (penny, wheaten/household/white, shillings/100lb/SC wartime + shillings/cwt/sterling, 0 est); Portland (copper/penny, biscuit/white, none, 0 est); Newport (cent, null, dollars/barrel/dollars, 0 est); Alexandria (penny/cent, null, none + dollars/barrel/dollars, 83 est); Richmond (penny, superfine, none + dollars/barrel/dollars, 0 est). Created viz/bread_v1.html, viz/assets/bread_v1.css, viz/assets/bread_v1.js. Navigation works: console shows load→336, South→Charleston/War/14, Alexandria→1800s/136, 1800–1810→136.
- 2026-11-24 view1_build Step 3: Receipt card text-only implemented. Applied fixes: title changed to "Weighed by Law", subtitle "The assize of bread, 1773–1810", intro sentence updated. Default notice now correctly loads New York Aug 1779 (1779-08-09, obs_id OBS7_01011). Bread type grouping table reported. Receipt shows: Assize of Bread / city, Date, PRINTED PRICE, WEIGHT OF THE LOAF, Bread type, Price per pound with ≈ and status note, One coin bought, Flour with source wording, Newspaper, Reprints, PDF link. Evidence from Node simulation (Playwright unavailable): NY Aug 1779 → "14 Coppers", "2lb.", "Bread: white", "≈ $0.063 / lb", "provisional: coppers at 112 per dollar...", "One copper bought 2.3 oz of bread", "3l. 10s. per Cent.", "Source: printed in this notice", "The New-York gazette, and the weekly Mercury", "Reprinted 53 times, Aug 1779 – Oct 1780". Phila Jun 1776 (1d.) → "1d.", "0 8 3/4 (lb oz)", "Bread: white", "≈ $0.020 / lb", "provisional: legal rate...", "One penny bought 8.8 oz of bread", "Fourteen Shillings and Six-pence", "Source: printed in this notice", "The Pennsylvania gazette", "Printed once, Jun 1776".
- 2026-11-24 view1_build Step 4: Figure on receipt (whole loaf + coin stack) implemented. Added drawing functions to bread_v1.js (computeLoafWidth, createLoafSvg, createCoinStackSvg, createReceiptFigure) and CSS styles to bread_v1.css. Evidence from Node simulation: maxOz = 128. NY Aug 1779 (OBS7_01011, 32oz, 14 coppers) → loaf width 135.0px, 14 whole coins. Phila Jun 1776 (OBS7_00764, 8.75oz, 1d.) → loaf width 89.7px, 1 whole coin. Alexandria 1806-05-15 (OBS7_01701, 16oz, 4½ cents) → loaf width 107.2px, 4 whole + 1 half coin. Page loads from Live Server (port 8080), JS/CSS syntax valid, default notice selection works.
- 2026-11-24 view1_build Step 5: Shelf with flour bars, clicks, and side scroll implemented. Applied all fixes from "Fixes after step 4": (1) Philadelphia table weights now show as "8 3/4 oz." with grey "from the table: lb 0, oz 8 3/4" note; (2) maxOz computed on load from BREAD_DATA (console.log shows 128); (3) Figure accessibility: loaf+coins block has role="img" and aria-label; (4) "+n" for >40 coins goes to right of stack; (5) Bread-type table reported again. Coin stack now uses coinStackSvg from bread/tasks/coin_stack.js with copper colors, reeding, half-coin cut; label format changed to "14 coins". Layout: receipt at left (420px), shelf next to it (28px gap). Shelf groups by price_unit+bread_type (3 rows for NY War: copper|wheaten 2, copper|white 9, copper|null 3). Each loaf clickable, shows oz/coin above, year+price→weight below, flour bars (printed solid, estimated outline, other units as text). Side scroll works. Evidence from Node simulation: NY War period - copper|white group maxOzPerCoin=7.50, maxFlour=80; Aug 1779: 14 Coppers → 2lb., 2.3 oz/coin, loaf 123.8px, flour bar 64.0px (70s). Page loads from Live Server, JS/CSS syntax valid.
- 2026-11-25 view1_build Step 6: Empty cases verified and fixes from "Fixes after step 5" applied. Tested via Playwright: (1) No USD per lb (Williamsburg Jan 1777, Charleston May 1777, Portland Jul 1798) → shows "no dollar rate yet" with correct status note; (2) No flour price (NY Nov 1787 OBS7_01370, Alexandria Apr 1804 OBS7_01655) → receipt shows "the notice does not print the flour price", shelf shows "Flour price" label with "–"; (3) City with one period (Portland 1790s only) → only 1790s chip enabled; (4) Narrow window 400px → grid switches to single column (media query works). Applied fixes: "none" no longer wins flour unit; notices with both printed+estimated counted under both; per-row flour legend (e.g., "Bars: price of flour, cwt, New York currency" / "Bars: price of flour, dollars per barrel (estimated)"); likely edge marks built (39 found for Alexandria, e.g., "Likely near $6: the loaf price had just gone down"); null bread_type shows "bread type not printed"; flour bars have "Flour price" label at left with units on values (e.g., "70s / cwt, New York currency", "$6–$6.75 / bbl est."). All evidence from browser (Playwright).
- 2026-11-26 view1_build Step 7: Compared page values against sketch for 4 notices. Differences found: (1) NY Aug 1779 $/lb: page shows ≈$0.063 vs sketch ≈$0.062 (1 mill rounding); (2) NY Feb 1779 printed price: page shows "21 Coppers" (digits) vs sketch "Twenty-One Coppers" (words as printed); (3) NY Feb 1779 weight: page shows "2 lb." (space) vs sketch "2lb."; (4) Phila Dec 1773 flour: page shows "Twenty-two Shillings and Three pence" vs sketch "Twenty-two Shillings and Three pence per Ct." (missing "per Ct."); (5) Phila Jun 1776 flour: page shows "Fourteen Shillings and Six-pence" vs sketch "Fourteen Shillings and Six-pence per Ct." (missing "per Ct."). Philadelphia weight notes correctly show "from the table: lb 0, oz 6 1/2" and "from the table: lb 0, oz 8 3/4". Flour legend fix applied (now shows full unit "shillings per cwt" not just "cwt"). Test scripts moved to bread/tests/view1/.
- 2026-11-26 view1_build Step 8: Implemented URL parameter handling in bread_v1.js. Added parseUrlParams(), validateAndApplyUrlParams(), updateUrlFromState(), applyNavVisibility(). Tested via Playwright: (a) ?city=Philadelphia&period=war → loads Philadelphia, War period, first notice (OBS7_00506), URL updated; (b) ?region=south&city=Alexandria&period=1800s&nav=0 → loads Alexandria, 1800s period, first notice (OBS7_01655), nav hidden; (c) ?notice=OBS7_00764 → loads that notice (Philadelphia Jun 1776), derives region/city/period from notice; (d) ?city=Boston → console warning "Invalid city Boston", falls back to default NY/War/Aug 1779. Clicking chips/loaves updates URL via history.replaceState. All evidence from browser (Playwright).
- 2026-11-26 view1_build Step 9: Fixed validateAndApplyUrlParams to derive region from city when city is given without region. Added logic: if urlParams.city && !urlParams.region, set regionId = CITY_REGION[city]. Also fixed auto-period selection when no period explicitly provided. Tested via Playwright: (1) ?city=Alexandria → loads Alexandria, auto-selects 1800s period (first with data), shows OBS7_01655; (2) ?city=Richmond&period=1800s → loads Richmond with explicit 1800s, shows OBS7_01660; (3) ?city=Portland → loads Portland, auto-selects 1790s period, shows OBS7_01643; (4) ?city=Newport → loads Newport, auto-selects 1800s period, shows OBS7_01649; (5) ?city=Boston → falls back to default NY with warnings "Unknown city Boston" and "Invalid city Boston for region mid-atlantic". All evidence from browser (Playwright). This is the LAST step of this task.
