# PLAN — The Daily Cost of Revolution

How the plan grew, from a one-line idea to the final specification. Each stage was written in markdown files that the assistants read ([`CLAUDE.md`](CLAUDE.md), `AGENT.md`, `PROGRESS.md`, `DECISIONS.md`, `tasks/*.md`). All of them are in this repository: `CLAUDE.md` at the root and the rest in [`process/`](process/) (table below; full list in [`process/README.md`](process/README.md)); the dates and reasons are in [`docs/process_log.md`](docs/process_log.md). Models: Claude Opus (Claude app, chat) and Claude Code v2.1.334 with nvidia/nemotron-3-ultra-550b-a55b:free (terminal) — see [`README.md`](README.md).


### Where the markdown files are

| Part | Rules | Steps and log | Decisions | Tasks |
|---|---|---|---|---|
| Data extraction | [`CLAUDE.md`](CLAUDE.md) | — | — | — |
| Visualization | [`price-viz.md`](process/claude_agents/price-viz.md), [`STYLE.md`](process/viz/STYLE.md) | [`PROGRESS.md`](process/viz/PROGRESS.md) | [`DECISIONS.md`](process/viz/DECISIONS.md) | [`viz/tasks/`](process/viz/tasks/) |
| Assize of bread | [`AGENT.md`](process/bread/AGENT.md) | [`PROGRESS.md`](process/bread/PROGRESS.md) | [`DECISIONS.md`](process/bread/DECISIONS.md) | [`bread/tasks/`](process/bread/tasks/) |
| Pensions | [`AGENT.md`](process/pensions/AGENT.md) | [`PROGRESS.md`](process/pensions/PROGRESS.md) | [`DECISIONS.md`](process/pensions/DECISIONS.md) | [`pensions/tasks/`](process/pensions/tasks/) |
| Between chat sessions | — | [`chat_handoffs/`](process/chat_handoffs/) | — | — |

In my project folder these files sat in `bread/`, `pensions/`, `viz/`; in the repository they are under `process/`, so a path like `bread/AGENT.md` below means [`process/bread/AGENT.md`](process/bread/AGENT.md).

---

## Stage 0 — The question (Oct 31)
> How did the cost of everyday goods change between the Revolution and the early Republic? Use the price lists printed in the newspapers.

## Stage 1 — Build the data first (Oct 31 – Nov 4) · [`CLAUDE.md`](CLAUDE.md)
> Download the Revolution Crossroads price-currents pages. Split filenames into newspaper, date and edition. Classify pages. Extract prices into two tables: **goods_prices** and **financial_quotes**. Keep the text exactly as printed; never invent a number, unit or currency; flag instead of guessing.

What changed on the way: dollars vs. pounds/shillings detection fixed three times (v2→v4); a printed-price rule was added; tables are too varied for one parser → answer keys checked against the page images (`tests/gold_v2.json`) and a review queue.

## Stage 2 — A receipts explorer (Nov 7) · [`viz/DECISIONS.md`](process/viz/DECISIONS.md) v4
> One receipt per **region + city + month**; median price per product; zoom Periods → Years → Months; four regional baskets (New England, Mid-Atlantic, South, Britain); everything in US dollars, converted prices marked ≈; missing products blurred, never invented; click a product → its price over time; a hand-traced map as region selector.

Decided with reasons: median, not mean (misread numbers: Philadelphia iron Nov 1800, mean $10.10 vs median $0.13); reprinted lists counted once; one unit per product and region.

## Stage 3 — Stations (Nov 18 – Nov 30) · [`bread/AGENT.md`](process/bread/AGENT.md), [`pensions/AGENT.md`](process/pensions/AGENT.md), [`PROGRESS.md`](process/bread/PROGRESS.md)
> Add three stations next to the receipts: **the assize of bread**, **build your own market**, **the pension files**. Work in phases: (1) does the data exist? read only; (2) build the data; (3) draw. Do ONLY the next unchecked step, show evidence, then tick the box.

- Bread: search the whole newspaper corpus (DuckDB on 77,793 pages) → 336 notices, 8 cities, sample checked against the images.
- Pensions: one pilot parquet file of the NARA dataset → 40 invalid entries; the pension compared with the Allen et al. (2011) family basket.
- Other ports removed with the professor (Nov 21): too little data.

## Stage 4 — After the critique: a newspaper (Dec 1 – Dec 3)
Feedback from two professors (Dec 1): the receipt was confusing; keep the newspaper look but make everything bigger; bread as the motivating story; less text, more images.
> Keep ONE dense front page like a real paper. Each section has a blue clickable title; clicking opens it large over the page (zoom). Fill empty space with real period notices (faded). Column rules, justified text, small-caps headlines. Clickable = one colour (blue ink #1f4a7a). "≈ in today's dollars" for the curious (CPI).

Tried and rejected: separate big pages (looked like slides, v10–v11). Kept: the dense page + zoom (v6–v9).

## Stage 5 — Follow my drawing (Dec 5 – Dec 8)
> Layout from my sketch: masthead + section menu → How to explore | Your edition (map + period list) → I Money → II Prices Current → III Bread → IV Pension; news on the left, notices on the right. Pension = three soldiers by rank with my drawings, wound marks, fraction, $ per year, family baskets a year.

Then a welcome card and a guided tour (tour slip on the right, demo edition Mid-Atlantic 1790s). Shown in class Dec 8 (v40).

## Stage 6 — Final specification (Dec 8 – Dec 14) · edition_v41 → edition_v43k

**Page.** A 1,500 px newspaper sheet scaled to the window (so it keeps its layout on any screen and on a projector; old small-screen rules switched off). Paper #f4edda, ink #241c14, red #8e1d13 for emphasis, blue ink #1f4a7a only for what can be clicked. Fonts: IM Fell Double Pica / IM Fell English (display), IM Fell English SC (labels), EB Garamond (text). Engravings drawn by me; no stock images. Vertical column rules run straight from the top band to the bottom; the section menu dividers continue them.

**Edition.** A sticky bar with the title, the four section links and two selects (region, period). Periods without data for a region are disabled, never filled.

**I · The Money.** Dollars only: each coin or bill, its value in dollars then and ≈ today (CPI). War period: *Not worth a Continental* — one short explainer, no unverified figures.

**II · Prices Current.** Receipt of median household prices; strike out goods you would not buy; *Your Market* = how many goods rose or fell and the median % change against the previous period, recalculated in the page from the script's values. *Compare goods* chart in **dollars per pound** (an index version, first period = 100, was built and compared — mockup A/B/C — and then reverted: dollars are clearer for the audience); it switches to an index only when the two goods have different units.

**III · The Assize of Bread.** Text: "The law set the price and weight of bread according to the price of flour, and bakers were bound to follow it." Left box: price fixed by law *in this notice*; right box: flour price with ▸ compare. A balance compares two notices ("One cent bought 17% less bread"); below it, a row of loaves (size = bread one cent bought), pale ones estimated from flour.

**IV · The Pension.** Horn $20, Kesselbach $30, Starr $80 a year against the family basket (Mid-Atlantic 1790s ≈ $28.40): baskets a year, before and after.

**Tour.** Welcome card → tour. The page is dimmed around the part being explained (still readable), the slip sits on the dim side and never covers it, and it grows on small screens. Steps: the page → region and period (one step) → coins → Continental (switches to War and back) → receipt + Your Market + chart (one step) → bread with the loaf row → pension.

---

## Visual style: how it changed and why

**1 · Receipts explorer, "Revolution Prices" (Nov 7 – Nov 24).** Sea-blue page (#9daec2), a map I traced by hand in Procreate (regions filled in their own ink: New England plum, Mid-Atlantic green, South ochre, Britain rose), white "receipts" for each region and period, serif titles and a typewriter font (Courier Prime) for the prices, green/red arrows for change, buttons for Period / Year / Month / Other ports. References: Byrne's *Euclid* and American Panorama; rules: no sepia, no paper texture, no handwriting fonts. Hand-drawn rough.js lines were tried and removed (they misaligned when fonts loaded); "Other ports" removed with the professor (too little data).

![Receipts explorer, Mid-Atlantic, Confederation](process/style_screenshots/01_explorer_midatlantic_period.png)
![Receipts explorer, Boston, July 1795 (month view)](process/style_screenshots/02_explorer_boston_month.png)
![Receipts explorer, Britain 1790s and "Other ports"](process/style_screenshots/03_explorer_britain_other_ports.png)

*Why it changed:* the receipt was a good unit (one price list per place and time) but the page read as a database tool. The prices came from newspapers, so the idea grew to present them as a newspaper of the period (edition sketch, late November).

**2 · First editions (Dec 1).** The edition sketch connected to the data (edition_v1–v6): sections like a paper, still with the receipt inside.

**3 · After the critique (Dec 1–2).** The professors found the receipt confusing and asked for the newspaper look, bigger, with bread as the motivating story and less text. Separate big pages were tried (v10–v11) and rejected: they looked like slides. Chosen: one dense front page like a real paper, with zoom on each section.

**4 · Final style (Dec 3 – Dec 13).** Paper and printer's ink (#f4edda / #241c14), IM Fell and EB Garamond, column rules and small-caps headlines, my own engravings (no stock images), real notices from the same newspapers in the side columns, red only for emphasis, **blue ink only for what can be clicked**. The receipt survived inside *Prices Current*.

![Final: front page, The Money and Prices Current (Mid-Atlantic, War of Independence)](process/style_screenshots/04_final_front_money_prices_war.png)
![Final: The Assize of Bread (Mid-Atlantic, 1790s)](process/style_screenshots/05_final_bread_1790s.png)
![Final: The Pension (Mid-Atlantic, 1790s)](process/style_screenshots/06_final_pension_1790s.png)

Live result: https://majorstudio1-smv.github.io/Project2/edition/

## How each version was made
1. I describe the change (often with a sketch or a screenshot).
2. Chat (Claude Opus) proposes; for big changes a static mockup first; I choose.
3. The change is written as a task in markdown (one or two changes per task) and built in **new files only** (older versions never edited).
4. Tested in headless Chrome (console + screenshots at several screen sizes), then checked by me in the browser.
5. The decision and its reason go to `DECISIONS.md` / the chat hand-off; the next task starts from there.
