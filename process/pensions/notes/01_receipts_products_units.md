# Products and Units in Our Receipts (viz/data/receipts.js / receipt_lines.csv)

Extracted on 2026-11-26 from viz/data/receipt_lines.csv (3089 rows used).

## Distinct Products with Units and Line Counts per Region

### New England
- ashes (pot/pearl): ton (55)
- beef: barrel (101)
- butter: lb (46)
- chocolate/cocoa: lb (55)
- coffee: lb (101)
- cotton: lb (46)
- fish: barrel (101)
- flour: barrel (101)
- indigo: lb (46)
- iron/metal: ton (46)
- other goods: lb (55)
- pitch: barrel (46)
- pork: barrel (46)
- rice: cwt (46)
- rum: gallon (46)
- sugar: cwt (101)
- tar: barrel (46)
- tea: lb (46)
- wheat: bushel (46)

### Mid-Atlantic
- ashes (pot/pearl): ton (163)
- bacon/hams: lb (163)
- barley: bushel (163)
- **beans/peas: bushel (163)**  ← PENSION BASKET ITEM
- **beef: barrel (209)**  ← PENSION BASKET ITEM
- beer/cider: dozen (163)
- brandy: gallon (163)
- bread: cwt (163)
- **butter: lb (209)**  ← PENSION BASKET ITEM
- **candles/oil: gallon (163)**  ← PENSION BASKET ITEM (combined)
- cheese: lb (163)
- chocolate/cocoa: dozen (163)
- coffee: lb (209)
- cordage/canvas: cwt (163)
- **corn (Indian): bushel (163)**  ← PENSION BASKET ITEM (maize/Indian corn)
- cotton: lb (209)
- fish: barrel (209)
- flax: lb (163)
- flaxseed: bushel (163)
- flour: barrel (209)
- gin: gallon (163)
- hemp: ton (163)
- indigo: lb (209)
- iron/metal: ton (209)
- lard: lb (163)
- leather/hides: lb (163)
- meal (corn/rye): barrel (163)
- molasses: gallon (163)
- oats: bushel (163)
- other goods: lb (163)
- pitch: barrel (209)
- **pork: barrel (209)**  ← PENSION BASKET ITEM
- rice: cwt (209)
- rosin: barrel (163)
- rum: gallon (209)
- rye: bushel (163)
- salt: bushel (163)
- shingles: thousand (M) (163)
- **soap: lb (163)**  ← PENSION BASKET ITEM
- spices: lb (163)
- starch: lb (163)
- staves: barrel (163)
- sugar: cwt (46), lb (163)
- tar: barrel (209)
- tea: lb (209)
- timber/dyewood: thousand (M) (163)
- tobacco: cwt (163)
- turpentine: barrel (163)
- wax: lb (163)
- wheat: bushel (209)
- wine: pipe (163)

### South
- bacon/hams: lb (74)
- beef: barrel (46), cwt (74)  ← PENSION BASKET ITEM
- brandy: gallon (74)
- bread: cwt (74)
- **butter: lb (120)**  ← PENSION BASKET ITEM
- **candles/oil: lb (74)**  ← PENSION BASKET ITEM (combined)
- coffee: lb (120)
- cordage/canvas: cwt (74)
- **corn (Indian): bushel (74)**  ← PENSION BASKET ITEM (maize/Indian corn)
- cotton: lb (120)
- fish: barrel (120)
- flour: barrel (120)
- indigo: lb (46)
- iron/metal: cwt (74), ton (46)
- leather/hides: lb (74)
- lime/bricks: bushel (74)
- pitch: barrel (46)
- **pork: barrel (46), cwt (74)**  ← PENSION BASKET ITEM
- rice: cwt (120)
- rum: gallon (120)
- shingles: thousand (M) (74)
- **soap: lb (74)**  ← PENSION BASKET ITEM
- staves: hogshead (74)
- sugar: cwt (120)
- tar: barrel (120)
- tea: lb (46)
- timber/dyewood: 100 ft (74)
- tobacco: lb (74)
- wheat: bushel (46)
- wine: pipe (74)

### Britain
- ashes (pot/pearl): cwt (75)
- coffee: cwt (75)
- cotton: lb (121)
- flour: barrel (121)
- indigo: lb (121)
- iron/metal: ton (46)
- leather/hides: lb (75)
- pitch: barrel (46), cwt (75)
- rice: cwt (121)
- rosin: cwt (75)
- spices: lb (75)
- staves: barrel (75)
- sugar: cwt (121)
- tar: barrel (121)
- tea: lb (46)
- timber/dyewood: ton (75)
- tobacco: lb (75)
- turpentine: cwt (75)
- wheat: bushel (46), bushel (70 lb) (75)

### Other ports
- beef: barrel (3)
- beer/cider: hogshead (1)
- bread: barrel (1)
- butter: lb (1)
- candles/oil: gallon (1), lb (2)
- chocolate/cocoa: cwt (1)
- coffee: lb (1)
- cordage/canvas: cwt (1)
- cotton: cwt (3)
- fish: barrel (3), cwt (1)
- flour: barrel (11)
- hemp: cwt (1)
- indigo: cwt (1), lb (1)
- iron/metal: cwt (2)
- lard: lb (1)
- molasses: gallon (1)
- pitch: barrel (1)
- pork: barrel (3)
- rice: cwt (2)
- rum: gallon (1), hogshead (1)
- soap: cwt (1), lb (2)
- staves: barrel (1)
- sugar: cwt (4), lb (1)
- tar: barrel (1)
- timber/dyewood: thousand (M) (2), ton (1)
- tobacco: cwt (2)
- wine: hogshead (1)

---

## Pension Basket Items — Availability Summary

| Pension Basket Item | Found in Our Data? | Region(s) | Unit(s) | Example Line (copied exactly) |
|---|---|---|---|---|
| **maize / Indian corn** | YES (as "corn (Indian)") | Mid-Atlantic, South | bushel | `month,Mid-Atlantic,Philadelphia,1795-01,Grain & Flour,corn (Indian),bushel,ok,0.4375,0.4167,0.4583,2,2,True,,False` |
| **peas** | YES (as "beans/peas") | Mid-Atlantic | bushel | `month,Mid-Atlantic,Philadelphia,1795-01,Grain & Flour,beans/peas,bushel,ok,0.8333,0.8333,0.8333,1,1,False,,False` |
| **beans** | YES (as "beans/peas") | Mid-Atlantic | bushel | Same as peas above |
| **beef** | YES | Mid-Atlantic, South, New England, Other ports | barrel (Mid-Atlantic, NE, Other), cwt (South) | `month,Mid-Atlantic,Philadelphia,1795-01,Meat,beef,barrel,ok,7.5,7.0,8.0,2,2,True,,False` |
| **pork** | YES | Mid-Atlantic, South, New England, Other ports | barrel (Mid-Atlantic, NE, Other), cwt (South) | `month,Mid-Atlantic,Philadelphia,1795-01,Meat,pork,barrel,ok,9.0,8.5,9.5,2,2,True,,False` |
| **butter** | YES | Mid-Atlantic, South, New England, Other ports | lb | `month,Mid-Atlantic,Philadelphia,1795-01,Dairy,butter,lb,ok,0.1667,0.1667,0.1667,1,1,False,,False` |
| **soap** | YES | Mid-Atlantic, South, Other ports | lb | `month,Mid-Atlantic,Philadelphia,1795-01,Groceries,soap,lb,ok,0.1042,0.1042,0.1042,1,1,False,,False` |
| **candles** | PARTIAL (as "candles/oil") | Mid-Atlantic, South, Other ports | gallon (Mid-Atlantic), lb (South) | `month,Mid-Atlantic,Philadelphia,1795-01,Groceries,candles/oil,gallon,ok,0.6667,0.6667,0.6667,1,1,False,,False` |
| **oil (lamp / train / whale)** | PARTIAL (as "candles/oil") | Mid-Atlantic, South, Other ports | gallon (Mid-Atlantic), lb (South) | Same as candles above (combined category) |
| **wood / firewood** | NOT FOUND | — | — | not found |
| **linen** | NOT FOUND | — | — | not found |

---

## Notes

1. **candles and oil are combined** in our data as "candles/oil" — we cannot distinguish lamp oil from candle tallow from whale oil.
2. **peas and beans are combined** as "beans/peas" in Mid-Atlantic only.
3. **maize appears as "corn (Indian)"** in Mid-Atlantic and South.
4. **wood/firewood and linen do not appear** in our price current receipts at all. These will need external sources for the pension basket.
5. The units in our receipts are wholesale units (barrel, bushel, cwt, gallon). Per DECISIONS.md, we need household units (lb + kg, quarts/pints + litres) with conversion factors in a separate sourced file.