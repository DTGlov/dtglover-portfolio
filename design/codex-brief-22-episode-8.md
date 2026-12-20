# Codex brief 22: publish Episode 8 (The Twitter Heist) on `/faya-breach/`

Guardrails as before: read `AGENTS.md`; no commits, no git state changes, no deploy, no dependencies; Node 22 (`PATH=/Users/David/.nvm/versions/node/v22.23.4/bin:$PATH`); do not touch the SSD; home page feature unchanged. Do not restyle the case board, chalkboard or comic spread: this is a content job.

This is exactly the Episode 7 job again (see `design/codex-brief-12-episode-7.md` and how Episode 7 landed in `src/data/faya-breach.ts`, `src/data/faya-art.ts`, `src/pages/faya-breach.astro`, `tests/faya-breach.test.mjs`, `scripts/check-faya-dist.mjs`, `README.md`). Since then the page gained the wide-screen case board (`faya-casewall.ts`, `faya-board-math.ts`) and the mosaic spread (`ComicPage.astro`); both are driven by data and must simply pick up an eighth episode. Fix anything that hard-codes seven episodes, 28 Shorts, or a 7-card board (the 8th card falls on the second board row; heights are row-driven and already defined for 5 to 8 cases).

Episode 8 art is already in `src/assets/faya-breach/ep08/` (`chair, city, desk, keys, laptop, offer, room, tampa, tap, tick, train` .webp 1672x941; `thumbnail.jpg` **1280x720**; `shorts/short-1..4.jpg` 1080x1920) and logged in `SOURCES.md`.

## 1. Release data (`src/data/faya-breach.ts`)
Add **FBR-008**, same shape and timed auto-release as FBR-007:
- title: `How a 17-Year-Old Hacked Twitter’s Most Powerful Accounts` (typographic apostrophe)
- hook: `Elon Musk, Bill Gates and Barack Obama appeared to make the same offer on Twitter. Send Bitcoin and get twice as much back. The accounts were real. Who was writing the tweets?`
- `youtubeUrl`: `https://youtu.be/aNPIaxiV1lU`, `publishAt`: `2027-01-08T16:00:00+00:00`, `autoRelease: true`, `verifiedPublic: false`, status `scheduled`.
- Shorts via `shorts()`, ids `FBR-008-S1..S4`, no URLs, 16:00 GMT:
  1. `Who Was Tweeting From Musk, Gates and Obama’s Accounts?` **2027-01-08**
  2. `Why Couldn’t the Weather Service Tweet a Tornado Warning?` **2027-01-10**
  3. `Why Were One-Letter Twitter Names Worth Thousands?` **2027-01-13**
  4. `The Blue Check Was Real. So Why Was It a Scam?` **2027-01-16**
Update README (schedule table) and tests for eight episodes (Episode 8 flips to Watch only at or after 2027-01-08T16:00Z; its Shorts never show Watch without a URL; 32 Shorts total, one live: FBR-001-S1).

## 2. Page (`src/pages/faya-breach.astro`, `src/data/faya-art.ts`)
- Add **08** as a public chapter, nav label "The Twitter heist". Base `tampa` ("A quiet Tampa street at dusk: palm trees, stucco houses and a storm building over the skyline."), clue `chair` ("A dark bedroom: an empty desk chair facing a glowing monitor, a backpack against the desk."), inset `offer` ("A phone on a wooden desk shows a post with a large Bitcoin coin."), strip `keys` ("A typist’s hands on a keyboard in blue light."), before "Three real accounts.", after "Who was typing?". Hotspot on the one lit cyan window of the middle house in `tampa` (it sits at about plate `[0.41, 0.68]`). **Hotspot coordinates are fractions of the plate image, not of the visible box** (the visible box shows roughly plate x 0.24 to 0.72). Verify in the built page that the dot is fully visible, not clipped by the wedge edge, and clear of the inset and caption at desktop (1024x768) and 375px; if it collides, move it only as far as needed onto the same house and tell me the final value.
- Chapter nav has eight items: at 375px keep a clean grid (2 columns), no page-level horizontal scroll, 44px+ targets, keyboard order unchanged (the odd-item-full-width rule used for seven must not break with eight).
- Add **Film 08 / The Twitter heist** to the case board and film list: cover `ep08/thumbnail.jpg`, shared `ReleaseLink` timed flip, card copy = the hook verbatim, rail tile `08`, wide-wall card (8th card, second row), Shorts reel with four covers, titles, dates. Episode cover alt: "Illustrated cover: the words Who typed it? beside a laptop listing Elon Musk, Bill Gates and Barack Obama with blue verified ticks, above a typist’s hands." Short cover alts (use `shortAlts`):
  1. "Illustrated cover: a phone showing a Bitcoin coin above a typist’s hands. Three real accounts, who was typing?"
  2. "Illustrated cover: a storm cloud over a cornfield and a silo, a laptop at the edge of the frame. Tornado warning, why couldn’t they tweet?"
  3. "Illustrated cover: a single letter W on a card beside a coffee cup. One letter, worth thousands?"
  4. "Illustrated cover: a blue verified tick on a profile, above a man in a red shirt looking at his phone. The blue tick, what did it prove?"
- Fix anything hard-coded to seven episodes (counters like `01 / 07`, grids, hash ids, tests).

## 3. Spread
Add the `ep08` plates to the spread pool in `ComicPage.astro` so the round-robin mosaic includes the new episode (all 11 plates; keep the existing selection rule and its comment, updating counts in the comment and README). Keep every spread rule (never over clickables, one window, lazy images, `alt=""`, `aria-hidden`, no layout shift, the 11-panel mosaic per page, no upscaling). Do not change the mosaic grid.

## 4. Guard and docs
`scripts/check-faya-dist.mjs` and tests: authorise exactly eight episode URLs (add `https://youtu.be/aNPIaxiV1lU`) plus the existing live Short; still fail on any other YouTube URL, `/Volumes/`, `file://`, `faya-breach-local`, AppleDouble file names. README release section and schedule include Episode 8 and its Shorts; the README spread/board counts stay accurate.

## Verification you must run
`npm run format:astro`, `npm run check` (0 errors), `npm run test:faya`, `npm run build` (guard passes). Confirm the Episode 8 URL appears only in `dist/faya-breach/index.html` and no `/Volumes/`. Report changed files and the final hotspot value. You cannot bind a server: Claude verifies in a browser.
