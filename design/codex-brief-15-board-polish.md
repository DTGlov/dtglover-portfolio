# Codex brief 15: polish pass on the noir case board (two defects and "more drama")

Branch `feat/case-board`. Same guardrails as brief 14 (read `AGENTS.md`; no commits, no git state changes, no deploy, no new dependencies or fonts; Node 22 via `PATH=/Users/David/.nvm/versions/node/v22.23.4/bin:$PATH`; do not touch the SSD; below 1100px nothing changes; Claude verifies in a browser). Edit only the wide case board (`faya-casewall.ts`, `faya-board-math.ts`, the `.faya-wall-*` CSS, the wall markup, their tests and the README section).

Claude reviewed the built board at 1440x900 with 7 cases. It is a big improvement, but:

## 1. Defect: the selected card spills out of the board
When a card in the **bottom row** is selected (scaled about 1.12 and straightened) it hangs about 10px **below the board's bottom edge** (seen with case 06 on a 2-row board). Fix the geometry, not with `overflow: hidden` clipping a card. Requirement: for 2-row and 3-row boards (and 1-row if it exists), a selected bottom-row card, scaled, with its tilt removed and its drop shadow, must sit at least 14px **inside** the board's inner edge at 1100px, 1280px and 1440px+ wide, and must not collide with the card above it or with neighbours. Do this by adding bottom inset to the slot/height maths (for example a bottom padding term in `boardHeightFactor` / top positions, or a taller board per row), keeping the rule that boards with equal rows have equal height. Update the pure geometry helpers and their tests, and add a test that asserts the bottom card's scaled box fits (compute from card width/height ratio in the math).

## 2. The lamp is too subtle: make it dramatic
Today the overlay is `rgba(0,0,0,.18)` to `.32` plus a faint 16% warm pool, so the lit card barely differs from the rest. Make the effect obvious while keeping text readable:
- A clearly visible **warm light pool** around the selected card (about 40% of the board width, centre = the card), brighter at the centre.
- Everything away from the pool visibly **darker**: cork between cards and board corners down to roughly 70 to 85% black at the far corners, and cards far from the lamp dimmed to roughly 40 to 50% darkness at most. The lit card and its immediate neighbours stay bright.
- **Hard limit:** the typed captions (`01 THE HEIST`, `ON FILE`/`PENDING`) on the dimmest card must still be >= 4.5:1 against the paper after the overlay (you computed 6.85:1 at the current maximum, so there is headroom; recompute and state the new worst-case ratio in your report). Also keep the card covers recognisable, not black.
- Keep the 0.9s slide of `--lx/--ly`, the breathing, and the flicker on board entry. In Calm and reduced motion the lamp is static (no slide, no breathing, no flicker) but the same final dim/bright result.

## 3. Hot strings and pins: more punch
- Hot strings (touching the selected case) must read as clearly different from the rest at a glance: brighter `#ff3d28`, visibly thicker (about 4.2px vs 3.2px), a stronger glow (opacity about .5, a bit wider), and the travelling comet highlight clearly visible (brighter cream, slightly longer dash). Non-hot strings get a little darker/less saturated so contrast between the two sets increases.
- The selected card's pin gets a faint glow ring (a soft red halo).

## Do not change
Behaviour, ARIA, keyboard, hash, board switching, calm rules, the rail below 1100px, theme parity.

## Verification you must run
`npm run format:astro`, `npm run check` (0 errors), `npm run test:faya`, `npm run build` (guard passes). Report changed files, the worst-case caption contrast ratio, and the bottom inset you chose.
