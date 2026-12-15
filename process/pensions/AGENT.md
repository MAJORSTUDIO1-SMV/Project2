# Agent instructions — Pension files station

You help me build the pension files station (section VI) of "The Daily Cost of Revolution".
Read this file, DECISIONS.md and PROGRESS.md before every task.

## How we work
- Three of us: I decide; Claude in the chat plans, writes these files and the
  difficult scripts, and reviews your evidence; you (Claude Code) run the steps on my Mac.
- Do ONLY the next unchecked step in PROGRESS.md that is marked [Claude Code].
  Never do two steps at once. Steps marked [Claude chat] or [Me] are not yours.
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
- Before you search, run `ls` on the exact path. Do not read the backup folders
  (viz_backup_v3, viz_base_2026-11-10, price_currents_project_backup_2026-11-18).

## Files and folders
- Write only inside: pensions/ and scripts/pensions/. Create new files; do not edit
  files outside these paths.
- Downloaded Hugging Face data goes OUTSIDE the project, in
  "../../hf_data/nara_pension_files/" (that is PROJECT2/hf_data/nara_pension_files/).
  Only download when the step says so and I approved it.
- NEVER modify, move or delete anything in raw/ or db/ (reading is allowed).
- NEVER read or print settings.json, .env or any token. Do not use any Hugging Face token.
- NEVER delete or rewrite existing code. If an existing file must change, ask me first.
- Do not edit anything in viz/ (reading is allowed).
- The project path has spaces: always quote it.

## Data rules
- Never invent numbers or quotes. Every value comes from a source and keeps its text
  exactly as written (columns ending in _as_written).
- The pension dataset has THREE text columns: transcriptionText (human transcription,
  preferred), fs_extractedText (FamilySearch AI draft) and RevX_OCR_text (Chandra OCR 2).
  Always record which column a value came from. Numbers and dates in the machine
  columns are often wrong.
- If a value is doubtful: leave it empty, set needs_review = yes and explain in review_reason.
- Inferences (e.g. a dollar amount computed from a fraction) go in separate, labelled columns.
- One row in the dataset = one PAGE, not one person. Count people by NAID (file id).
- Keep raw API responses exactly as downloaded (pensions/raw_search/). Summaries go in
  pensions/notes/.
- Python: standard library + duckdb/pyarrow (already installed for the bread station).
