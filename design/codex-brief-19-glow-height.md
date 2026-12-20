# Codex brief 19: stronger tap glow, slightly shorter board

Branch `feat/case-board`. Same guardrails as briefs 14 to 18 (read `AGENTS.md`; no commits, no git state changes, no deploy, no new dependencies or fonts; Node 22 via `PATH=/Users/David/.nvm/versions/node/v22.23.4/bin:$PATH`; do not touch the SSD; below 1100px nothing changes; Claude verifies in a browser). Edit only the wide case board (`faya-casewall.ts`, `faya-board-math.ts`, `.faya-wall-*` CSS, wall markup, tests, README section).

Current state (brief 18): soft lamp pool slides to the selected case, selected card has a halo; board is 938.81px (2 rows) and 1319.89px (3 rows) at 1296px board width; unselected covers brightness 0.45. David: **"now make glow stronger and board height a bit shorter."**

## 1. Stronger glow (keep it a soft glow, NOT a cone or beam)
- The warm pool on the cork around the selected card is barely visible. Make it clearly visible: larger (about 45% of board width), brighter warm centre (about rgba(255,214,140,.38) at the card, feathering out smoothly), so the cork grain and brown around the selected case visibly light up while the far corners stay dark.
- The selected card's own halo: stronger and wider (for example layered box-shadows: 0 0 28px rgba(255,205,120,.55), 0 0 70px rgba(255,190,100,.32), plus a gentle warm radial lift on its face), so it looks like the card is emitting light.
- Keep layering: pool between cork and cards (other cards stay crisp, not washed), halo only on the selected card. Keep the 0.9s slide, entry flicker, subtle breathing, and Calm/reduced-motion static final state. Caption contrast must stay >= 4.5:1.

## 2. Board a bit shorter
Reduce height about **15%**: at 1296px board width 2 rows about **800px** and 3 rows about **1120px** (scale with the same container approach, equal rows keep equal height). Trim vertical surplus (row gaps/headroom/bottom inset) but keep the 14px minimum inside-the-frame rule for the scaled selected bottom-row card and its glow-free shadow, no card collisions, cards evenly distributed. Update geometry tests.

## Verification you must run
`npm run format:astro`, `npm run check` (0 errors), `npm run test:faya`, `npm run build` (guard passes). Report heights at 1296px board width for 2 and 3 rows and the worst-case caption contrast.
