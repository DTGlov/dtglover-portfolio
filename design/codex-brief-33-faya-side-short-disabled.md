# Faya Side: unpublished Shorts are not clickable

Branch feat/faya-side-catalogue; keep all uncommitted work.

A scheduled Short card must not be a link until its release instant.
- Build time, before release: no `href` (nor target/rel) on the card, so it can't be clicked, focused or opened in a new tab; mark it `aria-disabled="true"`. Carry the validated URL in a data attribute only for autoRelease items, as the main videos do. Keep the look, "Coming soon" and date; no pointer cursor, hover lift or any hover effect that suggests it opens.
- At the instant (existing timer, pageshow, visibilitychange): add href/target/rel, remove the disabled state, label "Watch the Short ↗".
- Released Shorts are unchanged. Main videos already render unlinked while scheduled; do not change them, but add a test asserting it.
- Update tests and README. Guard stays strict.

Run `npm run test:faya`, `npm run check`, `npm run build`, `npm run format:astro:check`. No commit.
