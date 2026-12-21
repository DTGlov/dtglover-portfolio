# Codex brief 24: publish Episode 10 (Antwerp diamond heist) on `/faya-breach/`

Guardrails as before: read `AGENTS.md`; no commits, no git state changes, no deploy, no dependencies; Node 22 (`PATH=/Users/David/.nvm/versions/node/v22.23.4/bin:$PATH`); do not touch the SSD; home page feature unchanged. Content job only: do not restyle the case board, chalkboard or spread.

This is exactly the Episode 9 job again: see `design/codex-brief-23-episode-9.md` and how Episode 9 landed (`git show HEAD --stat`: `src/data/faya-breach.ts`, `src/data/faya-art.ts`, `src/components/faya/ComicPage.astro`, `scripts/check-faya-dist.mjs`, `tests/faya-breach.test.mjs`, `README.md`). Make anything that assumed nine episodes or 36 Shorts generic. The board has 10 cases (third row, 9 to 12 height, no CSS change expected); confirm `boardRows`, string pairs and the wall heading ("CASE FILES 01–10") are right.

Episode 10 art is in `src/assets/faya-breach/ep10/` (`august, boots, call, litter, paper, phone, road, vault` .webp 1672x941 (8 plates); `thumbnail.jpg` **1280x720**; `shorts/short-1..4.jpg` 1080x1920), logged in `SOURCES.md`.

## 1. Release data
Add **FBR-010**, same shape and timed auto-release as FBR-009:
- title: `How a Bag of Trash Exposed a $100 Million Diamond Heist`
- hook: `August Van Camp wanted to know who kept dumping rubbish on his land. On a Monday morning in Belgium, he found an envelope bearing three words. Antwerp Diamond Center.`
- `youtubeUrl`: `https://youtu.be/e2aGNCHZ8R8`, `publishAt`: `2027-01-14T16:00:00+00:00`, `autoRelease: true`, `verifiedPublic: false`, status `scheduled`.
- Shorts via `shorts()`, ids `FBR-010-S1..S4`, no URLs, 16:00 GMT:
  1. `How Did a Rubbish Complaint Help Crack a $100 Million Diamond Heist?` **2027-01-14** (David confirmed 14 Jan)
  2. `How Do You Keep a Diamond Heist Suspect Talking Until Police Arrive?` **2027-01-16**
  3. `Why Did a Diamond Thief Rent His Own Safe Deposit Box?` **2027-01-19**
  4. `Why Were the Lights On Inside the Antwerp Vault?` **2027-01-21**
Update README schedule and tests for ten episodes (Episode 10 flips to Watch only at or after 2027-01-14T16:00Z; its Shorts never show Watch without a URL; 40 Shorts total, one live: FBR-001-S1). If any test or code assumes Short dates never precede their episode, relax it only if needed and say so.

## 2. Page
- Add **10** as a public chapter, nav label "Antwerp". Base `litter` ("A torn black bin bag spills envelopes and a bottle across frosty leaves beside a motorway."), clue `vault` ("A steel vault door with a six-spoke wheel and a red alarm button."), inset `paper` ("A gloved hand picks up a cream envelope from the frosty leaves."), strip `phone` ("A dark desk phone on a wooden counter beside a jug of apples."), before "Just rubbish.", after "What was inside?". Hotspot on the torn mouth of the bag, about plate `[0.32, 0.45]`. **Hotspot coordinates are fractions of the plate image, not of the visible box** (visible box about plate x 0.24 to 0.72). Verify in the built page that the dot is fully visible, not clipped by the wedge edge, and clear of the inset and caption at 1024x768 and 375px; move it only as far as needed and report the final value.
- Chapter nav has ten items. At 375px keep the 2-column grid (ten is even: no spanning item), no page-level horizontal scroll, 44px+ targets, keyboard order unchanged. Desktop wrapping must stay tidy.
- Add **Film 10 / Antwerp** to the board and film list: cover `ep10/thumbnail.jpg`, shared `ReleaseLink` timed flip, card copy = the hook verbatim, rail tile `10`, wide-wall card (10th: third row), Shorts reel with four covers, titles, dates. Episode cover alt: "Illustrated cover: an open bank vault with a red jewellery box and a glittering diamond on the floor beside the words $100 million gone". Short cover alts (`shortAlts`):
  1. "Illustrated cover: an angry man in a flat cap and red scarf above a torn bag spilling envelopes. A $100 million heist, he called about rubbish."
  2. "Illustrated cover: a smiling man in glasses glancing sideways in a bank lobby above two men talking. Keep him talking until the police arrive."
  3. "Illustrated cover: a grey-haired man in a dark coat in profile in a bank lobby above rows of safe deposit boxes. The thief was a tenant, why rent a box?"
  4. "Illustrated cover: fluorescent ceiling lights above a vault door. The lights were on, what did the guard find?"
- Fix anything hard-coded to nine episodes (counters like `01 / 09`, grids, hash ids, tests).

## 3. Spread
Add all 8 `ep10` plates to the pool in `ComicPage.astro` (keep the round-robin rule, update the comment and README counts). Do not change the mosaic grid or any spread rule.

## 4. Guard and docs
`scripts/check-faya-dist.mjs` and tests: authorise exactly ten episode URLs (add `https://youtu.be/e2aGNCHZ8R8`) plus the existing live Short; still fail on any other YouTube URL, `/Volumes/`, `file://`, `faya-breach-local`, AppleDouble file names. README release section and schedule include Episode 10 and its Shorts.

## Verification you must run
`npm run format:astro`, `npm run check` (0 errors), `npm run test:faya`, `npm run build` (guard passes). Confirm the Episode 10 URL appears only in `dist/faya-breach/index.html` and no `/Volumes/`. Report changed files and the final hotspot value. You cannot bind a server: Claude verifies in a browser.
