# edition_v43 → v43k (2026-12-09 to 2026-12-13, Claude chat) — FINAL DIGITAL = edition_v43k.html (published as docs/edition/index.html)

Chain (each = previous + new files; older files never edited):
- edition_v43 = edition_v41c + tour_v7.js/.css + fit_v43.js
- edition_v43b = v43 + fix_v43b.css/js
- edition_v43c = v43b + fix_v43c.js (bread box "in this notice" instead of hard-coded "the same in every notice"; false e.g. Alexandria 36¢ → 38¢)
- edition_v43d = v43c + tour_v7b.js + fix_v43d.css (loaf row visible: tour frame and no white fade)
- edition_v43e = v43d + tour_v7c.js/.css (Prices Current = ONE tour step)
- edition_v43f = v43e + tour_v7d.css (full-ink loaves during the tour)
- edition_v43g = v43f with edition_v43.js (Compare goods chart as INDEX, option C of mockup_v43_compare.html)
- edition_v43h = v43g + fix_v43h.css (section menu first/last cells 230px: dividers continue the column rules)
- edition_v43i = v43h with edition_v41.js BACK (Sara: Compare goods in DOLLARS again, clearer; v41 still switches to an index only when the two goods have different units). Presented Dec 10.
- edition_v43k = v43i + fix_v43k.js (period list and region legend: old timing bug — per_v16.js and top_v24.js started on "load" only if the engine existed, but the engine waits for the map files from the CDN; fix waits for the engine, draws the period buttons, marks the region, keeps both up to date).
- Claude Code's attempt (edition_v42.html + tour_v6.*, stray edition_v42b.html + fix_v42c.*) was ABANDONED.

What the fixes do: tour_v7 = tour_v5 zoom + dimmed page around the frame (rgba .45), slip on the dim side, never over the frame, scaled up on small screens; region+period one step; Money coins + "Not worth a Continental" (switches to War, restores); bread step down to the loaf row. fit_v43.js removes old @media max-width rules (cause of the projector mess: the page is zoomed to 1500px but small-screen rules still squeezed the columns below 1100px). fix_v43b: smaller bread boxes, new bread intro ("The law set the price and weight of bread according to the price of flour, and bakers were bound to follow it…"), empty flour label removed, balance cropped, straight column rules (band3 230|1fr|230).
Tested headless (Playwright + Chrome, served over http, real map files in the last round) at 1024–1920 px: no slip/frame overlap, no console errors.

Publishing: GitHub Pages from main /docs; docs/edition/ = 101 files (only what the page uses). A missing loaf image was found through the GitHub API and re-uploaded.
