# process/ — the markdown files I used with the coding assistants

Models: **Claude Opus** (Claude app, chat) and **Claude Code v2.1.334** with **nvidia/nemotron-3-ultra-550b-a55b:free** (via OpenRouter) in the terminal on my Mac. See the main `README.md`.

How they were used: Claude Code was always started by pasting one fixed message, for example
> Read bread/AGENT.md, bread/DECISIONS.md and bread/PROGRESS.md. Follow AGENT.md. Do ONLY the next unchecked step in PROGRESS.md, show me the evidence, then update PROGRESS.md (tick the box and add a line to the Log).

so the instructions live in these files, not in the chat. I approved each action manually.

| Folder / file | What it is |
|---|---|
| `claude_agents/price-viz.md` | Claude Code agent for the visualization (from `.claude/agents/`). |
| `viz/` | `DECISIONS.md` (visual decisions with dates and reasons), `PROGRESS.md` (numbered steps), `STYLE.md` (design rules), `tasks/` (task files for each build: edition_v1, edition_v2 market chart, pensions section…). |
| `bread/` | Assize of bread station: `AGENT.md` (rules), `DECISIONS.md`, `PROGRESS.md` (phases + log), `tasks/view1_build.md`, `notes/` (search reports, formats, extraction reports, verification against the page images). |
| `pensions/` | Pension station: `AGENT.md`, `DECISIONS.md`, `PROGRESS.md` (steps marked [Claude Code], [Claude chat] or [Me]), `tasks/` (task files and my image-check sheets), `notes/`. |
| `verification/verification_sheet.md` | Sheet for checking prices against the newspaper images. |
| `external_harrison_2023/` | Notes on an external dataset checked for coverage. |
| `style_screenshots/` | Before and after: 01–03 the first look (the receipts explorer, November); 04–06 the final edition (v43k). |
| `chat_handoffs/` | Hand-off documents written by the chat at the end of each session (see its README). |

Large CSV outputs from the searches are not included (they are data, not instructions).
