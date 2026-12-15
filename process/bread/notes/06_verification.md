# Step 6: verification of the bread data (2026-11-23 / 24)

I checked a sample of the v5 extraction against the page images. Claude read my screenshots and kept the log.
The results were used to build v6 (`scripts/bread/extract_bread_v6_chat.py`).

## What was checked

Sample: `bread/data/06_check_sample.csv` (68 rows). Results in `bread/data/06_check_sample_reviewed.csv`.

| Group | What it is | Checked | ok | wrong | not read |
|---|---|---|---|---|---|
| A | random rows NOT flagged | 19 | 12 | 7 | |
| B | every notice of the small cities | 23 | 21 | 2 | |
| C | rows flagged needs_review | 11 | 5 (1 kept as printed) | 6 | |
| D | pages where nothing was read | 4 | | | 4 real notices missed |

Not checked: rows 59–63 (Richmond, flagged "unit not printed").

**Main result:** about 1 in 3 rows that were NOT flagged had an error (group A). The small cities were almost all right (group B). Most errors were in the Philadelphia tables and in some New York, Alexandria and Richmond notices. The flags were useful: 6 of the 11 flagged rows had a real error, and all 3 false alarms were "unit not printed" in Alexandria.

## Philadelphia: transcribed by hand

The Philadelphia OCR was not good enough: small fractions (1/4, 3/4) were misread, and when one cell was lost the bread types moved to the wrong column (March 1776). The 51 Philadelphia pages are weekly reprints of 10 different notices. I sent one screenshot of each table and Claude transcribed the 15 cells (white, middlings and rye at 1d, 2d, 4d, 8d and 12d).

- File: `bread/data/philadelphia_assize_transcribed_v1.csv` (150 cells, with the flour price of each flour).
- Check: inside each notice, each bread gives almost the same ounces per penny at every size (only the 1d loaf is rounded).
- Each page is matched to the notice with the same flour prices. The Feb 1776 pages use the table of the March 18, 1776 notice, which has the same flour prices (marked in review_reason).
- 3 doubtful cells, marked DOUBT: June 1775 white 1d (read 7 1/2), May 1776 white 1d (8 1/4) and rye 1d (11 3/4).

## Errors found and what v6 does

| # | Error | Example | v6 |
|---|---|---|---|
| 1 | A letter that quotes an assize counted as a notice | Alexandria 1801, "AN OLD BAKER" | kept apart as `quoted_in_text` |
| 2 | Each bread did not get the price of its own flour | Philadelphia middlings and rye; Charleston 1777 Carolina flour | Philadelphia from the transcription; Charleston reads both flours |
| 3 | Fraction after the unit lost ("eight ounces and three quarters") | Philadelphia June 1776 prose | Philadelphia from the transcription |
| 4 | Bread type not changed inside prose | Philadelphia June 1776 prose | Philadelphia from the transcription |
| 5 | OCR error that looks like a real value, hidden inside a repeat group | NY Aug–Sept 1787: "like Flour 1lb. 1/2oz." read as "Rye Flour 1lb. 12oz." | verified pages replaced; NY "Rye" before Dec 1787 flagged; repeats grouped per newspaper |
| 6 | Bakery ad counted as assize | Alexandria 1806, Edward Lee, "his present assize of bread" | kept apart as `market_price` |
| 7 | Published date taken from other text on the page | Philadelphia "July 15, 1774" on a Dec 1773 page | date only from "Published", "established" or right after the signature |
| 8 | `*_as_printed` columns keep the normalized fraction ("1/2" instead of "1-2") | Richmond "d4 1-2" | NOT fixed yet: the value is right, the text is normalized. Use `notice_text` for the exact print |
| 9 | Missing ½ when printed "1.2"; "Ditto common flour" and "Double the above weights" not read | Richmond July 1808 | fixed |
| 10 | Prices moved one loaf when CENTS sits between label and price | Alexandria Feb 13, 1808 | fixed (prices read in order 8/4/2/1) |
| 11 | "weigh a lb." read as 1 lb | NY Feb 1780: the image says "2lb." | no longer converted: weight left empty and flagged |
| — | Flour price misread | Richmond 1806: "$6 66 cents" read "86 6 3/4" | verified page replaced |
| — | Notices missed | NY Dec 1787 (long s "fix pence"), Alexandria 1805, 1809 (RevX OCR summarised the table) | long s fixed; verified pages added |

## Rules for reading the images

1. Read the image, never the PDF text layer (the text layer is the OCR we are checking).
2. A blurred fraction (1/4, 1/2, 3/4) is read as the value that fits the other loaves of the same notice, and this is written in the note.
3. A number that is clearly printed is kept, even if it does not fit (Alexandria 1806: 1 lb loaf printed 5, not 4 3/4).
4. "1-2", "1.2", "1/2" and "½" are the same value.
5. A clearly printed value that does not fit anything is kept as printed and flagged (NY July 1780: "2lb. for 4 Coppers", probably a faint 14).

## Files

- `bread/data/verified_notices_v1.csv`: 42 loaf rows from pages checked on the image. They replace the OCR rows of those 16 pages.
- `bread/data/philadelphia_assize_transcribed_v1.csv`: the 10 Philadelphia tables.
- `bread/data/assize_schedule_v1.csv`: NEW type. Alexandria Common Council, November 1, 1803 (still printed November 3, 1808): the price of the two-pound loaf for each range of the flour price, from 5 cents (flour at $3.75 a barrel) to 18 cents ($12.75–13.50).
- `bread/data/bread_observations_v6.csv`: 2,130 loaf rows on 869 pages. Column `source`: `ocr_extractor`, `sara_transcription` or `sara_verified`.
- `bread/data/assize_notices_v6.csv`: 564 notice + loaf rows.
- `bread/data/bread_other_v6.csv`: bakery ads and letters.
- `bread/data/bread_unparsed_pages_v6.csv`: 75 pages with an assize header where nothing was read. Group D showed that real notices are hidden here: to check.

## Checklist 3g (errors to watch)

- [x] Place comes from the notice when it says so, otherwise from the newspaper (Gazette of the US 1791 problem)
- [x] Place names normalized (no "Philadelphia, ." or ".")
- [x] Each notice counted once: repeats grouped (now per newspaper), with first and last dates
- [x] Types never mixed: assize vs bakery ad vs letter vs London report
- [x] Units never invented: Alexandria without CENTS has `price_unit_inferred`, flagged
- [x] Coppers kept as coppers; pence as pence; no conversion inside these files
- [ ] `*_as_printed` keeps the exact print (error 8, pending)
- [ ] The 75 unparsed pages are not all checked
- [ ] Richmond rows 59–63 not checked

## Still open

- Dollar conversion: pence can use the same legal rates as the main visualization (`usd_rates_legal.csv`), cents are already dollars, but **New York coppers (1775–1787, the largest group) have no sourced rate yet**. Charleston 1777 (South Carolina currency) and Williamsburg 1777 (Virginia currency) are wartime paper money: a legal rate would hide the depreciation.
- After this step, `hf_data` can be deleted (see PROGRESS.md), unless the 75 unparsed pages need wider windows.
