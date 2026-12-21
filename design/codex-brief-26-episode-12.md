# Codex brief 26: publish Episode 12 (Caller 102) on `/faya-breach/`

Guardrails as before: read `AGENTS.md`; no commits, no git state changes, no deploy, no dependencies; Node 22 (`PATH=/Users/David/.nvm/versions/node/v22.23.4/bin:$PATH`); do not touch the SSD; home page feature unchanged. Content job only: do not restyle the case board, chalkboard or spread. Work on the current branch `feat/episode-11`.

This is exactly the Episode 11 job again: see `design/codex-brief-25-episode-11.md` and how Episode 11 landed (`git show HEAD --stat`: `src/data/faya-breach.ts`, `src/data/faya-art.ts`, `src/components/faya/ComicPage.astro`, `scripts/check-faya-dist.mjs`, `tests/faya-breach.test.mjs`, `README.md`). Make anything that assumed eleven episodes or 44 Shorts generic. The board now has **12 cases**, exactly filling the third row (9 to 12 height, no CSS change expected); confirm `boardRows`, string pairs and the wall heading ("CASE FILES 01–12") are right. A 13th case is not added yet; do not build a second board unless something already requires it, but confirm the 12-card board is complete and tidy.

Episode 12 art is in `src/assets/faya-breach/ep12/` (`booth, car, cord, dial, lights, listener, meters, night, phone` .webp 1672x941 (9 plates; a `slip` plate was deliberately NOT copied, it is a blank card); `thumbnail.jpg` **1280x720**; `shorts/short-1..4.jpg` 1080x1920), logged in `SOURCES.md`.

## 1. Release data
Add **FBR-012**, same shape and timed auto-release as FBR-011:
- title: `How a Hacker Made Sure He Was Caller 102`
- hook: `Imagine finally getting through to a radio station. You’re caller 101. Caller 102 wins a brand-new Porsche.`
- `youtubeUrl`: `https://youtu.be/ABtPGTJnOmM`, `publishAt`: `2027-01-20T16:00:00+00:00`, `autoRelease: true`, `verifiedPublic: false`, status `scheduled`.
- Shorts via `shorts()`, ids `FBR-012-S1..S4`, no URLs, 16:00 GMT:
  1. `How Did a Hacker Make Sure He Was Caller 102?` **2027-01-20**
  2. `He Won a Porsche. Why Was the FBI Already Looking for Him?` **2027-01-23**
  3. `Which Three Songs Could Win You a Porsche?` **2027-01-26**
  4. `How Did a Supermarket Clerk Catch a Wanted Hacker?` **2027-01-30**
Update README schedule and tests for twelve episodes (Episode 12 flips to Watch only at or after 2027-01-20T16:00Z; its Shorts never show Watch without a URL; 48 Shorts total, one live: FBR-001-S1).

## 2. Page
- Add **12** as a public chapter, nav label "Caller 102". Base `booth` ("A radio host in headphones works a mixing desk with a row of cream telephones above a Los Angeles skyline."), clue `car` ("A red convertible sports car parked on a palm-lined street."), inset `listener` ("A woman in a yellow shirt holds a cream phone to her ear in a green kitchen."), strip `lights` ("A row of lit red and amber studio phone buttons beside a microphone."), before "You’re caller 101.", after "Who controls the lines?". Hotspot about plate `[0.35, 0.55]` over the row of phones on the desk. **Hotspot coordinates are fractions of the plate image, not of the visible box** (visible box about plate x 0.24 to 0.72). Verify in the built page that the dot is fully visible, not clipped by the wedge edge, and clear of the inset and caption at 1024x768 and 375px; move it only as far as needed and report the final value. Use non-clashing import names (e.g. `callerBooth`, `callerCar`, `callerListener`, `callerLights`).
- Chapter nav has twelve items. At 375px keep the 2-column grid (twelve is even), no page-level horizontal scroll, 44px+ targets, keyboard order unchanged. Desktop wrapping must stay tidy.
- Add **Film 12 / Caller 102** to the board and film list: cover `ep12/thumbnail.jpg`, shared `ReleaseLink` timed flip, card copy = the hook verbatim, rail tile `12`, wide-wall card (12th: third row), Shorts reel with four covers, titles, dates. Episode cover alt: "Illustrated cover: a figure in an FBI jacket seen from behind beside a red convertible under palm trees, beneath the words He won. Now what?". Short cover alts (`shortAlts`):
  1. "Illustrated cover: a worried woman in a yellow shirt on a kitchen phone above a red sports car. Caller 101, one call from a Porsche."
  2. "Illustrated cover: a red convertible on a palm-lined street above a tied manila envelope. He won a Porsche, the FBI wanted him."
  3. "Illustrated cover: a record turntable above a red sports car. Three songs, one Porsche."
  4. "Illustrated cover: a tense man in a white shirt and teal tie above a supermarket entrance. He got away, then he came back."
- Fix anything hard-coded to eleven episodes (counters like `01 / 11`, grids, hash ids, tests).

## 3. Spread
Add all 9 `ep12` plates to the pool in `ComicPage.astro` (keep the round-robin rule, update the comment and README counts). Do not change the mosaic grid or any spread rule.

## 4. Guard and docs
`scripts/check-faya-dist.mjs` and tests: authorise exactly twelve episode URLs (add `https://youtu.be/ABtPGTJnOmM`) plus the existing live Short; still fail on any other YouTube URL, `/Volumes/`, `file://`, `faya-breach-local`, AppleDouble file names. README release section and schedule include Episode 12 and its Shorts.

## Verification you must run
`npm run format:astro`, `npm run check` (0 errors), `npm run test:faya`, `npm run build` (guard passes). Confirm the Episode 12 URL appears only in `dist/faya-breach/index.html` and no `/Volumes/`. Report changed files and the final hotspot value. You cannot bind a server: Claude verifies in a browser.
