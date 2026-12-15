# Progress (the agent updates this after every step)

## Done
- [x] Data v4: `scripts/viz_prepare_data.py` → `viz/data/receipts.js` (adds product groups, period texts, `obs.y`, `counts`, `other_ports`).
- [x] v3 work kept: `viz/assets/style.css`, `viz/assets/receipt.js`, `viz/explorer.html` (and older receipts.html / general.html drafts).
- [x] Step 1: Remove the rough.js overlay (stop calling `enhanceWithRough` in `drawReceipt`); column rule with a CSS double border on the price column.
- [x] Step 2: Remove the mini timeline from receipt lines and scraps (`drawLine`, `drawScrapLine`).
- [x] Step 3: Receipt body v4: household lines that are priced; then the "Also in the … basket, not quoted …" paragraph; then a closed "Show trade goods (N of M quoted)" section (use `line.group`, `receipt.counts`). Section order from `RECEIPTS.sections` (not `meta.sections`).
- [x] Step 4: Fix the click chart: use `RECEIPTS.timelines[region][product]` (not by city) and `obs.y` for the x position (not `obs.d`). Highlight the current period/year/month.
- [x] Step 5: Explorer fixes: show the Period/Year/Month buttons (#zoom-control is hidden); Month list = all months with data for the city, grouped by year; default city = most `n_monthly_receipts`; fixed scrap rotation (no Math.random on render); "N of M items priced"; remove debug `console.log`.
- [x] Step 6: 5th button "Other ports": shows scraps (header: city, `scrap.label`, "Other ports", "location to be checked" when `needs_review`). Remove the scraps section from region views.
- [x] Step 7: Period panel (STYLE.md v4) using `RECEIPTS.periods[i].title/text`.
- [x] Step 8: `viz/assets/map_projection.js` + `viz/map_guide.html`: reference map 1600×1200 px with a "Download PNG" button (see agent file, "Map workflow").
- [x] Step 9: WAIT: the owner traces the guide in Procreate and saves `viz/assets/map_drawing.jpg` (1600×1200).
- [x] Step 10: Map at the top of the Explorer over her drawing (clickable regions + city dots).
- [x] Step 11: `viz/scroll.html` – scroll story.
- [x] Step 12: `viz/general.html` – Household and Atlantic trade baskets.

## Polish (do after step 13)
- Price column: give it a fixed width in the grid (e.g. 5.5rem) so the double border lines up on every row.
- Click chart: draw a line through the monthly prices of that product in that region (take price_usd from RECEIPTS.monthly lines; never compute medians in JS), break the line where there is more than 12 months without data. Show each individual quote (timelines obs) as small faint dots behind it.
- Click chart: y axis from 0 with round dollar ticks and a label "$ per <unit>"; x axis 1770–1810.
- Click chart: mark the selected month/year/period with a soft vertical band in the region color and one small marked point; no big diamonds; legend "selected: <label>" with the real label.
- Click chart: quotes more than 3× the line's median go at the top edge as a small ⚠ triangle with tooltip "off scale: $X, possibly misread", so they don't stretch the axis.
- Click chart: hover a dot → date, city, printed text, USD.

## Next (in this order, one at a time; reuse existing code)
1. [ ] All done!

## Notes
- `showPriceChart` exists in receipt.js; fix it in step 4 instead of rewriting.
