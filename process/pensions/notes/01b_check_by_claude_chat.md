# Check of step 1 (Claude chat, 2026-11-26)

Source: viz/data/receipt_lines.csv (the table receipts.js is built from). Read only.

## Problem in 01_receipts_products_units.md
The line counts there (e.g. 163 for almost every Mid-Atlantic product) count ALL receipt lines,
including empty ones: receipt_lines.csv has 12,476 lines with status = missing (no price) and
2,205 with status = ok. Every basket good has a line in every period even when there is no price.
The product/unit list is right; the counts are not counts of prices.

## Real coverage: period view, lines WITH a price (n_obs; "-" = no price)
| Region | Product | Unit | Colonial | War | Confed. | 1790s | 1800-10 |
|---|---|---|---|---|---|---|---|
| New England | beef | barrel | - | - | - | 4 | 4 |
| New England | flour | barrel | - | - | - | 7 | 8 |
| Mid-Atlantic | corn (Indian) | bushel | 6 | 30 | 9 | 18 | 1 |
| Mid-Atlantic | meal (corn/rye) | barrel | - | - | - | 8 | 6 |
| Mid-Atlantic | beans/peas | bushel | - | - | 3 | 3 | - |
| Mid-Atlantic | beef | barrel | 12 | 24 | 18 | 25 | 4 |
| Mid-Atlantic | pork | barrel | - | - | 10 | 38 | 1 |
| Mid-Atlantic | bacon/hams | lb | - | - | 5 | 34 | 1 |
| Mid-Atlantic | butter | lb | - | 3 | 6 | 18 | 1 |
| Mid-Atlantic | lard | lb | - | - | - | 11 | 3 |
| Mid-Atlantic | soap | lb | - | - | - | 16 | 3 |
| Mid-Atlantic | candles/oil | gallon | - | - | - | 36 | 6 |
| Mid-Atlantic | flour | barrel | - | - | 28 | 49 | 8 |
| Mid-Atlantic | wheat | bushel | 10 | 21 | 11 | 20 | 3 |
| Mid-Atlantic | salt | bushel | - | 9 | 6 | 38 | 8 |
| South | corn (Indian) | bushel | - | 10 | - | - | - |
| South | beef / pork | cwt | - | 11 / 17 | - | - | - |
| South | butter, soap, candles/oil | lb | - | 7, 4, 10 | - | -, -, - | 1, 3, 2 |
| South | flour | barrel | - | - | - | - | 26 |

## What this means for the pension basket
- Only Mid-Atlantic in the 1790s has every priced basket item (maize, beans/peas, meat, butter,
  soap, oil). beans/peas has only 3 observations. This matches the invalid pension lists (1792–95).
- Mid-Atlantic 1800–1810 is very thin (corn 1, butter 1, pork 1).
- New England and the South cannot build the basket from our data alone.
- Never in our data: firewood / fuel, linen, candles as such ("candles/oil" in gallons is oil).
