# Codex brief 5: comic-cutout reveal on `/faya-breach/` (replaces brief 4)

Same guardrails: read `AGENTS.md`; no commits, no git state changes, no deploy, no new dependencies, no animation libraries; Node 22 (`PATH=/Users/David/.nvm/versions/node/v22.23.4/bin:$PATH`); preserve the existing wedge reveal, timed releases, theme tokens, reel button; do not touch the SSD.

## David's direction (verbatim intent)
"On the homepage, moving the cursor makes a glow. On the Faya Breach page, instead of a glow, we reveal elements, but not scattered props: **the scene illustrations of the episodes**, so when I hover I see the pages like a **comic-book cutout**. The illustrations stay hidden until I hover on a section of the page, then I see the reveal. **Remove what you have on the home page YouTube section.**"

## Part 1: remove the evidence props (home page)
Delete `src/components/faya/EvidenceProps.astro`, its usage in `src/components/FayaBreachFeature.astro`, every `.faya-props`, `.faya-prop`, `.prop-*`, `.evidence-*` and `is-evidence` rule in `src/styles/faya.css`, and the matching logic in `src/scripts/faya-breach.ts`. Also revert the transparent-panel change: `.faya-feature .faya-feature-copy, .faya-feature .faya-scene-controls` should use `background: var(--f-surface)` again. The home feature must be exactly as it was before brief 4 (wedge reveal, hint, pin). Delete `design/faya-previews/evidence-drop-*.jpg`. Do not touch the portfolio's existing home-page glow.

## Part 2: comic-cutout reveal on `/faya-breach/`
Scope: `src/pages/faya-breach.astro` and its scripts/styles. **No glow on this page.** Do not add a glow, spotlight blur or radial light. The cursor reveals illustration, not light.

### Art available (public, already copied; import via Astro image tooling)
`src/assets/faya-breach/ep01/`: `shock, eyes, tray, paper, phone, server, key, reading` (.webp, 1672x941). `ep02/`: `lift, latch, worker, dark, ship, pass, hand, yard`. Do not use Episode 3 art here (production builds must never contain it; keep the existing dev-only handling untouched). Read `src/assets/faya-breach/SOURCES.md` for what each frame shows.

### Concept: "the hidden page"
Each major section of the page (opening stage, chapter/episode blocks, film strip, Shorts, creator note: choose the 4 to 6 that suit) carries a **hidden comic page**: an absolutely positioned layer behind the section's text made of 3 to 5 **panels** laid out as a real comic page (varied sizes, gutters, a slightly tilted slanted-panel or two), each panel a plate from the matching episode (chapter 1 sections use ep01 frames; chapter 2 sections use ep02; the opening/film strip/note can mix). Panels have: thick ink border, paper-white gutter, a hard offset ink shadow, tiny caption boxes in Courier Bold (decorative, `aria-hidden`; real text from the story only, e.g. "FRIDAY. NOTHING." or "A CONTAINER MOVES.", 13px+ for anything that is real copy; they are decorative, so keep them short), and rare halftone dots (CSS radial-gradient, no images).

At rest the page layer is **fully hidden** (the section looks as it does now). When the pointer moves over a section, a **cut-paper window** follows the cursor and reveals the hidden panels only inside it:
- Implement the window with a CSS `mask-image`/`clip-path` on the layer, driven by `--mx`/`--my`. It must read as **scissor-cut paper, not a soft spotlight**: an irregular, hard-edged polygon (8 to 11 jagged vertices, slightly different per section), with a thin paper-white cut edge and an ink hairline so it looks cut out of the page. Size about 340 to 420 px on desktop, scaled with `clamp()`. A second, slightly larger offset polygon in paper colour sits underneath as the "torn border" (a `drop-shadow`/pseudo-element on a wrapper, not a blur).
- The window eases toward the pointer (lerp, about 0.18) in **one shared rAF loop** (reuse the existing loop in `src/scripts/faya-breach.ts` if sensible; otherwise a single new loop). The loop must stop when no section is active and when the tab is hidden, and freeze when the section is off-screen (IntersectionObserver). The window may rotate a few degrees with horizontal velocity (clamped to ±6deg) for tactile feel.
- Entering a section: the window "snips" open (scale 0.6 to 1, 160 ms ease-out). Leaving: it closes quickly (120 ms).
- Hovering a long time is rewarded: **dwelling** about 1.2 s in one section nudges the window to expand by roughly 40% so more of the page is seen (smooth, reversible when the pointer moves quickly).
- Plates are `object-fit: cover`, shown at full colour, never dimmed. Panels inside the layer are static; only the window moves, so the user "uncovers" the page.

### Interaction parity
- **Keyboard:** when focus enters a section (`:focus-within`), the whole hidden page for that section is revealed (no window, shown calmly with a short fade) so keyboard users see the art. It hides again on blur.
- **Touch (no hover):** a drag on the section's non-interactive background moves the window under the finger without blocking vertical scroll (`touch-action: pan-y` on the layer; use pointer events only for horizontal intent, or simply reveal the full page for 3 s on first tap on a section's blank area, then hide). Choose the simpler robust approach and document it. Also, once per page load, the first section reveals itself fully for 2.5 s after it is 60% visible as a hint (skip in calm mode/reduced motion).
- **Calm mode / `prefers-reduced-motion`:** no following, no snip, no dwell growth. Instead, hovering or focusing a section simply fades the full hidden page in (opacity only, ≤ 150 ms or instant); touch: tap toggles it. Reuse the existing calm conventions (`body.calm`).
- **No JavaScript:** the hidden pages remain hidden and the page is exactly as it is now.
- Standard pointer only: no custom cursor dot inside `.faya` (already suppressed).

### Layout, theme and a11y
- The layer sits behind real content (`z-index` below text), `pointer-events: none`, `aria-hidden="true"`, panels `alt=""` (decorative; the images are already described elsewhere). Real text above it keeps contrast: where a panel would sit under body copy, give the text block its existing surface background or keep panels in the margins/gutters and behind images so the copy stays at least WCAG AA over every state. Check this in both themes.
- Both themes: gutters and borders use theme tokens (`--f-surface`, `--f-edge`) so the page reads as paper on light and as a cut sheet on dark.
- No layout shift (layer is absolutely positioned inside `position: relative` sections), no horizontal scroll at 375 px, no animation library, no new network requests. Use `loading="lazy"`/`decoding="async"` on panel images; they must not block LCP and must not be requested until the section nears the viewport (lazy). Keep added HTML/CSS reasonable: at most 6 sections x 4 panels. Reuse imports; no duplicated image files.
- Keep ≥ 16px body copy; decorative captions are exempt but still ≥ 12px.
- Keep dist guard passing; no Episode 3 art or private paths in `dist/`.

## Verification you must run
`npm run format:astro`, `npm run check` (0 errors), `npm run build` (dist guard passes), `npm run test:faya`. Add a small test for any pure helper (e.g. polygon generation or lerp clamp). Report changed files. State that you cannot bind a server; Claude will review in a browser.
