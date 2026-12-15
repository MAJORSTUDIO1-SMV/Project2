# Step 5: extraction v5 (written and tested in the Claude chat, 2026-11-22)

## What was done
- Extractor: `scripts/bread/extract_bread_v5_chat.py`. Test: `scripts/bread/test_cases_v5_chat.py` (the files extract_bread_v5.py and extract_bread_v5_clean.py made by Claude Code are broken; do not use them).
- Input: `bread/data/notice_windows_v1.csv` (52,998 windows, 25,059 pages).
- Test result: **47 of 47 cases pass** (`bread/tests/notice_cases.json`, never edited).
- Output files (in `bread/data/`):
  - `bread_observations_v5.csv`: 1,948 rows (one loaf on one page), 866 pages.
  - `assize_notices_v5.csv`: 497 rows (one notice + one loaf, weekly reprints joined). It has empty columns for my check: checked, original_price, original_weight, original_flour, my_note.
  - `bread_unparsed_pages_v5.csv`: 78 pages with an "Assize of Bread" header where nothing was read (51 are text only, like laws and news; 27 have numbers to look at by hand).
  - `bread_other_v5.csv`: empty. No London reports were read as American assize.

## By city
| place_norm   |   pages |   loaves |   notices | first      | last       |   review | units         |   flour_printed |
|:-------------|--------:|---------:|----------:|:-----------|:-----------|---------:|:--------------|----------------:|
| New York     |     623 |      832 |        70 | 1775-01-02 | 1788-12-25 |       31 | copper, penny |            0.39 |
| Alexandria   |     108 |      359 |       161 | 1801-11-17 | 1810-11-28 |       79 | cent, penny   |            0    |
| Richmond     |      55 |       90 |        36 | 1805-01-02 | 1809-04-07 |       30 | penny         |            0.84 |
| Philadelphia |      51 |      606 |       207 | 1773-12-13 | 1776-06-29 |      120 | penny         |            0.98 |
| Charleston   |      18 |       41 |        12 | 1777-05-08 | 1782-09-12 |       16 | penny         |            0.93 |
| Washington   |       3 |        6 |         4 | 1806-07-07 | 1808-01-11 |        6 |               |            1    |
| Portland     |       3 |        6 |         3 | 1798-07-30 | 1798-08-13 |        1 | copper, penny |            0    |
| Williamsburg |       3 |        3 |         1 | 1777-01-10 | 1777-01-17 |        0 | penny         |            0    |
| Newport      |       2 |        5 |         3 | 1802-01-09 | 1802-01-23 |        1 | cent          |            0.6  |

## Formats read
- New York 1775–1788 (F1/F2): weight changes, price fixed. In 1787 New York changes from **coppers** to **pence** ("for SIX-PENCE"). This is printed; nothing was converted.
- Philadelphia 1773–1776: tables of white, middling and rye at 1d/2d/4d/8d/12d. The type comes from the position inside each price row, so a cell lost in the OCR does not move the others. The 1776 version written in words is also read.
- Charleston 1777: table of "Half Crown Loaves" with Northward and Carolina flour (lb oz dr). Half Crown = 30 pence (2s. 6d.); each row is marked needs_review so this can be checked.
- Charleston 1782 (Board of Police): pound loaf and two-pound loaf; price changes week to week.
- Williamsburg 1777: "one Pound and six Ounces for three Pence three Farthings" (3.75 pence).
- Portland 1798: biscuit and white loaf in lb/oz/drams (16 drams = 1 oz).
- Alexandria 1801–1810: fixed weights, price in cents (F5), cent loaves (F6) and "The 3d Loaf to weigh 13 ounces".
- Richmond 1805–1809: words ("FOUR PENCE Halfpenny"), "at d4 1-2", "made of superfine flour 27 oz. for 4d 1-2", "Double the above".
- Washington 1806–1808 and Newport 1802.

## Rules followed
- Values as printed. A value that is not printed stays empty (Washington has no loaf price).
- When the unit is not printed, it is never invented: Alexandria 1806 has price_unit empty and "cent" only in price_unit_inferred, with needs_review.
- Place comes from the notice only when the text says it clearly ("City of Richmond", "Board of Police", "HIGH-WATER at NEW-YORK"); otherwise it comes from the newspaper metadata.
- When both OCR columns read the page, only RevX is used (no double counting).
- Repeats: the same place, type, bread, price, unit and weight, printed again within 6 months, belong to the same notice (repeat_group), with the first and last dates.

## needs_review (284 of 1,948 rows)
- "inconsistent with other loaves in the same notice": oz per coin more than 15% away from the other loaves of the same bread in that notice (e.g. Newport 10 cents = 18 oz).
- "outlier vs same place, unit and bread within 90 days": more than 40% away from nearby weeks (e.g. "7 lb. 11 1/2 oz." for 4 coppers, OCR for 1 lb.).
- Unit not printed or inferred, price not printed, Half Crown converted, "a lb." read as 1 lb.

## Limits
- Pages where the OCR lost the table (e.g. Philadelphia 1775-10-09 has the flour prices but not the table) are in `bread_unparsed_pages_v5.csv`.
- A notice can be missing one of its loaves when the OCR broke that line. The check in step 6 is where this gets caught.
