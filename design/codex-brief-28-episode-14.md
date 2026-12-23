# Codex brief 28: publish Episode 14 (Barbara Mackle) on `/faya-breach/`

Guardrails as before: read `AGENTS.md`; no commits, no git state changes, no deploy, no dependencies; Node 22 (`PATH=/Users/David/.nvm/versions/node/v22.23.4/bin:$PATH`); do not touch the SSD; home page feature unchanged. Content job only: do not restyle the case board, chalkboard or spread. Work on the current branch `feat/episode-14`. This is a real kidnapping with a living survivor: use only the wording given here, do not embellish.

This is the Episode 13 job again, minus the second-board work which already exists: see `design/codex-brief-27-episode-13.md` and how Episode 13 landed (`git show 8a9e48b --stat`). Make anything that assumed thirteen episodes or 52 Shorts generic. Board 2 now holds two cases: tab "13–14", heading "CASE FILES 13–14".

Episode 14 art is in `src/assets/faya-breach/ep14/` (`motel, ford, knock, road, ransom, pines, bay, phone, ringing, search` .webp 1672x941 (10 plates); `thumbnail.jpg` **1280x720**; `shorts/short-1..4.jpg` 1080x1920), logged in `SOURCES.md`.

## 1. Release data
Add **FBR-014**, same shape and timed auto-release as FBR-013:
- title: `She Was Buried Alive. The FBI Had to Find Her.`
- hook: `Police recovered the entire $500,000 ransom. They still had no idea where Barbara Mackle was buried.`
- `youtubeUrl`: `https://youtu.be/q0doFVutCd4`, `publishAt`: `2027-01-26T16:00:00+00:00`, `autoRelease: true`, `verifiedPublic: false`, status `scheduled`.
- Shorts via `shorts()`, ids `FBR-014-S1..S4`, no URLs, 16:00 GMT:
  1. `Why Did It Get Quieter as They Buried Her Alive?` **2027-01-26**
  2. `Why Did a White Ford Make Her Mother Open the Door?` **2027-01-28**
  3. `Police Found the $500,000. Where Was Barbara?` **2027-01-30**
  4. `What Did Barbara Mackle Ask After Three Days Underground?` **2027-02-02**
Update README schedule and tests for fourteen episodes (Episode 14 flips to Watch only at or after 2027-01-26T16:00Z; its Shorts never show Watch without a URL; 56 Shorts total, one live: FBR-001-S1). FBR-012-S4, FBR-013-S4 and FBR-014-S3 share 30 Jan; that is intended. This is the first February date: check any date formatting or sorting handles it.

## 2. Page
- Add **14** as a public chapter, nav label "Mackle". Base `ford` ("A white sedan parked outside a brick motel at dusk, one window lit."), clue `knock` ("A hand in a dark suit knocks on a green motel door."), inset `ransom` ("An open brown suitcase packed with bundles of banknotes."), strip `search` ("Men in shirts and ties search a pine forest among orange leaves."), before "A knock at the door.", after "Where is Barbara?". Hotspot about plate `[0.55, 0.5]` on the front of the car. **Hotspot coordinates are fractions of the plate image, not of the visible box** (visible box about plate x 0.24 to 0.72). Keep the dot visible and clear of the inset and caption at 1024x768 and 375px; report the final value. Use non-clashing import names (e.g. `mackleFord`, `mackleKnock`, `mackleRansom`, `mackleSearch`).
- Chapter nav has fourteen items: at 375px the 2-column grid, no page-level horizontal scroll, 44px+ targets. Desktop wrapping must stay tidy.
- Add **Film 14 / Mackle**: cover `ep14/thumbnail.jpg`, shared `ReleaseLink` timed flip, card copy = the hook verbatim, rail tile `14`, wide-wall card (second on board 2), Shorts reel with four covers, titles, dates. Episode cover alt: "Illustrated cover: a young woman in a red collar lies looking up at a shaft of light between wooden boards beside the words 3 days underground". Short cover alts (`shortAlts`):
  1. "Illustrated cover: a close view of a wide hazel eye above wooden boards. Buried alive, why did it get quieter?"
  2. "Illustrated cover: a white sedan outside a lit motel above a worried woman. The white Ford, why she opened the door."
  3. "Illustrated cover: a young woman in profile looking upward above a red dirt road through pine woods. $500,000 recovered, where was Barbara?"
  4. "Illustrated cover: a face looking up in blue shadow above fallen oak leaves. After three days, she had one question."
- Fix anything hard-coded to thirteen episodes.

## 3. Spread
Add all 10 `ep14` plates to the pool in `ComicPage.astro` (keep the round-robin rule, update the comment and README counts). Do not change the mosaic grid or any spread rule.

## 4. Guard and docs
`scripts/check-faya-dist.mjs` and tests: authorise exactly fourteen episode URLs (add `https://youtu.be/q0doFVutCd4`) plus the existing live Short; still fail on any other YouTube URL, `/Volumes/`, `file://`, `faya-breach-local`, AppleDouble file names. README release section and schedule include Episode 14 and its Shorts.

## Verification you must run
`npm run format:astro`, `npm run check` (0 errors), `npm run test:faya`, `npm run build` (guard passes). Confirm the Episode 14 URL appears only in `dist/faya-breach/index.html` and no `/Volumes/`. Report changed files and the final hotspot value. You cannot bind a server: Claude verifies in a browser.
