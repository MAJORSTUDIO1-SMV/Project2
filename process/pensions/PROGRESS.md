# Progress — Pension files station

Do ONLY the next unchecked step marked [Claude Code]. Show evidence. Then tick the box and
add a Log line. Steps marked [Claude chat] or [Me] are done by Claude in the chat or by me.

## Phase 1 — What do we have? (read only)

- [x] 1. [Claude Code] Products and units in our receipts (read only, no new script needed).
  Run `ls viz/data/` and show the output. Open viz/data/receipts.js and list every distinct
  product with its unit(s) and the number of lines per region (New England, Mid-Atlantic,
  South, Britain). Then say which of these exist: maize / Indian corn, peas, beans, beef,
  pork, butter, soap, candles, oil (lamp / train / whale), wood / firewood, linen.
  For each, give the unit and one example line copied exactly. If not found: "not found".
  Save the full output to pensions/notes/01_receipts_products_units.md.

- [x] 2. [Claude Code] Save the dataset description (no download of data).
  With urllib, without any token, save the raw JSON of:
  https://datasets-server.huggingface.co/info?dataset=RevolutionCrossroads/nara_revolutionary_war_pension_files
  https://datasets-server.huggingface.co/size?dataset=RevolutionCrossroads/nara_revolutionary_war_pension_files
  https://datasets-server.huggingface.co/parquet?dataset=RevolutionCrossroads/nara_revolutionary_war_pension_files
  into pensions/raw_search/00_info.json, 00_size.json, 00_parquet.json.
  In pensions/notes/02_dataset.md list: columns and types, number of rows, and the 12
  parquet files with their sizes in bytes.

- [ ] 3. [Claude chat] Sources for 18th-century unit conversions (barrel of flour, bushel
  weight per product, wine/ale gallon) -> draft pensions/data/units_conversion_v1.csv.

- [ ] 4. [Claude chat] Read complete invalid-list entries and 1820 schedule files on the HF
  API; propose the data structure for both parts. -> pensions/notes/04_structure.md

- [x] 4b. [Claude chat] Separate and recover basket prices -> pensions/data/basket_prices_v1.csv
  (scripts/pensions/extract_basket_prices_v1.py). See pensions/notes/03_basket_prices_recovery.md.

- [ ] 4c. [Me] Check a sample of recovered prices on the newspaper image (list to be prepared by
  Claude chat: about 20 rows with usd_source = reparsed_* and 10 with unit_from_candidate).

- [ ] 4d. [LATER - not now] Search the Hugging Face newspapers for what our database never
  had: Mid-Atlantic price currents 1800–1810, South 1790s, firewood ("cord"), linen / osnaburgs.
  Needs PROJECT2/hf_data/loc_chronicling_america_1770-1810/ (re-download if deleted).

- [x] 5. [Me] STOP. Decided 2026-11-26: download approved for ONE parquet file. Pilot region/years follow the
  data: Mid-Atlantic, 1790s (only place+time with a full priced basket; matches the invalid lists 1792-95).

## Phase 2 — Pilot on one parquet file

- [x] 6. [Claude Code] Download ONE parquet file and check it (no analysis).
  File: 0006.parquet, expected size 156925956 bytes. URL (from pensions/raw_search/00_parquet.json):
  https://huggingface.co/datasets/RevolutionCrossroads/nara_revolutionary_war_pension_files/resolve/refs%2Fconvert%2Fparquet/default/train/0006.parquet
  Save it as: ../../hf_data/nara_pension_files/0006.parquet  (= PROJECT2/hf_data/nara_pension_files/, OUTSIDE
  the project; create the folders). Use plain curl -L -o (normal TLS checks; never -k / --insecure; no token).
  Then show: (a) ls -l of the file and whether the size equals 156925956; (b) with pyarrow (read only):
  number of rows, column names, number of distinct NAID, and the `title` of the first and last row.
  Write the output to pensions/notes/06_pilot_file.md. Do not open or analyse the text columns.

- [x] 7. [Claude Code] Run the pilot counts (script written and tested by Claude chat; 12/12 tests pass).
  Only after step 6 is ticked. Run exactly:
    python3 scripts/pensions/test_pilot_counts_v1.py
    python3 scripts/pensions/pilot_counts_v1.py "../../hf_data/nara_pension_files/0006.parquet"
  Show the FULL printed output of both commands. Outputs: pensions/notes/07_pilot_counts.md,
  pensions/data/pilot_invalid_pages_v1.csv, pensions/data/pilot_schedule_pages_v1.csv.
  Do not edit the scripts. If pyarrow is missing or anything fails: STOP and show the exact error.

- [x] 8. [Claude chat] Review 07_pilot_counts.md and the two CSVs; read 3-5 hits against the page image;
  decide the extraction for invalid entries (fraction of pension) and 1820 schedules (items, values).
  -> pensions/notes/08_review.md. Image reading moved to step 8b (Sara).

- [x] 8b. [Me] Check the 5 pages in pensions/tasks/08_image_check.csv against the image (fill the empty columns).

- [x] 9. [Claude Code] Run the extraction v1 on 0006 (scripts written and tested by Claude chat). Run exactly:
    python3 scripts/pensions/test_extract_v1.py
    python3 scripts/pensions/extract_invalid_v1.py "../../hf_data/nara_pension_files/0006.parquet"
    python3 scripts/pensions/schedule_pages_v1.py "../../hf_data/nara_pension_files/0006.parquet"
  Show the FULL printed output of the three commands, then `head -c 1500` of each new CSV:
  pensions/data/invalid_entries_v1.csv, pensions/data/schedule_pages_pilot_v1.csv.
  Do not edit the scripts. If anything fails: STOP and show the exact error.

- [x] 10. [Claude chat] Read schedule_pages_pilot_v1.csv with Sara's image checks; write the item/value parser
  (items and values as written; totals; court valuation) and its tests.
  -> scripts/pensions/extract_schedules_v1.py + test_schedules_v1.py (24/24). Court total = main number.

- [x] 10b. [Claude Code] Run the schedule parser on 0006. Run exactly:
    python3 scripts/pensions/test_schedules_v1.py
    python3 scripts/pensions/extract_schedules_v1.py "../../hf_data/nara_pension_files/0006.parquet"
    ls -l pensions/data/schedule_totals_v1.csv pensions/data/schedule_items_v1.csv
  Show the FULL printed output. Do not edit the scripts. If anything fails: STOP and show the exact error.

- [x] 10c. [Claude Code] Run the schedule parser v2 on 0006 (better reading of court totals). Run exactly:
    python3 scripts/pensions/test_schedules_v2.py
    python3 scripts/pensions/extract_schedules_v2.py "../../hf_data/nara_pension_files/0006.parquet"
    ls -l pensions/data/schedule_totals_v2.csv pensions/data/schedule_items_v2.csv
  Show the FULL printed output. Do not edit the scripts. If anything fails: STOP and show the exact error.

- [ ] 10d. [Me] Image check of the 20 rows with check_first=yes in pensions/tasks/10c_new_totals_check_v1.csv (fill verdict, note).

- [ ] 10e. [Claude chat] Fuel and linen prices for the Allen basket (labelled price_source). Do BEFORE step 11.

- [ ] 11. [Me] Decide how many more HF parquet files to download for invalid entries (HF is the main source).

## Log
- 2026-11-26 Package created by Claude chat (AGENT.md, DECISIONS.md, PROGRESS.md).
  Folders: notes/, raw_search/, data/, tasks/. Nothing else in the project was changed.
- 2026-11-26 Step 3 (Claude chat) DRAFT, not ticked: pensions/data/units_conversion_v1.csv (17 rows:
  14 sourced/derived, 3 PENDING: flour barrel, beef/pork barrel, quintal). Densities from Allen et al.
  (2011) so the basket is computed his way; wheat check 59.74 lb/bushel vs traditional 60.
  Step 4 paused: HF /filter returned server errors this afternoon -> better read whole files from the
  pilot parquet (Phase 2).
- 2026-11-26 Step 1 [Claude Code] COMPLETED: pensions/notes/01_receipts_products_units.md created.
  Found 10 pension basket items in our receipts: corn (Indian) [bushel], beans/peas [bushel], beef [barrel/cwt], pork [barrel/cwt], butter [lb], soap [lb], candles/oil [gallon/lb].
  Not found: wood/firewood, linen. Candles and oil are combined; peas and beans are combined.
- 2026-11-26 Step 1 checked by Claude chat: product/unit list OK, but counts included empty receipt
  lines (status = missing). Real coverage in pensions/notes/01b_check_by_claude_chat.md. Only
  Mid-Atlantic 1790s has all priced basket items; fuel, linen, candles never priced.
- 2026-11-26 Step 2 [Claude Code] COMPLETED: pensions/notes/02_dataset.md created.
  Dataset: 2,195,663 rows (pages), ~82,000 files (NAIDs), 12 parquet files (2.45 GB),
  21 columns. Three text columns: transcriptionText (human), fs_extractedText (FamilySearch AI),
  RevX_OCR_text (Chandra OCR 2). No date column; state only in title.
  Raw JSON saved to pensions/raw_search/00_info.json, 00_size.json, 00_parquet.json.
- 2026-11-26 Step 4b (Claude chat): basket_prices_v1.csv 3,904 rows (3,779 with USD: 3,601 db,
  178 reparsed), reprints kept (2,306), 415 needs_review, 17 outliers flagged. Tests 17/17 pass.
- 2026-11-26 Step 6 [Claude Code] COMPLETED: 0006.parquet downloaded to ../../hf_data/nara_pension_files/0006.parquet (156,925,956 bytes, matches expected). 182,972 rows, 7,108 distinct NAIDs, 21 columns. First title: S 39705 William Horder Penn. Last title: R. 6703 Ephraim Mc Farland Massachusetts. Details in pensions/notes/06_pilot_file.md.
- 2026-11-26 Step 7 [Claude Code] COMPLETED: test_pilot_counts_v1.py (12/12 tests pass), pilot_counts_v1.py run on 0006.parquet. Results: 182,972 pages, 7,108 files. Invalid-list pages: 44 (44 files, 4 Mid-Atlantic). Schedule pages (1820/1821): 2,845 (1,495 files, 199 Mid-Atlantic). Files: MA 3,119 S, 2,472 W, 927 R. Top states: MA 1,108, NY 673, CT 593, VA 531. Outputs: pensions/notes/07_pilot_counts.md, pensions/data/pilot_invalid_pages_v1.csv (44 rows), pensions/data/pilot_schedule_pages_v1.csv (2,845 rows).
- 2026-11-26 Claude chat: parser fix (cents ranges), sanity check on all rows by period, oil split by
  kind (lamp oil only 46 rows). Check list for step 4c: pensions/tasks/04c_image_check.csv (32 rows).
- 2026-11-26 Claude chat: units_conversion_v2.csv (barrel weights: flour 196 lb printed Philadelphia 1798;
  beef/pork 200 lb New England printed 1803-04; 220 lb Maryland law 1786 / NY printed 1788 / Virginia).
  viz/config/household_varieties_v1.csv = PROPOSAL of one household variety per product, waiting for my OK.
  Price ratios in the same list (our data, rows without review flags): superfine/common flour 1.08 (48 lists);
  mess/cargo beef 1.17 (9); Burlington/Carolina pork 1.22 (22); Castile/brown soap 1.83 (9); white/brown soap
  1.33 (18); spermaceti/tallow candles 3.12 (3); spermaceti/whale oil 2.0 (10).
  Wrong product mappings found in db (not changed): saltpetre in salt, buckwheat/rye in wheat, bacon shoulders
  and hams in pork, salt alum in meal, white lead and handkerchiefs in candles/oil.
- 2026-11-26 Claude chat: viz/config/product_corrections_v1.csv (51 rows) + product_groups_v2.csv (v1 + buckwheat, saltpetre). For v2 only.
- 2026-11-26 Claude chat: v2 built (prepare_prices_v2.py, viz_prepare_data_v2.py, basket_cost_by_year_v1.py).
  See pensions/notes/05_v2_calculation.md. First (incomplete) basket: Mid-Atlantic 1792 $60 pension = 2.87
  family baskets without fuel/linen; 1796 = 1.69. Next: firewood + linen prices, then image check 4c.
- 2026-11-26 Step 8 (Claude chat): review in pensions/notes/08_review.md. 0006 has no human transcription.
  Invalid: 40 real entries (4 letters skipped), 4 Mid-Atlantic. Schedules: 137 NARA intro pages, many oath
  pages (list on the next page); Mid-Atlantic under-counted in step 7 (199 -> 229 files with the new state table).
  New: scripts/pensions/pension_common_v1.py, extract_invalid_v1.py, schedule_pages_v1.py, test_extract_v1.py
  (37/37 pass); pensions/tasks/08_image_check.csv (5 pages for Sara). Sara: HF is the main source.
- 2026-11-28 Step 9 [Claude Code] COMPLETED: test_extract_v1.py (37/37 pass). extract_invalid_v1.py: 40 entries, 40 files (34 NE, 4 Mid-Atlantic, 1 South, 1 none); 39 with fraction, 1 empty, 2 "not comprehended". schedule_pages_v1.py: 227 Mid-Atlantic candidate files, sample 20 files, 49 pages (16 oath, 23 schedule_word, 10 page_after_oath), 33 with money word. Outputs: pensions/data/invalid_entries_v1.csv (40 rows, 30KB), pensions/data/schedule_pages_pilot_v1.csv (49 rows, 91KB).
- 2026-11-28 Step 8b (Sara): 5 images checked (08_image_check.csv). OCR right on both invalid fractions and on
  Wasson; wrong on Mc Masters (item names/values shifted) and Mulliner (.19 for .21). Lists are handwritten.
- 2026-11-28 Step 10 (Claude chat): extract_schedules_v1.py: court's certified total (words or figures -> dollars,
  qualifier kept), items with values as written, 'no property' flag. Pilot pages: court total in 16/20 files,
  read in 15/18; applicant values and court total can differ on purpose (Burdge $729 vs $129.96).
- 2026-11-28 Step 10b [Claude Code] COMPLETED: test_schedules_v1.py (24/24 pass). extract_schedules_v1.py on 0006.parquet: 2001 pages kept, 1261 files. Court totals found: 1326 (read as dollars: 979, unclear: 347). Pages saying no property: 22. Items with value: 7,052. Court totals by region: NE 974, Mid-Atlantic 211, South 116. Outputs: pensions/data/schedule_totals_v1.csv (864KB), pensions/data/schedule_items_v1.csv (1.0MB).
- 2026-11-28 Step 10c [Claude Code] COMPLETED: test_schedules_v2.py (36/36 pass). extract_schedules_v2.py on 0006.parquet: 2001 pages, 1261 files. Court totals: 1326 (read as dollars: 1198, unclear: 128). Recovered 195 of v1's 347 unclear. Pages no property: 22. Items with value: 7,052. Outputs: pensions/data/schedule_totals_v2.csv (865KB), pensions/data/schedule_items_v2.csv (1.0MB).
- 2026-11-30 CORRECTION to the 2026-11-28 Step 10c line: the real run recovered 219 (not 195) of v1's 347 unclear totals; 195 was the in-memory test figure. Verified with compare_schedule_totals_v1_v2.py: 979 unchanged, 219 new, 0 changed, 0 lost; 69 qualifier changes. Image-check list: pensions/tasks/10c_new_totals_check_v1.csv.

