# Revolution Prices — project context (updated 2026-11-24)

Major Studio, Project 2 (PGDV 5200). Interactive map + receipts of prices printed in newspaper "price currents", 1770–1810.
Smithsonian November check-in presented on 2026-11-17.

## Related chats in this project
- "Price currents database project" (https://claude.ai/chat/ce66a5e1-50bf-457e-a4fa-d61cc9be4863): building the price database (parsers, OCR, image readings, USD conversion, versions up to v28); also the viz agent package (price-viz.md, DECISIONS.md, STYLE.md, PROGRESS.md).
- "Revolution Prices project" (https://claude.ai/chat/62d69c56-a8c0-485c-bb85-7a1fd95d050e): visualization work and presentation summary checks.
- "Assize of bread / Smithsonian check-in" (2026-11-11 to 11-18): bread assize idea, periods and events, market concept, check-in deck and script, map redesign, bread package.

## How to work with me
- Explain what, how, why and where (teaching mode). I edit in VS Code with Live Server.
- Give honest opinions; don't just agree with me.
- Claude plans, writes the instruction files and reviews; Claude Code on my computer (free OpenRouter model, manual permission mode) writes code and searches files.
  - Method: a folder with AGENT.md / DECISIONS.md / PROGRESS.md; I paste a fixed message so it does ONLY the next unchecked step, shows evidence and updates PROGRESS.md (with a Log).
  - Always ask it for evidence (command output, rows found, exact error, line numbers), never just "done".
  - That model sometimes claims things work without testing, summarizes inaccurately or deletes code: double-check. When it stalls: Esc once, /clear, choose only "1. Yes".
- Document every change and decision.
- Work in NEW files (e.g. bread_v1.html); never break files that already work.
- NEVER touch raw/ or db/ (reading is OK). NEVER read settings.json or .env.
- Never invent numbers. Never delete data: flag instead of guessing. Keep printed text exactly (*_as_printed). Inferences go in separate, labeled files/columns.

## Folder
.../PROJECT2/price_currents_v28/price_currents_project
- db/prices_with_usd_v28.csv — 13,813 rows per one count (another count said 13,812 + header; check with csv.DictReader). Nothing deleted; inferences labeled (usd_status, *_source columns).
- scripts/viz_prepare_data.py — filters and computes medians → viz/data/receipts.js. The page never calculates prices.
- Current viz: viz/explorer_v2.html + assets/style_v2.css + assets/receipt_v2.js + 5 maps (map_none, map_new_england, map_mid_atlantic, map_south, map_britain).
- Working version (2026-11-24): viz/explorer_v3.html + assets/style_v3.css + assets/receipt_v3.js (copies of v2, Other ports removed). v2 kept untouched. Main viz status: claude/main_viz_status.md.
- Untouched backups: viz_base_2026-11-10 and viz/explorer.html.
- viz/config/: product_groups.csv (household/trade classification), region_map_additions.csv, periods_text.json.
- bread/ (new, 2026-11-18): Assize of Bread station package.

## Where things stand (2026-11-24) — read this first in a new chat
- Two separate chats from now on: (1) Bread station (this long chat), (2) Main visualization (new chat).
- MAIN VIZ: "Other ports" removed 2026-11-24 (done, tested; details in claude/main_viz_status.md and viz/DECISIONS.md "v5 changes"). Pending: "quotes" -> "printed prices"; fix the receipt footnote about arrows; data-limits note on the page; events per period (with sources, viz/data/events.js); label font + palette choice; Sara redraws the 5 maps in Procreate. Work in the v3 files (explorer_v3.html, style_v3.css, receipt_v3.js); never break explorer_v2.html. Claude Code writes code in small steps with evidence; messages start with "Task:"; /clear before each task.
- BREAD station: steps 1-7 done. Data: viz/data/bread_v1.js (336 notices, 8 cities, price per lb local + USD). Station design chosen (2026-11-24): view 1 "The notice" (receipt card + loaf to scale + $/lb + link to the newspaper page), view 2 "Same coin, smaller loaf" (fixed-price loaf over time + flour price; NY shrinks in the war, Philadelphia grows 1773-76), view 3 "Where was bread dearest" ($/lb by date, coloured by city), optional Alexandria 1803 rule (flour slider -> 2-lb loaf price). Build order 1 -> 2 -> 3.
- BREAD design decisions (2026-11-24): navigation Region -> City -> Period -> Year; same receipt style as the main viz (white paper, region ink, Caslon + Courier Prime, sea-blue #9daec2); page text in ENGLISH (we talk in Spanish). Receipt order: printed price (big), weight, $/lb (≈ provisional), flour + its source, newspaper + weeks reprinted, link to the original page. Receipt shows the WHOLE loaf to scale next to a stack of the coins it cost (the assize as printed). Shelf shows what ONE coin bought (area to scale), with the line "Prices changed too, so each loaf shows what ONE coin bought", and flour-price bars under each loaf (this merges view 2 into view 1). View 3 ($/lb by date across cities) still to design. Interactive sketch (claude.ai artifact, private): "Bread Station Sketch" https://claude.ai/artifact/NG82SUp5CY7XPey6ofdGke (NY + Philadelphia data only). Data for the real build: viz/data/bread_v2.js (336 notices, with flour fields). Next: Claude Code builds viz/bread_v1.html (new files only) from the sketch.
- 2026-11-24: task file written for that build: bread/tasks/view1_build.md (7 steps). New files: viz/bread_v1.html, viz/assets/bread_v1.css, viz/assets/bread_v1.js. Scale choices (Claude's proposal, Sara can change): receipt loaf scaled to the largest loaf in the whole dataset; shelf loaves scaled per city AND coin unit across all periods (different coins are not compared); fractional prices drawn as a half coin; coin stack capped at 40 with "+n"; empty $/lb shows "no dollar rate yet".
- 2026-11-24 view-1 step 1 DONE (read-only): bread_v2.js = global BREAD_DATA {city: [notices]}, 25 fields (price_as_printed, price_number, price_unit copper/penny/cent, weight_as_printed, weight_oz, usd_per_lb, usd_status, flour_* incl. flour_number/flour_unit/flour_money/flour_source, n_appearances, last_date, newspaper_title, pdf_url, bread_type, obs_id). Notices: Phila 96, NY 60, Alexandria 136, Richmond 24, Charleston 14, Newport 3, Portland 2, Williamsburg 1. Alexandria has NO flour_number (bars not drawn there); NY 40 of 60 without flour_number. Field mapping + usd_status wording written into the task file. Shelf grouped by coin unit (NY coppers→pence 1787; Alexandria pence and cents). Region inks not found by Claude Code (only --ink-2 #33404f) → step 2 searches again; fallback sketch inks. Next: step 2 (skeleton).
- Flour prices: bread/data/flour_prices_v1.csv (35 printed prices as numbers). In progress: flour_by_notice_v1.csv (printed / same_notice_reprint / same_notice_neighbor / range_from_1803_rule) and flour from the price-currents DB (Claude Code extracting db/prices_with_usd_v28.csv -> bread/data/flour_pricecurrents_v1.csv, read only). Finding: Alexandria 2-lb loaf at 7 1/2, 6 1/2, 6 3/4, 8 3/4 cents is not in the 1803 rule (another rule was used).
- Two NY notices to check on the image: 1775-12-04 (19 1/2 oz, probably 24 1/2) and 1778-03-09 (12 coppers, probably 14).
- hf_data can be deleted (Sara told 2026-11-24); re-download if the 75 unparsed pages or future stations need it.
- Access on Sara's computer: granted per session only (it does not carry over). 2026-11-24 granted: bread/ (read + write of bread/tasks/view1_build.md). Not db/.

## Data source and extraction
- Source: Revolution Crossroads on Hugging Face (Chronicling America newspapers, Library of Congress, 1770–1810). Datasets named in the database chat: visualizedata/price-currents-pages, visualizedata/price-currents-blocks, and an issue-level dataset. These names are NOT yet written in the project README — add them.
- RevolutionCrossroads org datasets: loc_chronicling_america_1770-1810 (77.8k pages), loc_chronicling_america_1770-1810_issues, RevX_OCR_results, RevX_NER_Entity_Occurrences, si_us_revolutionary_era_collections, nara_revolutionary_war_pension_files (+ _PDFs).
- A Smithsonian/Revolution Crossroads contact (Thiago) received a README and questions (VLM_OCR_1 vs VLM_OCR_2, block_bbox scale, second vision-model reading).
- Extraction (source_type): OCR tables 1,705 · OCR prose lists 4,268 · OCR prose ranges 3,785 · read from page image 4,055 (several notes say read by Claude). Long-s ("f" for "s") repair script exists.
- Early check (parse_tables_v2): 3 tables checked against images (Natchez 1802, Boston 1803, Cadiz 1800); of 51 numeric values 45 matched, 4 wrong, 2 left empty and flagged (answer key tests/gold_v2.json).
- Build order (scripts/build.sh): merge_prices → merge_image_pages → apply_table_currency → product_map → fill_city_from_loc → rescue_inference → finalize_rows → add_unit_candidate; then repeat_flags, close_pending (USD), baskets_v28.
- Verification sample of 64 rows (verification/verification_sample_v24.csv) exists but is NOT filled in yet.

## Filter in viz_prepare_data.py
analysis_group == complete + product + market_best → 6,705 · first appearance of repeated lists only → 3,132 · numeric usd_low → 3,089 (used by the viz). Then basket + most common unit per region/product → ~2,305 rows on region receipts; Other ports 76.
53% of complete rows were reprints of the same list. New York keeps 9% of its rows after dedup, Philadelphia 32% (why? to check).

## Baskets
- product_groups.csv classifies products (household / trade). Each region's basket = goods with ≥5 distinct observations (repeats counted once) and ≥3 distinct years.
- Mid-Atlantic: 38 household + 13 trade. New England 7+1, South 19+7, Britain 9+8. Only coffee, flour and sugar are in all 4 regions.
- cordage/canvas and ashes (pot/pearl) stay in HOUSEHOLD (owner's decision 2026-11-07, confirmed 2026-11-18). Do not reopen.
- "bread per cwt" is ship bread / biscuit, NOT the city loaf.

## Currency
- ~54% of the 3,089 rows printed in dollars; ~46% converted (provisional, marked ≈).
- Legal rates (usd_rates_legal.csv): NY 8s (96d) — occupation years "basis unverified"; PA/NJ/DE/MD 7s6d (90d) — Continental Congress resolution 10 May 1775; MA/ME 6s; VA 6s; Charleston 1781–82 54d INFERRED.
- Sterling: par 4s6d until 1793; from 1794 Historical Statistics of the US (Millennial Ed.), table Ee615-620 — read by Claude, still to be checked in the library.
- Continental paper: Philadelphia 1779 only, Maryland scale (Bland's Reports), geometric interpolation, ±25%.
- Some unused rates (NC, GA) cite Gemini as unverified.
- Reference to verify against (not used yet): John J. McCusker, Money and Exchange in Europe and America, 1600–1775: A Handbook (1978).
- The USD conversion script (v26) is not in the folder.

## Units
No unit conversion yet. Each line uses the most common unit for that region+product; other units are left out (units_left_out). Possible next step: convert to price per lb / per gallon in a separate, sourced, labeled file.

## Views
- Periods (viz/config/periods_text.json): Colonial 1770–1775 · War of Independence 1776–1783 · Confederation 1784–1789 · 1790s · 1800–1810.
- Medians: month = region+city+month; year = region+year; period = region+period. No minimum number of observations.
- Arrows: month vs previous month with a price in the same city; year/period vs the immediately previous one (no arrow if it had no price). Receipt footnote wording about this is inaccurate — to fix.
- Data imbalance: Philadelphia is the backbone (~half of receipt rows); New England and South thinner.
- The map was hand-traced by me in Procreate over a reference map.

## Design (current)
Sea-blue background #9daec2; white receipts with regional ink; receipt header (title, cities, "Household basket: n of m", Date/Period left, value right); Caslon titles, Courier Prime text; green arrow = up, red = down; controls below the map; period text only in Period view.
Likes: Byrne's Euclid, American Panorama. No sepia, no texture, no handwriting fonts.

## Map redesign (discussed 2026-11-18, NOT applied yet)
- Goal: less "old atlas", more contemporary and readable; labels must not compete with the map.
- Label font candidates (Google Fonts): IBM Plex Sans (Claude's pick), DM Sans, Space Grotesk, Work Sans. Not chosen yet.
- Label style: regions uppercase, small (11–12px), letter-spaced, region ink, no white halo; cities 10–11px, no italics; ocean as a light watermark.
- Palette: owner likes editorial references (teal, magenta, mustard, dark green on a flat light ground, e.g. "Realidades paralelas"). Options shown: C1 editorial + current sea blue, C2 editorial + light sea; earlier also Byrne (blue/yellow/red/black) and a calm contemporary set. Not chosen yet. Idea: full color only on the selected region, pale tints on the others.
- Flat land, no paper texture; compass rose removed or simplified. Owner will redraw/re-export the 5 maps in Procreate.
- Conflict to solve: green/red arrows vs region inks (current Mid-Atlantic ink is green; teal/magenta would also clash). Option: arrows in dark ink, the shape carries direction.
- Owner has new ideas for the map, to be shared later.

## Assize of Bread station (started 2026-11-18)
- Package for Claude Code: bread/AGENT.md (rules), bread/DECISIONS.md, bread/PROGRESS.md (10 steps + Log). Delivered as bread_assize_v1.zip; unzip into the project root.
- Message to paste each time: "Read bread/AGENT.md, bread/DECISIONS.md and bread/PROGRESS.md. Follow AGENT.md. Do ONLY the next unchecked step in PROGRESS.md, show me the evidence, then update PROGRESS.md (tick the box and add a line to the Log)."
- Phase 1 (read only): 1 search our DB · 2 newspaper dataset structure via the public HF datasets-server API · 3 search assize notices (incl. long-s variants affize/aflize/assise) · 4 STOP for owner decision (cities, bread type, years, or Plan B).
- Plan B only with an official, sourced assize table; estimates in a separate file marked "estimated".
- Visual: owner's sketch 2026-11-18 (five loaves on a shelf, identical 6d coins, flour line with dotted links, region tabs, "? oz"). Loaf AREA ∝ weight; add city label; region ink instead of brown.

### Progress 2026-11-19 (steps 1–4 done; step 5 next)
- Step 1: our DB has no assize rows except R05459 (NY 1787-02-13, assize text merged into a wheat line, misclassified as sugar → bread/notes/db_issues.md). "2lb. 20oz." is likely OCR for "2lb. 4oz." (NY Packet 1787-04-06 prints 2lb. 4oz.).
- HF datasets-server /search failed (500/502). Decision: downloaded the 6 parquet files (1.77 GB, sizes verified) to PROJECT2/hf_data/loc_chronicling_america_1770-1810/ (outside the project) and search locally with DuckDB (python duckdb 2.0.0, pyarrow already installed). Columns include newspaper_title, place_of_publication, issue_date, pdf_url, ca_ocr_text, RevX_OCR_text.
- Searches: 3c terms (lots of noise: "assize" = courts, "to weigh" figurative); 3d bread word + numeric weight → 1,747 pages; 3e classified: assize 638, ship_bread 733, other 376. Assize pages: New York 451 (Colonial 53, War 283, Confederation 115; 1775–1788), Alexandria 146 (1800–10), Richmond 29 (1804–09).
- NY notices (New-York Gazette & Weekly Mercury, British occupation) print flour price + loaf weight + price in coppers, e.g. 1775 flour 16s/cwt, 1lb13oz for 4 coppers → 1780 flour 4l/cwt, 2lb for 21 coppers (≈7 → ≈1.5 oz per copper; unverified). Notices were reprinted weekly ("Published <date>") → count each once.
- Alexandria uses fixed weights with varying price in cents ("20 cent loaf, 5 lbs"; "8 pound loaf 36").
- 3f coverage: NY has 1,556 pages in the 1790s but no assize found; Philadelphia 6,360 pages in the 1790s, loose matches but no assize yet (to check by hand). New: Charleston (Royal Gazette, British occupation 1782: pound loaf 4d, 2-lb loaf 8d sterling, flour 40–50s sterling/cwt; 1784 "four-pence loaf"); Newport 1779 bread price ceiling.
- Known agent errors: place normalization ("Philadelphia, ." / place "."), a 1781 snippet labeled Confederation; 3g manual checklist requested.
- Step 4 decision: collect ALL bread prices/regulations, typed: assize_weight, assize_price, price_ceiling, market_price, ship_bread; never mix types in one line; each notice once; measure as printed + oz per money unit; flour from the notice; no cross-city money conversion. Step 5 = scripts/bread/extract_bread.py → bread/data/bread_observations_v1.csv. Step 7 (bread.js) must be revised after extraction.
- bread/*.md rewritten in Sara's first-person voice (no "owner"); messages to Claude Code start with "Decision:" or "Task:".

## Other decisions and ideas (as of 2026-11-17)
- Main entry should be by PERIODS with key economic events (professor's feedback); year/month stay as deeper levels. Events to be researched with sources, kept in a separate file (viz/data/events.js), shown as context, not as causes.
- Consider re-cutting the last two periods (e.g. 1793 neutral trade, 1807–09 Embargo) — only after counting rows per new period.
- "Market / shopping cart" concept was discussed but is NOT built; presentation used the receipt explorer.
- Pension files: dropped for now (least developed, uncertain).
- Continental money / bills station: possible later, needs a sourced depreciation table.

## Reminders for Claude (act on these)
- hf_data (1.77 GB, PROJECT2/hf_data/loc_chronicling_america_1770-1810/): Sara wants to delete it from her computer once we have what we need. TELL HER when bread steps 5 and 6 are done and verified (bread_observations_v1.csv + verification), and remind her that future stations (paper money, price anger, events) would need it again; it can be re-downloaded in a few minutes (6 parquet files, sizes in the Log).

## Future ideas (not decided, after the bread station)
- Title candidate: "The Daily Cost of Revolution" (subtitle e.g. "Bread, flour and sugar in American newspapers, 1770–1810"). Bread station name: "Same Coin, Smaller Loaf". Draft closing line: "The Revolution wasn't paid for once. It was paid every week, at the baker's counter, in smaller loaves." (to confirm with data).
- Main question: how did the cost of everyday goods change, 1770–1810 ("how", not "why"; no causal claims).
- Did prices make people angry? Search newspapers for monopolizers, engrossers, forestallers, extortion, regulation of prices; compare with price peaks (word counts = newspaper talk, not public opinion). Occupied NY bread notices came from a British-controlled paper.
- Paper money: Continental depreciation vs real scarcity; occupied cities' money; state paper money in the 1780s; when newspapers switched to dollars (usd_status by year); check the planned "financial_quotes" table from the database chat; search printed depreciation tables. Could be the "money changer" station.
- Other: Embargo 1807 before/after; imported vs local goods; did regions converge after 1792.
- AFTER the bread station is finished (Sara, 2026-11-20): add ship bread / biscuit as a "free market bread" line next to the regulated assize loaf, with the flour price from the notices as background. Not "the real price of the loaf" (different product, wholesale). Source: our price DB product "bread" per cwt (preferred) + ship_bread pages listed in bread/notes/05_loose_candidates.csv. First check coverage for New York 1775–1788 and Alexandria 1800–1810 (read-only Task drafted in chat).

## Decisions 2026-11-21
- Main visualization: REMOVE "Other ports" (decided with the professor: little relevant data, few products). DONE 2026-11-24 in the v3 files (see claude/main_viz_status.md). Not related to the bread station.
- Bread station, step 5: the free model could not finish v5 (multi-loaf splitting); it blamed "module caching", which was not true (it inserted an early `return results` while debugging). Sara chose option A: Claude (chat) writes and tests the extractor against bread/tests/notice_cases.json (47 hand-checked cases, saved 2026-11-21); Claude Code only runs simple scripts. First: bread/tools/export_notice_windows.py exports text windows to bread/data/notice_windows_v1.csv (pyarrow, read-only on parquet).
- 2026-11-22 step 5 DONE (v5, chat). scripts/bread/extract_bread_v5_chat.py + test_cases_v5_chat.py (47/47 pass). Do NOT use Claude Code's broken extract_bread_v5.py / _clean.py. Outputs in bread/data/: bread_observations_v5.csv (1,948 loaves, 866 pages, 1773–1810), assize_notices_v5.csv (497 notice+loaf, empty check columns for step 6), bread_unparsed_pages_v5.csv (78 pages, 27 with numbers), bread_other_v5.csv (empty). 284 rows needs_review. Findings: NY switches coppers→pence in 1787; Charleston 1782 pound loaf 4→5→6d as flour 28→40→50s; Charleston 1777 Half Crown loaves, Northward vs Carolina flour. Next: step 6 (Sara checks assize_notices_v5.csv); then tell her hf_data can be deleted.
- 2026-11-24 step 6 DONE (bread/notes/06_verification.md). Sample check: group A (random unflagged) 12 ok / 7 wrong; small cities 21/23 ok; flags right 6/11; 4 of 4 'unparsed' pages had real notices. Philadelphia: all 10 distinct tables transcribed by hand from Sara's screenshots (philadelphia_assize_transcribed_v1.csv, 150 cells); white bread per penny 6.5 oz (Dec 1773) -> 8.75 oz (Jun 1776). v6 data: scripts/bread/extract_bread_v6_chat.py -> bread_observations_v6.csv (2,130 rows, column source = ocr_extractor / sara_transcription / sara_verified), assize_notices_v6.csv (564), verified_notices_v1.csv (42), assize_schedule_v1.csv (Alexandria Common Council 1 Nov 1803 sliding scale: 2-lb loaf 5-18 cents by flour price, still printed 1808). Sara's step-7 choices: most common bread per city, convert to dollars to match main viz, order by notice date. OPEN: NY coppers (1775-87) have no sourced dollar rate; Charleston/Williamsburg 1777 are wartime paper money. Sources for 'price anger' station: Richmond mayor 1806 ('great abuses ... by Bakers ... felt by the poor'), Alexandria 'AN OLD BAKER' letter 1801, Alexandria bakery ad 1806 (Edward Lee, 'Union Cheap Bread Manufactory').
- Access rule: Claude has read access to bread/ on Sara's computer for the session; ALWAYS tell her what you will do and why, and ask before writing anything or doing something not agreed.

## Pending
- Map: label font + palette choice; redraw maps; "quotes" → "printed prices"; fix receipt footnote about arrows; data-limits note on the page.
- Events for periods (research with sources).
- 3-session code walkthrough: CSS/HTML → receipt_v2.js → viz_prepare_data.py.
- Check Portsmouth / Port Republican / New Orleans region (needs_review).
- Fill verification sample; write dataset names in README; confirm 13,812 vs 13,813.
- Professor/Smithsonian feedback from the 2026-11-17 check-in: not recorded yet.
- Set up git for version control (owner asked to do it later, 2026-11-18). The database work was on GitHub before (see the database chat). Explain step by step, teaching mode; until then, versions are kept as dated folder copies.

## Backups and versions
- 2026-11-18: owner moved to a new Mac (data transferred); Claude Code may need a check/reinstall (`claude --version`, `claude doctor`).
- 2026-11-18: frozen copy price_currents_project_backup_2026-11-18 (next to the working folder, made read-only with chmod -R a-w). Work continues in price_currents_project. To restore a file, copy it from the backup; to edit/delete the backup, first chmod -R u+w.
- Project path: "$HOME/Documents/00. DATA VIZ/02. MAJOR STUDIO/PROJECT2/price_currents_v28/price_currents_project" (quote it: it has spaces).
