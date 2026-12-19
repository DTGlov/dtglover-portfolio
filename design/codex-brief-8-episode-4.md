# Codex brief 8: publish Episode 4 (ATM heist) on `/faya-breach/` (page, Shorts, spread)

Guardrails as before: read `AGENTS.md`; no commits, no git state changes, no deploy, no dependencies; Node 22 (`PATH=/Users/David/.nvm/versions/node/v22.23.4/bin:$PATH`); do not touch the SSD; keep the home page feature unchanged (still the heist teaser).

This is exactly the Episode 3 job again (see `design/codex-brief-7-episode-3.md` and how Episode 3 was implemented: data, scene, film card, film-strip entry, Shorts reel, spread, guard, tests, README). Follow the same patterns; make everything that assumed three episodes generic.

Episode 4 art is already in `src/assets/faya-breach/ep04/` (`eyes, first, last, second, slot, street` .webp 1672x941; `thumbnail.jpg` 1672x941; `shorts/short-1..4.jpg` 1080x1920) and logged in `SOURCES.md`.

## 1. Release data (`src/data/faya-breach.ts`)
Add **FBR-004**, same shape/release logic as FBR-003 (timed auto-release; never invent):
- title: `How Hackers Stole $40 Million From ATMs in Under 24 Hours`
- `youtubeUrl`: `https://youtu.be/rL4Hz8Kz8VA`
- `publishAt`: `2026-12-28T16:00:00+00:00`, `autoRelease: true`, `verifiedPublic: false`.
- Shorts (ids `FBR-004-S1..S4`, `youtubeUrl: null`, `autoRelease: false`, 16:00 GMT, via the existing `shorts()` helper):
  1. `Why Did His Backpack Keep Getting Heavier?` **2026-12-28**
  2. `Why Did the ATMs Keep Saying Yes?` **2026-12-30**
  3. `How Many Account Numbers Did It Take to Steal $2.4 Million?` **2027-01-03**
  4. `Who Took the Photo of $800,000 in Cash?` **2027-01-05**
  Update README (schedule table) and tests so four episodes are covered (episode 4 flips to Watch only at or after 2026-12-28T16:00Z; its Shorts never show Watch without a URL).

## 2. Page (`src/pages/faya-breach.astro`, `src/data/faya-art.ts`)
- Add **04** as a public chapter (scene shape as the others). Label "The cash-out" (nav shows `04 The cash-out`). Base `first` ("A man in a dark cap and a flat backpack stands at a daytime ATM."), clue `second` ("The same man at dusk; the backpack is fuller and the ATM glows blue."), inset `slot` ("A stack of twenty-dollar notes in an ATM tray."), before "Watch the bag.", after "What changed?", hotspot on the backpack (about `[0.42, 0.62]`; verify the marker is not clipped by the slanted wedge edge and does not sit under the inset). Write truthful alt text from the plates.
- The chapter nav now has four items. At 375px they must fit without page-level horizontal scroll (wrap into 2x2 or compact the tabs; keep touch targets at least 44px and keep keyboard order).
- Add **Film 04 / The cash-out** to the featured films list: cover `ep04/thumbnail.jpg`, the shared `ReleaseLink` timed flip (`data-release-at`, `data-watch-url`), and this card copy (taken from David's description, do not embellish): "At 4:31 p.m., a man in a dark cap stops at an ATM on Broadway. By 5:28, something about his backpack has changed."
- Film strip: add the fourth film (plate: `ep04/last`, or whichever crop reads best as a still); selector label "04 / The cash-out" with the same short synopsis. Shorts: add a fourth reel (`data-shorts` group, selection, reel button, `ReleaseLink`) with the four covers, titles and dates. Cover alts descriptive (e.g. "Illustrated cover: a backpack at an ATM, Watch the bag, what changed?", "…a twenty-dollar note, The ATM said yes, who approved it?", "…stacks of cash, $2.4 million, how many account numbers?", "…cash in a suitcase on a phone, The $800,000 photo, who took it?").
- Keep all behaviours (wedge reveal, pinning, keyboard, calm, theme tokens, reel button, timed release, no-JS markup). Fix anything with a hard-coded episode count (selectors, grids, `:nth-child`, spread page count, tests).

## 3. Spread
Add the six `ep04` plates to the continuous page-wide spread (28 plates total, 8 ep01, 8 ep02, 6 ep03, 6 ep04). Extend page count to the taller page, interleave stories so neighbours differ, keep the existing rules (never over clickables, one window, lazy images, `alt=""`, `aria-hidden`, calm/keyboard/touch parity, no layout shift, modest markup, about 36 panels max).

## 4. Guard and docs
- `scripts/check-faya-dist.mjs` and its tests: authorise exactly four episode URLs (add `https://youtu.be/rL4Hz8Kz8VA`), still fail on any other YouTube URL, `/Volumes/`, `file://`, `faya-breach-local`, AppleDouble file names.
- README release section and schedule include Episode 4 and its Shorts.

## Verification you must run
`npm run format:astro`, `npm run check` (0 errors), `npm run test:faya`, `npm run build` (dist guard passes). Confirm `dist/` contains the Episode 4 URL only in `dist/faya-breach/index.html` and no `/Volumes/`. Report changed files. You cannot bind a server: Claude will verify in a browser.
