# TASK for Claude Code — real notices for the side columns next to IV · The Pension (Claude chat, 2026-12-07)

Goal: the side columns run out of notices before the pension section ends. Find REAL newspaper notices (as printed)
that fit the pension section, from our corpus. Never write or edit the text of a notice; copy it as in the OCR.
One step at a time; show the evidence; then stop.

## Rules
- Read only: `PROJECT2/hf_data/loc_chronicling_america_1770-1810/` (parquet), `scripts/bread/coverage_and_loose_search.py` (to see how we read the parquet with duckdb).
- Write only NEW files in `pensions/data/`. Never touch db/ or raw/.

## Step 1 — check the tools
Show: `python3 -c "import duckdb; print(duckdb.__version__)"`, the list of parquet files with sizes, and the column names of one file
(`duckdb.sql("DESCRIBE SELECT * FROM 'FILE.parquet'")`). Stop.

## Step 2 — search (new script scripts/pensions/notice_search_v1.py)
Copy the way scripts/bread/coverage_and_loose_search.py opens the parquet and reads the page text and metadata (newspaper title, date, city, page).
Search page text (case-insensitive) for these patterns, 1776-1810:
- pensions/invalids: `invalid pension`, `invalid soldier`, `invalids`, `pensioner`, `half-pay`, `half pay`, `disabled in the service`, `wounded in the service`
- pay and money of soldiers: `depreciation of their pay`, `certificates`, `soldiers' pay`, `arrears of pay`, `final settlement`
- daily life notices that fit a household page: `boarding`, `to be let`, `house-rent`, `cord wood`, `firewood`, `candles`, `soap`
For each hit save a window of text: 300 characters before and 600 after the hit.
Output: `pensions/data/notice_hits_v1.csv` with columns: pattern, newspaper, date, city, page, file_id, text_window.
Evidence: total hits per pattern, and 5 sample rows (date, newspaper, first 200 characters of text_window). Stop.

## Step 3 — shortlist
From notice_hits_v1.csv keep at most 40 rows that look like a NOTICE or ADVERTISEMENT (a short block with a heading like
"Notice", "To the Invalids", "Wanted", "To be Let", "For Sale", a name and date at the end), prefer 1784-1800, spread across
New England, Mid-Atlantic and South. Write `pensions/data/notice_shortlist_v1.csv` (same columns + a column `why`).
Show all 40 as: date | newspaper | city | first 250 characters. Stop and tell Sara: "pásale la lista a Claude (chat)".
