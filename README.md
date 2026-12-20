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
- `src/pages/work/[slug].astro`: shared route for the four project case studies
- `src/data/projects.ts`: typed project content, themes, screenshots, and case-study data
- `src/components/`: shared navigation, project cards, and case-study UI
- `src/scripts/`: progressive enhancement for preferences, motion, and the expanding project dialog
- `src/styles/global.css`: shared tokens and responsive styles
- `src/assets/projects/`: project screenshots supplied by David
- `public/images/`: symbolic pixel character

Hubtel, Sika, Galen Pulse, and Tripmor use scrollable, responsive screenshot reels. Design-preview images are labelled separately from real app screenshots. Hubtel screenshots containing personal information were excluded. No private source code or credentials from Hubtel or Sika are included.

Contact uses a mailto link. No database, contact-form service, analytics, or external font requests. Social links open normally. A custom domain and canonical URL can be configured when hosting is selected.

GitHub Actions checks types and builds on pull requests and main pushes. Hosting is intentionally deferred. Review and merge changes through pull requests.

## Updating Faya Breach at release

Edit `src/data/faya-breach.ts`. Each episode and Short has its own HTTPS YouTube URL, offset-aware ISO `publishAt`, `verifiedPublic` and `autoRelease` fields. Set `verifiedPublic: true` once an item is public to enable its Watch link immediately; a date is optional for verified items. Keep unavailable URLs null. Shorts are independent of their parent episode. `channelUrl` is separate and currently null.

### Timed release

David authorised automatic release for the seven episodes: Bangladesh Bank on **19 December 2026 at 16:00 GMT**, Maersk on **20 December 2026 at 16:00 GMT**, the dark web takeover on **25 December 2026 at 16:00 GMT**, the ATM cash-out on **28 December 2026 at 16:00 GMT**, The Cuckoo’s Egg on **30 December 2026 at 16:00 GMT**, The Cryptoqueen on **2 January 2027 at 16:00 GMT**, and Banco Río on **5 January 2027 at 16:00 GMT**. Their `autoRelease: true` setting makes the build clock render Watch once due. In an already-built page, a small client timer creates the Watch link at the specified instant, including after a sleeping tab resumes. It uses the visitor's device clock and makes no network request to verify YouTube availability. The scheduled URLs are intentionally present in data attributes for these authorised items.

Without JavaScript, visitors see Coming soon until the next rebuild after release. To add a release later, enter a direct `https://youtu.be/…`, `https://www.youtube.com/watch?v=…` or YouTube Shorts URL and an ISO time with a timezone (for example `2026-12-22T16:00:00+00:00`), explicitly enable `autoRelease` if desired, and rebuild. Items without this opt-in continue to require `verifiedPublic`. All 28 Shorts have their schedule (19 Dec 2026 to 14 Jan 2027, 16:00 GMT). FBR-001-S1 is live (`https://youtube.com/shorts/pGiQdkw6gCM`, no tracking query); the others have no URLs yet and remain Coming soon even after their dates. Publishing a Short later requires David’s URL approval, updating the guard’s explicit allowlist, and opting into timed release or marking it verified public.

All dates below are at **16:00 GMT**. The seven films have authorised URLs and automatic release enabled; FBR-001-S1 is the only live Short.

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

Use Node 22, then run:

```sh
npm run test:faya
npm run check
npm run build # includes the output privacy guard
# This should return no matches (rg exit code 1 means no matches):
rg -n '/Volumes/|file://|faya-breach-local' dist
```

The guard accepts exactly the seven authorised episode URLs plus the confirmed live Short and rejects other YouTube URLs, private paths and AppleDouble filenames. Do not import the raw catalogue into client code. `publicEpisodes()` supplies render-safe views. All seven chapters and their public art are included in production; Episodes 3–7 were approved by David for the public site. Asset provenance and display crops are recorded in `src/assets/faya-breach/SOURCES.md`.

The decorative spread is capped at 40 lazy panels across twelve page slots. Selection is deterministic: include every episode’s scene plates (base, clue, inset and optional strip/macro; 26 total), then two explicitly selected supporting plates per episode (14 total). Each group is interleaved in episode order, so neighbouring plates come from different episodes, including across page boundaries. Inert templates keep offscreen work bounded. The single decorative window remains hidden from assistive technology, clear of clickable content, and supports calm mode, keyboard and touch without layout shifts.
