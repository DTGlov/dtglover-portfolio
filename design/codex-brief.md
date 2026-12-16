# Codex brief: implement the approved portfolio revamp (mock v5)

You are the programmer. The owner (David) approved the visual design in `design/portfolio-mock-v5.html`. Implement it in this Astro project. Read `AGENTS.md` first and obey it. Then read the whole mock file: it is the visual and content spec (HTML, CSS, copy, JS behaviour). Match it closely. Do not redesign.

## Guardrails (strict)
- Work only inside this repo, on the current branch (`feat/portfolio-revamp`). **Never commit, push, stash, checkout, or change git state.** The owner reviews the diff.
- **No new npm dependencies.** No animation libraries. Plain CSS and TypeScript only. Astro's built-in `astro:assets` is fine.
- Do not edit `AGENTS.md`, `package.json` dependencies, `.github/`, or anything under `design/` (read-only reference).
- Do not touch the Hubtel or Sika source repositories or anything outside this folder.
- Do not deploy.
- Content must stay accurate: copy comes from the mock (approved) and from the existing `src/pages/work/hubtel.astro` and `sika.astro`. Do not invent metrics, testimonials, screenshots or statuses. Hubtel is professional team work; David owns the Pay Small Small mobile implementation. Sika: web live, iOS in development; built first with Claude, paused, then revived with ChatGPT (never imply inherited from another engineer). Galen Pulse and Tripmor: "in development, not released".
- Run `npm run format:astro`, `npm run check` and `npm run build` at the end and fix every error. Report the results honestly.

## Assets already in place (do not recreate)
- Font: `public/fonts/Geist.ttf` (variable, weights 100-900). Use `@font-face` with `font-display: swap`, preload it in the layout.
- Screenshots in `src/assets/projects/{hubtel,sika,galen,tripmor}/`. Import them through Astro image tooling (`astro:assets` `<Image>`), always with width/height, descriptive alt, `loading="lazy"` except above the fold. The files named `design-*.png` are **design previews** (my interactive mocks with invented demo data), not live app screenshots: they must carry the visible "Design preview" label from the mock; other Galen/Tripmor/Sika/Hubtel files are real app screenshots ("In the app").
- Brand/images in `public/images/` (hubtel.png, sika.svg, pixel-character.png). Pixel avatar only, no photograph.

## What to build
Replace the current look with the v5 design (light only, Geist, per-project themes). Keep all existing URLs working: `/`, `/work/hubtel/`, `/work/sika/`, `404`, and add `/work/galen/` and `/work/tripmor/`.

### Structure (suggested; keep it clean and typed)
- `src/data/projects.ts`: one typed array for the four projects (slug, name, card eyebrow and blurb, status label, theme colours `pb/pi/pa` as in the mock's `APP` object, motif kind `health|travel|fintech|savings`, facts, hero lead, summary paragraphs, hero-reel screenshots with `designPreview` flag, and case-study content). Galen and Tripmor use the "rich" case structure from the mock (`problem`, `walk`, `principles`, `built`, `stack`, `status`, `disc`, `next`). Hubtel and Sika use a "prose" case structure that ports the **existing wording verbatim** from their current pages (hero, facts, banner text, sections, lists, callouts, CTAs such as "Explore Sika" to https://sika-dlrl.vercel.app/), laid out in the new design. Hubtel/Sika keep their existing screenshots in a reel.
- `src/pages/work/[slug].astro` with `getStaticPaths` for all four; delete the old `hubtel.astro` and `sika.astro`. Per-page `<title>` and meta description (keep the existing ones for Hubtel/Sika; write accurate ones for Galen and Tripmor from the mock copy).
- Components: `Logo.astro` (the pixel "DG" mark exactly as in the mock, including the colour-cycling accent pixel, blinking dot and hover wave), `Header`, `Footer`, `ProjectCard`, `CaseStudy` (renders hero reel, facts, and for rich cases the problem / what it does / decisions / how it's built / where it is now / next project sections; for prose cases the ported sections), plus small pieces as needed. Remove components and CSS that are no longer used (`Gallery`, `Icon` if unused, old classes).
- Styles: replace `src/styles/global.css` (you may split into imported files: tokens, base, home, case). Use the mock's tokens and per-project theme variables (e.g. `[data-project="galen"]` sets `--pb --pi --pa`). Body copy at least 16px; small uppercase eyebrow/label text may be 13-14px.
- Client scripts as TypeScript modules in `src/scripts/` loaded with Astro `<script>` tags: cursor light + dot (fine pointers only), hero phone parallax, card tilt/shine/inner parallax, card expand panel, ambient per-project motifs (SVG sets and ECG/plane from the mock), toast loop in the hero, About clock, process chat typing + replay, scroll reveal, notification stack, preference switches.

### Card -> page behaviour (important)
- Project cards on the home page are real `<a href="/work/<slug>/">` links.
- Plain click with motion allowed: FLIP-expand a full-screen themed panel from the card's rectangle (like the mock), fetch the project page, inject its case-study markup into the panel, `history.pushState` to `/work/<slug>/`. Close (✕ button, Esc, or browser Back) collapses the panel back to the card's rectangle, restores `/`, restores focus to the card. Panel is `role="dialog"` `aria-modal="true"` with focus moved in on open, focus kept inside, body scroll locked while open.
- Modifier clicks, middle click, calm mode, failed fetch, or no JS: fall back to normal navigation to `/work/<slug>/`.
- Directly visiting `/work/<slug>/` renders the same case study as a full themed page (theme variables on the page, ambient motifs unless calm), with the header, a "Back to selected work" link and the footer. In the panel, hide the header and show only the ✕.
- "Read the case study" CTA in the hero scrolls to the case sections (anchor link with smooth scroll that respects reduced motion). "Next project" at the end of a case goes to that project's page.

### Preferences and motion
- "Calm mode" switch and "Custom cursor" switch in the Process section (`role="switch"`, keyboard operable, `aria-checked`). Persist both in `localStorage` (guard for failure). Calm mode defaults to ON when `prefers-reduced-motion: reduce`. In calm mode: no animation or transitions beyond instant state changes, no ambient motifs, no parallax or tilt, no custom cursor, reveal elements visible immediately, chat shows all messages. `cursor: none` only applies when the custom cursor is enabled on a fine pointer.
- Everything must work with keyboard and touch: cards, panel, switches, notification stack (Enter/Space toggles, also expands on hover/focus), chat replay, reel scrolling (focusable, scroll-snap). No hover-only essential interactions.
- Hero phone images and card screenshots must not cause layout shift (use width/height).

### Home page sections (as in the mock)
Header (Logo + pill nav + LinkedIn) -> Hero ("Apps with a point of view.", lead, CTAs, three tilting phones with sliding toasts) -> Selected work ("Today" date eyebrow built client-side with a sensible static fallback; four cards: Hubtel wide, Sika narrow, Galen Pulse narrow, Tripmor wide) -> About bento (avatar, About copy, live Accra clock, stack chips, Now building) -> Process (copy + switches + chat) -> Along the way (notification stack) -> Footer.

## Documentation
- Update `README.md` briefly if it describes the old design/structure.
- Update `src/assets/projects/galen/` and `src/assets/projects/tripmor/` with a short `README.md` each (like the existing ones): which files are design previews with invented demo data versus real app screenshots; never add real photos, health readings, weights or private places; use demo data only.

## Definition of done
- `npm run format:astro`, `npm run check` (0 errors) and `npm run build` pass; no unused imports/files left behind.
- All four project pages and the home page build; links and anchors resolve.
- The result visibly matches `design/portfolio-mock-v5.html` in light mode at desktop and at a 375px viewport (single-column, reels scroll horizontally, panel full-screen).
- Finish with a concise report: files added/changed/removed, anything you could not match to the mock and why, and the exact command results.
