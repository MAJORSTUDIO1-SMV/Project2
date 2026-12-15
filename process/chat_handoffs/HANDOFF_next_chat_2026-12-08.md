# HANDOFF (2026-12-08 ~16:30 NY) — read first

Sara's rules: Spanish with her, page text English, SHORT answers, SAVE USAGE: chat designs/reviews; Claude Code on her Mac does the heavy edits (prompts IN ENGLISH, ONE or TWO changes per message, /clear between tasks, it must test in headless Chrome with console + screenshot before saying done). NEW files only, never edit older versions, never db/ raw/; never invent facts/numbers; she approves each Claude Code action in manual mode.
Project folder on her Mac: /Users/saramariavergara/Documents/00. DATA VIZ/02. MAJOR STUDIO/PROJECT2/price_currents_v28/price_currents_project (viz/ inside). In chat: device_request_folder_access on PROJECT2, then device_bash in $HOME/mnt/PROJECT2/price_currents_v28/price_currents_project. Chat may create NEW files (device_commit_files from /mnt/user-data/outputs); editing existing files via device_bash was refused.
Testing in chat: stage viz files (device_stage_files) → /home/claude/site/viz, Playwright with /usr/bin/google-chrome; route d3 CDN to /opt/npm-tools/node_modules/d3/dist/d3.min.js, stub topojson. Images don't load there.

## Versions
v35–v37 pension (Horn $20 / Kesselbach $30 / Starr $80). v38 notes toggles, no long dashes, Cole citation. v39 welcome card (welcome_v1) + tour. Tour = tour_v5.js + tour_v1/v2/v3.css (slip in grey strip on the right, demo edition Mid-Atlantic 1790s, pension step tells baskets before/after, bread steps merged). v40 = STABLE, shown in class 8 Dec (1 pm).
v41 (in progress, Claude Code): sticky bar with region/period selects (replaces "↑ Change region or period" links); The Money in dollars only (then + today), new deck; War period: 4-block Continental explainer (figures "$240 million by 1779" and "100 for 1 in 1790" NOT yet verified with a source) + v40 slider/bills; Bread in dollars ("oz for one cent", legal rate per state), price fixed by law box (left), flour box (right), only date + weight over pans, intro "The government fixed the price of a loaf by law…", loaf ROW instead of line chart (Sara to check in her browser), detail with its own region/period selects and axes. Mockup: viz/mockup_v41_bar_money_bread.html.
v41 state at 16:30: no console errors; flour box filled; leftover "↑ Change region or period" in pension (v41 still loads pension_v40.js); flour box says "first notice" when no earlier notice.

## PENDING
1. v41: remove pension backlink (pension_v41.js or hide .section-backlink); Sara checks loaf row + detail charts in her browser.
2. Verify Continental figures (total emitted by 1779; 1790 funding act 100:1) with sources.
3. Detail views as a newspaper "separata" (newspaper, date, region header). Not started.
4. Side ads fainter (lighter ink, readable). Not built.
5. Bread penalty sentence only if a notice says it.
6. Claude Code: 40 wound texts vs NARA images → pensions/data/invalid_wounds_checked_v1.csv.
7. Cleanup: one file per component instead of layered versions (Code errs because of layers).
8. Masthead images; South Carolina rate; MeasuringWorth; welcome only on first visit.
