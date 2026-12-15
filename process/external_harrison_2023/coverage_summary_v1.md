# Coverage Summary: Harrison 2023 vs. Gap Periods

Only rows with non-null price counted. Gap cities: Boston (New England), Charleston (South).

## Per Gap

- **New England / colonial (1770-1775)**: **covered** — 387 obs, 11 goods (5 with basket match), 70 months, years 1770-1775.
- **New England / war (1776-1783)**: **not covered** — no price data in Boston
- **New England / confederation (1784-1789)**: **partly** — 281 obs, 9 goods (4 with basket match), 60 months, years 1785-1789. Missing years: [1784]. Sparse: 1784 missing.
- **South / colonial (1770-1775)**: **covered** — 542 obs, 10 goods (7 with basket match), 65 months, years 1770-1775.
- **South / confederation (1784-1789)**: **partly** — 438 obs, 11 goods (7 with basket match), 60 months, years 1785-1789. Missing years: [1784]. Sparse: 1784 missing.
- **South / 1790s (1790-1799)**: **partly** — 780 obs, 16 goods (10 with basket match), 84 months, years 1790-1799. Sparse: 1792=8 obs, 1793=6 obs, 1794=24 obs, 1795=14 obs.

## Notes
- War period (1776-1783): NO DATA for any location — **not covered**.
- Boston confederation (1784-1789): 1784 missing; data only 1785-1789 — **partly**.
- Charleston 1790s: 1792-95 sparse (1792=8, 1793=6, 1794=24, 1795=14 obs) — **partly**.
- Boston 1790s: effective coverage 1790-95; 1796-98 only 6 prices (all wheat).
- New Orleans: NO PRICES before 1800 — cannot fill any gap.
- Britain: NOT COVERED (Harrison dataset is US only).
- Product mapping in `viz/config/external_product_map_v1.csv` (status=proposal).
- Only exact basket_household product names used; invented matches removed (turpentine≠tar, copper≠iron/metal, tallow≠candles/oil).