# Database Issues — Assize of Bread

**Date:** 2026-11-19
**Note:** This file documents issues found in db/prices_with_usd_v28.csv during the assize search. Do NOT edit the database.

---

## Issue: R05459 (New York, 1787-02-13)

- **record_id:** R05459
- **newspaper_id:** sn83030137
- **filename:** sn83030137_1787-02-13_1.pdf
- **issue_date:** 1787-02-13
- **market_best:** New York

**Problem:** `product = sugar`, but the price 7s. 6d. per bushel belongs to "Wheat per bushel" (the last line of item_as_printed).

**item_as_printed merges three distinct items:**
1. Assize notice: "A Wheaten Loaf, of fine Flour to weigh 2lb. 20oz. for seven coppers: a loaf of like Flour to weigh 1lb. 20oz. for four coppers."
2. Sunrise/sunset times: "Monday 54 Min. after 4 Tuesday 42 Min. after 5 Wednesday 30 Min. after 6 Thursday 18 Min. after 7 Friday 6 Min. after 8 Saturday 36 Min. after 9 Sunday 44 Min. after 9"
3. Wheat price current: "Wheat per bushel" at 7s. 6d.

**unit_norm = bushel** and **unit_as_printed = bushel** reflect the wheat line, not the assize loaf weights.

**Likely excluded from receipts** by the unit filter (bushel) — the assize loaves are priced in coppers each, not per bushel.

**Action:** Review in database work. The assize notice text is valuable but misclassified.