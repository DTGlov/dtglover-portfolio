# Faya Side Studios page (Shadow theatre)

David's second YouTube channel: folklore from around the world. He approved the
**Shadow theatre** mock. Build it into the Astro site.

Branch `feat/faya-side` (already checked out). Do not commit or push. Read
`AGENTS.md` first. No new dependencies.

## Visual spec

`design/faya-side-mocks/theatre.html`, with `shared.js` and `shared.css` beside it,
is the approved design. Match it: lit paper screen, layered cut-paper scenery per
tradition with a lantern-lit cast shadow, pointer/touch lantern, eyes that open
away from the light, picture panel, copy card, row of hanging lanterns, Shorts
below, paper grain, amber dusk in the light theme and blue night in the dark theme.
Do **not** carry over the mock switcher bar, its theme button, or anything from
`road.html` / `popup.html`. Do not edit or delete anything in
`design/faya-side-mocks/` (David keeps those directions for later).

It should look unlike `/faya-breach/`. Do not change that page.

## Route and structure

- `src/pages/faya-side.astro` using the shared `Layout` (its Header theme toggle
  drives dusk/night). Title "Faya Side Studios — Folklore films by David Glover",
  image `/og/faya-side.jpg` (already made).
- `src/data/faya-side.ts`: server/build data only, never imported by client code.
  Reuse the release types and `getReleaseState` from `faya-breach.ts`.
- `src/styles/faya-side.css`, scoped under `.faya-side`.
- `src/scripts/faya-side.ts` for tabs and lantern. Small pure helpers go in their
  own module so they can be tested.
- Scenery: port the generator in `shared.js` to a TS module and render the SVG
  **at build time**, not in the browser.
- Render every story's panel server-side; the script shows one at a time. Without
  JavaScript all stories must remain readable and every link usable.
- The page needs one visible or screen-reader `h1` for the channel; each story
  title is an `h2`.

## Content

Art is in `src/assets/faya-side/<folder>/` as `cover.jpg`, `short-1.jpg`,
`short-2.jpg`; use Astro image tooling with dimensions and alt text. Only the
first story's cover is eager. `SOURCES.md` there is done.

Order, folder, scene and text (titles, tradition, hooks, alt text) are in
`shared.js` `STORIES`: hoichi (japan), buried-moon (fen), five-graveyards
(ireland), crying-woman (moat), soucouyant (island). Short titles are there too.

Release data, exactly this:

- Hōichi: released. `https://youtu.be/ZAed0gW2Ktg`, published 23 December 2026,
  `verifiedPublic: true`. David did not give a time of day, so show no time.
  Button "Watch on YouTube ↗".
- The other four main videos: no URL and no date yet. Show "Coming soon" and no
  date. Never invent either. Adding a `youtubeUrl`, `publishAt` and
  `autoRelease: true` later must be all that is needed for the same timed
  behaviour as Faya Breach (reuse `ReleaseLink.astro` and the existing timed
  client logic where practical).
- **Every Short, for every story**: links to the channel page
  `https://www.youtube.com/@FayaSideStudios`. Show the cover, title and link
  ("Watch on the channel ↗"). No date, no "coming soon", no pending label.
- Also give the page a clear link to the channel.

Nothing about The Deacon of Myrká (still in production).

## Behaviour

- Lanterns are a real tablist: click/tap, Left/Right/Home/End, roving tabindex,
  visible focus, `aria-selected`, panels linked with `aria-controls`. Focusing a
  lantern may move the light toward it.
- The list will grow: at most 10 lanterns on a string. With more, offer the next
  string with accessible controls (arrow keys cross strings). With five, show no
  extra controls. Test the chunking.
- Selecting a story updates the URL hash (`#story-<folder>`) without jumping, and
  loading with that hash selects it.
- `prefers-reduced-motion: reduce` and the site's `body.calm`: no rise/drop/sway/
  blink animation and no lantern parallax.
- The site's custom cursor dot is hidden inside `.faya-side` (see `site.ts`).
- At 375px: no horizontal page scroll, lanterns scroll sideways and the selected
  one is brought into view (without scrolling the page), body text at least 16px,
  touch targets at least 44px, vertical page scrolling over the stage still works.
- Check text contrast in both themes.

## Home page

Add a compact Faya Side Studios section after `FayaBreachFeature` on
`src/pages/index.astro`, in the Shadow style, using the Hōichi cover and linking
to `/faya-side/`. No cursor-reveal effect there. Mention the channel briefly and
accurately where the home page already introduces Faya Breach. Leave the header
navigation alone.

## Guard, tests, docs

- `scripts/check-faya-dist.mjs`: also check the side catalogue. Authorise
  `https://youtu.be/ZAed0gW2Ktg` and the exact channel URL
  `https://www.youtube.com/@FayaSideStudios` (that URL only; any other
  unapproved YouTube URL must still fail).
- `tests/faya-side.test.mjs`: release states, every Short links to the channel,
  unreleased stories have no URL/date, string chunking, guard accepts the two new
  URLs and rejects a different channel or video URL. Add it to the test script in
  `package.json` so `npm run test:faya` runs both files.
- `README.md`: a short section for the page and how to add a release.

## Verify

`npm run test:faya`, `npm run check`, `npm run build`,
`npm run format:astro:check`. You cannot start servers; say what you could not
check. End with a short summary of files changed and any judgement calls.
