# Codex brief 11: publish Episode 6 (The Cryptoqueen) on `/faya-breach/`

Guardrails as before: read `AGENTS.md`; no commits, no git state changes, no deploy, no dependencies; Node 22 (`PATH=/Users/David/.nvm/versions/node/v22.23.4/bin:$PATH`); do not touch the SSD; home page feature unchanged.

This is exactly the Episode 5 job again (see `design/codex-brief-10-episode-5.md` and how Episode 5 was implemented: data, scene, board tile, Shorts reel, spread, guard, tests, README). Follow the same patterns; make anything that assumed five episodes generic. The case board takes a sixth tile with no layout change (archive wall still only past 8 episodes).

Episode 6 art is already in `src/assets/faya-breach/ep06/` (`board, corridor, crowd, eyes, folder, gate, kitchen, laptop, plane, wheels` .webp 1672x941; `thumbnail.jpg` **1280x720**; `shorts/short-1..4.jpg` 1080x1920) and logged in `SOURCES.md`.

## 1. Release data (`src/data/faya-breach.ts`)
Add **FBR-006**, same shape and timed auto-release as FBR-005:
- title: `The Cryptoqueen and the $4 Billion OneCoin Scam`
- hook: `Ruja Ignatova boarded a flight from Sofia to Athens in October 2017. She disappeared from public view. Back on OneCoin’s website, the price kept going up. Who was setting it?`
- `youtubeUrl`: `https://youtu.be/YKUDpKP9hrY`, `publishAt`: `2027-01-02T16:00:00+00:00`, `autoRelease: true`, `verifiedPublic: false`.
- Shorts via `shorts()`, ids `FBR-006-S1..S4`, no URLs, 16:00 GMT:
  1. `The Cryptoqueen Vanished. Why Did OneCoin’s Price Keep Rising?` **2027-01-02**
  2. `Did You Just Make £900 on a Concert Ticket?` **2027-01-05**
  3. `The Two Words in OneCoin’s Spreadsheet` **2027-01-08**
  4. `What Did the Cryptoqueen Write Three Years Before She Vanished?` **2027-01-10**
Update README and tests for six episodes (Episode 6 flips to Watch only at or after 2027-01-02T16:00Z; its Shorts never show Watch without a URL; 24 Shorts total, one live: FBR-001-S1).

## 2. Page (`src/pages/faya-breach.astro`, `src/data/faya-art.ts`)
- Add **06** as a public chapter, nav label "The Cryptoqueen" (check it fits the nav button at 375px; shorten to "Cryptoqueen" if it wraps badly). Base `gate` ("A bright Sofia airport lounge: rows of empty blue seats, one red seat, an airliner on the apron."), clue `kitchen` ("A rainy Scottish kitchen: a laptop open on a wooden table beside a red mug and a framed photo."), inset `laptop` ("A laptop with a blank teal screen on a kitchen table."), strip `eyes` ("A woman in red-framed glasses studies a green screen, her eyes tense."), before "She left. The price didn’t.", after "Who was setting it?". Hotspot on the red seat in the base art (try about `[0.2, 0.68]` as a fraction of the visible scene box; check it is neither clipped by the slanted wedge edge, nor under the inset, nor under the bottom-left caption). Truthful alt text from the plates.
- Chapter nav has six items: at 375px a clean 2x3 grid (or similar), no page-level horizontal scroll, 44px+ targets, keyboard order unchanged.
- Add **Film 06 / The Cryptoqueen** to the case board: cover `ep06/thumbnail.jpg`, the shared `ReleaseLink` timed flip, card copy = the hook verbatim, rail tile `06`, Shorts reel with the four covers, titles and dates. Cover alts: "Illustrated cover: an airliner at a boarding bridge above a woman’s tense eyes. She vanished, what kept going up?", "…two concert tickets above a crowd facing a stage. £100 to £1,000, did you make £900?", "…a green spreadsheet cell reading Mined coins (real) with question marks above a woman’s eyes. Two words in OneCoin’s file.", "…an email from Ignatova to Greenwood above an airliner. The exit plan, what did she write?".
- Fix anything hard-coded to five episodes (counters like `01 / 05`, grids, hash ids, tests).

## 3. Spread
Add all ten `ep06` plates to the page-wide spread (44 plates). Raise the panel cap sensibly (it was about 36; keep DOM modest, lazy images, `alt=""`, `aria-hidden`, extend page count with the taller page; neighbours differ; never over clickables; one window; calm/keyboard/touch parity; no layout shift). If more than about 40 panels is wasteful, pick a deterministic subset but keep every episode represented.

## 4. Guard and docs
`scripts/check-faya-dist.mjs` and tests: authorise exactly six episode URLs (add `https://youtu.be/YKUDpKP9hrY`) plus the existing live Short; still fail on any other YouTube URL, `/Volumes/`, `file://`, `faya-breach-local`, AppleDouble file names.

## Verification you must run
`npm run format:astro`, `npm run check` (0 errors), `npm run test:faya`, `npm run build` (guard passes). Confirm the Episode 6 URL appears only in `dist/faya-breach/index.html` and no `/Volumes/`. Report changed files. You cannot bind a server: Claude verifies in a browser.
