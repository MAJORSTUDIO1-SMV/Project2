# process/ — the markdown files I used with the coding assistants

Models: **Claude Opus** (Claude app, chat) and **Claude Code v2.1.334** with **nvidia/nemotron-3-ultra-550b-a55b:free** (via OpenRouter) in the terminal on my Mac. See the main [`README.md`](../README.md).

How they were used: Claude Code was always started by pasting one fixed message, for example
> Read bread/AGENT.md, bread/DECISIONS.md and bread/PROGRESS.md. Follow AGENT.md. Do ONLY the next unchecked step in PROGRESS.md, show me the evidence, then update PROGRESS.md (tick the box and add a line to the Log).

so the instructions live in these files, not in the chat. (In my project folder the paths were `bread/…`, `pensions/…`, `viz/…`; here they are under `process/`.) I approved each action manually.

| Folder / file | What it is |
|---|---|
| [`claude_agents/price-viz.md`](claude_agents/price-viz.md) | Claude Code agent for the visualization (from `.claude/agents/`). |
| [`viz/`](viz/) | `DECISIONS.md` (visual decisions with dates and reasons), `PROGRESS.md` (numbered steps), `STYLE.md` (design rules), `tasks/` (task files for each build: edition_v1, edition_v2 market chart, pensions section…). |
| [`bread/`](bread/) | Assize of bread station: `AGENT.md` (rules), `DECISIONS.md`, `PROGRESS.md` (phases + log), `tasks/view1_build.md`, `notes/` (search reports, formats, extraction reports, verification against the page images). |
| [`pensions/`](pensions/) | Pension station: `AGENT.md`, `DECISIONS.md`, `PROGRESS.md` (steps marked [Claude Code], [Claude chat] or [Me]), `tasks/` (task files and my image-check sheets), `notes/`. |
| [`verification/verification_sheet.md`](verification/verification_sheet.md) | Sheet for checking prices against the newspaper images. |
| [`external_harrison_2023/`](external_harrison_2023/) | Notes on an external dataset checked for coverage. |
| [`style_screenshots/`](style_screenshots/) | Before and after: 01–03 the first look (the receipts explorer, November); 04–06 the final edition (v43k). |
| [`chat_handoffs/`](chat_handoffs/) | Hand-off documents written by the chat at the end of each session (see its README). |

Large CSV outputs from the searches are not included (they are data, not instructions).

## Every markdown file

**viz/** · [DECISIONS.md](viz/DECISIONS.md) · [PROGRESS.md](viz/PROGRESS.md) · [STYLE.md](viz/STYLE.md) · [tasks/edition_v1_build.md](viz/tasks/edition_v1_build.md) · [tasks/edition_v2_market_chart.md](viz/tasks/edition_v2_market_chart.md) · [tasks/external_coverage_v1.md](viz/tasks/external_coverage_v1.md) · [tasks/pensions_section_v1.md](viz/tasks/pensions_section_v1.md) · [tasks/pensions_section_v2.md](viz/tasks/pensions_section_v2.md)

**bread/** · [AGENT.md](bread/AGENT.md) · [DECISIONS.md](bread/DECISIONS.md) · [PROGRESS.md](bread/PROGRESS.md) · [notes/01_db_search.md](bread/notes/01_db_search.md) · [notes/02_dataset_columns.md](bread/notes/02_dataset_columns.md) · [notes/03_assize_hits.md](bread/notes/03_assize_hits.md) · [notes/03d_bread_weight_hits.md](bread/notes/03d_bread_weight_hits.md) · [notes/03e_assize_pages.md](bread/notes/03e_assize_pages.md) · [notes/03f_coverage_and_loose_search.md](bread/notes/03f_coverage_and_loose_search.md) · [notes/04_formats.md](bread/notes/04_formats.md) · [notes/05_extract_report.md](bread/notes/05_extract_report.md) · [notes/05_extract_report_v2.md](bread/notes/05_extract_report_v2.md) · [notes/05_extract_report_v3.md](bread/notes/05_extract_report_v3.md) · [notes/05_extract_report_v4.md](bread/notes/05_extract_report_v4.md) · [notes/05_extract_report_v5.md](bread/notes/05_extract_report_v5.md) · [notes/06_verification.md](bread/notes/06_verification.md) · [notes/db_issues.md](bread/notes/db_issues.md) · [tasks/view1_build.md](bread/tasks/view1_build.md)

**pensions/** · [AGENT.md](pensions/AGENT.md) · [DECISIONS.md](pensions/DECISIONS.md) · [PROGRESS.md](pensions/PROGRESS.md) · [notes/01_receipts_products_units.md](pensions/notes/01_receipts_products_units.md) · [notes/01b_check_by_claude_chat.md](pensions/notes/01b_check_by_claude_chat.md) · [notes/02_dataset.md](pensions/notes/02_dataset.md) · [notes/03_basket_prices_recovery.md](pensions/notes/03_basket_prices_recovery.md) · [notes/05_v2_calculation.md](pensions/notes/05_v2_calculation.md) · [notes/06_pilot_file.md](pensions/notes/06_pilot_file.md) · [notes/07_pilot_counts.md](pensions/notes/07_pilot_counts.md) · [notes/08_review.md](pensions/notes/08_review.md) · [notes/bezanson_1951_notes_v1.md](pensions/notes/bezanson_1951_notes_v1.md) · [tasks/TASK_notices_for_pension_v1.md](pensions/tasks/TASK_notices_for_pension_v1.md) · [tasks/TASK_pension_overview_v6.md](pensions/tasks/TASK_pension_overview_v6.md)

**claude_agents/** · [price-viz.md](claude_agents/price-viz.md)

**chat_handoffs/** · [HANDOFF_next_chat_2026-12-02.md](chat_handoffs/HANDOFF_next_chat_2026-12-02.md) · [HANDOFF_next_chat_2026-12-03.md](chat_handoffs/HANDOFF_next_chat_2026-12-03.md) · [HANDOFF_next_chat_2026-12-06.md](chat_handoffs/HANDOFF_next_chat_2026-12-06.md) · [HANDOFF_next_chat_2026-12-07.md](chat_handoffs/HANDOFF_next_chat_2026-12-07.md) · [HANDOFF_next_chat_2026-12-08.md](chat_handoffs/HANDOFF_next_chat_2026-12-08.md) · [HANDOFF_next_chat_2026-12-09.md](chat_handoffs/HANDOFF_next_chat_2026-12-09.md) · [README.md](chat_handoffs/README.md) · [edition_v43_final_2026-12-13.md](chat_handoffs/edition_v43_final_2026-12-13.md) · [revolution_prices_context_2026-11-24.md](chat_handoffs/revolution_prices_context_2026-11-24.md)

**verification/** · [verification_sheet.md](verification/verification_sheet.md)

**external_harrison_2023/** · [coverage_summary_v1.md](external_harrison_2023/coverage_summary_v1.md) · [notes_step1.md](external_harrison_2023/notes_step1.md)
