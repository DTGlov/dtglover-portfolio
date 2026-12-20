# Codex brief 17: calibrate the case board (height, dimming, beam layering)

Branch `feat/case-board`. Same guardrails as briefs 14 to 16 (read `AGENTS.md`; no commits, no git state changes, no deploy, no new dependencies, libraries or fonts; Node 22 via `PATH=/Users/David/.nvm/versions/node/v22.23.4/bin:$PATH`; do not touch the SSD; below 1100px nothing changes; Claude verifies in a browser). Edit only the wide case board (`faya-casewall.ts`, `faya-board-math.ts`, `.faya-wall-*` CSS, wall markup, tests, README section).

Claude reviewed brief 16's build at 1440x900 with 7 cases. The spotlight concept is right and looks cinematic, but the numbers are off. David asked only for "a little taller", "a bit more dim" and a spotlight on the tapped case.

## 1. Board height is far too tall (939px for 2 rows)
The board must not exceed the viewport and must not be mostly empty cork. The "22% taller" in brief 16 was measured against a board that brief 15 had already inflated to about 770px; the correct baseline is the **brief 14 board (about 494px for 2 rows at 1296px board width)**.
New targets (scale with width using the same container-query approach, keep equal height for equal rows):
- **2 rows: about 620px at 1296px board width** (about 48% of board width).
- **3 rows: about 780px at 1296px board width** (about 60% of board width).
- Keep the 14px minimum inside-the-frame rule for the scaled selected bottom-row card and its shadow (so the bottom inset is whatever is needed for that, not more; remove the surplus inset added in brief 15 beyond that).
- Keep cards the same size they are now. Use the space for sensible row gaps and headroom above row 1 for the beam, so cards look evenly distributed in the board, not clustered at the top. Update geometry tests accordingly (heights, collisions, bottom-row clearance).

## 2. Dimming is too heavy: cork and covers are nearly black
Unselected covers are at `brightness(.45)` and the cork has become black mud, so the board lost its cork texture and the cards lost their charm. David wanted "a bit more" dim than the brief 14/15 look, not this much.
- Unselected covers: about `brightness(.66) saturate(.9)` (so they are clearly dimmer than selected but still readable as art).
- Cork and frame: bring the vignette back so the **cork grain and warm brown are clearly visible in the centre and mid areas**, darkening mainly toward the board edges and corners (roughly 55 to 70% black at the extreme corners, around 15 to 25% between cards).
- Hover (fine pointer) brightens a hovered card back to about 90%.
- Recheck the caption contrast on the dimmest card (>= 4.5:1; report the figure).

## 3. Beam layering and look
- The beam cone currently renders **above the cards**, so it ghosts and washes the cards it passes over (for example card 02 when 06 is selected). Layer it **between the cork and the cards** (above the cork texture and vignette, below all cards), so cards stay crisp and only the cork shows the shaft of light. The tighter bright **pool** stays above the **selected card only** (a soft warm lift on its face).
- Make the cone a little more visible on the cork: top alpha about .30, fading to about .10 where it reaches the card, feathered edges, apex at the board's top edge at the card's x (as now). It should visibly land on the card, with the pool and a faint halo around the card.
- Everything else from brief 16 stays: tap flash, sweep, power-on flicker, Calm/reduced-motion static final state, hot strings, marker circle, board switching, a11y, keyboard.

## Verification you must run
`npm run format:astro`, `npm run check` (0 errors), `npm run test:faya`, `npm run build` (guard passes). Report changed files, the board heights at 1296px board width for 2 and 3 rows, the cover brightness values, and the worst-case caption contrast ratio.
