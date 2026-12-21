# Codex brief 23: publish Episode 9 (Mirai) on `/faya-breach/`

Guardrails as before: read `AGENTS.md`; no commits, no git state changes, no deploy, no dependencies; Node 22 (`PATH=/Users/David/.nvm/versions/node/v22.23.4/bin:$PATH`); do not touch the SSD; home page feature unchanged. Content job only: do not restyle the case board, chalkboard or spread.

This is exactly the Episode 8 job again: see `design/codex-brief-22-episode-8.md` and how Episode 8 landed (`git show HEAD --stat`; files `src/data/faya-breach.ts`, `src/data/faya-art.ts`, `src/components/faya/ComicPage.astro`, `scripts/check-faya-dist.mjs`, `tests/faya-breach.test.mjs`, `README.md`). Fix anything that hard-codes eight episodes or 32 Shorts (a 9th wall card still fits on the second row of the 5 to 8... **careful**: 9 cases make the board three rows; the row-driven height math already defines 9 to 12 cases as 950.08px at 1296px board width, so no CSS change should be needed; verify `boardRows` and the string pairs drop nothing wrongly).

Episode 9 art is in `src/assets/faya-breach/ep09/` (`feed, friend, house, lens, orders, pad, phone, porch, press, remote, room, wait` .webp 1672x941 (12 plates); `thumbnail.jpg` **1280x720**; `shorts/short-1..4.jpg` 1080x1920), logged in `SOURCES.md`.

## 1. Release data
Add **FBR-009**, same shape and timed auto-release as FBR-008:
- title: `How a Video Game Rivalry Broke the Internet`
- hook: `Someone wanted to knock the PlayStation Network offline. So why were people who didn’t even own a PlayStation struggling to watch Netflix?`
- `youtubeUrl`: `https://youtu.be/EBDHRowkvB0`, `publishAt`: `2027-01-11T16:00:00+00:00`, `autoRelease: true`, `verifiedPublic: false`, status `scheduled`.
- Shorts via `shorts()`, ids `FBR-009-S1..S4`, no URLs, 16:00 GMT:
  1. `Why Did the FBI’s Evidence Disappear in Alaska?` **2027-01-11**
  2. `How Did an Attack Aimed at PlayStation Disrupt Netflix?` **2027-01-13**
  3. `How Could You Steal a Minecraft Server’s Players in One Weekend?` **2027-01-17**
  4. `What Was Your Security Camera Sending Out?` **2027-01-20**
Update README schedule and tests for nine episodes (Episode 9 flips to Watch only at or after 2027-01-11T16:00Z; its Shorts never show Watch without a URL; 36 Shorts total, one live: FBR-001-S1).

## 2. Page
- Add **09** as a public chapter, nav label "Mirai". Base `house` ("An autumn street: a blue house with a red front door and a tree shedding yellow leaves."), clue `lens` ("A security camera under the eaves, its dark lens glinting beside the red door."), inset `room` ("A television showing a loading spinner over a desert sunset."), strip `press` ("A hand pressing play on a remote control on a yellow sofa."), before "Looks like any house.", after "What was it sending?". Hotspot on the red front door, about plate `[0.50, 0.45]`. **Hotspot coordinates are fractions of the plate image, not of the visible box** (visible box about plate x 0.24 to 0.72). Verify in the built page that the dot is fully visible, not clipped by the wedge edge, and clear of the inset and caption at 1024x768 and 375px; move it only as far as needed and report the final value.
- Chapter nav has nine items. At 375px keep the clean 2-column grid (the odd last item must span both columns, as in the seven-item layout), no page-level horizontal scroll, 44px+ targets, keyboard order unchanged. On desktop the nav may wrap; keep it tidy (no single orphan jammed against the edge).
- Add **Film 09 / Mirai** to the board and film list: cover `ep09/thumbnail.jpg`, shared `ReleaseLink` timed flip, card copy = the hook verbatim, rail tile `09`, wide-wall card (9th card: third row; wall heading becomes "CASE FILES 01–09"), Shorts reel with four covers, titles, dates. Episode cover alt: "Illustrated cover: a man’s glasses and worried eyes beside an unplugged power cord and the words Evidence gone?". Short cover alts (`shortAlts`):
  1. "Illustrated cover: a figure in a dark coat carrying a parcel down an office corridor above a small plane over an Alaskan river. The FBI had it, why did it disappear?"
  2. "Illustrated cover: a game controller on a bed above a remote control on a sofa. The target was PlayStation, so why did Netflix fail?"
  3. "Illustrated cover: two players at monitors showing a blocky village above a quiet fountain square. 100 players on Friday, gone by Monday?"
  4. "Illustrated cover: a close-up of a security camera lens above a house with a red door. Your security camera, what was it sending?"
- Fix anything hard-coded to eight episodes (counters like `01 / 08`, grids, hash ids, tests).

## 3. Spread
Add all 12 `ep09` plates to the pool in `ComicPage.astro` (keep the round-robin rule, update the comment and README counts). Do not change the mosaic grid or any spread rule.

## 4. Guard and docs
`scripts/check-faya-dist.mjs` and tests: authorise exactly nine episode URLs (add `https://youtu.be/EBDHRowkvB0`) plus the existing live Short; still fail on any other YouTube URL, `/Volumes/`, `file://`, `faya-breach-local`, AppleDouble file names. README release section and schedule include Episode 9 and its Shorts.

## Verification you must run
`npm run format:astro`, `npm run check` (0 errors), `npm run test:faya`, `npm run build` (guard passes). Confirm the Episode 9 URL appears only in `dist/faya-breach/index.html` and no `/Volumes/`. Report changed files and the final hotspot value. You cannot bind a server: Claude verifies in a browser.
