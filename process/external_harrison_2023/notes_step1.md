# Step 1 Notes: What is in the Harrison 2023 (ICPSR 182670-V2.1) Zip — CORRECTED

## Zip Structure

```
ICPSR_182670-V2.1.zip (188 MB)
├── Data.zip (60 MB)
│   ├── Data/
│   │   ├── panel.xlsx (52 MB) — balanced panel used in paper
│   │   ├── unbalanced.csv (122 MB) — **main unbalanced panel, 1700–1963**
│   │   ├── Prices/ — raw price files by location/source
│   │   │   ├── Cole.xlsx (2.1 MB) — **Arthur Cole dataset, 1700–1861** ← KEY FOR GAPS
│   │   │   ├── nass.xlsx (2.1 MB) — NASS data, post-1910
│   │   │   ├── post1910.xlsx (1.8 MB) — post-1910
│   │   │   ├── Philadelphia.xlsx (0.4 MB) — 1852+
│   │   │   ├── New York.xlsx (0.4 MB) — 1852+
│   │   │   ├── Chicago.xlsx (0.1 MB) — 1858
│   │   │   ├── Cincinnati.xlsx (0.3 MB) — 1848–1852
│   │   │   ├── Virginia.xlsx (0.6 MB) — 1820
│   │   │   ├── Maryland.xlsx (0.2 MB) — 1887–1891
│   │   │   ├── Maine.xlsx (0.1 MB) — 1852–1856
│   │   │   ├── Indiana.xlsx (0.2 MB) — 1843–1847
│   │   │   ├── Iowa.xlsx (0.1 MB) — 1851–1855
│   │   │   ├── Wisconsin.xlsx (0.2 MB) — 1841–1845
│   │   │   ├── San Francisco.xlsx (0.05 MB) — 1852
│   │   │   ├── Philadelphia, Commodity Prices, 1852-1896, monthly.xlsx (0.3 MB)
│   │   │   └── [temp files ~$*.xlsx]
│   │   ├── readme.docx / readme.pdf
│   │   └── trade_weights.xlsx, weights.xlsx
│   └── unbalanced.xlsx (same as unbalanced.csv)
└── replication.zip (128 MB)
    ├── replication/
    │   ├── Code/Stata/ — cleaning & merge scripts (load_and_merge/*.do, clean/*.do)
    │   ├── Code/Matlab/ — analysis code
    │   ├── Data/Cleaned/prices/ — .dta versions (cole.dta, nass.dta, panel.dta, etc.)
    │   ├── Data/Raw/ — same raw files as Data.zip
    │   └── readme.docx / readme.pdf
```

## Main Data File: `unbalanced.csv`

**Size:** 122 MB, **1,363,903 rows** (570,037 rows with non-null price)

**Columns (20):**
| Column | Description |
|--------|-------------|
| `month` | Month (1–12) |
| `year` | Year (1700–1963) |
| `good` | Good name (e.g., "flour", "wheat", "tobacco") |
| `pid` | Product ID (numeric, 337 unique) |
| `product` | Product quality descriptor (often "Unspecified") |
| `location` | Location name (e.g., "Boston", "Charleston", "Philadelphia", "Nyc") |
| `punit` | **Price unit / currency**: `$`, `S` (shillings), `CGB`, `NaN` |
| `munit` | **Measurement unit**: `cwt`, `lb`, `bu`, `bbl`, `gal`, `doz`, `pc`, `piece`, `ton`, `head`, `qntl`, `196 lb`, `barrel`, `bushel`, `gallon`, `100 lb`, `1000`, `100kg`, `box`, `bolt`, `skin`, `keg of 25 pounds`, etc. |
| `state` | State name |
| `price` | Price in locational currency units |
| `lprice` | Log price (often NaN) |
| `time` | Time index (often NaN) |
| `city` | City name (only for Boston, Charleston, New York, Philadelphia; NaN otherwise) |
| `fx` | Exchange rate (often NaN) |
| `fxprice` | Price converted to USD at mint rate ($19.49/troy oz gold) — **source not cited in readme** |
| `nass` | Flag (1 = NASS/post-1910, NaN = historical) |
| `date` | YYYYmMM string (e.g., "1770m1") |
| `id` | Series ID (location × good) |
| `gid` | Good ID (102 unique) |
| `lid` | Location ID (71 unique) |

## Key Raw File for Our Gaps: `Cole.xlsx` (Arthur Cole Dataset)

**Coverage:** 1700–1861, 6 cities, 52 goods, 14,542 rows (wide format, monthly columns)

**Cities:**
- **Philadelphia** (Pennsylvania) — Mid-Atlantic
- **Boston** (Massachusetts) — **New England**
- **Charleston** (South Carolina) — **South**
- **New York** (New York) — Mid-Atlantic (in Cole.xlsx; in unbalanced.csv appears as "Nyc" with prices 1748–1861)
- **New Orleans** (Louisiana) — **South** (NO PRICES BEFORE 1800 in unbalanced.csv)
- **Cincinnati** (Ohio) — West (data starts later)

**Columns:**
- `Book Rows`, `Year`, `CatC`, `Category`, `Good`, `GoodC` (gid), `Product General Code` (pid), `Product`, `City`, `CityC` (lid), `City-Short`, `Price Unit` (punit: `S`, `£`, `$`, `d`, `¢`, `NaN`), `Measurement Unit` (munit), `Jan.–Dec.`, `Footnote`, `Notes by Hakan Yilmazkuday`

**Price Units in Cole.xlsx (1770–1799):**
- `S` = shillings (local currency)
- `£` = pounds sterling
- `$` = dollars (US or Spanish dollar)
- `d` = pence
- `¢` = cents
- `NaN` = not specified

**Measurement Units:** `bu`, `cwt`, `bbl`, `lb`, `hhd`, `gal`, `pipe`, `100 ft`, `M`, `ton`, `pc`, `piece`, `case`, `bolt`, `qntl`, `196 lb`, `chal`, `side`, `M ft`, `4 bu`, `cu`, `sack`, `box`, `yd`, etc.

**Footnote Column:** Contains critical metadata — unit definitions (e.g., "Hundredweight (cwt) contains 100 pounds"), currency conversion notes (e.g., "From 1780 to 1782 these prices should be multiplied by 1.037 to convert to South Carolina currency"), quality changes, and source references.

## Original Sources (per replication readme & cleaning scripts)

| Source File | Original Source Citation | Period |
|-------------|--------------------------|--------|
| `Cole.xlsx` | **Arthur H. Cole**, *Wholesale Commodity Prices in the United States, 1700–1861* (Harvard Economic Studies, 1938) — compiled from historical newspapers, merchant records, customs reports | 1700–1860 |
| `nass.xlsx` + `post1910.xlsx` | USDA NASS / historical agricultural statistics | 1910–1949 |
| Location files (Philadelphia, NY, etc.) | Various: **Bezanson** (1936, 1951), **Taylor**, **Warren & Pearson**, **Berry**, **Homans' Cyclopaedia**, **McCusker** (1978) | 1820–1910 |
| Exchange rates | **McCusker** (1978) *Money and Exchange in Europe and America, 1600–1775*; **Bezanson** (1951) *Prices and Inflation during the American Revolution, Philadelphia 1770–1790*; **Weidenmier** (2002) Confederate rates | 1600–1865 |

**In the merged `unbalanced.csv`:** No explicit `source` column. Source is implicit via:
- `nass` flag (1 = post-1910 NASS; NaN = historical/Cole)
- `pid`/`gid`/`lid` IDs map to original raw files
- Raw file provenance: Cole.xlsx → Cole; nass.xlsx → NASS; etc.

**The `$19.49/oz` mint rate** (used for `fxprice`): Stated in `Data/readme.pdf` as "prices converted to U.S. dollar equivalents at the mint rate of $19.49 per troy oz of gold" — **no specific citation given** in readme files. This corresponds to the US Mint rate established by the Coinage Act of 1792 ($19.39/oz, later $20.67 in 1834); the $19.49 figure is unverified in the dataset documentation.

---

## Corrected Gap Coverage (non-null prices only, 1770–1799)

| Region | City (in data) | Colonial 1770–1775 | War 1776–1783 | Confederation 1784–1789 | 1790s 1790–1799 |
|--------|----------------|-------------------|---------------|------------------------|-----------------|
| **New England** | **Boston** | 387 obs, 11 goods, 6 yrs (1770–75) | **0 obs** | 281 obs, 9 goods, 5 yrs (1785–89 only; **1784 missing**) | 389 obs, 8 goods, 9 yrs (1790–98; **effective coverage 1790–95**: 1796–98 have only 6 prices total, all wheat) |
| **South** | **Charleston** | 542 obs, 10 goods, 6 yrs (1770–75) | **0 obs** | 438 obs, 11 goods, 5 yrs (1785–89 only; **1784 missing**) | 780 obs, 16 goods, 10 yrs (1790–99; **1792–95 sparse**: 1792=8, 1793=6, 1794=24, 1795=14 rows) |
| **South** | **New Orleans** | **0 obs** | **0 obs** | **0 obs** | **0 obs** (first price 1800) |
| **Mid-Atlantic** | **Philadelphia** | 613 obs, 10 goods, 6 yrs (1770–75) | **0 obs** | 1,455 obs, 26 goods, 5 yrs (1785–89) | 2,804 obs, 26 goods, 10 yrs (1790–99) |
| **Mid-Atlantic** | **Nyc (New York)** | 441 obs, 8 goods, 6 yrs (1770–75) | **0 obs** | 332 obs, 11 goods, 5 yrs (1785–89; 1784 missing) | 811 obs, 23 goods, 10 yrs (1790–99; 1792 missing) |

**Key corrections from initial scan:**
- **New Orleans has NO prices before 1800** — drop from gap cities
- **NO location has any price in 1776–1783** (war period) — completely uncovered
- **Boston confederation (1784–89) has prices only 1785–89** (1784 missing)
- **Boston 1790s effective coverage 1790–95**: 1796–98 have only 6 prices total (all wheat)
- **Charleston 1792–95 is sparse**: 1792=8 rows, 1793=6 rows, 1794=24 rows, 1795=14 rows
- **Boston 1790s has 8 goods** (coffee, cotton, duck, fish, flour, molasses, sugar, wheat)
- **"Nyc" in unbalanced.csv = New York City** (state=New York, city sometimes="New York"), with corrected counts: colonial 441/8, confederation 332/11, 1790s 811/23
- **Virginia starts 1801** (not "all post-1820")
- **Philadelphia & New York ARE Mid-Atlantic** — one of our regions, just has no gaps
- **unbalanced.csv has 1,363,903 rows** (not ~4.5M); 570,037 with non-null price
- **30 goods** with prices 1700–1799 (not 28)

---

## 5 Sample Rows with Non-Null Prices (gap periods)

| location | period | year | month | good | price | punit | munit |
|----------|--------|------|-------|------|-------|-------|-------|
| Boston | colonial | 1770 | 2 | codfish | 13.33 | S | cwt |
| Boston | confederation | 1785 | 3 | coffee | 0.83 | S | lb |
| Boston | 1790s | 1790 | 2 | coffee | 1.17 | S | lb |
| Charleston | colonial | 1770 | 1 | butter | 3.50 | S | lb |
| Charleston | confederation | 1785 | 3 | butter | 0.71 | S | lb |
| Charleston | 1790s | 1795 | 4 | bacon | 0.42 | S | lb |
| Philadelphia | colonial | 1770 | 1 | corn | 3.00 | S | bu |
| Philadelphia | confederation | 1785 | 1 | bacon | 0.92 | S | lb |
| Philadelphia | 1790s | 1790 | 1 | bacon | 0.46 | S | lb |

---

## Full List: Locations with Prices 1700–1799

| Location | State | City field | Rows | Years | Goods |
|----------|-------|------------|------|-------|-------|
| Boston | Massachusetts | Boston | 2,851 | 1720–1798 | 12 |
| Charleston | South Carolina | Charleston | 3,805 | 1732–1799 | 18 |
| Nyc | New York | New York / NaN | 2,923 | 1748–1799 | 24 |
| Philadelphia | Pennsylvania | Philadelphia | 11,521 | 1700–1799 | 29 |

**No other locations have prices in 1700–1799.**

---

## Full List: Goods with Prices 1700–1799 (30 goods)

| Good | Rows | Locations | Years |
|------|------|-----------|-------|
| bacon | 228 | Charleston, Nyc, Philadelphia | 1785–1799 |
| butter | 474 | Charleston, Nyc, Philadelphia | 1760–1799 |
| codfish | 178 | Boston | 1750–1775 |
| coffee | 545 | Boston, Charleston, Nyc, Philadelphia | 1749–1799 |
| copper | 167 | Nyc, Philadelphia | 1785–1799 |
| corn | 1,788 | Charleston, Nyc, Philadelphia | 1720–1799 |
| cornmeal | 179 | Philadelphia | 1785–1799 |
| cotton | 1,034 | Boston, Charleston, Nyc, Philadelphia | 1732–1799 |
| cottonyarn | 12 | Philadelphia | 1731 |
| duck | 348 | Boston, Nyc, Philadelphia | 1753–1799 |
| fish | 308 | Boston, Charleston, Nyc, Philadelphia | 1785–1799 |
| flour | 1,973 | Boston, Charleston, Nyc, Philadelphia | 1700–1799 |
| gin | 211 | Charleston, Nyc, Philadelphia | 1785–1799 |
| hops | 66 | Philadelphia | 1790–1797 |
| indigo | 1,048 | Charleston, Nyc, Philadelphia | 1731–1799 |
| lard | 297 | Charleston, Nyc, Philadelphia | 1767–1799 |
| linseedoil | 286 | Charleston, Nyc, Philadelphia | 1785–1799 |
| molasses | 1,994 | Boston, Charleston, Nyc, Philadelphia | 1700–1799 |
| nails | 191 | Nyc, Philadelphia | 1785–1799 |
| pork | 1,790 | Boston, Charleston, Nyc, Philadelphia | 1720–1799 |
| potash | 241 | Boston, Nyc, Philadelphia | 1763–1799 |
| rice | 1,485 | Charleston, Nyc, Philadelphia | 1720–1799 |
| rum | 603 | Boston, Nyc, Philadelphia | 1700–1785 |
| saltpetre | 191 | Nyc, Philadelphia | 1785–1799 |
| sugar | 1,857 | Boston, Charleston, Nyc, Philadelphia | 1700–1799 |
| tallow | 438 | Charleston, Nyc, Philadelphia | 1762–1799 |
| tobacco | 657 | Charleston, Philadelphia | 1720–1785 |
| turpentine | 421 | Charleston, Nyc, Philadelphia | 1720–1799 |
| wheat | 2,058 | Boston, Nyc, Philadelphia | 1700–1799 |
| whiskey | 32 | Philadelphia | 1797–1799 |

---

## Candidate Cities for Region Mapping (Proposal for Sara)

| Region | Cities in Data (with prices in gap years) | Notes |
|--------|-------------------------------------------|-------|
| **New England** | **Boston** (MA) | Only New England city with prices 1770–1799 |
| **South** | **Charleston** (SC) | Only South city with prices 1770–1799 |
| **Mid-Atlantic** | **Philadelphia** (PA), **Nyc / New York** (NY) | Mid-Atlantic IS one of our regions; it just has no gaps in receipts_v2 |

**New Orleans:** No prices before 1800 — **cannot fill any gap**.

**Virginia:** Starts 1801 — cannot fill colonial/war/confederation/1790s gaps.

---

## Files Created

- `external/harrison_2023/unzipped/ICPSR_182670-V2.1/Data/unbalanced.csv` — main analysis file
- `external/harrison_2023/unzipped/ICPSR_182670-V2.1/Data/Prices/Cole.xlsx` — key raw source for gaps
- `external/harrison_2023/unzipped/ICPSR_182670-V2.1/replication/Data/Cleaned/prices/cole.dta` — cleaned Stata version
- This notes file: `external/harrison_2023/notes_step1.md`

---

## Next Steps (Step 2)

Build coverage table: for each gap (region × period), each candidate city (Boston for New England; Charleston for South), each good → count months with a price, first/last year. Match goods to `RECEIPTS.regions[].basket_household` products. Output `viz/data/external/coverage_harrison_v1.csv` and `external/harrison_2023/coverage_summary_v1.md`.

**Gap cities to use:** Boston (New England), Charleston (South). Philadelphia and Nyc are Mid-Atlantic — no gaps in receipts_v2.