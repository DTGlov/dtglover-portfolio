# Codex brief 9: "case board" episode display (one stage + hidden-scrollbar rail)

Guardrails as before: read `AGENTS.md`; no commits, no git state changes, no deploy, no dependencies, no animation libraries; Node 22 (`PATH=/Users/David/.nvm/versions/node/v22.23.4/bin:$PATH`); do not touch the SSD; the home page feature stays unchanged; keep all existing behaviour not mentioned here (wedge clue reveal, chapter nav, timed release for every episode, Shorts reels and reel button, page-wide comic spread, theme tokens, calm mode, no-JS fallbacks, dist guard).

## Problem
Each new episode currently adds a full-width film card **and** a film-strip tile, so the page keeps growing and the same list appears twice. David wants an episode display that scales to many episodes, looks great and animates well.

## Direction
Replace the stacked featured cards + film strip with a **case board**: one featured **stage** (the selected episode) and a **rail** of episode tiles. The page height stays constant as episodes are added. The **Shorts** section below follows the selected episode (reuse the existing Shorts groups and selection logic; the rail is the new selector).

### Data-driven
Everything is generated from the episode catalogue in `src/data/faya-breach.ts` / `faya-art.ts` (no hand-written per-episode markup). Adding an episode must be: add data + art, nothing else.

### The stage
- Two-column composition like today's film card: slanted-edge cover art on the left (`clip-path`), copy on the right: label (`Film 0N / …`), title (Impact-style display), synopsis, the shared `ReleaseLink` (Coming soon + date, or Watch). Fixed `min-height` equal to the tallest episode so swapping never shifts layout.
- **Default selection:** the newest episode that is released (Watch state at build time and client time); if none is released, the earliest upcoming one. Support `#film-<key>` in the URL (select on load and on `hashchange`) and keep the existing "Watch the current film" link working.
- **Swap animation:** a slanted **wipe** in the same visual language as the clue reveal: the outgoing stage is cut away along a slanted edge (`clip-path: polygon(...)` transition about 320 ms ease-in-out), the incoming one wipes in from the opposite side (about 420 ms, `cubic-bezier(.7,0,.2,1)`), and the status stamp ("Coming soon" or "Watch") does a small slam (scale 1.8 to 1 with slight rotation, about 350 ms) after the wipe. Only `clip-path`, `transform`, `opacity`. Never animate layout. Make the animation interruptible (rapid clicks must not stack timers or leave half-clipped stages).
- All episodes' stage panels stay in the DOM (only the selected one visible) so timed-release timers keep working for all of them. `role="tabpanel"`, labelled by its tab.

### The rail (this is the part David was specific about)
Tiles in one horizontal row: case number (Impact), cover thumbnail, short title, tiny status chip ("Coming soon" or "Watch now"). Tile at least 44px tall touch target; the selected tile is lifted (translateY -6px) with a vermilion border/underline. Hover (fine pointer): lift and tilt a couple of degrees with a spring ease. Press feedback on touch.

**The scrollbar must NOT be visible, but horizontal scrollability must be obvious.** Hide the bar (`scrollbar-width: none`, `::-webkit-scrollbar { display: none }`) and use all of these cues together:
1. **Peeking tile:** size tiles so that, whenever the rail overflows, the last visible tile is **cut off by roughly 30 to 45 percent** at the right edge (for example tile width `calc((100% - 3 * gap) / 3.4)` desktop, about 2.4 per view on a 375px phone). If everything fits, no cues are shown.
2. **Edge fades:** a mask or pseudo-element fade (paper/ink surface color via theme tokens) on the side(s) that have more content, driven by `data-more-start` / `data-more-end` set from scroll position. Fades must not cover tiles' tappable area or block pointer events.
3. **Arrow buttons:** circular 44px prev/next buttons overlaying the rail edges (real `<button>`s, `aria-label="Previous episodes"/"Next episodes"`, visible focus ring). Each hides (opacity 0, `pointer-events: none`, `tabindex=-1`) when there is nothing further in that direction. They scroll by roughly one tile-width times two (smooth; instant in calm/reduced motion).
4. **Position counter + progress line:** under the rail, a mono label "02 / 04" (current selected index of total) and a thin progress line showing the scroll window's position and size (a "thumb" made with a div, not the native bar; `aria-hidden`). It updates on scroll via `requestAnimationFrame` throttling, no layout thrash.
5. **One-time nudge:** the first time the rail is 60% in view (IntersectionObserver, unobserve after), it scrolls about 56 px to the right and back (about 700 ms) to show it moves. Skip in calm mode and `prefers-reduced-motion`. Do not run if the user already scrolled it.
6. **Swipe label on touch:** a small label "Swipe for more →" (14px mono) shown only on coarse pointers while overflow exists and the user has not yet scrolled; remove it after the first scroll.
7. **Mouse drag to scroll** with `cursor: grab/grabbing` on fine pointers (pointer events; suppress the click that ends a drag; never hijack vertical page scrolling; do not capture horizontal wheel unless `shiftKey`/trackpad delta is horizontal; `overscroll-behavior-x: contain`).

Use `scroll-snap-type: x proximity` and `scroll-snap-align: start`; `scroll-padding` so the selected tile centres or aligns cleanly; when the selection changes, scroll the selected tile into view (centred when possible).

### Semantics and keyboard
`role="tablist"` (aria-orientation horizontal) on the rail, tiles `role="tab"` with `aria-selected`, `aria-controls` the stage panel, roving `tabindex`. Left/Right arrows move and select, Home/End jump, Enter/Space select. Selecting also switches the Shorts reel group and updates the URL hash (`history.replaceState`, no scroll jump). Escape does nothing special. Focus rings stay visible above fades and the spread.

### Archive (only when it matters)
When there are **more than 8** episodes, show a "Show all N cases" button (below the rail, `aria-expanded`) that re-lays the rail as a wrapping grid, newest first, with a staggered tile reveal (transform/opacity, about 40 ms stagger, instant in calm). With 8 or fewer, the button is absent. Cover this threshold in a unit test (pure helper).

### Calm mode, reduced motion, no-JS
- Calm/reduced motion: instant swap (no wipe, no slam, no nudge, no tilt/lift transitions; selection is shown by border/underline only), arrow scroll is instant, fades stay (static).
- **No JavaScript:** show today's stacked film cards exactly as now and hide the rail, stage chrome and arrows (progressive enhancement: JS adds a class that switches to board mode). The Shorts section keeps showing the existing no-JS markup.

### Theme and layout
Both themes through the existing `--f-*` tokens. No horizontal page scroll at 375px (the rail scrolls inside its own box), no layout shift, body copy at least 16px, decorative mono labels at least 13px. Stage and rail sit above the page-wide spread; the spread must still cover the (now shorter) page: if the spread's page count is derived from a constant, derive it from layout height or update it. Remove dead code and CSS from the old stack/strip.

### Tests and checks
Add pure helpers with tests in `tests/faya-breach.test.mjs` for: default selection (newest released else earliest upcoming), prev/next/roving index with wrap rules, progress-thumb maths (scrollLeft/scrollWidth/clientWidth to start/size fractions), `shouldShowArchive(count)`, and hash parsing. Run `npm run format:astro`, `npm run check` (0 errors), `npm run test:faya`, `npm run build` (dist guard passes). Report changed files. You cannot bind a server: Claude will verify in a browser.
