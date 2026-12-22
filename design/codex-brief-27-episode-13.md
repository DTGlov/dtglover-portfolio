# Codex brief 27: publish Episode 13 (Norco) on `/faya-breach/`, first use of the second case board

Guardrails as before: read `AGENTS.md`; no commits, no git state changes, no deploy, no dependencies; Node 22 (`PATH=/Users/David/.nvm/versions/node/v22.23.4/bin:$PATH`); do not touch the SSD; home page feature unchanged. Do not restyle the case board, chalkboard or spread. Work on the current branch `feat/episode-13`.

This is the Episode 12 job again: see `design/codex-brief-26-episode-12.md` and how Episode 12 landed (`git show f093307 --stat`: `src/data/faya-breach.ts`, `src/data/faya-art.ts`, `src/components/faya/ComicPage.astro`, `scripts/check-faya-dist.mjs`, `tests/faya-breach.test.mjs`, `README.md`). Make anything that assumed twelve episodes or 48 Shorts generic.

Episode 13 art is in `src/assets/faya-breach/ep13/` (`air, bank, chase, cockpit, damage, eye, mall, mirror, pilot, road, runway, truck` .webp 1672x941 (12 plates); `thumbnail.jpg` **1280x720**; `shorts/short-1..4.jpg` 1080x1920), logged in `SOURCES.md`.

## 0. Second board (new this time)
13 cases means `chunkBoards` produces two boards for the first time: 12 + 1. Review the whole two-board path and fix real bugs: board tabs, prev/next, keyboard arrows/Home/End crossing boards, hash links `#film-norco`, strings and pins indexing, heights (board 2 has one row), the status text, and the mobile/narrow rail (one rail of 13 below 1100px, unchanged). A range of one case must not read "13–13": show "CASE FILES 13", tab "13", accessible label "Case 13", status "Showing case 13". The initially shown board stays the one holding the default case. Add tests for the single-case label and the 12+1 chunking.

## 1. Release data
Add **FBR-013**, same shape and timed auto-release as FBR-012:
- title: `The Bank Robbery That Forced a Police Helicopter Down`
- hook: `On May 9, 1980, five men robbed a bank in Norco, California. Police chased a yellow pickup toward the mountains. Then the men in the truck opened fire on the helicopter tracking them.`
- `youtubeUrl`: `https://youtu.be/pguB1sEOqi8`, `publishAt`: `2027-01-23T16:00:00+00:00`, `autoRelease: true`, `verifiedPublic: false`, status `scheduled`.
- Shorts via `shorts()`, ids `FBR-013-S1..S4`, no URLs, 16:00 GMT:
  1. `Did the $20,000 Ever Make It Into the Getaway Truck?` **2027-01-23**
  2. `How Did a Bank Teller Call Police in Plain Sight?` **2027-01-25**
  3. `Why Did Bank Robbers Fire at a Police Helicopter?` **2027-01-27**
  4. `He Stopped to Fix a Mirror. How Did He End Up in a Bank Heist?` **2027-01-30**
Update README schedule and tests for thirteen episodes (Episode 13 flips to Watch only at or after 2027-01-23T16:00Z; its Shorts never show Watch without a URL; 52 Shorts total, one live: FBR-001-S1). FBR-012-S4 and FBR-013-S4 share 30 Jan; that is intended.

## 2. Page
- Add **13** as a public chapter, nav label "Norco". Base `chase` ("Police cars chase a yellow pickup along a highway toward dry mountains."), clue `damage` ("A cracked side mirror on a green van reflects two figures in a car park."), inset `pilot` ("A sheriff's pilot in a helmet and mirrored glasses looks out from a helicopter cockpit."), strip `truck` ("A yellow pickup kicks up dust with two armed silhouettes in its bed."), before "Stop the pickup.", after "Who is firing?". Hotspot about plate `[0.55, 0.5]` over the police cars. **Hotspot coordinates are fractions of the plate image, not of the visible box** (visible box about plate x 0.24 to 0.72). Keep the dot visible and clear of the inset and caption at 1024x768 and 375px; report the final value. Use non-clashing import names (e.g. `norcoChase`, `norcoDamage`, `norcoPilot`, `norcoTruck`).
- Chapter nav has thirteen items: at 375px the 2-column grid with the odd last item spanning, no page-level horizontal scroll, 44px+ targets. Desktop wrapping must stay tidy.
- Add **Film 13 / Norco**: cover `ep13/thumbnail.jpg`, shared `ReleaseLink` timed flip, card copy = the hook verbatim, rail tile `13`, wide-wall card (first card on board 2), Shorts reel with four covers, titles, dates. Episode cover alt: "Illustrated cover: a masked gunman in the bed of a yellow pickup aims a rifle at a police helicopter beside the words $20,000 heist". Short cover alts (`shortAlts`):
  1. "Illustrated cover: a yellow pickup above stacks of banknotes on a bank counter. Where's the $20,000?"
  2. "Illustrated cover: a worried woman on a cream telephone above a small bank beneath mountains. She saw the robbery, how could she call?"
  3. "Illustrated cover: a sheriff's helicopter above a yellow pickup kicking up dust. They hit the chopper, but why?"
  4. "Illustrated cover: a cracked van mirror showing two figures, above a man glancing sideways at the wheel. A broken mirror, a stolen van."
- Fix anything hard-coded to twelve episodes (counters, grids, hash ids, tests).

## 3. Spread
Add all 12 `ep13` plates to the pool in `ComicPage.astro` (keep the round-robin rule, update the comment and README counts). Do not change the mosaic grid or any spread rule.

## 4. Guard and docs
`scripts/check-faya-dist.mjs` and tests: authorise exactly thirteen episode URLs (add `https://youtu.be/pguB1sEOqi8`) plus the existing live Short; still fail on any other YouTube URL, `/Volumes/`, `file://`, `faya-breach-local`, AppleDouble file names. README release section and schedule include Episode 13 and its Shorts.

## Verification you must run
`npm run format:astro`, `npm run check` (0 errors), `npm run test:faya`, `npm run build` (guard passes). Confirm the Episode 13 URL appears only in `dist/faya-breach/index.html` and no `/Volumes/`. Report changed files, any second-board bugs you fixed, and the final hotspot value. You cannot bind a server: Claude verifies in a browser.
