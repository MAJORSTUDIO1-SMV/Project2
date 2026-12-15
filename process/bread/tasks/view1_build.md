# Task: build view 1 of the bread station ("The notice" + shelf)

Written 2026-11-24. I keep this file in `bread/tasks/view1_build.md`.
Follow `bread/AGENT.md`. Do ONLY the next unchecked step below, show me the evidence I ask for, then tick the box here and add one line to the Log in `bread/PROGRESS.md`. Then STOP and wait for me.

## Rules for this task
- Create NEW files only: `viz/bread_v1.html`, `viz/assets/bread_v1.css`, `viz/assets/bread_v1.js`. Do not edit any other file (not `explorer_v2.html`, not `style_v2.css`, not `receipt_v2.js`, not `viz/data/*`).
- NEVER touch `raw/` or `db/`. Never read `settings.json` or `.env`.
- The page never calculates prices or converts money. It only shows the fields in `viz/data/bread_v2.js`. The only arithmetic allowed is for drawing sizes (loaf width, bar height, number of coins).
- Never invent a number. If a field is empty, show the text I give below (e.g. "no dollar rate yet"), not 0 and not a guess.
- Printed text is shown exactly as printed (price, weight, flour, newspaper name).
- Plain HTML + CSS + vanilla JavaScript. No frameworks, no build step, no libraries. It must open with Live Server.
- All page text in English.
- Evidence means: the command you ran and its output, the line numbers you changed, or the console output. "Done" or "it works" is not evidence. If you could not test something, say so.
- Do not delete code you did not write in this task.

## What the page looks like (from my sketch)
Sea-blue background `#9daec2`. Fonts: Libre Caslon Text (titles, big numbers) and Courier Prime (everything else), loaded from Google Fonts the same way the main viz does it. Same receipt style as the main viz: white paper, a 6px top border in the region ink, dashed grey separators (`#9aa5b1`).

1. **Header**: small uppercase line "Revolution Prices · Bread station"; title "Same Coin, Smaller Loaf" (Caslon, ~44px); one sentence: *City officials printed the "assize of bread": how much a loaf had to weigh for a fixed coin. When flour got dearer, the coin stayed and the loaf shrank.*
2. **Navigation panel** (light translucent white box), four rows of round buttons ("chips"), each row with a small uppercase label on the left:
   - **Region**: New England · Mid-Atlantic · South (selected chip filled with the region ink, white text).
   - **City**: the cities of that region (New England: Portland, Newport · Mid-Atlantic: New York, Philadelphia · South: Charleston, Williamsburg, Alexandria, Richmond).
   - **Period**: Colonial 1770–1775 · War of Independence 1776–1783 · Confederation 1784–1789 · 1790s · 1800–1810. A period with no notices for that city is shown faded and disabled.
   - **Year**: one chip per notice in that city + period, in date order. Label = the year; if two notices share a year, label = "Mon YYYY" (e.g. "Aug 1779").
   - Picking a region selects its first city with data; picking a city selects its first period with data and the first notice in it.
   - Default on load: Mid-Atlantic → New York → War of Independence → the notice of Aug 1779.
   - Chips are real `<button>` elements, at least 44px high.
3. **Two columns below** (they stack on a narrow screen):
   - **Left: the receipt card** (max ~400px wide), top to bottom:
     1. "Assize of Bread" (Caslon, region ink) and the city name on the right; dashed line.
     2. "Date" and the notice date ("Aug 1779").
     3. "PRINTED PRICE" label + the printed price, big (Caslon ~40px, region ink).
     4. "WEIGHT OF THE LOAF" label + the printed weight (Caslon ~30px).
     5. A figure: the WHOLE loaf drawn to scale (caption "the whole loaf, to scale") next to a stack of the coins it cost (caption = printed price + "(n coins)" or "(n pence)").
     6. Dashed line. "Price per pound" + the dollar value with "≈" (e.g. "≈ $0.062 / lb"), and a small grey note saying how it was converted (from the data's status field). Then "One copper bought" / "One penny bought" / "One cent bought" + ounces (e.g. "2.3 oz of bread").
     7. Dashed line. "Flour: " + the flour price as printed, and a small grey line "Source of the flour price: …" (see wording below).
     8. Dashed line. Newspaper name; "Reprinted n times, Aug 1779 – Oct 1780" or "Printed once, Aug 1779".
     9. Link "See the original newspaper page ↗" (opens the Library of Congress PDF in a new tab).
   - **Right: the shelf**:
     - Heading "What one copper bought, War of Independence 1776–1783" (coin word changes with the notice's money unit).
     - Line: *Prices changed too, so each loaf shows what ONE copper bought (area to scale). Click a loaf to read its notice.*
     - A row of loaves, one per notice of the city + period, in date order, standing on a dark brown shelf line (`#6b4a2b`, 10px). Above each loaf: ounces per coin ("2.3 oz"). Under the shelf: the year label and "price → weight" (e.g. "14 Coppers → 2lb."). Under that: a vertical bar for the flour price of that notice, with its number on top ("70s"); no bar and "–" if the notice has no flour price.
     - The selected loaf is a bit lighter and its labels are in the region ink; the others are dimmer. Clicking a loaf selects that notice (same as the Year chip).
     - Under the shelf: "Bars: price of flour in the notice, shillings per cwt, New York money. Flour up, loaf down." (the unit text depends on the city; take it from the data if there is a field for it, otherwise ask me).
     - Footnote (small): *≈ provisional. Price per pound in dollars uses the legal rates of the main visualization. Bread prices are the official ones printed in the newspaper, not what every baker charged.* If any notice of the selected city uses coppers, add: *New York coppers at 112 per dollar (no primary source yet).*
     - If the row is wider than the column, it scrolls sideways inside its box.

### Drawing rules (the only arithmetic allowed)
- **Loaf shape**: one SVG path, same for all loaves, viewBox `0 0 120 70`: crust `M6 62 C4 30 30 6 60 6 C92 6 116 30 114 62 Z` (fill `#d9a35c`, stroke `#5a3a1c`, width 3) and three slashes `M36 28 L48 18 M56 26 L68 16 M76 28 L88 18`. Height = width × 0.58.
- **Area to scale** means width ∝ √(ounces), not ounces.
- **Receipt loaf** (whole loaf): width = 40 + 190 × √(oz / maxOz), where maxOz = the largest loaf weight in ounces in the WHOLE dataset (computed once on load).
- **Shelf loaf** (one coin): width = 30 + 170 × √(ozPerCoin / maxOzPerCoinOfCity), where the max is over ALL notices of the selected city (not only the period), so loaves keep the same scale when you change period. Loaves of different cities are not compared on the same scale, because the coins are different.
- **Coin stack**: one flat gold ellipse per coin (34×7px, fill `#c8a24a`, border `#7a5a1c`), stacked bottom to top. Whole coins = integer part of the numeric price; if there is a fraction (e.g. 7 1/2 cents) add one half-width coin on top. If more than 40 coins, draw 40 and add "+n" next to the stack.
- **Flour bars**: height = 8 + 64 × flour / maxFlour, where maxFlour = largest flour number in the city + period shown. 26px wide, region ink.

### Wording for the flour source field
- printed → "printed in this notice"
- same_notice_reprint → "from another printing of the same notice"
- same_notice_neighbor → "from a nearby printing of the same notice"
- range_from_1803_rule → "estimated from the 1803 Alexandria rule (not printed)"
- empty / not printed → "the notice does not print the flour price"
- any other value → show the value as it is and tell me in your evidence.

### Accessibility
- The receipt is an `<article>` with `aria-label`; the shelf is a `<section>`.
- Each shelf loaf is a `<button>` with `aria-label` like "Aug 1779: one copper bought 2.3 ounces of bread".
- The loaf + coins figure has an `aria-label` describing it; decorative SVGs get `aria-hidden="true"`.
- Text contrast at least 4.5:1 (grey notes no lighter than `#4a5866` on white).

## Field mapping (decided 2026-11-24, after step 1) — this section wins over anything above
Data: global `BREAD_DATA`, an object `{ city: [notices] }`, loaded from `data/bread_v2.js`.

| On the page | Field | If empty |
|---|---|---|
| Year chip / Date / ordering | `date` ("Mon YYYY") | — |
| Printed price (big) | `price_as_printed` | — |
| Weight of the loaf | `weight_as_printed` | — |
| Bread (new small line under the weight) | `bread_type` ("Bread: white") | leave the line out |
| Loaf size (receipt) | `weight_oz` | no loaf, text "weight not readable" |
| Coin stack | `price_number`, coin word from `price_unit` (copper / penny / cent) | no stack |
| Price per pound | `usd_per_lb`, 3 decimals | "no dollar rate yet" |
| Note under it | from `usd_status`, table below | — |
| Flour line | `flour_price_as_printed` | see flour rules |
| Flour source line | `flour_source`, wording below | "the notice does not print the flour price" |
| Flour note | `flour_note` (small grey, only if present) | leave out |
| Newspaper | `newspaper_title` | — |
| Reprints | `n_appearances`, `date`, `last_date` | "Printed once" if n_appearances ≤ 1 |
| Link | `pdf_url` | no link, text "no page link" |
| Hidden, for checking | `obs_id` in a `data-obs` attribute on the receipt | — |

**One coin bought** = `weight_oz / price_number`, 1 decimal. This division is the ONE computed value allowed besides drawing sizes. Show it only when both fields are numbers. Do not use `local_price_per_lb` on the page.

**"≈" and the note under Price per pound** (by `usd_status`):
- `exact` → no ≈; note "printed in this money, no conversion"
- `exact_unit_inferred` → no ≈; note "printed amount; the unit is inferred"
- `legal_rate` → ≈; note "provisional: legal rate of the main visualization"
- `provisional_copper` → ≈; note "provisional: coppers at 112 per dollar (no primary source yet)"
- `copper_outside_ny_not_converted` → "no dollar rate yet"; note "coppers outside New York: no rate"
- `wartime_paper_not_converted` → "no dollar rate yet"; note "wartime paper money: not converted"
- any other value → show the value and tell me.

**Coins differ inside a city** (New York: coppers until 1787, then pence; Alexandria: pence and cents). So the shelf is grouped by `price_unit`:
- Inside the selected city + period, one shelf row per unit, each with its own heading ("What one copper bought…", "What one penny bought…"). If there is only one unit, only one row (as in the sketch).
- Shelf loaf scale = largest oz-per-coin over ALL notices of that city AND that unit (all periods). This replaces the per-city rule above.
- The footnote line about coppers appears only if a copper notice is on screen.

**Flour**
- Extra wording for `flour_source`: `price_current_wholesale` → "from the newspaper's price current (wholesale), not from this notice". `null` → "the notice does not print the flour price".
- `range_from_1803_rule`: if `flour_low_usd_per_barrel` and `flour_high_usd_per_barrel` exist, flour line = "about $low–$high per barrel" (these are estimates, never printed), plus the source wording.
- Goal: show as much flour information as we have, always saying where it comes from. Never convert units on the page.
- Each notice can have up to two kinds of flour value:
  - **printed number**: `flour_number` in `flour_unit` + `flour_money` (e.g. 70, "shillings per cwt", "New York currency");
  - **estimated range**: `flour_low_usd_per_barrel` – `flour_high_usd_per_barrel` (dollars per barrel, from the 1803 Alexandria rule, never printed).
- **One unit per shelf row.** For each shelf row, count how many of its notices have a value in each unit (each `flour_unit` + `flour_money` pair, plus "dollars per barrel, estimated" for the ranges). Use the unit that covers the MOST notices; if tied, prefer a printed unit over the estimate. Tell me, for each city + period + coin row, which unit was chosen and how many notices it covers.
- **Printed bars**: solid bar in the region ink, height = 8 + 64 × value / maxValue (max over that row), number on top.
- **Estimated range bars**: an OUTLINE bar (2px border in the region ink, no fill, dashed border) from the low value to the high value on the same scale (bottom = low, top = high; max = highest `high` in the row), label on top "$low–$high" and under it "est." in small text.
- **Likely edge mark (decided 2026-11-24, may change later).** For a notice with an estimated range, look at the PREVIOUS notice of the same city with the same `price_unit` and the same `weight_oz`, that also has a range. If the two ranges touch (one step of the 1803 table):
  - previous `flour_high_usd_per_barrel` == this `flour_low_usd_per_barrel` (the loaf got dearer) → likely edge = this LOW value;
  - previous `flour_low_usd_per_barrel` == this `flour_high_usd_per_barrel` (the loaf got cheaper) → likely edge = this HIGH value;
  - otherwise (same range, ranges that do not touch, no previous notice) → no mark.
  Draw the mark as a short solid horizontal line (14px wider than the bar, 3px, region ink) at that value on the outline bar. On the receipt add a small grey line: "Likely near $X: the loaf price had just gone up" (or "…gone down"). This is our inference, not printed: never show it as the flour price. Report in step 5 how many notices get a mark, with 3 examples (obs_id, previous range, this range, edge).
- Notices whose flour is only in the other unit: no bar; under the loaf show the value as text in small grey (e.g. "70s / cwt"), so nothing is hidden.
- Notices with no flour at all: "–".
- Line under the shelf: "Bars: price of flour, [chosen unit]." If the row has estimated bars, add: "Outlined bars are estimates from the Alexandria rule of 1 Nov 1803, not printed in the notice."
- On the receipt, the flour line shows everything the notice has: the printed text (`flour_price_as_printed`) if present, AND/OR "Estimated: about $low–$high per barrel (1803 rule)" if the range exists, then the source wording and `flour_note`.

**Region inks**: step 1 found only `--ink-2: #33404f`, which is not a region ink. I think the inks are in the FIRST version of the viz. At the start of step 2, search (read only) every file in `viz/` and `viz/assets/` whose name has no version number or ends in `_v1` (e.g. `viz/explorer.html`, `viz/assets/style.css`, `viz/assets/receipt.js`, `*_v1.*`), plus `receipt_v2.js`, `style_v2.css`, `explorer_v2.html` and the backup folder `viz_base_2026-11-10`, for every hex colour near the words "New England", "Mid-Atlantic", "South" (or ink, region). Show me the file, line number and line. If no region inks exist, use the sketch inks: New England `#3f5f8a`, Mid-Atlantic `#2d6a4f`, South `#8a4b2a`, and say so.

## Fixes after step 2 (2026-11-24) — do these at the start of step 3
- **Region inks** (found in `viz/assets/style_v2.css` lines 21–25): New England `#6b4768`, Mid-Atlantic `#60867b`, South `#c18f38`. Use these, not the sketch inks.
- **Default notice is wrong.** On load it must be New York → War of Independence → the notice dated 1779-08-09 (Aug 1779), not Jan 1776. If no notice has that date, tell me which dates exist in 1779 and STOP.
- **Bread types differ inside a city** (New York: white / wheaten / wheat / superfine; Charleston: wheaten / household / white; Portland: biscuit / white). Different breads must never share a shelf row. So a shelf row = city + period + `price_unit` + `bread_type`; its heading names both, e.g. "What one copper bought — white bread". Scales (loaf and flour) are per city + `price_unit` + `bread_type`. First report a table: city, period, price_unit, bread_type, number of notices. Do not change the data.
- **Evidence must come from the page in the browser** (Live Server, then the browser console or the text copied from the page), not only a Node simulation. If you can only run Node, say so clearly.

- **New title and intro (decided by me 2026-11-24, replaces the header text above).** Title: "Weighed by Law" (Caslon, ~44px). Subtitle under it (Courier Prime, ~18px): "The assize of bread, 1773–1810". Small uppercase line above the title stays: "Revolution Prices · Bread station". Intro sentence: *City officials printed the "assize of bread": the weight or the price a loaf had to have, set from the price of flour. When flour got dearer, the loaf shrank or its price went up.* Also change the `<title>` of the page to "Weighed by Law — The assize of bread, 1773–1810". "Same Coin, Smaller Loaf" is no longer used on this page.

## Fixes after step 3 (2026-11-24) — do this at the start of step 4
- **Weights from Philadelphia tables read badly** ("0 8 3/4 (lb oz)"). These come from my transcription of the assize TABLES, which have a column for pounds and a column for ounces. First show me every distinct `weight_as_printed` value of Philadelphia (and of any other city with the same table form), with counts. Then display them like this, on the receipt and on the shelf:
  - pounds = 0 → "8 3/4 oz."
  - pounds > 0 → "1 lb. 2 1/4 oz." (and "1 lb." if ounces = 0)
  - under the weight, a small grey line: "from the table: lb 0, oz 8 3/4" (the original numbers exactly as in the data).
  Keep the fractions as printed (3/4, not 0.75). Do not change `viz/data/bread_v2.js`; this is only how the page shows it. Weights already written as text (e.g. "2lb.", "Two Pounds Five Ounces") stay exactly as printed.
  Evidence: the weight line of Philadelphia Dec 1773 and Jun 1776 as shown on the page.

## Fixes after step 4 (2026-11-24) — do these at the start of step 5, before the shelf
- **"Fixes after step 3" was skipped.** Do it now (Philadelphia table weights shown as "8 3/4 oz." + grey "from the table: …" line). Show the evidence it asks for.
- **maxOz is typed by hand** (`const MAX_OZ = 128`). Compute it once on load from `BREAD_DATA` (largest `weight_oz` of all notices) and console.log it. If data changes, the page must follow.
- **Figure accessibility**: the loaf + coins block gets `role="img"` and an `aria-label` like "The whole loaf of 2lb. drawn to scale, next to 14 coppers". The SVGs inside keep `aria-hidden="true"` and lose `role="img"` (they cannot be both).
- **"+n" for more than 40 coins** goes NEXT to the stack (to its right), not on top of the coins.
- **Bread-type table from step 3** (city, period, price_unit, bread_type, number of notices): show it again in the evidence of step 5, because the shelf rows depend on it.

- **From my look at the page (screenshot 2026-11-24 15:00):**
  - **Coin stack: use the drawing I wrote and tested, `bread/tasks/coin_stack.js`** (function `coinStackSvg(n)`, copper colours, coins with edge and reeding, slight sideways offsets, a half coin drawn as a coin cut in half). Copy the function into `viz/assets/bread_v1.js` EXACTLY as it is (drop only the last `module.exports` line) and use it inside `createCoinStackSvg` in place of the current ellipse loop. Do not redraw or "improve" it. Keep the label under the stack. The old rule "34×7px ellipses" no longer applies. If more than 40 coins, it draws 40; the "+n" goes to the right of the stack.
  - Coin label: just "14 coins" (or "4½ coins"), not "14 Coppers (14 coppers)". The printed price is already shown big above.
  - Layout: the receipt sits at the LEFT of its column, and the shelf starts right next to it (gap ~28px), as in my sketch. No big empty space between them.

## Fixes after step 5 (2026-11-25) — do these at the start of step 6, before the empty cases
I read `viz/assets/bread_v1.js`. Fix only these, with line numbers in the evidence:
1. **"none" can win the flour unit** (around line 716–745). Notices with no flour are counted as a unit called 'none', so a row where most notices have no flour gets NO bars, even for the notices that do have a printed price. Do not count 'none' at all; the chosen unit is the most common among notices that HAVE a flour value. If nobody has one, no bars.
2. **A notice with both a printed number and an estimated range is counted only as estimated.** Count it under its printed unit too (printed and estimate are two separate values; the notice can feed either).
3. **The flour legend uses the first notice of the whole selection** (`getFlourUnitLabel(state.notices[0])`, around line 794). Each shelf row must have its OWN legend line under its bars, built from that row's chosen unit: "Bars: price of flour, shillings per cwt, New York currency." If the row's unit is the estimate, say "dollars per barrel, estimated".
4. **The "likely edge mark" was not built** (no code for it). Build it exactly as written in the Field mapping section ("Likely edge mark"). Evidence: how many notices get a mark, and 3 examples (obs_id, previous range, this range, edge).
5. **Rows with `bread_type` null** get a heading with no bread name, so they look like the same bread as the row above. Heading for those: "What one copper bought, War of Independence 1776–1783 — bread type not printed".
6. **Flour bars need their own label** (I asked "what are the green bars?"). At the left of each bar row add a small label "Flour price", and put the unit on each number: "80s / cwt" (for shillings per cwt), "$6–$7 / bbl est." (for estimates). Keep the legend line under the row.

## The bread page is shown inside the story page (2026-11-25) — keep this working
`viz/story_v1.html` (the final page, also `viz/_deploy/index.html`) shows `bread_v1.html` inside an iframe and adds `viz/assets/bread_story.css` on top (Jost + DM Mono fonts, hides `.bread-header`, compacts the nav, resizes the receipt). That file belongs to the main-viz work: do NOT edit `bread_story.css`, `story_v1.html` or anything in `viz/_deploy/`.
- Do NOT rename or remove existing CSS class names in `bread_v1.html` / `bread_v1.css` / `bread_v1.js` (e.g. `.bread-header`, `.bread-main`, `.bread-nav`, `.bread-chip`, `.bread-content`, `.bread-receipt`, `.bread-receipt__price`, `.bread-receipt__weight`, `.bread-receipt__label` …). New elements may get new classes.
- The page must not depend on its own height: the story page measures it to size the iframe.

## Style is PROVISIONAL (decided by me 2026-11-25)
The whole site is moving to an editorial newspaper design (other chat). The current look of the bread page (sea blue, chips, white receipt, copper coins, fonts, sizes) will be redone later. From now on:
- Work ONLY on logic and data: what is shown, numbers, grouping, flour rules, empty cases, evidence.
- Do NOT spend effort on colours, fonts, spacing or new decoration. Do not restyle anything unless a step says so.
- Keep drawing code (loaf, coins, bars) in separate functions so it can be swapped for my Procreate drawings later.

## Fixes after step 6 (2026-11-26) — do these at the start of step 7
1. **Flour legend drops the money word** (`bread_v1.js` ~line 880–884): it says "Bars: price of flour, cwt, New York currency." It must say the full unit: "Bars: price of flour, shillings per cwt, New York currency." Use `flour_unit` as it is; do not shorten it in the legend (the short form "70s / cwt" stays on the bar numbers).
2. **Test scripts are loose in `bread/`** (debug_alex.js, find_empty.js, test_alex.js, test_default.js, test_empty_cases.js, test_empty_cases2.js, test_flour_labels.js, test_flour_labels2.js, test_simple.js, test_simple2.js). Move them (mv, do not delete) into `bread/tests/view1/` and from now on put any new test script there. Show `ls bread/tests/view1/`.

## Steps

- [x] **Step 1 — read only, no files created.** (done 2026-11-24) Open `viz/data/bread_v2.js` and tell me:
  (a) the name of the global variable it defines and its shape (array? object by city?);
  (b) the full list of field names, with one complete example record from New York 1779 and one from Alexandria;
  (c) number of notices per city (should total 336);
  (d) the distinct values of the money unit field, of the dollar-status field and of the flour-source field;
  (e) how many notices have an empty dollar value and an empty flour number, per city;
  (f) whether there is a field for "reprinted n times" and for the last reprint date, and a field for the flour unit;
  (g) from `viz/assets/style_v2.css` and `viz/assets/receipt_v2.js` (read only): the exact hex ink of each region, and the lines where the fonts are loaded.
  Show the commands or code you used. Then STOP. I will tell you how each field maps to the receipt.
- [x] **Step 2 — skeleton.** First do the region-ink search (see Field mapping) and report, per city: the distinct `price_unit` values with their counts, the distinct `bread_type` values, and the distinct `flour_unit` + `flour_money` pairs with counts, and how many notices have the estimated range (`flour_low_usd_per_barrel`). Then create the three new files. `bread_v1.html` loads the fonts, `bread_v1.css`, `data/bread_v2.js` and `assets/bread_v1.js`. Draw the header and the navigation panel only, working (chips change the selection). Evidence: console.log of the total number of notices loaded (336) and of the selection after each click in this sequence: load → South → Alexandria → 1800–1810.
- [x] **Step 3 — receipt card, text only** (items 1–4 and 6–9, no figure yet). Evidence: the text of the card for New York Aug 1779 and Philadelphia Jun 1776, copied from the page.
- [x] **Step 4 — the figure on the receipt** (whole loaf + coin stack). Evidence: the computed loaf width and coin count for New York Aug 1779, Philadelphia Jun 1776 and one Alexandria notice with a fraction in the price; and the value of maxOz.
- [x] **Step 5 — the shelf** with flour bars, clicks and side scroll. Evidence: for New York, War period, the list of loaves with label, oz per coin, loaf width and bar height.
- [x] **Step 6 — empty cases.** Check and show me what the page shows for: a notice with no dollar value ("Price per pound: no dollar rate yet"), a notice with no flour price, a city with notices in only one period, and a narrow window (~400px). Fix only what is broken and tell me what.
- [x] **Step 7 — check against my sketch.** Fill this table from the page (do not compute it, read it from the screen):

  | Notice | Printed price | Weight | oz per coin | $/lb | Flour |
  |---|---|---|---|---|---|
  | New York Aug 1779 | | | | | |
  | New York Feb 1779 | | | | | |
  | Philadelphia Dec 1773 | | | | | |
  | Philadelphia Jun 1776 | | | | | |

  Values in my sketch (from an earlier extract), to compare: NY Aug 1779 = 14 Coppers, 2lb., 2.3 oz, ≈ $0.062, 3l. 10s. per Cent. · NY Feb 1779 = Twenty-One Coppers, 2lb., 1.5 oz, ≈ $0.094, 80s. per Cent. · Phila Dec 1773 = 1d., 6 1/2 oz., 6.5 oz, ≈ $0.027, Twenty-two Shillings and Three pence per Ct. · Phila Jun 1776 = 1d., 8 3/4 oz., 8.8 oz, ≈ $0.020, Fourteen Shillings and Six-pence per Ct.
  Report every difference. Do NOT change the data to make them match.
- [x] **Step 8 — open the page from a URL (logic only).** `bread_v1.html` must accept the selection from the address, so the newspaper page can tell it what to show without the chip bar. Parameters: `region` (new-england / mid-atlantic / south), `city` (exact city name as in BREAD_DATA), `period` (colonial / war / conf / 1790s / 1800s), `notice` (an obs_id), and `nav=0` to hide the chip bar. Missing or wrong values fall back to the default (New York, War, Aug 1779) and write a console warning. Clicking inside the page still works and updates the address (history.replaceState). Evidence, from the browser if possible: what the page shows for (a) `bread_v1.html?city=Philadelphia&period=war`, (b) `?region=south&city=Alexandria&period=1800s&nav=0`, (c) `?notice=OBS7_00764`, (d) `?city=Boston` (bad value → default + warning).
- [x] **Step 9 — small fix after step 8.** In `validateAndApplyUrlParams` (`viz/assets/bread_v1.js` ~line 1065): when `city` is given WITHOUT `region`, take the region from the city (`CITY_REGION[city]`) instead of the default Mid-Atlantic. Today `?city=Alexandria` or `?city=Richmond&period=1800s` is rejected as "invalid city for region mid-atlantic". Do not change anything else. Evidence from the browser: what loads for `?city=Alexandria`, `?city=Richmond&period=1800s`, `?city=Portland`, and that `?city=Boston` still falls back with a warning. This is the LAST step of this task: after it, STOP and do not start any other plan or step.
