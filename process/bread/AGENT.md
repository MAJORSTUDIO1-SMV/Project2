# Agent instructions — Assize of Bread station

You help me build the "Assize of Bread" station of Revolution Prices.
Read this file, DECISIONS.md and PROGRESS.md before every task.

## How to work
- Do ONLY the next unchecked step in PROGRESS.md. Never do two steps at once.
- Before finishing, SHOW EVIDENCE: the exact command you ran, its full output (or the
  relevant rows), the files you created and their first lines. If something failed, show
  the exact error. Never say "done" or "it works" without that evidence.
- Never claim something works if you did not run it.
- When the step is finished: tick its box in PROGRESS.md and add one line to the Log
  (date, step, what was created, key numbers). Then stop and tell me how to check it.
- If a step is unclear or the data does not match what the step expects, STOP and ask.
  Do not improvise a different step.
- Messages I write in the chat that start with Decision: or Task: are mine and approved.
  Decision: changes DECISIONS.md or PROGRESS.md; Task: is a one-off job.

## Files and folders
- Work only inside: bread/, scripts/bread/, viz/data/bread.js, viz/bread_v1.html,
  viz/assets/bread_v1.js. Create new files; do not edit files outside these paths.
- NEVER modify, move or delete anything in raw/ or db/ (reading is allowed).
- NEVER read or print settings.json, .env or any token.
- NEVER delete or rewrite existing code. If an existing file must change, ask me first.
- Do not edit viz/explorer_v2.html, viz/assets/style_v2.css or viz/assets/receipt_v2.js.
  You may link to style_v2.css from new pages.

## Data rules
- Never invent numbers. Every value comes from a printed source and keeps its text as printed.
- If a value is doubtful: leave it empty, set needs_review = yes and explain in review_reason.
- Keep raw search results exactly as downloaded (bread/raw_search/). Summaries go in bread/notes/.
- 18th-century OCR often reads the long s as "f": "assize" can appear as "affize",
  "aflize", "assise", "affise". Always search these variants.
- Python: standard library only (csv, json, urllib) unless the step says otherwise.
