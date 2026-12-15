# Task: external_coverage_v1 — do published price series cover our empty periods?

Written by Claude (chat) 2026-11-30 for Claude Code. Sara decides. One step at a time; stop after each and show evidence.

## Why
Sara (2026-11-30): every region/period edition must have prices. Where the newspaper price currents have none,
we fill with PUBLISHED historical price series, clearly labelled with their source on the page. If a gap cannot be
filled, that region/period option is removed from the dateline. Nothing is interpolated or invented.

## Input
Harrison, James M. (2023). Exploring 200 years of U.S. commodity market integration. openICPSR project 182670,
https://doi.org/10.3886/E182670V2 — file external/ICPSR_182670-V2.1.zip (saved by Sara; full ICPSR package, v2.1).
(It compiles the classic series: Cole 1938, Bezanson, Taylor, Warren & Pearson, etc.)

## The gaps (receipts_v2: by_period status no_data)
| Region | Period | Years |
|---|---|---|
| New England | colonial | 1770–1775 |
| New England | war | 1776–1783 |
| New England | confederation | 1784–1789 |
| South | colonial | 1770–1775 |
| South | confederation | 1784–1789 |
| South | 1790s | 1790–1799 |
| Britain | colonial | 1770–1775 (Harrison is US only: list as "not covered") |
| Britain | war | 1776–1783 (same) |
Cities per region: use RECEIPTS.regions[].cities and viz/config/region_map_additions.csv. List any other city in
the external data that could belong to New England or the South (e.g. Boston, Salem, Providence, Newport, Hartford;
Charleston, Savannah, Norfolk, Richmond, Baltimore?) as a PROPOSAL for Sara, do not assign it yourself.

## Rules
- New files only. Unzip into external/harrison_2023/unzipped/ (create the folder; keep the zip where it is). Never touch raw/, db/, viz/_deploy/, receipts*.js.
- Do not change any receipt data in this task. Read only, then report.
- Messages and files in English. Evidence = command output, row counts, file paths.

## Step 1 — what is in the zip
Unzip. List files with sizes. Find the price data file(s) and any codebook/README. Print: columns, 5 sample rows,
the list of locations, the list of goods, year range, and which columns give unit, currency and ORIGINAL SOURCE
(per series or per row). Save notes in external/harrison_2023/notes_step1.md. Stop.

## Step 2 — coverage table
Script: scripts/external/coverage_harrison_v1.py (new). For each gap row above, each candidate city, and each
good: number of months with a price in the gap years, first and last year. Mark goods that match the region's
basket_household products (RECEIPTS.regions) — matching table goods→our products as a separate file
viz/config/external_product_map_v1.csv with a column `status = proposal` (Sara/Claude chat check it).
Outputs: viz/data/external/coverage_harrison_v1.csv and a summary external/harrison_2023/coverage_summary_v1.md
(one line per gap: covered / partly (which years, how many goods) / not covered). Stop.

## Step 3 — units and money
For the series that cover a gap: report unit (barrel, cwt, bushel, lb…) and currency/money (dollars, local
shillings, Continental paper, sterling…) as given in the data or codebook, and the original source name.
Add the columns to coverage_harrison_v1.csv. No conversion yet. Stop.

## Later (not in this task)
Conversion to dollars with the project's rates; add external prices to a NEW receipts file (receipts_v3) with a
field `source` per line; on the page each external line is marked (e.g. "from Cole 1938"); remove dateline options
that stay empty. British source for Britain colonial/war still to find.
