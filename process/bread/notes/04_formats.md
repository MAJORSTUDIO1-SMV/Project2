# Bread Notice Formats Inventory

**Date:** 2026-11-21  
**Sources:** bread_observations_v4.csv, 03e_assize_pages.csv (638 assize pages), 03d_bread_weight_hits.csv, 03f_coverage_and_loose_search.md, 05_loose_candidates_v4.csv

---

## Summary of Formats Found

| Format | Code | Description | Places | Years | Distinct Notices |
|--------|------|-------------|--------|-------|------------------|
| F1 | NY War | "Flour at 30s. per Cent. A White Loaf ... to weigh 3 lb. 4 oz. for 14 Coppers" | New York | 1775–1788 | ~65 (assize_weight) |
| F2 | Two loaves | "... to weigh 2lb. 4oz. for seven coppers: a loaf ... to weigh 1lb. 4oz. for four coppers" | — | — | **Not found in dataset** |
| F3 | Words | "the Pound Loaf shall be sold for Fourpence, and the Loaf of Two Pounds Weight for Eightpence" | Charleston, Charles Town | 1782 | 1 |
| F4 | Table "do." | "The 10 Cent Loaf, to weigh 1 lb. 02 oz. 5 Cent do. 1 0 2 1/2 Cent do. 0 8" | Newport | 1802 | 1 |
| F5 | Weight first | "8 pound loaf to be sold for 36, 4 pound loaf 18, 2 pound loaf 9, 1 pound loaf 4-1/2" | Alexandria | 1806 | ~5 |
| F6 | Price first | "The 20 cent loaf will weigh 4lbs. 2 ounces. The 10 cent loaf 2lb. 1 ounce..." | Alexandria | 1805 | ~3 |
| F7 | Ounces + Do. | "Single Loaf 27 ounces. Double Loaf 54 ounces." / "A single Loaf made of Superfine Flour to weigh 23 ounces for 4d. 1-2" | Washington City, Richmond, Alexandria | 1804–1808 | ~8 |
| F8 | Price ceiling | "no BAKER ... shall ... receive more than the following Prices for BREAD" | Alexandria | 1809 | 1 |

---

## Format Details

### F1 — New York War Format (assize_weight)

**Pattern:** `Flour at [price] per Cent. A [Bread Type] Loaf of the finest FLOUR, to weigh [X] lb. [Y] oz. for [N] Coppers. Published [date].`

**Places:** New York  
**Years:** 1775–1788  
**Distinct notices (first appearances):** 38 (v4) / 65 (v3)

**Example 1**  
- **Source:** The New-York gazette, and the weekly Mercury | New York | 1775-01-02  
- **PDF:** https://tile.loc.gov/storage-services/service/ndnp/dlc/batch_dlc_bowden_ver04/data/sn83030493/print/1775010201/0001.pdf  
- **Notice text (exact, 500 chars):**  
  `-YORK AND WEEKLY GAZETTE: THE MERCURY. Containing the freshest Advertisements Foreign and Domestic. PRINTED BY HUGH GAINES, PRINTER, BOOKSELLER, and STATIONER, at the BIBLE and CROWN, in HANOVER-SQUARE. ASSIZE of BREAD. Flour at 20s. per Cent. A White Loaf of the finest FLOUR, to weigh 1lb. 8 oz. 1/2, for 4 Coppers. Published 8th December, 1774. HIGH-WATER at NEW-YORK, this Week. Monday, 35 Min. after 9; Tuesday, 36 Min. after 10; Wednesday, 34 Min. after 11; Thursday, 12 Min. after 12; Friday, 14 Min. after 1; Saturday, 3 Min. after 2; Sunday, 49 Min. after 2. First Quarter the 9th. PRICE-CUR`

**v4 extraction:**  
- Loaf price: 4 copper  
- Weight: 1lb 8oz (24.5 oz)  
- Flour: "Flour at 20s. per Cent."  
- Type: assize_weight  
- **Verdict: CORRECT** — All fields extracted accurately.

---

**Example 2**  
- **Source:** The New-York gazette, and the weekly Mercury | New York | 1775-03-20  
- **PDF:** https://tile.loc.gov/storage-services/service/ndnp/dlc/batch_dlc_bowden_ver04/data/sn83030493/print/1775032001/0001.pdf  
- **Notice text (exact, 500 chars):**  
  `-YORK AND WEEKLY GAZETTE: THE MERCURY. Containing the freshest Advertisements Foreign and Domestic. PRINTED BY HUGH GAINES, PRINTER, BOOKSELLER, and STATIONER, at the BIBLE and CROWN, in HANOVER-SQUARE. ASSIZE OF BREAD. Flour at 18s. per Cent. A White Loaf of the finest FLOUR, to weigh 1lb. 10 oz. 1/2, for 4 Coppers. Published 14th March, 1775. HIGH-WATER at NEW-YORK, this Week. Monday, 39 Min. after 11; Tuesday, 29 Min. after 12; Wednesday, 8 Min. after 1; Thursday, 5 Min. after 2; Friday, 9 Min. after 3; Saturday, 4 Min. after 4; Sunday, 3 Min. after 5; Last Quarter next Friday. PRICE-CURREN`

**v4 extraction:**  
- Loaf price: 4 copper  
- Weight: 1lb 10oz (26 oz)  
- Flour: "Flour at 18s. per Cent."  
- Type: assize_weight  
- **Verdict: CORRECT** — All fields extracted accurately.

---

### F2 — Two Loaves in One Line (colon-separated)

**Pattern:** `... to weigh [X] lb. [Y] oz. for [N] coppers: a loaf ... to weigh [A] lb. [B] oz. for [M] coppers`

**Places:** —  
**Years:** —  
**Distinct notices:** **0 — Not found in dataset**

**Note:** The v4 extraction found no notices matching this exact pattern. The closest are F1 notices that list only one loaf type per notice (white only, or wheaten only). Some Richmond notices list superfine and common flour loaves separately but not in a single colon-separated line.

---

### F3 — Weights in Words (assize_price)

**Pattern:** `the Pound Loaf shall be sold for Fourpence, and the Loaf of Two Pounds Weight for Eightpence`

**Places:** Charleston (Charles Town)  
**Years:** 1782  
**Distinct notices (first appearances):** 1

**Example 1**  
- **Source:** The Royal South-Carolina gazette | Charles Town | 1782-09-12  
- **PDF:** https://tile.loc.gov/storage-services/service/ndnp/dlc/batch_dlc_bowden_ver04/data/sn83025791/print/1782091201/0004.pdf  
- **Notice text (exact, 500 chars):**  
  `THE Board of Police, upon enquiry, find the Price of Flour, of the first Quality, to be Twenty-eight Shillings Sterling per Cwt. and direct, agreeable to the Regulations established for ascertaining the Affize and Price of Bread, that the Pound Loaf shall be sold for Fourpence, and the Loaf of Two Pounds Weight for Eightpence Sterling. By Order of the Board, THO. WINSTANLEY, Clerk. August 19th, 1782. I DO hereby forewarn all persons not to harbour or credit on my account my wife MARY BROBSON, as I am determined to prosecute those who harbour her, and not to pay any debts of her contracting aft`

**v4 extraction:**  
- Loaf price: 4 pence  
- Weight: (none extracted)  
- Flour: "Flour, of the first Quality, to be Twenty-eight Shillings Sterling per Cwt."  
- Type: assize_price  
- **Verdict: PARTIALLY CORRECT** — Price extracted correctly (4 pence for the Pound Loaf). Weight NOT extracted because the notice gives weights in words ("Pound Loaf", "Two Pounds Weight") rather than numeric lb/oz. The v4 parser only extracts numeric weights. The second loaf (2 lb for 8 pence) is not captured as a separate observation.

---

### F4 — Table with "do." (assize_weight)

**Pattern:** `The [N] Cent Loaf, to weigh [X] lb. [Y] oz. [M] Cent do. [A] [B] [C] Cent do. [D] [E]`

**Places:** Newport  
**Years:** 1802  
**Distinct notices (first appearances):** 1

**Example 1**  
- **Source:** Rhode-Island Republican | Newport | 1802-01-23  
- **PDF:** https://tile.loc.gov/storage-services/service/ndnp/dlc/batch_dlc_himalayan_ver02/data/sn83030483/print/1802012301/0001.pdf  
- **Notice text (exact, 500 chars):**  
  `In Town-Council, Jan. 8th, 1802. It is Voted and Resolved, That the Allowance of Bread, until further Orders, shall be as fol- lows:—viz. The 10 Cent Loaf, to weigh 1 lb. 02 oz. 5 Cent do. 1 0 2 1/2 Cent do. 0 8 Saperine Flour, at 8 Dollars per Barrel. It is also Voted, That JAMES CHAPPEL be Inspector of Bread. By Order, JONATHAN ALMY, Council Clerk. Newport, January 8, 1802. Nicholas Webster, INFORMS the Public, that he has opened a GROCERY STORE in Broad Street, in t`

**v4 extraction:**  
- Loaf price: 10 cent  
- Weight: 1lb 2oz (18 oz)  
- Flour: "Saperine Flour, at 8 Dollars per Barrel"  
- Type: assize_weight  
- **Verdict: PARTIALLY CORRECT** — The first row (10 cent loaf, 1 lb 2 oz) extracted correctly. The "do." rows (5 cent loaf at 1 lb 0 2 1/2 oz, etc.) are NOT captured as separate observations. The parser only extracts the first loaf section it finds.

---

### F5 — Weight First, Price After (assize_weight)

**Pattern:** `The [N] pound loaf to be sold for [price] [M] pound loaf [price] ...`

**Places:** Alexandria  
**Years:** 1806  
**Distinct notices (first appearances):** ~5

**Example 1**  
- **Source:** Alexandria daily advertiser | Alexandria | 1806-05-15  
- **PDF:** https://tile.loc.gov/storage-services/service/ndnp/dlc/batch_dlc_annegreen_ver02/data/sn84026945/print/1806051501/0003.pdf  
- **Notice text (exact, 500 chars):**  
  `ASSIZE OF BREAD, Made of Superfine Burr Flour. The 8 pound loaf to be sold for 36 The 4 pound loaf . . . . . 18 The 2 pound loaf . . . . . 9 The 1 pound loaf . . . . . 4 1/2 JOHN LONGDEN, Clerk of the Market. May 15. PUBLIC SALE. On FRIDAY next, at half past 10 o'clock, will be so`

**v4 extraction:**  
- Loaf price: 36 (unit not captured — appears as empty)  
- Weight: 8lb 0oz (128 oz)  
- Flour: (none — "Superfine Burr Flour" not matched by flour pattern)  
- Type: assize_weight  
- **Verdict: PARTIALLY CORRECT** — Weight extracted correctly (8 lb = 128 oz). Price number extracted (36) but **unit missing** (should be cents or pence, unclear from text). The other loaf sizes (4 lb, 2 lb, 1 lb) are NOT captured as separate observations. Flour price not extracted.

---

### F6 — Price First, Weight After (assize_weight)

**Pattern:** `The [N] cent loaf will weigh [X] lbs. [Y] ounces. The [M] cent loaf [X] lb. [Y] ounce...`

**Places:** Alexandria  
**Years:** 1805  
**Distinct notices (first appearances):** ~3

**Example 1**  
- **Source:** Alexandria daily advertiser | Alexandria | 1805-07-30  
- **PDF:** https://tile.loc.gov/storage-services/service/ndnp/dlc/batch_dlc_annegreen_ver02/data/sn84026945/print/1805073001/0003.pdf  
- **Notice text (exact, 500 chars):**  
  `As follows is a table of the weight of his bread from the present affize and price of flour: The 20 cent loaf will weigh 4lbs. 2 ounces. The 10 cent loaf 2lb. 1 ounce. The 5 cent loaf 1lb. and half an ounce—and the 3 penny loaf 13 ounces. The public are advised, as a material saving in bread, not to eat it until the day after bake`

**v4 extraction:**  
- Loaf price: 20 cent  
- Weight: 4lb 2oz (66 oz)  
- Flour: (none extracted)  
- Type: assize_weight  
- **Verdict: PARTIALLY CORRECT** — First row (20 cent loaf, 4 lb 2 oz) extracted correctly. The other rows (10 cent, 5 cent, 3 penny) are NOT captured as separate observations. Flour price not in notice.

---

### F7 — Only Ounces with "Do." (assize_weight)

**Pattern A:** `Single Loaf [N] ounces. Double Loaf [M] ounces. Price of Flour [X] dollars per barrel.`  
**Pattern B:** `A single Loaf made of Superfine Flour to weigh [N] ounces for [X]d. 1-2. A single Loaf made of Common Flour to weigh [M] ounces for [Y]d. 1-2. Double the above weight respectively [Z]d.`

**Places:** Washington City, Richmond, Alexandria  
**Years:** 1804–1808  
**Distinct notices (first appearances):** ~8

**Example 1 (Pattern A)**  
- **Source:** The national intelligencer and Washington advertiser | Washington City | 1808-01-04  
- **PDF:** https://tile.loc.gov/storage-services/service/ndnp/dlc/batch_dlc_monticello_ver01/data/sn83045481/print/1808010401/0003.pdf  
- **Notice text (exact, 500 chars):**  
  `ASS ZE OF BREAD, For January, 1808. Single Loaf 27 ounces. Double Loaf 54 ounces. Price of Flour 5 dollars per barrel. ROBERT BRENT, Mayor. We learn from Annapolis, that Mr. Spencer, a delegate from Queen Ann's county on Tuesday last, obtained leave to bring in a bill, "To preven`

**v4 extraction:**  
- Loaf price: (none — no price for loaf in notice)  
- Weight: 1lb 11oz (27 oz) — extracted as "Single Loaf 27 ounces"  
- Flour: "Price of Flour 5 dollars per barrel"  
- Type: assize_weight (but no price → actually market_price or needs_review)  
- **Verdict: WEIGHT CORRECT, PRICE MISSING** — Weight parsed correctly (27 oz). No loaf price in notice (only flour price). The "Double Loaf 54 ounces" is not a separate observation.

---

**Example 2 (Pattern B)**  
- **Source:** Virginia Argus | Richmond | 1807-01-06  
- **PDF:** https://tile.loc.gov/storage-services/service/ndnp/vi/batch_vi_invictus_ver01/data/sn84024741/print/1807010601/0003.pdf  
- **Notice text (exact, 500 chars):**  
  `ASSIZE OF BREAD. FOR the City of Richmond, from the 6th inst. until further ordered, (superfine flour being 7 dols. and 34 cents per barrel)—viz: A single Loaf made of Superfine Flour to weigh 23 ounces for 4d. 1-2. A single Loaf made of Common Flour to weigh 24 ounces for 4d. 1-2. Double the above weight respectively 9d. E. CARRINGTON, Mayor. Jan. 5th, 1807. WILL be SOLD, for cash, on the twenty-fourth day of the present`

**v4 extraction:**  
- Loaf price: 4.5 pence (from "4d. 1-2")  
- Weight: 1lb 7oz (23 oz)  
- Flour: "superfine flour being 7 dols. and 34 cents per barrel"  
- Type: assize_weight  
- **Verdict: MOSTLY CORRECT** — First loaf (superfine, 23 oz, 4.5d) extracted. The common flour loaf (24 oz, 4.5d) and double-weight loaf (9d) are NOT captured as separate observations.

---

### F8 — Price Ceiling (price_ceiling)

**Pattern:** `no BAKER ... shall ... receive more than the following Prices for BREAD` / `The [N] pound loaf to be sold for [price]...`

**Places:** Alexandria  
**Years:** 1809  
**Distinct notices (first appearances):** 1

**Example 1**  
- **Source:** Alexandria daily gazette, commercial & political | Alexandria | 1809-08-02  
- **PDF:** https://tile.loc.gov/storage-services/service/ndnp/dlc/batch_dlc_annegreen_ver02/data/sn84026945/print/1809080201/0003.pdf  
- **Notice text (exact, 500 chars):**  
  `ASSIZE OF BREAD Made of Superfine Best Flour. CENTS. The 8 pound loaf to be sold for 36 4 pound loaf 18 2 pound loaf 9 1 pound loaf 4-1/2 JAMES HARRISS Clerk of the Market. August 2. For Freight or Charter, To any Northern Port. The strong and substantial Sch'r Farmer, PETER WOODWARD, M`

**v4 extraction:**  
- Loaf price: 36 (unit not captured)  
- Weight: 8lb 0oz (128 oz)  
- Flour: (none)  
- Type: price_ceiling  
- **Verdict: PARTIALLY CORRECT** — Weight extracted correctly (8 lb = 128 oz). Price number extracted (36) but **unit missing**. Other loaf sizes not captured separately. Classified as price_ceiling (correct per classification logic: has assize word but no price unit).

---

## Cross-Format Observations

| Issue | Affected Formats | Count |
|-------|------------------|-------|
| Multiple loaves per notice not split | F4, F5, F6, F7 | ~20+ |
| Price unit missing (cents/pence ambiguous) | F5, F8 | ~8 |
| Flour price not extracted | F5, F6, F7 (some) | ~15 |
| Weight in words not parsed | F3 | 1 |
| "Do." rows not captured | F4, F7 | ~10 |

---

## Recommendations for v5

1. **Split multi-loaf notices** — Detect "do." patterns and table rows; create one observation per loaf type/price/weight line.
2. **Parse weight words** — Add "pound loaf", "two pounds weight" → numeric oz.
3. **Infer price unit** — When weight in pounds and price is small integer (4–36), infer "cent" for 1800s Alexandria/DC, "pence" for earlier.
4. **Capture flour price** — Expand flour patterns to catch "superfine flour being X dollars", "Saperine Flour at X".
5. **Add F2 detection** — Though not found, keep pattern for future data.