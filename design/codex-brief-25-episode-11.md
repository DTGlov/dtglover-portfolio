# Codex brief 25: publish Episode 11 (Knight Capital) on `/faya-breach/`

Guardrails as before: read `AGENTS.md`; no commits, no git state changes, no deploy, no dependencies; Node 22 (`PATH=/Users/David/.nvm/versions/node/v22.23.4/bin:$PATH`); do not touch the SSD; home page feature unchanged. Content job only: do not restyle the case board, chalkboard or spread. Work on the current branch `feat/episode-11`.

This is exactly the Episode 10 job again: see `design/codex-brief-24-episode-10.md` and how Episode 10 landed (`git show f43bcaa --stat`: `src/data/faya-breach.ts`, `src/data/faya-art.ts`, `src/components/faya/ComicPage.astro`, `scripts/check-faya-dist.mjs`, `tests/faya-breach.test.mjs`, `README.md`). Make anything that assumed ten episodes or 40 Shorts generic. The board has 11 cases (third row, 9 to 12 height, no CSS change expected); confirm `boardRows`, string pairs and the wall heading ("CASE FILES 01–11") are right.

Episode 11 art is in `src/assets/faya-breach/ep11/` (`aisle, analyst, customer, floor, rack, skyline, tape` .webp 1672x941 (7 plates; a `ticket` plate was deliberately NOT copied, it has a blank white window); `thumbnail.jpg` **1280x720**; `shorts/short-1..4.jpg` 1080x1920), logged in `SOURCES.md`.

## 1. Release data
Add **FBR-011**, same shape and timed auto-release as FBR-010:
- title: `The $460 Million Mistake That Got Worse When They Tried to Fix It`
- hook: `Imagine buying 100 shares. Your broker confirms the purchase. Somewhere, a computer keeps buying. Who pays for the rest?`
- `youtubeUrl`: `https://youtu.be/zftWzS1kA5A`, `publishAt`: `2027-01-17T16:00:00+00:00`, `autoRelease: true`, `verifiedPublic: false`, status `scheduled`.
- Shorts via `shorts()`, ids `FBR-011-S1..S4`, no URLs, 16:00 GMT (titles use the typographic apostrophe style already used elsewhere):
  1. `Why Couldn’t Knight Stop a $460 Million Loss by Switching Off the Computer?` **2027-01-17**
  2. `What Was Hiding in 97 Emails Before the Market Opened?` **2027-01-19**
  3. `You Bought 100 Shares. Why Is the Computer Still Buying?` **2027-01-22**
  4. `Why Did Rolling Back a Software Update Make Things Worse?` **2027-01-25**
Update README schedule and tests for eleven episodes (Episode 11 flips to Watch only at or after 2027-01-17T16:00Z; its Shorts never show Watch without a URL; 44 Shorts total, one live: FBR-001-S1).

## 2. Page
- Add **11** as a public chapter, nav label "Knight Capital". Base `floor` ("A crowded trading floor of traders at screens full of falling red charts; one man in a white shirt leans over a desk."), clue `analyst` ("A sweating man in glasses, screens reflected in his lenses, on a busy trading floor."), inset `customer` ("A woman in a teal blouse watches a stock chart on her monitor beside a red mug."), strip `rack` ("A close view of black server racks with handles and green indicator lights."), before "Buy 100 shares.", after "Who pays for the rest?". Hotspot about plate `[0.5, 0.4]` over the crowd/screens. **Hotspot coordinates are fractions of the plate image, not of the visible box** (visible box about plate x 0.24 to 0.72). Verify in the built page that the dot is fully visible, not clipped by the wedge edge, and clear of the inset and caption at 1024x768 and 375px; move it only as far as needed and report the final value. Import names must not clash with existing ones (e.g. use `knightFloor`, `knightAnalyst`, `knightCustomer`, `knightRack`).
- Chapter nav has eleven items. At 375px keep the 2-column grid (odd last item spans both columns), no page-level horizontal scroll, 44px+ targets, keyboard order unchanged. Desktop wrapping must stay tidy.
- Add **Film 11 / Knight Capital** to the board and film list: cover `ep11/thumbnail.jpg`, shared `ReleaseLink` timed flip, card copy = the hook verbatim, rail tile `11`, wide-wall card (11th: third row), Shorts reel with four covers, titles, dates. Episode cover alt: "Illustrated cover: a sweating man in glasses with trading screens reflected in his lenses beside the words $460M gone". Short cover alts (`shortAlts`):
  1. "Illustrated cover: a close-up of a sweating trader in glasses above a trading floor. 212 orders, 4 million trades."
  2. "Illustrated cover: a wide-eyed sweating man in glasses above a desk with a keyboard and email window. 97 emails before the bell."
  3. "Illustrated cover: a woman in profile by a window above a scrolling table of trades. 100 shares, why is it still buying?"
  4. "Illustrated cover: a worried woman and a man with his hand at his chin above rows of server racks. One missed update, the fix made it worse."
- Fix anything hard-coded to ten episodes (counters like `01 / 10`, grids, hash ids, tests).

## 3. Spread
Add all 7 `ep11` plates to the pool in `ComicPage.astro` (keep the round-robin rule, update the comment and README counts). Do not change the mosaic grid or any spread rule.

## 4. Guard and docs
`scripts/check-faya-dist.mjs` and tests: authorise exactly eleven episode URLs (add `https://youtu.be/zftWzS1kA5A`) plus the existing live Short; still fail on any other YouTube URL, `/Volumes/`, `file://`, `faya-breach-local`, AppleDouble file names. README release section and schedule include Episode 11 and its Shorts.

## Verification you must run
`npm run format:astro`, `npm run check` (0 errors), `npm run test:faya`, `npm run build` (guard passes). Confirm the Episode 11 URL appears only in `dist/faya-breach/index.html` and no `/Volumes/`. Report changed files and the final hotspot value. You cannot bind a server: Claude verifies in a browser.
