# Step 8 — Review of the pilot counts on 0006.parquet (Claude chat, 2026-11-26)

## What the counts show
- 0006.parquet has NO human transcription (0 pages). All text is machine text (Chandra OCR, FamilySearch).
  -> every value and quote needs a check on the page image before use (needs_image_check = yes).
- Invalid-list pages ("pension entitled"): 44 pages. 40 are real list entries with a fixed structure
  (Disability / When and where disabled / Residence / To what pension entitled / Remarks).
  4 are letters that only use the words "pension entitled" (NAID 144202493, 144279250, 54339069, 53928719).
  - The value is a FRACTION as written: Full, Half, One-half, One-third, Two-thirds, One-fourth, Three-fourths,
    One-fifth, One-sixth, One-eighth; one is "—" (empty).
  - By title state: 34 New England, 4 Mid-Atlantic (2 NY, 2 PA), 1 South, 1 Navy (residence Philadelphia).
  - Some Remarks say the case is "not comprehended by the laws": the fraction is what the court proposed,
    not necessarily what was paid. Kept as a flag (remarks_not_comprehended), not interpreted.
  - Many invalid files have "[Blank]" instead of a file number in the title.
- 1820 schedules ("schedule" + 1820/1821): 2,845 pages, 1,495 files. Noise found:
  - 137 pages are NARA's introduction to the microfilm (explains the 1820 law) -> skip.
  - ~1,020 excerpts are the sworn oath ("...the Schedule hereto annexed"); the list itself is often on the
    next page -> keep page + 1.
  - Only 480 excerpts have a money word in the 300 characters kept.
- Mid-Atlantic was UNDER-counted in step 7 (199 files): titles like "Penn", "Continental (Penn.)", "Conn. N.Y."
  were missed (my error in pilot_counts_v1.py). With the new state table: 229 Mid-Atlantic schedule files,
  958 New England, 142 South, 9 mixed (several states), 157 without a state.

## Decisions (Sara, 2026-11-26)
1. Extraction as proposed (below).
2. Hugging Face is the main source: more invalid entries come from MORE HF parquet files, not from outside lists.
3. Sara checks the page images (pensions/tasks/08_image_check.csv, 5 rows).

## Extraction v1 (scripts written and tested by Claude chat: 37/37 tests pass)
- scripts/pensions/pension_common_v1.py: title parser ([Blank] ids too), state codes, region (labelled inference).
- scripts/pensions/extract_invalid_v1.py -> pensions/data/invalid_entries_v1.csv
  A page counts only if a "Residence" label comes right before "... pension entitled" (skips letters).
  Fields copied as written; fraction_decimal_inferred, remarks_not_comprehended, region_inferred are inferences.
  Tested on the 44 excerpts: 40 entries, 4 letters skipped, all 39 printed fractions read, "—" left empty.
- scripts/pensions/schedule_pages_v1.py -> pensions/data/schedule_pages_pilot_v1.csv
  Mid-Atlantic, 20 files spread over the parquet; full page text of the schedule pages + the page after an
  oath. NO item parsing yet: first we read these pages against the images, then I write the item parser.
- scripts/pensions/test_extract_v1.py (cases copied from real excerpts).

## Open points
- Title state = state of the claim/service; it is not always where the man lived (Residence is kept as written).
- 40 entries per parquet -> the 12 files may give a few hundred entries, few in Mid-Atlantic (a guess from one
  file, NOT a count). Decide after step 9 how many more HF parquet files to download.
