# The Daily Cost of Revolution

**Money, inflation, shrinkflation and purchasing power in American newspapers, 1770–1810**
Major Studio 1, Project 2 (PGDV 5200) · Sara Maria Vergara

**Live page:** https://majorstudio1-smv.github.io/Project2/edition/

## Abstract

**Goals.** *The Daily Cost of Revolution* asks what money was worth to an ordinary family in the young United States, from the Revolutionary War to 1810. It follows four ideas through four sections of a period newspaper: the money people carried, inflation in market prices, shrinkflation in the legal loaf of bread, and the purchasing power of a disabled veteran's pension.

**Methodology.** The page is built from historical sources in the Smithsonian's *Revolution Crossroads* datasets: Chronicling America newspapers (about 78,000 pages) and NARA Revolutionary War pension files. From the newspapers I extracted 3,089 dated price lines from price-current lists, counting reprints once, and 336 *Assize of Bread* notices from 8 cities. From the pension files I hand-coded 40 invalid-soldier entries. Prices printed in shillings were converted at each state's legal rate for the dollar and marked ≈. Prices were grouped by region (New England, Mid-Atlantic, South, with Britain for comparison) and by period, then compared with a minimum family basket (Allen, Murphy & Schneider 2011). Every figure on the page traces back to a printed source; nothing is invented, and estimates are labelled. Code and data are in `docs/edition/`.

**Results.** An interactive newspaper edition: the reader picks a region and a period, and every price, coin and notice changes with that choice. A guided tour explains each section.
- **The Money:** the collapse of Continental currency (*Not worth a Continental*).
- **Prices Current:** a receipt of median prices, with the % change from one period to the next.
- **The Assize of Bread:** because the price of a loaf was fixed by law, the loaf's weight shrank and grew with the price of flour.
- **The Pension:** a fixed pension bought less over time. One veteran's $30 a year covered a full basket in the 1790s but only about ten months of it in 1800–1810.

## Screenshots

**1 · The full edition, war period**, and **5 · the same page in the 1790s**: choosing a region and a period redraws the whole page.

<p>
<img src="screenshots/01_full_page_war.png" width="400" alt="Full edition page, war period">
<img src="screenshots/05_full_page_1790s.png" width="400" alt="Full edition page, 1790s">
</p>

**2 · The Money and Prices Current**: coins and bills with their dollar value, the receipt of median prices, and the % change.

<img src="screenshots/02_money_and_prices_current.png" width="800" alt="The Money and Prices Current">

**3 · The Assize of Bread**: a balance compares two bread notices; a row of loaves shows how much bread one cent bought.

<img src="screenshots/03_assize_of_bread.png" width="800" alt="The Assize of Bread">

**4 · The Pension**: three disabled veterans' yearly pensions measured against a minimum family basket.

<img src="screenshots/04_pension.png" width="800" alt="The Pension">


These are notes for whoever opens this repository: what the project is, where everything is, how I used AI, and where to see the process. The earlier version of this README (my notes from the first weeks, when I was still fighting with the tables) is kept in the history of this file and summarised in `docs/process_log.md`.

---

## What it is

A newspaper-style edition about the cost of living for an ordinary family between 1770 and 1810. You choose a region and a period, and every price, coin and notice on the page changes with your choice. A guided tour (welcome card → *Take the tour*) walks through the four stories:

| Section | Idea | What it shows |
|---|---|---|
| I · The Money | money | The coins and bills people carried and what each was worth in dollars then and today (CPI). In the war period: *Not worth a Continental*. |
| II · Prices Current | inflation | A receipt of median household prices per region and period; *Your Market* (% change against the period before, recalculated when you strike goods out); one or two goods period by period. |
| III · The Assize of Bread | shrinkflation | The law set the price and weight of bread by the price of flour. A balance compares two notices; a row of loaves shows the bread one cent bought, notice after notice. |
| IV · The Pension | purchasing power | Three disabled veterans: their yearly pension against a minimum family basket (Allen et al. 2011) — *same pension, smaller basket*. |

Side columns: news of each period, and real notices from the same newspapers.

## Data

- **Newspapers:** Chronicling America (Library of Congress), 1770–1810, through the Smithsonian's *Revolution Crossroads* datasets on Hugging Face (about 78,000 pages).
  - **Price currents:** about 13,800 price lines extracted; 6,705 complete; 3,132 after keeping only the first printing of reprinted lists; 3,089 with a usable dollar value (used on the page).
  - **Assize of bread:** 336 notices from 8 cities (Alexandria 136, Philadelphia 96, New York 60, Richmond 24, Charleston 14, Newport 3, Portland 2, Williamsburg 1).
- **Pension files:** NARA Revolutionary War pension files (Revolution Crossroads, ~2.2 million OCR pages). 40 invalid-soldier entries coded by hand (rank, wound, fraction of a full pension). The dollar amounts are **computed** with the legal rule (enlisted full pension $5/month; officers half pay of rank), not written in the entries. Texts are OCR, still being checked against the images.
- **Money:** prices printed in shillings converted at each state's legal rate for the Spanish dollar (NY 8s; PA/NJ/DE/MD 7s 6d; MA/ME/VA 6s); sterling at par 4s 6d to 1793, then *Historical Statistics of the US*. About 54% were printed in dollars; the converted ones are marked **≈**.
- **Units:** barrels, bushels and hundredweights turned into pounds and quarts (only with a sourced factor; the printed unit stays visible).
- **Basket:** Allen, Murphy & Schneider (2011), bare-bones basket for a family of three + 5% rent; Cole (1938) and Bezanson (1951) as checks.
- Regions (New England, Mid-Atlantic, South, Britain for comparison) instead of single colonies, because many colonies have too few surviving prices.

Rules I kept throughout: text exactly as printed; nothing invented (no number, unit or quote); inferences labelled; nothing deleted, only flagged; reprints counted once.

## How I used AI

| Model | Interface | What for |
|---|---|---|
| **Claude Opus** (Anthropic) | Claude app (chat), inside a Claude *Project* | Planning and design decisions, reviewing data and code, writing and testing some scripts and page files, mockups, the presentation script. |
| **nvidia/nemotron-3-ultra-550b-a55b:free** (via OpenRouter) | **Claude Code v2.1.334**, terminal on my Mac | The heavy edits and the step-by-step data tasks, always from markdown task files (below). When it failed (it sometimes said things worked without testing them), the step was redone in the chat with tests. |
| Vision-language OCR (VLM_OCR_1 / VLM_OCR_2, Chandra OCR) | — (already in the datasets) | The newspaper and pension texts I worked with were produced by the Smithsonian's OCR models, not by me. |
| Gemini | chat | Named as the source of two currency rates (North Carolina, Georgia) in the database; marked unverified and **not used** on the page. |

### How I worked with the assistants

I did not use one-shot prompts. The instructions lived in markdown files, and every Claude Code session started with the same message, for example for the bread:

> Read bread/AGENT.md, bread/DECISIONS.md and bread/PROGRESS.md. Follow AGENT.md. Do ONLY the next unchecked step in PROGRESS.md, show me the evidence, then update PROGRESS.md (tick the box and add a line to the Log).

Each part of the project has the same set of files:

| File | What it is for |
|---|---|
| **AGENT.md** (rules) | What the assistant may and may not do: never invent a number, never touch the raw data, show evidence before saying "done". |
| **PROGRESS.md** (steps) | Numbered steps with a box to tick, and a dated log line for each finished step. |
| **DECISIONS.md** | Every choice, with its date and its reason. |
| **tasks/** | One file per build, with its steps. |
| **notes/** | Reports: searches, checks against the newspaper images. |

Where they are:

| Part | Rules | Steps | Decisions | Tasks |
|---|---|---|---|---|
| Data extraction | [CLAUDE.md](CLAUDE.md) | — | — | — |
| The page | [price-viz.md](process/claude_agents/price-viz.md), [STYLE.md](process/viz/STYLE.md) | [PROGRESS](process/viz/PROGRESS.md) | [DECISIONS](process/viz/DECISIONS.md) | [tasks](process/viz/tasks/) |
| Bread | [AGENT.md](process/bread/AGENT.md) | [PROGRESS](process/bread/PROGRESS.md) | [DECISIONS](process/bread/DECISIONS.md) | [tasks](process/bread/tasks/) |
| Pensions | [AGENT.md](process/pensions/AGENT.md) | [PROGRESS](process/pensions/PROGRESS.md) | [DECISIONS](process/pensions/DECISIONS.md) | [tasks](process/pensions/tasks/) |

The plan as a whole: [PLAN.md](PLAN.md). Between chat sessions the chat wrote a hand-off file so the next session could continue: [process/chat_handoffs/](process/chat_handoffs/). Every step was tested (headless Chrome + console) and checked by me before the next one, and I approved each Claude Code action by hand.

## Where things are

| Path | What |
|---|---|
| `screenshots/` | The 5 screenshots shown above. |
| `docs/edition/` | **The final page** (GitHub Pages). `index.html` = edition_v45b (same page as v44, code joined into one stylesheet and one script per section). The site address https://majorstudio1-smv.github.io/Project2/ opens it too. How its files fit together: [`docs/edition/CODE.md`](docs/edition/CODE.md). |
| [`PLAN.md`](PLAN.md) | The plan, from the first idea to the final spec. |
| [`docs/process_log.md`](docs/process_log.md) | Dated log of the whole process (Oct 31 – Dec 13). |
| [`process/`](process/) | The markdown files used with the assistants (rules, tasks, progress, decisions, notes, chat hand-offs). |
| [`CLAUDE.md`](CLAUDE.md) | Rules for Claude Code (data extraction). |
| `scripts/`, `schema/`, `tests/`, `results/`, `db/`, `reference/`, `table_blocks_md.json` | Extraction scripts, table schemas, answer keys, first parser results, database. |
| `docs/prototype_story_v1.html`, `docs/bread_v1.html`, `docs/prototypes/explorer_v2/`, `docs/sketches/` | Older drafts, kept for the process: the first story page (Nov 24), the first bread page, the receipts explorer and sketches. `docs/README.md` is my progress note from Nov 24. |
| `notebooks/` | My Jupyter notebooks (currencies, price-current regex, pensions). |
| `Sketches/` | My drawings. |

## Iteration, in short

The look changed completely on the way: it started as a sea-blue **receipts explorer** with a hand-traced map ("Revolution Prices") and became a **newspaper of the period** after the critique. Screenshots and reasons: `PLAN.md` → *Visual style: how it changed and why*.


About 50 versions of the page (edition_v1 → edition_v45b). Only selected ones are described here (see `PLAN.md` and `docs/process_log.md`); not every version is in the repository. Big turns: receipts explorer (Nov) → professors' critique (Dec 1–2): keep a dense newspaper, make it bigger, bread as the motivating story → one front page with zoom (v6–v9) → separate pages tried and rejected (v10–v11) → layout from my drawing (v23) → pension with three soldiers (v35–v37) → guided tour (v39–v40, shown in class Dec 8) → dollars-only money, bread in cents, sticky bar (v41) → tour and projector fixes, bread layout, chart index tried and reverted to dollars (v43–v43i, presented Dec 10; v43k fixes the period list and region legend when the map loads slowly; v44, after the final review, removes the horizontal scroll bar; v45 joins the layered files into one stylesheet and one script per section, with no change to the page; v45b fixes the sticky edition bar).

## Known limits

- Few prices survive for some places and years (e.g. New England before 1795, the South in the 1790s); empty periods are disabled, not filled.
- Prices are wholesale (price currents); only the pension basket adds retail markups.
- 1800–1810 in the Mid-Atlantic rests on very few prices.
- Pale loaves are estimated from the flour price where no bread notice survives.
- Pension texts and many prices are OCR; only samples were checked against the images.
- The code is layered: each version adds small fix files on top of the previous one instead of rewriting it, so later files override earlier ones (many `!important` rules). In edition_v45 the layers are joined into one stylesheet and one script per section ([`docs/edition/CODE.md`](docs/edition/CODE.md)), but the rules inside still keep their history; removing the `!important` rules is the next step.
