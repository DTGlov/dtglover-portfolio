# Codex brief 20: another 15% shorter, height grows only with episodes

Branch `feat/case-board`. Same guardrails as briefs 14 to 19 (read `AGENTS.md`; no commits, no git state changes, no deploy, no new dependencies or fonts; Node 22 via `PATH=/Users/David/.nvm/versions/node/v22.23.4/bin:$PATH`; do not touch the SSD; below 1100px nothing changes; Claude verifies in a browser). Edit only the wide case board (`faya-casewall.ts`, `faya-board-math.ts`, `.faya-wall-*` CSS, wall markup, tests, README section).

Current state (brief 19): board about 800px (2 rows) and 1120px (3 rows) at 1296px board width. David: **"another 15% shorter and expand only when more episodes are added."**

## 1. Another 15% shorter
At 1296px board width: 2 rows about **680px**, 3 rows about **950px** (scale with the same container approach). Trim row gaps, headroom and bottom inset; keep the 14px minimum inside-the-frame rule for the scaled selected bottom-row card and its shadow, no collisions, cards evenly distributed. Keep the glow (pool + halo) unchanged.

## 2. Height tracks the episodes, no surplus
The board height must be exactly what the cases on it need and grow only when a new row of cases is needed:
- Rows = ceil(cases on that board / 4), capped at 3 (12 per board). Choose a floor of **2 rows** only while it is needed to fit the selected card's scale and the label strip; if the board with 1 to 4 cases fits cleanly in a shorter 1-row height, allow it (compute the 1-row height by the same formula; document the choice).
- No fixed or minimum height beyond the formula: no empty bottom band under the last row (today 7 cases show an empty bottom-right and a large empty strip below row 2). Remove that surplus.
- All boards in the **same** tab set keep their own height from the formula, but switching tabs must not make the page jump badly: animate the board height change smoothly (about 0.5s, instant in Calm/reduced motion) and keep the scroll position stable.
- When episodes are added (7 to 8 to 9 to 12) the height steps up one row at a time (cases 1-4: 1 row if allowed, 5-8: 2 rows, 9-12: 3 rows). Add unit tests for `boardRows`/height for counts 1, 4, 5, 8, 9, 12 and that heights are strictly increasing per row and equal within a row count.

## Verification you must run
`npm run format:astro`, `npm run check` (0 errors), `npm run test:faya`, `npm run build` (guard passes). Report heights at 1296px board width per row count and the worst-case caption contrast.
