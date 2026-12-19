# Codex addendum: Faya Breach creative direction (read after the handoff)

The handoff above is the requirement. This addendum is the art direction, set by David: **"the most visually memorable and cinematic section of my portfolio."** Push it. Do not make a card grid with a hero image. Make a film still that breaks through the page.

## Already done by Claude (do not redo, do not read the SSD)
- Art is copied to `src/assets/faya-breach/` (`ep01/`, `ep02/`, each with `thumbnail.jpg` and `shorts/short-1..4.jpg`). Plates are 1672x941 WebP: `ep01/{shock,eyes,tray,paper}.webp`, `ep02/{lift,latch,worker,dark}.webp`. `SOURCES.md` there is the source/crop/use map: keep it accurate if you add crops. Do not touch the SSD at all; the site must build with it unplugged.
- Unreleased Episode 3 plates are in `src/assets/faya-breach-local/ep03/{night,glass,officer,room}.webp`, **git-ignored**. Load them only in dev via `import.meta.glob` (so a fresh clone and every production build have none). `import.meta.env.PROD` must produce zero references, zero bytes in `dist`. The third chapter exists only in dev and is labelled "Local preview, not public".
- Share image: `public/og/faya-breach.jpg` (1200x630, built from public art). Wire it as `og:image` and `twitter:card=summary_large_image` for `/faya-breach/` via a new optional `image` prop on `Layout.astro` (default behaviour for other pages unchanged; use absolute URL only if `Astro.site` is set, else a root-relative path).
- `.gitignore` already lists the local folder.

## What the art actually contains (use it)
- **Ep1 `eyes`**: extreme close-up, eyes behind rectangular glasses glancing down-left, warm skin, teal window left. **`tray`**: cream printer, near-black empty tray with a teal paper guide on the right. **`paper`**: same printer, a thick stack with a sheet curled out, Dhaka skyline and flag through the window. **`shock`**: the official's face as he reads, red folder behind.
- **Ep2 `lift`**: blue gantry crane, orange container hung from a yellow spreader over a white lorry, flat blue sky. **`latch`**: macro of the container door latch, silver bolts, a ship and crane far left. **`worker`**: hard-hat worker looking up, crane and ship behind. **`dark`**: dim server room, window with cranes at dusk, orange light bars on server racks.
- Ink contours are crisp; never blur, grade or filter the art to hide seams. The only treatments allowed are the reveal mask, a restrained scrim behind type, and a subtle change of focus (below).

## Concept: "The clue under your cursor"
A detective noticing what everyone else missed. The visitor does that with a pointer.

### Home feature (between work and About), `FayaBreachFeature`
- **Break the page.** The section ignores the 1200px column: full-bleed ink (`#09131D`, identical in light and dark themes) with slanted top and bottom edges (`clip-path` polygon, about 3deg) that cut into the neighbours with a negative overlap, plus a 6px vermilion cut running along the diagonal edge. A thin ivory keyline sits 12px inside it, like a comic gutter.
- **Composition (desktop):** left 62%: wide editorial crop of `eyes` as the stable base. Over it, one diagonal wedge (CSS `clip-path: polygon(...)` driven by `--rx` and `--ry`) opens onto `paper` (the full printout) under the pointer, with a hairline ivory edge and one vermilion edge. Right 38% in the negative space: label `YOUTUBE / FAYA BREACH` (Courier New Bold style, tracking), headline **What did the printer know?** in Impact-style condensed caps at `clamp(56px, 8vw, 128px)`, a 16px+ line of copy, the **Explore the series →** link, and an inset of the empty `tray` in a slanted frame with a vermilion edge, peeking over the boundary of the section.
- **Caption swap:** a Courier evidence tag pinned to the art reads "Friday. Nothing." and swaps to "Saturday. 35 instructions." when the wedge is open. Keep the face still: no parallax on the base plate beyond 8px, so the paper feels like the clue.
- Persistent clue marker (a small vermilion ring with a plus) at the hotspot, a visible **Reveal clue** button (real `<button>`, `aria-pressed` for pinned), 44px minimum.
- **Touch (375px):** stack a deliberately reframed portrait crop (use `object-position`, no new art) above the headline; the clue marker is a tap target that toggles the paper state; native vertical scroll is never blocked (`touch-action: pan-y`, no pointer capture).

### `/faya-breach/` page: opening frame
- Edge-to-edge stage, `min-height: min(100svh, 920px)`. The first static frame (no JS, reduced motion) must already look like a documentary poster: `FAYA` in paper white and `BREACH` in vermilion, Impact-style, stacked at the edge of composed negative space; tagline "True stories of cybercrime, heists and the people who uncovered them."; one primary route **Watch the current film** that jumps to the featured episode.
- **Title entrance** (once, ~700ms, CSS only): letters of FAYA arrive on a hard 1-frame stagger (`steps()`), then BREACH cuts in along the vermilion diagonal like a gutter wipe. Never repeats. Skipped in reduced motion or calm mode.
- **Chapter selector** shaped like a film slate: three numbered tabs `01 THE HEIST`, `02 THE CYBERATTACK`, `03 UNDERCOVER` (03 dev only). Each switches the stage (resting plate, hotspot geometry, caption pair) with a clean cut, not a crossfade carousel. Episode selection, reveal and Watch remain three separate controls.
- **Reveal choreography:** one `requestAnimationFrame` loop on the stage, two custom properties `--rx` and `--ry` (0 to 1, clamped to the art), ease ~220ms, freeze with `IntersectionObserver` when off-screen, ease home on pointerleave. Depth shifts 8 to 14px max on background plate vs foreground tag only. Click/tap pins; second tap or Escape unpins. Keyboard focus on the hotspot button opens the same reveal.
  - 01 The heist: wedge across `eyes` reveals `paper`. Caption "Friday. Nothing." to "Saturday. 35 instructions."
  - 02 The cyberattack: base `lift`; as the pointer crosses the **latch** hotspot (place the hotspot over the latch's position, define in data as fractional coords, and use `latch` as an in-wedge macro), part of the port gives way to `dark` with a small `worker` close-up inset. Caption "7,500 containers. Where do they go?" Keep crane geometry rigid: no tilt, no scale on that plate.
  - 03 Undercover (dev): `glass` to `room`/`officer`.
- **Precise change of focus:** outside the wedge, the base plate drops to ~0.72 brightness and ~0.8 saturation through an overlay (not a filter on the art itself) so the clue pops; inside it stays full strength.
- **One-time hint sweep:** the first time the stage is 60% visible, if the pointer is coarse or hasn't moved, sweep the wedge once across the stage (900ms) to teach the interaction. Cancel on first interaction. Never in reduced motion or calm mode.
- No autoplay sound, no matrix rain, no skulls, no fake terminal code, no constant glitching, no neon, no heavyweight video, no global grain or amber wash. The pointer stays the normal pointer: **do not** attach the portfolio's custom cursor dot to this section (suppress it inside the stage).

### Below the stage (page)
1. **Featured episode:** big `thumbnail.jpg` as the Watch art (a `<picture>`-style Astro `Image`), left; right: number, title, the hook sentence from the data, status chip, and the Watch / Coming soon control. Never overlay headings on the lettered thumbnail.
2. **Film strip:** numbered frames `01`, `02`, (03 dev only) as 16:9 frames with sprocket-hole edges drawn in CSS and a one-sentence hook each. Select a frame to change the Shorts row below. Keep it a real list with `aria-current`.
3. **Shorts reel:** horizontal, scroll-snap, 9:16 covers at 180px wide, each with its own status (Coming soon / Watch on YouTube ↗). A scroll hint at 375px, 44px controls, no autoplay.
4. **Creator note:** quieter typography on warm paper `#FFF4DC` (a calm block of its own, text `#09131D`, 18px, max 62ch). Use the handoff's sentence ("I created Faya Breach to tell the human stories behind cybercrime. I turn court records, interviews and reporting into illustrated films, one scene at a time.").
5. **Channel link** only when `channelUrl` is set. Clear **Back to portfolio** link at the top and bottom.

## Type and colour tokens (scoped under `.faya`)
Ink `#09131D`, paper `#FFF4DC`, vermilion `#FF492F`, monitor blue `#87C4D5`. Display `Impact, "Haettenschweiler", "Arial Narrow Bold", sans-serif-condensed`; supporting `"DIN Condensed", "Bahnschrift", "Arial Narrow", sans-serif`; evidence labels `"Courier New", Courier, monospace` bold. Paragraphs in the site's Geist at 16px or larger. Do not ship or reference any font file. Everything must hold in both portfolio themes (the section is fixed ink/paper in both; surrounding chrome follows the theme).

## Data and release states
- `src/data/faya-breach.ts`: typed catalogue from `Release_seed.json` semantics (episodes FBR-001, FBR-002 and their four Shorts each; titles from the handoff's Local_assets/seed: the four Ep1 Shorts "$81 Million Moved. Why Was the Printer Silent?", "Five Payments Went Through. Why Did $20 Million Come Back?", "The Bank Called New York. Why Didn’t Anyone Answer?", "The Evidence Was Supposed to Disappear at 6 AM"; the four Ep2 Shorts "How Do You Lose 7,500 Containers in Plain Sight?", "How a Power Cut Saved a Copy of Maersk’s Directory", "Why Maersk Shipped Windows by Courier", "A $300 Demand. A $250–300 Million Hit."). Per item: `status`, `youtubeUrl|null`, `publishAt|null` (offset-aware ISO), `verifiedPublic: boolean`. Channel URL null.
- Pure `getReleaseState(item, now)` returns `coming-soon` (no date), `scheduled` (date known, show Accra/GMT time in a `<time datetime>`), or `watch` (only when `verifiedPublic` and a valid direct https YouTube URL on `youtube.com`/`youtu.be`). A passed date alone never flips to Watch. Invalid URLs collapse to coming-soon and log a build warning.
- Add `npm run test:faya` using `node:test` with Node 22's native TS stripping (no new dependencies) that covers: all scheduled, one public film, both public, a Short going live later, missing URLs, invalid hosts, offset parsing. Fixtures live only in the test file.
- README: a short **Updating Faya Breach at release** section: edit the data file, set URL, date and `verifiedPublic` per item, rebuild, then the grep check for private paths in `dist`.
- Build-time guard: a small script (`scripts/check-faya-dist.mjs`, run in `npm run build`'s post step or a separate `npm run check:faya-dist`) that fails if `dist` contains `/Volumes/`, `file://`, `faya-breach-local`, `ep03`, `._`, or any `youtube.com/watch` URL not backed by a verified item.

## Accessibility and robustness
- No-JS: stage shows both frames side by side with captions, episode links and facts usable. With JS the `.js` class upgrades it to the reveal stage.
- Reduced motion and calm mode: immediate state swap (or the side-by-side frames), no eased wedge, no sweep, no entrance.
- Everything operable by keyboard, touch and mouse; visible focus rings (vermilion on ink); `aria-pressed` on the pin; `aria-live="polite"` for the caption swap (single announcement, not on every pointermove).
- Header: add a **YouTube** link to `/faya-breach/` that stays visible at 375px (the current rule hides everything except LinkedIn; extend it so the YouTube link remains, keeping the header on one row). Homepage intro and `#about` copy per the handoff.
- Do not preload YouTube players or request anything from YouTube on load.
- First image priority: `loading="eager"` + `fetchpriority="high"` on the hero base plate only; all else lazy. Provide `sizes`, widths and alt text that describes the art.

## Verification you must run (report results honestly)
`npm run format:astro`, `npm run check` (0 errors), `npm run build`, `npm run test:faya`, the dist grep above, and confirm `dist` has no Episode 3 art. You cannot bind a server in your sandbox: say so, and Claude will do the browser checks at 375, 768 and 1440, both themes, keyboard, reduced motion and no-JS.

## Channel links supplied by David (scheduled, not yet public)
- FBR-001 episode: `https://youtu.be/9QhW_kqJn1k`
- FBR-002 episode: `https://youtu.be/K3QxGHDY4yc`
- Put them in `src/data/faya-breach.ts` as `youtubeUrl` with `verifiedPublic: false` and `publishAt: null` (David has not given release times). Shorts URLs stay null. Channel URL stays null.
- While `verifiedPublic` is false these URLs must appear **nowhere** in the built output: not in HTML, hidden attributes, JSON, client JS or social tags. Pass only render-safe view models (no raw URL for unverified items) from the data layer to components and scripts. Extend the dist guard to fail if either video ID appears in `dist` while its item is unverified, and cover this in `test:faya`.
- Flipping an item to `verifiedPublic: true` (with the date optional) is all David does at release to turn on **Watch on YouTube ↗**.

## David's later decision: timed auto-release (OVERRIDES anything above that conflicts)
David wants the site to flip itself from **Coming soon** to **Watch on YouTube ↗** at the publish time, so he does not have to push a change at release. This replaces the handoff rule "a date passing alone does not prove publication" for the two episodes below, and replaces my earlier "URLs must appear nowhere until verified" rule for them.

- FBR-001 (Bangladesh Bank): `publishAt: "2026-12-19T16:00:00+00:00"`, url `https://youtu.be/9QhW_kqJn1k`
- FBR-002 (Maersk): `publishAt: "2026-12-20T16:00:00+00:00"`, url `https://youtu.be/K3QxGHDY4yc`
- Both at 16:00 GMT (Accra is GMT). Shorts have no times: they stay **Coming soon** with null URLs. Channel URL null.
- Add per-item `autoRelease: boolean` (true for these two episodes). State logic in the pure `getReleaseState(item, now)`: `watch` if (`verifiedPublic` and valid URL) OR (`autoRelease` and valid URL and `now >= publishAt`); else `scheduled` (date known, shown in a `<time datetime>` as "Sat 19 Dec, 16:00 GMT") ; else `coming-soon`. Items with `autoRelease` false keep the strict verified-flag rule. Ep3 stays excluded from production.
- **Build-time render** uses the build clock, so a rebuild after the time ships Watch directly. **Client upgrade:** one tiny script (reuse the single site script, no new dependency) finds every `[data-release-at]` element, and if `Date.now() >= releaseAt` flips it live on load; otherwise `setTimeout` to the exact instant (clamp to the 2^31-1ms setTimeout limit by re-arming) and also re-check on `visibilitychange` and `pageshow` so sleeping tabs and bfcache are right. The flip swaps the Coming soon block for the Watch link, announces once via `aria-live="polite"`, and never reloads the page. No network requests, no YouTube embeds or preloads.
- For `autoRelease` items the watch URL is rendered into a `data-watch-url` attribute only (as a plain https URL, validated to youtube.com/youtu.be at build) plus the pre-built hidden Watch markup is NOT used; the script builds the anchor with `rel="noopener noreferrer"` and `target="_blank"`. Without JavaScript, visitors see Coming soon until the next rebuild (state this in the README).
- Update `test:faya` for: before time, exact instant, after time, timezone offsets (e.g. the same instant written as `+02:00`), invalid URL with autoRelease, Shorts without dates stay coming-soon, fixed `now` injection only (never real time).
- Update the dist guard: the two episode URLs MAY now appear for the autoRelease episodes only; they must not appear for any other item, and `/Volumes/`, `file://`, Episode 3 and local-only paths must still fail the build.
- README: "Timed release" section explaining the 16:00 GMT flip, the no-JS caveat, and how to add a time or URL later.

## Interrupted previous run
A first Codex run was stopped part-way. These files may already exist and may be incomplete: `src/components/FayaBreachFeature.astro`, `src/components/faya/`, `src/data/faya-art.ts`, `src/data/faya-breach.ts`, `src/pages/faya-breach.astro`. Inspect them, keep what is sound, finish the rest, and fix anything that conflicts with this addendum. Do not start over blindly.
