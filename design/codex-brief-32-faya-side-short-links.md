# Faya Side: Shorts link straight out, with "Coming soon"

Branch feat/faya-side-catalogue; keep all uncommitted work. This replaces item 3 of brief 30.

- Every Short card links to its real Short URL from the start, released or not. No channel fallback.
- Before its release instant (`releaseDate` 00:00 GMT) the card shows "Coming soon" and the date, worded and formatted like the main video's scheduled state (`ReleaseLink.astro`). The card stays a working link.
- From that instant (and for already-public Shorts) the label is "Watch the Short ↗" with no date. Flip client-side with the existing timer in `src/scripts/faya-side-releases.ts` (also pageshow/visibilitychange); build-time output must be right for the build date.
- Label stays readable at 375px in the figcaption; no layout shift of note.
- Keep the guard strict (explicit allowlist, unapproved URLs still fail). Update tests and the README section. Remove code that only served the channel fallback.

Run `npm run test:faya`, `npm run check`, `npm run build`, `npm run format:astro:check`. No commit.
