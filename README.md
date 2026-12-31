# David Tawiah Glover — Portfolio

A responsive, interactive portfolio built with Astro, TypeScript, and custom CSS.

## Development

Requires Node.js 22.12+ and npm 9.6.5+. The initial build used the already-installed Node at `/opt/homebrew/bin/node`; the machine's default shell currently selects Node 16. Select a supported installed Node version before running npm.

```sh
npm ci
npm run dev
npm run check
npm run build
npm run preview
npm run format:astro
npm run format:astro:check
```

The repository configures Prettier for `.astro` files. With the Astro and Prettier editor extensions installed, saving an Astro file formats it automatically. `npm run format:astro` formats the existing Astro files from the terminal.

## Structure

- `src/pages/index.astro`: homepage
- `src/pages/work/[slug].astro`: shared route for the project case studies
- `src/data/projects.ts`: typed project content, themes, screenshots, and case-study data
- `src/components/`: shared navigation, project cards, and case-study UI
- `src/scripts/`: progressive enhancement for preferences, motion, and the expanding project dialog
- `src/styles/global.css`: shared tokens and responsive styles
- `src/assets/projects/`: project screenshots supplied by David
- `public/images/`: symbolic pixel character

Selected work uses scrollable, responsive screenshot reels. Faya Vault uses macOS screenshots with synthetic data from the app’s isolated previews and offline guide. Design-preview images are labelled separately from real app screenshots. Hubtel screenshots containing personal information were excluded. No private source code or credentials from Hubtel or Sika are included.

Contact uses a mailto link. No database, contact-form service, analytics, or external font requests. Social links open normally. A custom domain and canonical URL can be configured when hosting is selected.

GitHub Actions checks types and builds on pull requests and main pushes. Hosting is intentionally deferred. Review and merge changes through pull requests.

## Updating Faya Breach at release

Edit `src/data/faya-breach.ts`. Each episode and Short has its own HTTPS YouTube URL, offset-aware ISO `publishAt`, `verifiedPublic` and `autoRelease` fields. Set `verifiedPublic: true` once an item is public to enable its Watch link immediately; a date is optional for verified items. Keep unavailable URLs null. Shorts are independent of their parent episode. `channelUrl` is separate and currently null.

### Timed release

David authorised automatic release for the fourteen episodes: Bangladesh Bank on **19 December 2026 at 16:00 GMT**, Maersk on **20 December 2026 at 16:00 GMT**, the dark web takeover on **25 December 2026 at 16:00 GMT**, the ATM cash-out on **28 December 2026 at 16:00 GMT**, The Cuckoo’s Egg on **30 December 2026 at 16:00 GMT**, The Cryptoqueen on **2 January 2027 at 16:00 GMT**, Banco Río on **5 January 2027 at 16:00 GMT**, The Twitter heist on **8 January 2027 at 16:00 GMT**, Mirai on **11 January 2027 at 16:00 GMT**, Antwerp on **14 January 2027 at 16:00 GMT**, Knight Capital on **17 January 2027 at 16:00 GMT**, Caller 102 on **20 January 2027 at 16:00 GMT**, Norco on **23 January 2027 at 16:00 GMT**, and Mackle on **26 January 2027 at 16:00 GMT**. Their `autoRelease: true` setting makes the build clock render Watch once due. In an already-built page, a small client timer creates the Watch link at the specified instant, including after a sleeping tab resumes. It uses the visitor's device clock and makes no network request to verify YouTube availability. The scheduled URLs are intentionally present in data attributes for these authorised items.

Without JavaScript, visitors see Coming soon until the next rebuild after release. To add a release later, enter a direct `https://youtu.be/…`, `https://www.youtube.com/watch?v=…` or YouTube Shorts URL and an ISO time with a timezone (for example `2026-12-22T16:00:00+00:00`), explicitly enable `autoRelease` if desired, and rebuild. Items without this opt-in continue to require `verifiedPublic`. All 56 Shorts have their schedule (19 Dec 2026 to 2 Feb 2027, 16:00 GMT). FBR-001-S1 is live (`https://youtube.com/shorts/pGiQdkw6gCM`, no tracking query); the others have no URLs yet and remain Coming soon even after their dates. Publishing a Short later requires David’s URL approval, updating the guard’s explicit allowlist, and opting into timed release or marking it verified public.

All dates below are at **16:00 GMT**. The fourteen films have authorised URLs and automatic release enabled; FBR-001-S1 is the only live Short.

| ID         | Title                                                       | Date       |
| ---------- | ----------------------------------------------------------- | ---------- |
| FBR-001    | How Hackers Stole $81 Million from Bangladesh Bank          | 2026-12-19 |
| FBR-001-S1 | $81 Million Moved. Why Was the Printer Silent?              | 2026-12-19 |
| FBR-001-S2 | Five Payments Went Through. Why Did $20 Million Come Back?  | 2026-12-22 |
| FBR-001-S3 | The Bank Called New York. Why Didn’t Anyone Answer?         | 2026-12-25 |
| FBR-001-S4 | The Evidence Was Supposed to Disappear at 6 AM              | 2026-12-29 |
| FBR-002    | The Cyberattack That Cost Maersk Up to $300 Million         | 2026-12-20 |
| FBR-002-S1 | How Do You Lose 7,500 Containers in Plain Sight?            | 2026-12-22 |
| FBR-002-S2 | How a Power Cut Saved a Copy of Maersk’s Directory          | 2026-12-25 |
| FBR-002-S3 | Why Maersk Shipped Windows by Courier                       | 2026-12-28 |
| FBR-002-S4 | A $300 Demand. A $250–300 Million Hit.                      | 2026-12-30 |
| FBR-003    | How Police Secretly Took Over the Dark Web                  | 2026-12-25 |
| FBR-003-S1 | Your Drugs Never Arrived. Who Do You Complain To?           | 2026-12-26 |
| FBR-003-S2 | He Got a Promotion. One Question Made Him Quit.             | 2026-12-29 |
| FBR-003-S3 | Why Did Police Keep a Dark Web Market Open?                 | 2027-01-02 |
| FBR-003-S4 | “Please Don’t Send the Cops.” He Was Talking to Them.       | 2027-01-06 |
| FBR-004    | How Hackers Stole $40 Million From ATMs in Under 24 Hours   | 2026-12-28 |
| FBR-004-S1 | Why Did His Backpack Keep Getting Heavier?                  | 2026-12-28 |
| FBR-004-S2 | Why Did the ATMs Keep Saying Yes?                           | 2026-12-30 |
| FBR-004-S3 | How Many Account Numbers Did It Take to Steal $2.4 Million? | 2027-01-03 |
| FBR-004-S4 | Who Took the Photo of $800,000 in Cash?                     | 2027-01-05 |
| FBR-005    | How 75 Cents Exposed a KGB Spy Ring                         | 2026-12-30 |
| FBR-005-S1 | Why Did an Astronomer Call the FBI Over 75 Cents?           | 2026-12-31 |
| FBR-005-S2 | How Do You Catch a Hacker With a Printer?                  | 2027-01-02 |
| FBR-005-S3 | How a Pager Inspired a Trap for a Hacker                   | 2027-01-07 |
| FBR-005-S4 | The Letter Addressed to a Woman Who Never Existed          | 2027-01-10 |
| FBR-006    | The Cryptoqueen and the $4 Billion OneCoin Scam | 2027-01-02 |
| FBR-006-S1 | The Cryptoqueen Vanished. Why Did OneCoin’s Price Keep Rising? | 2027-01-02 |
| FBR-006-S2 | Did You Just Make £900 on a Concert Ticket? | 2027-01-05 |
| FBR-006-S3 | The Two Words in OneCoin’s Spreadsheet | 2027-01-08 |
| FBR-006-S4 | What Did the Cryptoqueen Write Three Years Before She Vanished? | 2027-01-10 |
| FBR-007    | How 5 Bank Robbers Escaped Hundreds of Police Officers | 2027-01-05 |
| FBR-007-S1 | Why Was This Bank Robber So Calm? | 2027-01-05 |
| FBR-007-S2 | The Bank Robbers Ordered Pizza. Who Ate It? | 2027-01-08 |
| FBR-007-S3 | The Skateboard Bag That Gave a Bank Robber Away | 2027-01-11 |
| FBR-007-S4 | The Guard Called From Inside the Bank. The Robbers Were Gone. | 2027-01-14 |
| FBR-008    | How a 17-Year-Old Hacked Twitter’s Most Powerful Accounts | 2027-01-08 |
| FBR-008-S1 | Who Was Tweeting From Musk, Gates and Obama’s Accounts? | 2027-01-08 |
| FBR-008-S2 | Why Couldn’t the Weather Service Tweet a Tornado Warning? | 2027-01-10 |
| FBR-008-S3 | Why Were One-Letter Twitter Names Worth Thousands? | 2027-01-13 |
| FBR-008-S4 | The Blue Check Was Real. So Why Was It a Scam? | 2027-01-16 |
| FBR-009    | How a Video Game Rivalry Broke the Internet | 2027-01-11 |
| FBR-009-S1 | Why Did the FBI’s Evidence Disappear in Alaska? | 2027-01-11 |
| FBR-009-S2 | How Did an Attack Aimed at PlayStation Disrupt Netflix? | 2027-01-13 |
| FBR-009-S3 | How Could You Steal a Minecraft Server’s Players in One Weekend? | 2027-01-17 |
| FBR-009-S4 | What Was Your Security Camera Sending Out? | 2027-01-20 |
| FBR-010    | How a Bag of Trash Exposed a $100 Million Diamond Heist | 2027-01-14 |
| FBR-010-S1 | How Did a Rubbish Complaint Help Crack a $100 Million Diamond Heist? | 2027-01-14 |
| FBR-010-S2 | How Do You Keep a Diamond Heist Suspect Talking Until Police Arrive? | 2027-01-16 |
| FBR-010-S3 | Why Did a Diamond Thief Rent His Own Safe Deposit Box? | 2027-01-19 |
| FBR-010-S4 | Why Were the Lights On Inside the Antwerp Vault? | 2027-01-21 |
| FBR-011    | The $460 Million Mistake That Got Worse When They Tried to Fix It | 2027-01-17 |
| FBR-011-S1 | Why Couldn’t Knight Stop a $460 Million Loss by Switching Off the Computer? | 2027-01-17 |
| FBR-011-S2 | What Was Hiding in 97 Emails Before the Market Opened? | 2027-01-19 |
| FBR-011-S3 | You Bought 100 Shares. Why Is the Computer Still Buying? | 2027-01-22 |
| FBR-011-S4 | Why Did Rolling Back a Software Update Make Things Worse? | 2027-01-25 |
| FBR-012    | How a Hacker Made Sure He Was Caller 102 | 2027-01-20 |
| FBR-012-S1 | How Did a Hacker Make Sure He Was Caller 102? | 2027-01-20 |
| FBR-012-S2 | He Won a Porsche. Why Was the FBI Already Looking for Him? | 2027-01-23 |
| FBR-012-S3 | Which Three Songs Could Win You a Porsche? | 2027-01-26 |
| FBR-012-S4 | How Did a Supermarket Clerk Catch a Wanted Hacker? | 2027-01-30 |
| FBR-013    | The Bank Robbery That Forced a Police Helicopter Down | 2027-01-23 |
| FBR-013-S1 | Did the $20,000 Ever Make It Into the Getaway Truck? | 2027-01-23 |
| FBR-013-S2 | How Did a Bank Teller Call Police in Plain Sight? | 2027-01-25 |
| FBR-013-S3 | Why Did Bank Robbers Fire at a Police Helicopter? | 2027-01-27 |
| FBR-013-S4 | He Stopped to Fix a Mirror. How Did He End Up in a Bank Heist? | 2027-01-30 |
| FBR-014    | She Was Buried Alive. The FBI Had to Find Her. | 2027-01-26 |
| FBR-014-S1 | Why Did It Get Quieter as They Buried Her Alive? | 2027-01-26 |
| FBR-014-S2 | Why Did a White Ford Make Her Mother Open the Door? | 2027-01-28 |
| FBR-014-S3 | Police Found the $500,000. Where Was Barbara? | 2027-01-30 |
| FBR-014-S4 | What Did Barbara Mackle Ask After Three Days Underground? | 2027-02-02 |

FBR-012-S4, FBR-013-S4 and FBR-014-S3 intentionally share 30 January.

Use Node 22, then run:

```sh
npm run test:faya
npm run check
npm run build # includes the output privacy guard
# This should return no matches (rg exit code 1 means no matches):
rg -n '/Volumes/|file://|faya-breach-local' dist
```

The guard accepts exactly the fourteen authorised episode URLs plus the confirmed live Short and rejects other YouTube URLs, private paths and AppleDouble filenames. Do not import the raw catalogue into client code. `publicEpisodes()` supplies render-safe views. All fourteen chapters and their public art are included in production; Episodes 3–14 were approved by David for the public site. Asset provenance and display crops are recorded in `src/assets/faya-breach/SOURCES.md`.

The decorative spread uses a 109-plate pool across twelve inert page slots, with eleven lazy panels per page. Selection is deterministic: include every episode’s scene plates (base, clue, inset and optional strip/macro; 54 total), then two explicitly selected supporting plates for each of Episodes 1–7 and all seven remaining Episode 8 plates and eight remaining Episode 9 plates and four remaining Episode 10 plates and three remaining Episode 11 plates and five remaining Episode 12 plates and eight remaining Episode 13 plates and six remaining Episode 14 plates (55 supporting plates). Each group is interleaved in episode order; all eleven Episode 8 plates, twelve Episode 9 plates, eight Episode 10 plates, seven Episode 11 plates, nine Episode 12 plates, twelve Episode 13 plates and ten Episode 14 plates participate in the round-robin mosaic. Inert templates keep offscreen work bounded. The single decorative window remains hidden from assistive technology, clear of clickable content, and supports calm mode, keyboard and touch without layout shifts. The mosaic grid and image sizes are unchanged, with no upscaling. Fourteen cases fill a three-row first board (01–12) and a one-row second board (13–14). The initially shown board contains the default case; single-case boards use singular labels and announcements.


### Wide-screen case board

On `/faya-breach/`, viewports of **1100px and wider** use pinned paper cards and a red evidence string. Each board holds up to **12 cases** in four columns; additional cases automatically create numbered board tabs (01–12, 13–24, and so on). Cases 1–4 use one row, 5–8 use two, and 9–12 use three. At 1296px board width, outer heights are **409.20px**, **679.64px**, and **950.08px**, respectively (two and three rows are about **15% shorter** than brief 19). Height is exactly `rows × (14cqw + 89px) + 61px + 6cqw`, without a separate minimum height. A single row fits the chalk label, scaled selected card and shadow, so no two-row floor is needed. Card positions use the same row pitch independently of board height; adding cases within a row never changes height. Card width stays at 21%. The formula's shared allowance covers headroom and the bottom shadow clearance rather than reserving an empty row. The wider decorative halo can feather into the clipped frame. Geometry tests cover every selection with 1–12 cases at 1100, 1280, 1440, 1920 and 2560px, with at least **14px** shadow clearance inside the frame and no card collisions. Each tab keeps its own calculated height; the surrounding stage animates height over **500ms** while scroll anchoring is temporarily disabled and focus transfers prevent scrolling. Calm and reduced motion switch instantly. Selection, release status, film hashes and Shorts stay synchronized with the rail used below 1100px. Arrow keys navigate cases (Up/Down move four), while Home/End stay on the current board. Calm mode and reduced motion make board changes instant. Without JavaScript, the original stacked film cards remain available.

The wide board is a classroom chalkboard: recessed green-grey slate `#2d3a35`, a warm oak/pine frame `#6e4a2a` with fine wood grain, subtle procedural SVG grain, blurred chalk-dust smudges and faint curved eraser wipes, pinned and taped polaroids, and a soft warm radial lamp glow following the selected case. Pixel-space yarn follows the snake chain plus occupied cross-ties, with layered twists and glowing selected connections. Pins stay above the web; the selected case number gets a drawn red marker circle. The label is chalk-colored lettering directly on the slate with a short imperfect underline. Wooden file tabs become light manila when active. A decorative 16px wooden tray holds three chalk sticks and a felt eraser outside the card layout; 24px extra wrapper spacing keeps it clear of following content. The 10px structural border plus 2px outer wood rim preserves all card positions and board heights. There are no chalk drawings or handwritten annotations. Labels and tabs use the existing Faya fonts; no fonts, raster textures, dependencies or animation libraries were added. Layer order is **slate and dark inset vignette → wide feathered radial pool → opaque cards → strings → label and pins**. The pool fades continuously to transparent, with no shaft, cone, hard edge or tap flash. The slate pool has a horizontal radius of 45% of the inner board width and a vertical radius of 1.7 times the scaled card height. Its warm `rgba(255,214,140,.5)` centre composites through the 0.75 lamp opacity to 0.375 alpha, smoothly feathering to transparent. Only the selected card carries layered 28px/70px amber halos (0.55/0.32 alpha) and a gentle radial lift clipped to its cover. All light layers ignore pointer input and remain clipped to the frame. Resting cover brightness is **0.45** with saturation **0.85**, fine-pointer hover restores **0.88** brightness with saturation 0.95, and selected covers use **1.06** brightness and 1.08 saturation. A 60% black inset vignette and darker inner edge recess the slate while leaving its centre visible. Surface, frame, tray and tab colors are fixed across light and dark page themes. Opaque paper `#eee6d2` and ink `#211a14` retain **13.81:1** calculated caption contrast: image filters and light overlays do not affect captions. Selected connections use 4.2px bright-red yarn, a wider 50% glow and cream comet highlights; the selected pin has a soft red halo.

First paint shows the selected glow instantly. A new selection smoothly slides the pool’s registered `--lx`/`--ly` coordinates over 900ms; standard breathing varies light opacity from 0.72 to 0.75 (4%). A board without its selected case fades the light out. Board entry lands cards and pins before drawing the yarn. Board changes fade the strings, drop the old evidence, then flicker the lamp on; interrupted switches settle on the latest selection. Calm mode and reduced motion disable all entry, exit, comet, breathing, flicker, lamp-slide and marker-draw animation, with complete strings and marker circles visible immediately. Below 1100px the existing rail is unchanged. Browser verification of corner captions, 375px/1099px layouts, keyboard focus and rapid board switching remains part of the visual review.

### Faya Side Studios

`/faya-side/` is the Shadow theatre for David’s folklore channel. Its catalogue
lives in `src/data/faya-side.ts` (build/server only), with imported artwork in
`src/assets/faya-side/<folder>/`. Cut-paper scenery is generated at build time;
all stories and channel links remain readable without JavaScript. The shared
header switches amber dusk / blue night. Calm mode and reduced motion disable
animation and parallax.

To add a story, append its unique id, accurate title, short label, place,
tradition, hook and alt text to `src/data/faya-side.ts`. Add a `Scene` with
far/mid/near layers in `src/lib/faya-side-scenery.ts`. Supply `cover.jpg`,
`short-1.jpg` and `short-2.jpg` in its asset folder and document their sources
in `src/assets/faya-side/SOURCES.md`. The Shorts array order matches those
numbered images, even when their release dates run in the opposite order.
Lanterns automatically form strings of at most ten (currently 10 + 7).

For each main film or Short, add the approved direct `youtubeUrl`. A scheduled
release uses `status: "scheduled"`, `verifiedPublic: false`, `autoRelease: true`
and `publishAt: "YYYY-MM-DDT00:00:00+00:00"` (midnight GMT on its release date).
An already public item uses `status: "public"`, `verifiedPublic: true`,
`autoRelease: false` and `publishAt: null`. Main films also carry the supplied
`publishedDate` or null. Each Short needs a unique id, title and alt text.
Add every film and Short URL to the explicit allowlist in
`scripts/check-faya-dist.mjs`; catalogue edits alone cannot authorise a URL.

Scheduled Short cards have no `href`, `target` or `rel` and are marked
`aria-disabled="true"`, so they cannot be opened or reached by keyboard focus.
They retain their artwork, “Coming soon” caption and the same date wording as
the main film’s `ReleaseLink`, with no pointer cursor or interactive hover effect.
Only opted-in `autoRelease` items carry their validated URL in a data attribute.
At midnight GMT on the release date, the client timer adds the link attributes,
removes the disabled state and changes the caption to “Watch the Short ↗”
without a date. It also refreshes on pageshow and visibility changes.
Already-public Shorts render as links immediately. The caption reserves space
to avoid shifting when the label changes. Without JavaScript, scheduled cards
remain disabled until a rebuild after release. Main films retain the shared
`ReleaseLink` presentation and are also unlinked while scheduled.

Run `npm run test:faya`, `npm run check`, `npm run build`, and
`npm run format:astro:check` before review.
