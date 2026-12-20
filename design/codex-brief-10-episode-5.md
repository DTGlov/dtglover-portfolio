# Codex brief 10: publish Episode 5 (The Cuckoo's Egg) on `/faya-breach/`

Guardrails as before: read `AGENTS.md`; no commits, no git state changes, no deploy, no dependencies; Node 22 (`PATH=/Users/David/.nvm/versions/node/v22.23.4/bin:$PATH`); do not touch the SSD; home page feature unchanged.

This is exactly the Episode 4 job again (see `design/codex-brief-8-episode-4.md` and how Episode 4 and the case board were implemented). Follow the same patterns and make anything that assumed four episodes generic. The case board must absorb the fifth episode with no layout change (the rail simply gets another tile; the archive wall still appears only past 8 episodes).

Episode 5 art is already in `src/assets/faya-breach/ep05/` (`clerk, disk, dusk, lab, ledger, printer` .webp 1672x941; `thumbnail.jpg` **1280x720** (not 1672x941, so use its real dimensions); `shorts/short-1..4.jpg` 1080x1920) and logged in `SOURCES.md`.

## 1. Release data (`src/data/faya-breach.ts`)
Add **FBR-005**, same shape and timed auto-release as FBR-004:
- title: `How 75 Cents Exposed a KGB Spy Ring`
- hook: `In 1986, a California research lab couldn’t account for 75 cents of computer time. Astronomer Cliff Stoll found the charge. What he couldn’t find was anyone to send the bill to.`
- `youtubeUrl`: `https://youtu.be/wgq51KE0iOc`, `publishAt`: `2026-12-30T16:00:00+00:00`, `autoRelease: true`, `verifiedPublic: false`.
- Shorts via the `shorts()` helper, ids `FBR-005-S1..S4`, no URLs, 16:00 GMT:
  1. `Why Did an Astronomer Call the FBI Over 75 Cents?` **2026-12-31**
  2. `How Do You Catch a Hacker With a Printer?` **2027-01-02**
  3. `How a Pager Inspired a Trap for a Hacker` **2027-01-07**
  4. `The Letter Addressed to a Woman Who Never Existed` **2027-01-10**
Update the README schedule/release section and tests: five episodes; Episode 5 flips to Watch only at or after 2026-12-30T16:00Z; its Shorts never show Watch without a URL. Total Shorts is now 20 (one live: FBR-001-S1).

## 2. Page (`src/pages/faya-breach.astro`, `src/data/faya-art.ts`)
- Add **05** as a public chapter. Label "The 75 cents". Base `lab` ("An empty computer lab with green-screen terminals and red chairs at dusk."), clue `printer` ("A dot-matrix printer feeding a long fold of green-bar paper."), inset `ledger` ("A blank sheet of fanfold paper with a red pencil and a few lines of tiny figures."), strip `clerk`, before "Find the missing 75 cents.", after "Who was the bill for?". Hotspot on the printer output (try about `[0.74, 0.62]`; check it is not clipped by the slanted wedge edge nor under the inset). Truthful alt text from the plates (clerk: "A dark-haired man in round glasses studies a printout in front of a green terminal.").
- Chapter nav now has five items. At 375px it must not scroll the page horizontally (e.g. 2x2 plus one full-width, or a compact wrapping layout; keep 44px touch targets and keyboard order).
- Add **Film 05 / The 75 cents** to the case board: cover `ep05/thumbnail.jpg`, the shared `ReleaseLink` timed flip, card copy = the hook above verbatim. Board rail tile `05`, Shorts reel with the four covers, titles and dates. Cover alts: "Illustrated cover: a man on the telephone above an FBI agent. The FBI call, over 75 cents?", "…a dot-matrix printer above a man at a green terminal. The printer trap, how do you catch a hacker?", "…a pager beside a coffee mug above a woman in a yellow jumper. The pager, what kept him online?", "…an envelope in a letterbox above a typewriter. The letter, who was it for?".
- Fix anything hard-coded to four episodes (selectors, counters like `01 / 04`, grids, `:nth-child`, hash ids, tests). Default selection stays "newest released".

## 3. Spread
Add the six `ep05` plates to the page-wide spread (34 plates total: 8, 8, 6, 6, 6). Extend the page count, interleave so neighbours differ, keep every existing rule (never over clickables, one window, lazy, `alt=""`, `aria-hidden`, calm/keyboard/touch parity, no layout shift, about 36 panels max, cap on markup).

## 4. Guard and docs
`scripts/check-faya-dist.mjs` and tests: authorise exactly five episode URLs (add `https://youtu.be/wgq51KE0iOc`) plus the existing live Short; still fail on any other YouTube URL, `/Volumes/`, `file://`, `faya-breach-local`, AppleDouble file names.

## Verification you must run
`npm run format:astro`, `npm run check` (0 errors), `npm run test:faya`, `npm run build` (guard passes). Confirm `dist/` has the Episode 5 URL only in `dist/faya-breach/index.html` and no `/Volumes/`. Report changed files. You cannot bind a server: Claude verifies in a browser.
