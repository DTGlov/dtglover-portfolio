# Codex brief 12: publish Episode 7 (Banco Río) on `/faya-breach/`

Guardrails as before: read `AGENTS.md`; no commits, no git state changes, no deploy, no dependencies; Node 22 (`PATH=/Users/David/.nvm/versions/node/v22.23.4/bin:$PATH`); do not touch the SSD; home page feature unchanged.

This is exactly the Episode 6 job again (see `design/codex-brief-11-episode-6.md` and how Episode 6 was implemented). Follow the same patterns; make anything that assumed six episodes generic. The case board takes a seventh tile with no layout change (archive wall still only past 8 episodes).

Episode 7 art is already in `src/assets/faya-breach/ep07/` (`bank, brother, captives, empty, eyes, glass, guard, listen, phone, team` .webp 1672x941; `thumbnail.jpg` **1280x720**; `shorts/short-1..4.jpg` 1080x1920) and logged in `SOURCES.md`.

## 1. Release data (`src/data/faya-breach.ts`)
Add **FBR-007**, same shape and timed auto-release as FBR-006:
- title: `How 5 Bank Robbers Escaped Hundreds of Police Officers`
- hook: `Hundreds of police officers surrounded Banco Río. Then a security guard called from inside the bank. He said the robbers were gone.`
- `youtubeUrl`: `https://youtu.be/jP81qyYhAbQ`, `publishAt`: `2027-01-05T16:00:00+00:00`, `autoRelease: true`, `verifiedPublic: false`.
- Shorts via `shorts()`, ids `FBR-007-S1..S4`, no URLs, 16:00 GMT:
  1. `Why Was This Bank Robber So Calm?` **2027-01-05**
  2. `The Bank Robbers Ordered Pizza. Who Ate It?` **2027-01-08**
  3. `The Skateboard Bag That Gave a Bank Robber Away` **2027-01-11**
  4. `The Guard Called From Inside the Bank. The Robbers Were Gone.` **2027-01-14**
Update README and tests for seven episodes (Episode 7 flips to Watch only at or after 2027-01-05T16:00Z; its Shorts never show Watch without a URL; 28 Shorts total, one live: FBR-001-S1).

## 2. Page (`src/pages/faya-breach.astro`, `src/data/faya-art.ts`)
- Add **07** as a public chapter, nav label "Banco Río". Base `bank` ("Police tape and patrol cars outside Banco Río on a sunny street in San Isidro."), clue `empty` ("The bank’s empty banking hall: a toppled chair, queue posts and silent counters."), inset `phone` ("A hand holds a small mobile phone in front of police cars outside the bank."), strip `eyes` ("A man’s watchful eye as he holds a phone to his ear."), before "Hundreds outside.", after "Who was still inside?". Hotspot on the bank’s glass front. **Hotspot coordinates are fractions of the plate image (not of the visible box)**; the visible box shows roughly plate x 0.24 to 0.72. Use about `[0.45, 0.42]`, which avoids the bottom-right inset and the caption; verify in the built page that the dot is fully visible, not clipped by the wedge edge, and clear of the inset/caption at desktop (1024x768) and 375px.
- Chapter nav has seven items: at 375px a clean grid (2 columns, last item full width), no page-level horizontal scroll, 44px+ targets, keyboard order unchanged.
- Add **Film 07 / Banco Río** to the case board: cover `ep07/thumbnail.jpg`, shared `ReleaseLink` timed flip, card copy = the hook verbatim, rail tile `07`, Shorts reel with four covers, titles, dates. Cover alts: "Illustrated cover: a man in a grey suit on the phone, legs crossed in an armchair, above a close-up of his eyes. The bank robber, why so calm?", "…a delivery man holding stacked pizza boxes above the same man at a desk. The pizza order, who ate it?", "…a woman at a window watching a television with a dog beside it. She knew that bag, what did she see on TV?", "…a hand holding a mobile phone outside Banco Río above masked police in a patrol car. The guard called, how did they get out?".
- Fix anything hard-coded to six episodes (counters like `01 / 06`, grids, hash ids, tests).

## 3. Spread
Add `ep07` plates to the page-wide spread without letting the DOM grow without bound: keep roughly 40 lazy panels at most (deterministic selection, every episode represented, each episode contributes at least its scene plates). Extend the page count if needed; keep all rules (never over clickables, one window, lazy, `alt=""`, `aria-hidden`, neighbours differ, calm/keyboard/touch parity, no layout shift). Document the selection rule in a comment and in the README.

## 4. Guard and docs
`scripts/check-faya-dist.mjs` and tests: authorise exactly seven episode URLs (add `https://youtu.be/jP81qyYhAbQ`) plus the existing live Short; still fail on any other YouTube URL, `/Volumes/`, `file://`, `faya-breach-local`, AppleDouble file names.

## Verification you must run
`npm run format:astro`, `npm run check` (0 errors), `npm run test:faya`, `npm run build` (guard passes). Confirm the Episode 7 URL appears only in `dist/faya-breach/index.html` and no `/Volumes/`. Report changed files. You cannot bind a server: Claude verifies in a browser.
