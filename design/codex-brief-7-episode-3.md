# Codex brief 7: publish Episode 3 on `/faya-breach/` (page, Shorts and spread)

Guardrails as before: read `AGENTS.md`; no commits, no git state changes, no deploy, no dependencies; Node 22 (`PATH=/Users/David/.nvm/versions/node/v22.23.4/bin:$PATH`); do not touch the SSD; keep the home page feature unchanged (it stays the heist teaser).

David has approved Episode 3 for the public site. The Episode 3 art is already copied into `src/assets/faya-breach/ep03/` (`desk, glass, key, night, officer, room` .webp 1672x941; `thumbnail.jpg` 1672x941; `shorts/short-1..4.jpg` 1080x1920) and logged in `src/assets/faya-breach/SOURCES.md`. The old git-ignored folder `src/assets/faya-breach-local/` still exists; stop using it, and delete the folder when finished (it is untracked and ignored; the real art now lives in `faya-breach/ep03`).

## 1. Release data (`src/data/faya-breach.ts`)
Add **FBR-003**, same shape and release logic as FBR-001/002 (timed auto-release, never invent anything):
- title: `How Police Secretly Took Over the Dark Web`
- `youtubeUrl`: `https://youtu.be/_PLEcPhpsLk`
- `publishAt`: `2026-12-25T16:00:00+00:00`, `autoRelease: true`, `verifiedPublic: false`.
- Shorts (all `youtubeUrl: null`, `autoRelease: false`, publish time 16:00 GMT, ids `FBR-003-S1..S4`):
  1. `Your Drugs Never Arrived. Who Do You Complain To?` 2026-12-26
  2. `He Got a Promotion. One Question Made Him Quit.` **2026-12-29**
  3. `Why Did Police Keep a Dark Web Market Open?` **2027-01-02**
  4. `“Please Don’t Send the Cops.” He Was Talking to Them.` **2027-01-06**
  (Use the existing `shorts(prefix, [[title, date]])` helper.) Update the README schedule text and the existing tests/fixtures so the three episodes are covered (episode 3 flips to Watch only at or after 2026-12-25T16:00Z; its Shorts stay Coming soon/scheduled with no URL).

## 2. Page (`src/pages/faya-breach.astro`, `src/data/faya-art.ts`)
- Remove the dev-only `import.meta.glob`/`import.meta.env.DEV` Episode 3 chapter. Make **03 Undercover** a normal public chapter (add it to `scenes` in `faya-art.ts` using the existing scene shape): base `glass` ("Rain-lit glasses reflect a screen."), clue `room` ("Daylight falls into a police office."), inset `officer` ("An officer in the daylight office."), before "Who is answering?", after "Look behind the screen.", hotspot about `[0.52, 0.48]` (tune so the marker is not clipped by the slanted wedge edge). The chapter nav ("The heist / The cyberattack / Undercover") shows all three at every breakpoint including 375px, no horizontal scroll.
- Add **Film 03** to the featured films list, with cover `ep03/thumbnail.jpg`, title above, status/release control identical to the others (the shared `ReleaseLink`; timed flip, `data-release-at`, `data-watch-url`), and this synopsis (taken from David's own episode description; do not embellish): "When AlphaBay disappeared, customers moved to Hansa. Customer support answered. Who was on the other side of the screen?" Film label "Film 03 / The takeover". Give it its own comic-spread caption if the film cards carry one.
- Film strip and Shorts: add the third film to the film-strip selector (reuse the thumbnail/plate), and a third Shorts reel with the four covers, titles and 16:00 GMT dates through the same components (`data-shorts` group, selection, reel scroll button, `ReleaseLink`). Cover alts must be descriptive (e.g. "Illustrated cover: a parcel on a conveyor belt, Missing drugs, who do you call?").
- Keep every existing behaviour (wedge reveal, pinning, keyboard, calm, theme tokens, reel button, timed release, no-JS markup). Anything that assumed exactly two episodes (selectors, grids, `film-strip` columns, `:nth-child` rules, spread page count, tests) must be made generic or updated.
- Update the share text/metadata only if it enumerates episodes (do not rebuild `public/og/faya-breach.jpg`).

## 3. One-spread background (`ComicPage.astro`, `faya-cutouts.ts`, styles)
Bring Episode 3 into the continuous page-wide spread: use all 22 public plates (`ep01` x8, `ep02` x8, `ep03` x6) and keep the existing rules (never over clickables, one window, lazy images, `alt=""`, `aria-hidden`, calm/keyboard/touch parity, no layout shift). The spread must lengthen to cover the taller page (generate pages from layout height or add pages), and mix the three stories so neighbours differ. Keep the markup modest (about 30 panels max).

## 4. Release guard and tests
Episode 3 is now public, so update `scripts/check-faya-dist.mjs` and its tests:
- Remove `ep03`, `FBR-003`, and the "local preview art filenames (glass|room|officer|night)" rules, since those are public now. Keep `/Volumes/`, `file://`, `faya-breach-local`, and AppleDouble file-name checks.
- The video-URL check must accept exactly the three authorised episode URLs (and no Shorts/other URLs), and still fail on any other YouTube URL.
- Update README (release section, schedule table including Episode 3 and its Shorts) and remove the "Episode 3 is dev-only" wording. Remove `src/assets/faya-breach-local/` from `.gitignore` only after deleting the folder; keep the guard's rule against that path.
- Update `SOURCES.md` so the "Local preview only" section is gone or says nothing is local-only anymore.

## Verification you must run
`npm run format:astro`, `npm run check` (0 errors), `npm run test:faya`, `npm run build` (dist guard passes). Confirm `dist/` contains the Episode 3 URL only in `dist/faya-breach/index.html` and no `/Volumes/`. Report changed files. You cannot bind a server: Claude will verify in a browser.
