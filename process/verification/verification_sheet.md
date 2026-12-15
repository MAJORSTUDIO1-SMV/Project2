# Verification sheet (7-8 rows)

For each row: look at the original newspaper image, then write what it really says.

## 1. Natchez 1802 (9 Apr 1802, sn82014782)
**Question:** Bar Iron: do the N. Orleans cells say 18 (D.) and 25 (C.)? Natchez cell: 'none at market'?

**OCR text:** `| Bar Iron, none at market, |    |    | 18         | 25 |`

- Parser: market=Natchez | low=None | high=None | scale=unknown | availability=none at market (from item label)
- Parser: market=N. Orleans | low=18.25 | high=None | scale=dollars | availability=None

**What the original says:** ____________

## 2. Natchez 1802
**Question:** Whiskey per gallon: is the 75 in the C. column for Natchez? N. Orleans: 'none'?

**OCR text:** `| Whiskey per gallon,       |    | 75 | none       |    |`

- Parser: market=Natchez | low=0.75 | high=None | scale=dollars | availability=None
- Parser: market=N. Orleans | low=None | high=None | scale=unknown | availability=none

**What the original says:** ____________

## 3. Natchez 1802
**Question:** Lime per bushel: is the 75 in the C. column?

**OCR text:** `| Lime per bushel,          |    | 75 |            |    |`

- Parser: market=Natchez | low=0.75 | high=None | scale=dollars | availability=None

**What the original says:** ____________

## 4. Natchez 1802
**Question:** Peach Brandy: what does the N. Orleans cell say? What is the '1' after 'per do.'?

**OCR text:** `| Peach Brandy per do. 1    |    |    | unfaleable |    |`

- Parser: market=N. Orleans | low=None | high=None | scale=unknown | availability=unfaleable

**What the original says:** ____________

## 5. Boston 1803 (3 Jan 1803, sn83016072)
**Question:** Beef, mss: does it print 12 | 50-73, or 50-13 / 50-75?

**OCR text:** `| Beef, mss, 200 lb. bbl.        | 12      | 50—73     |`

- Parser: market=Boston | low=12.5 | high=None | scale=dollars | availability=None

**What the original says:** ____________

## 6. Boston 1803
**Question:** Bacon lb.: 11 -12. Cents or dollars? Look at the column heads (Dols./Cts.)

**OCR text:** `| Bacon, lb.                     | 11      | —12       |`

- Parser: market=Boston | low=11 | high=12.0 | scale=unknown | availability=None

**What the original says:** ____________

## 7. Cadiz 1800 (19 Aug 1800, sn83025588)
**Question:** Logwood: '24 a 3' or something else (e.g. 24 a 34)?

**OCR text:** `| Logwood no demand,  ...  | 24 a 3 |`

- Parser: market=Cadiz | low=24.0 | high=None | scale=dollars | availability=no demand

**What the original says:** ____________

## 8. Cadiz 1800
**Question:** Indian Corn: '1 1/2 a 1 3/4'?

**OCR text:** `| Indian Corn, braped fane. | 1 1/2 a 1 3/4 |`

- Parser: market=Cadiz | low=1.5 | high=1.75 | scale=dollars | availability=None

**What the original says:** ____________
