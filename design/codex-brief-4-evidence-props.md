# Codex brief 4: "Evidence drop" hover reveal on the home YouTube section

David's request: *"when the user hovers on the portfolio YouTube section, reveal elements of crime, hacking, thriller, like bundles of money, script code, ammunition etc, something that communicates what the channel is about."*

Same guardrails as before: read `AGENTS.md`, work only in this repo and branch, **no commits, no git state changes, no deploy, no new dependencies, no animation libraries**. Node 22 (`PATH=/Users/David/.nvm/versions/node/v22.23.4/bin:$PATH`). Preserve everything already built (the wedge reveal, timed releases, theme tokens, reel button). Do not touch the SSD.

## Target
`src/components/FayaBreachFeature.astro` (the full-bleed ink/paper section on the home page, class `.faya-feature`). Do **not** add this to `/faya-breach/` in this pass.

## Concept: "the evidence drops in"
Hovering the section makes a pile of case-file props land around the edges of the composition, as if someone had tipped an evidence box onto the desk: cash, code, ammunition, a cracked padlock, a USB stick, an exhibit tag. They carry the channel's subject (cybercrime, heists, undercover cases) at a glance. They must feel **drawn by the same hand as the films**: crisp ink contours, flat fills with a few hatch strokes, no gradients, no glow, no blur, no neon, no stock icons, no skulls, no matrix rain.

### The props (inline SVG, one small component, `src/components/faya/EvidenceProps.astro`)
Draw each as its own `<svg>` (own viewBox), `aria-hidden="true"`, `focusable="false"`, using only `currentColor`-free fixed fills from this palette: ink `#09131D`, paper `#FFF4DC`, vermilion `#FF492F`, monitor blue `#87C4D5`, plus two small native accents: banknote sage `#8DB596` and brass `#C9A24B`. Stroke ink contours (about 3 units at the prop's drawn size, `stroke-linejoin: round`), add 3 to 6 hatch lines per prop for the engraved comic feel.
1. **Cash bundles**: a stack of three banded bundles of notes, paper bands with a vermilion `$`, slightly fanned; one loose note curling off the top.
2. **Code card**: a tilted dark window with three title dots and about eight lines of abstract, non-functional pseudo-code in monitor blue and paper with one solid vermilion redaction bar. Use story-flavoured fragments only, e.g. `transfer( 81_000_000 )`, `// 35 instructions`, `purge --at 06:00`, `status: no_answer`. Not real exploit code. Monospace (`"Courier New", Courier, monospace` bold). The text is decorative.
3. **Ammunition**: five brass casings lying at different angles, two intact rounds, ink-contoured, a tiny vermilion primer ring on the casings.
4. **Padlock**: a cracked-open padlock with a keyhole, shackle sprung.
5. **USB stick** with a paper tag on a loop of string.
6. **Exhibit tag**: a paper evidence tag on string with "EXHIBIT B" and a handwritten-looking case line in Courier, one corner folded.
7. **Fingerprint** swirl in monitor blue on a torn paper scrap.
8. **Magnifier** with a vermilion rim lying across a loose paper edge (nods to "spotting the clue").
Keep each prop's drawn size between 90 and 220 CSS px wide on desktop (scale down with `clamp()` and `vw`). Tilt each between -22 and +22 degrees.

### Placement (desktop 1440 and 1024)
Props live in a single absolutely positioned layer inside `.faya-feature`, `pointer-events: none`, `z-index` **below the headline, copy, buttons and the clue hotspot, above the section background**. They may overlap the edges of the artwork slightly but must **never cover** the headline, the paragraph, the "Explore the series →" link, the "Reveal clue" button, the evidence caption or the hotspot. Suggested map (adjust by eye after checking screenshots): code card at top right, partly behind the headline's right edge; exhibit tag hanging from the top edge near the centre; cash bundles bottom-left under the art next to the Reveal clue row; ammunition scattered along the bottom edge and onto the copy column's lower margin; padlock and USB lower middle; fingerprint scrap and magnifier on the upper left near the slanted edge. Respect the slanted `clip-path` of the section (props must not be clipped awkwardly: keep them inside it).

### Reveal behaviour
- **Mouse (fine pointer, hover available):** `pointerenter` on the section adds `.is-evidence` (desktop only). Each prop flies in from the nearest section edge with a small overshoot, rotating into its final angle, 420 to 560 ms `cubic-bezier(.2,.9,.25,1.15)`, 45 ms stagger via `--i`. `pointerleave` retracts them quickly (200 ms, reverse stagger). Transform and opacity only.
- **Pointer parallax (very light):** while open, the existing section pointer tracking may set `--px` and `--py` (0 to 1); props shift by their own `--depth` (max 12 px). Use the single existing rAF loop in `src/scripts/faya-breach.ts` if one fits; do not add a second loop. Freeze when the section is off-screen. Never shift the base artwork.
- **Keyboard:** `:focus-within` on the section reveals the same props (no motion required to understand them).
- **Touch / no hover:** reveal once, without looping, when the section is at least 45% visible (`IntersectionObserver`, unobserve after), and also when the clue is pinned. Native vertical scrolling must never be affected (`touch-action` unchanged, no pointer capture).
- **Calm mode, `prefers-reduced-motion`:** same triggers, but the props appear instantly in their final positions: no flying, no parallax, `transition: none`.
- **No JavaScript:** props stay hidden (the section works exactly as now). Add them as a progressive enhancement only.
- Do not reveal props while the user is only scrolling past with the pointer elsewhere. Hover on the section is the trigger.

### Theme (both must work)
The section follows the theme tokens already in `src/styles/faya.css` (`--f-surface`, `--f-text`, `--f-edge`, `--f-info`, `--f-red-text`). Props keep their own fixed colours but need a hairline outline in `--f-edge` so ink contours do not vanish on the ink surface in dark mode: apply four stacked 1px `drop-shadow()` filters in `var(--f-edge)` on the layer, or equivalent. In light mode (paper surface) the ink contours read directly. Check both.

### Accessibility and performance
- Layer and every prop `aria-hidden="true"`; no text in props is announced; nothing focusable; no change to tab order.
- No layout shift: the layer is absolutely positioned and does not affect flow.
- No new network requests: inline SVG only. Keep the total added HTML under about 30 KB uncompressed; reuse `<defs>`/`<symbol>` for repeated casings.
- `will-change: transform` only while open. Remove after the retract finishes.
- Body text stays at least 16px; the prop text is decorative and exempt.

## Verification you must run
`npm run format:astro`, `npm run check` (0 errors), `npm run build`, `npm run test:faya` (add one small test if you add pure logic), and confirm the dist guard still passes. State that you cannot bind a server; Claude will review the hover behaviour in a browser at 375, 768 and 1440, in light and dark, with keyboard, with calm mode, and without JavaScript. Report changed files.
