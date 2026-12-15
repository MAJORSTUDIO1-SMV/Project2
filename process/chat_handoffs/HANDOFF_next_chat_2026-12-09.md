# HANDOFF (2026-12-09 ~18:50 NY) — read first

Sara's rules: Spanish with her, page text English, SHORT answers, SAVE USAGE. When she asks "¿qué opinas?" give an opinion and WAIT; act only when she says "hazlo / dale / corrige". Claude Code on her Mac does heavy edits (prompts IN ENGLISH, one or two changes per message, /clear between tasks, must test in headless Chrome + console before "done"). NEW files only; never edit older versions; never db/ raw/; never invent facts/numbers.
Project folder: /Users/saramariavergara/Documents/00. DATA VIZ/02. MAJOR STUDIO/PROJECT2/price_currents_v28/price_currents_project (viz/ inside). In chat: device_request_folder_access on PROJECT2; device_bash in $HOME/mnt/PROJECT2/price_currents_v28/price_currents_project. Chat can create/overwrite its OWN files via device_commit_files (from /mnt/user-data/outputs); editing Claude Code's files via device_bash was refused. Testing: stage files → /home/claude/site/viz, Playwright + /usr/bin/google-chrome, d3 from /opt/npm-tools/node_modules/d3/dist/d3.min.js, stub topojson (map/fonts don't load).

## Which file
- DIGITAL (current, with welcome card + guided tour): **viz/edition_v41c.html** = v41 (Claude Code) + fix_v41b.css/js + fix_v41c.css/js + tour_v5.js.
- PRINT: viz/edition_v41h.html (tabloid 11×17, print_v5.js + print_v4.css; "Print this edition" button; 2 pages per edition). Letter version: edition_v41g.html (print_v4.js + print_v3.css). Printed 9 Dec on HP Color LaserJet M856 (Paper size Tabloid, double-sided).
- If a print file is left in "print mode" (html.printing), reload.

## What v41c has
Sticky bar (sections + region/period selects; period labels filled by fix_v41b.js). The Money in dollars only (then + ≈ today; state rates in + Notes); colonial £5 bills (PA/VA) restored by fix_v41b.js; cards centred, bills larger. War: big title "Not worth a Continental" + one short explainer (no unverified figures) + slider/bills; caption/source in + Notes. Bread in dollars ("oz for one cent", legal rate per state), price fixed by law (left box), flour price (right box) with "▸ compare", only date + weight over pans, row of loaves, detail with axes and its own selects. Pension: Horn $20 / Kesselbach $30 / Starr $80, filled wound marks. Side columns quieter but readable (fix_v41c.css). Map region names smaller, in the sea (fix_v41c.js; not visually checked).
Tour (tour_v5.js) runs end to end on v41 with no errors. Texts slightly out of date for v41 (money "each state", bread mentions *). A tour_v6.js with updated texts was drafted in chat but NOT saved (Sara stopped it) — redo only if she asks.

## PENDING
1. Sara's "last changes" (not told yet) + a presentation script.
2. Verify Continental figures if ever re-added ($240M by 1779; 1790 100:1).
3. Alexandria bread: "the same in every notice" but price 36¢ → 38¢ (check data).
4. Detail views as newspaper "separata". Bread penalty sentence only with a source. 40 wound texts vs NARA images. Cleanup of layered files. Masthead images. Welcome only on first visit.
