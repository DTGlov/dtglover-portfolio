# Faya Side Studios: full catalogue and direct Short links

Implement in this repo (branch feat/faya-side-catalogue). Read AGENTS.md first. Do not commit. Do not edit anything under design/faya-side-mocks or the Faya Breach page, data or art.

## What changes
1. The catalogue in `src/data/faya-side.ts` grows from 5 to 17 stories, in the order of the JSON below. The art for the 12 new stories is already in `src/assets/faya-side/<id>/{cover,short-1,short-2}.jpg` with SOURCES.md rows. `shorts[0]` is short-1.jpg and `shorts[1]` is short-2.jpg, exactly as listed (release dates are not always in that order).
2. The links replace the old ones. Buried Moon is now public. Four old scheduled video IDs (Dmn55oDVqu4, p5OtQJxw_sk, nfw-8EyIh4E and the old dates) are obsolete and must vanish from src, scripts, tests and README.
3. Shorts get their own direct links, time-aware:
   - `alreadyPublic`: link straight to the Short from the first render.
   - Otherwise: before `releaseDate` 00:00 GMT the card links to the channel URL (as today); from that instant it links to the Short. Flip it client-side with the same timer approach as `src/scripts/faya-side-releases.ts` (also on pageshow/visibilitychange), and render correctly at build time if the date has passed.
   - No date, "pending" or "coming soon" text on Shorts, ever. Link label: "Watch on the channel ↗" while it points at the channel, "Watch the Short ↗" once direct. Without JavaScript the built link must still work.
4. Main videos: `releaseDate` means autoRelease at 00:00 GMT that day; `releaseDate` null means public now (verifiedPublic, `publishedDate` as given). "(keep)" means keep the current title/short label/hook/alt. For five-graveyards keep the current title too.
5. Scenery: each new story needs its own `Scene` in `src/lib/faya-side-scenery.ts` with far/mid/near layers, following `sceneIdea`. Same cut-paper silhouette language and quality as the five existing ones; reuse helpers and add new ones where needed. Respectful, specific to the place, no generic stereotypes. It must be recognisable at 1440 wide and at 375, and keep the text and thumbnail legible. Keep the generated HTML lean (the page will hold 17 panels).
6. The ten-lantern strings now give two strings (10 + 7). Make sure prev/next, arrow keys, Home/End, hash links into the second string and 375px work. Do not redesign the page.
7. `scripts/check-faya-dist.mjs`: the explicit allowlist gets every video and Short URL in the JSON (and drops obsolete Faya Side ones); check Shorts eligibility with the same rules as videos, so an unapproved URL still fails.
8. Update `tests/faya-side.test.mjs` (exact ids/URLs/dates per the JSON, Short flip boundaries, guard) and the README "Faya Side Studios" section (how to add a story and its Shorts). Keep the home section as is.

Run `npm run test:faya`, `npm run check`, `npm run build`, `npm run format:astro:check`. Use Node at /Users/David/.nvm/versions/node/v22.23.4/bin. You cannot start a server; say what you could not verify.

## Catalogue (authoritative; copy titles, URLs and dates exactly)
```json
[
 {
  "id": "hoichi",
  "short": "(keep)",
  "title": "(keep)",
  "url": "https://youtu.be/ZAed0gW2Ktg",
  "releaseDate": null,
  "publishedDate": "2026-12-23",
  "shorts": [
   {
    "title": "(keep)",
    "url": "https://youtube.com/shorts/tVl3rR20u8A",
    "releaseDate": null,
    "alreadyPublic": true
   },
   {
    "title": "(keep)",
    "url": "https://youtube.com/shorts/2T8R-8fBBd4",
    "releaseDate": null,
    "alreadyPublic": true
   }
  ]
 },
 {
  "id": "buried-moon",
  "short": "(keep)",
  "title": "(keep)",
  "url": "https://youtu.be/axlWgDO1SRg",
  "releaseDate": null,
  "publishedDate": "2026-12-25",
  "shorts": [
   {
    "title": "(keep)",
    "url": "https://youtube.com/shorts/BOudlammDk8",
    "releaseDate": null,
    "alreadyPublic": true
   },
   {
    "title": "(keep)",
    "url": "https://youtube.com/shorts/0ZXKwg-4q2k",
    "releaseDate": "2026-12-26",
    "alreadyPublic": false
   }
  ]
 },
 {
  "id": "christmas-service",
  "short": "The Christmas Service",
  "title": "Everyone in the Church Was Dead",
  "url": "https://youtu.be/c1Z8n4wPGqc",
  "releaseDate": null,
  "publishedDate": "2026-12-25",
  "place": "Norway",
  "tradition": "Norwegian folklore",
  "sceneIdea": "snowbound stave church and bell, firs, candlelit windows",
  "hook": "An old woman goes to church before dawn on Christmas Day. Every pew is full, and the woman beside her is someone whose funeral she attended.",
  "alt": "An old woman in a candlelit church full of shadowed figures with pale eyes",
  "shorts": [
   {
    "title": "She’d Been to the Funeral of the Woman Beside Her",
    "url": "https://youtube.com/shorts/TBRF1vr3U7E",
    "releaseDate": "2026-12-26",
    "alreadyPublic": false
   },
   {
    "title": "Only One Person in the Church Was Breathing",
    "url": "https://youtube.com/shorts/zz94C-BDVlw",
    "releaseDate": null,
    "alreadyPublic": true
   }
  ]
 },
 {
  "id": "five-graveyards",
  "short": "(keep)",
  "title": "Teig O’Kane and the Corpse (keep short label Five Graveyards)",
  "url": "https://youtu.be/lZRiRHEqDUo",
  "releaseDate": "2026-12-27",
  "shorts": [
   {
    "title": "She Was Screaming. He Couldn’t Hear a Sound.",
    "url": "https://youtube.com/shorts/MJ2mMk_Umko",
    "releaseDate": "2026-12-27",
    "alreadyPublic": false
   },
   {
    "title": "He Asked a Dead Man to Share His Grave",
    "url": "https://youtube.com/shorts/rHviRJUtkc0",
    "releaseDate": "2026-12-28",
    "alreadyPublic": false
   }
  ]
 },
 {
  "id": "crying-woman",
  "short": "(keep)",
  "title": "(keep)",
  "url": "https://youtu.be/r6VHtXGIreU",
  "releaseDate": "2026-12-30",
  "shorts": [
   {
    "title": "He Asked the Crying Woman to Look at Him",
    "url": "https://youtube.com/shorts/BGMdTpQatjY",
    "releaseDate": "2026-12-31",
    "alreadyPublic": false
   },
   {
    "title": "He Escaped the Woman by the Moat",
    "url": "https://youtube.com/shorts/B0UR9v1uV_U",
    "releaseDate": "2026-12-30",
    "alreadyPublic": false
   }
  ]
 },
 {
  "id": "soucouyant",
  "short": "(keep)",
  "title": "(keep)",
  "url": "https://youtu.be/1MPFLIuhh-k",
  "releaseDate": "2027-01-01",
  "shorts": [
   {
    "title": "He Found Her Skin on a Chair",
    "url": "https://youtube.com/shorts/Ohq98F0s4V4",
    "releaseDate": "2027-01-01",
    "alreadyPublic": false
   },
   {
    "title": "Something Was Feeding on His Cow",
    "url": "https://youtube.com/shorts/xqUtDNdwEs8",
    "releaseDate": "2027-01-02",
    "alreadyPublic": false
   }
  ]
 },
 {
  "id": "deacon",
  "short": "The Deacon of Myrká",
  "title": "She Rode Home With a Dead Man",
  "url": "https://youtu.be/uDnVDePu5rc",
  "releaseDate": "2027-01-04",
  "place": "Iceland",
  "tradition": "Icelandic folklore",
  "sceneIdea": "icy river between fjord mountains, turf church, a horse with a hatted rider",
  "hook": "On Christmas Eve, Guðrún hears a knock. The man she loves has come to take her across the river, just as he promised. Nobody has told her he is already buried.",
  "alt": "A frightened woman, an open grave in the snow and a hatted rider against the moon",
  "shorts": [
   {
    "title": "She Thought It Was Snow. Then the Moon Came Out.",
    "url": "https://youtube.com/shorts/fyy5AeZ4b3E",
    "releaseDate": "2027-01-04",
    "alreadyPublic": false
   },
   {
    "title": "Someone Had Opened a Grave. Then He Grabbed Her.",
    "url": "https://youtube.com/shorts/RHhy8WSllP8",
    "releaseDate": "2027-01-05",
    "alreadyPublic": false
   }
  ]
 },
 {
  "id": "ghostly-wife",
  "short": "The Ghostly Wife",
  "title": "His Wife Came Home. Her Arm Reached Into the Next Room.",
  "url": "https://youtu.be/gsfsepvkMEs",
  "releaseDate": "2027-01-07",
  "place": "Bengal",
  "tradition": "Bengali folklore",
  "sceneIdea": "village pond at night, thatched house, banana leaves, lotus, clay lamp",
  "hook": "The brass bowl is in the next room. His wife picks it up without leaving the kitchen floor, and his mother sees the whole thing.",
  "alt": "A young woman glancing back beside a long-haired shadow figure",
  "shorts": [
   {
    "title": "She Reached Into the Next Room Without Getting Up",
    "url": "https://youtube.com/shorts/tkwwviuwFzw",
    "releaseDate": "2027-01-07",
    "alreadyPublic": false
   },
   {
    "title": "What Was Burning Under the Rice Pot?",
    "url": "https://youtube.com/shorts/Ts0I_q0qz_U",
    "releaseDate": "2027-01-08",
    "alreadyPublic": false
   }
  ]
 },
 {
  "id": "fitchers-bird",
  "short": "Fitcher’s Bird",
  "title": "Her Sisters Died Opening That Door",
  "url": "https://youtu.be/ja4k96EI7EE",
  "releaseDate": "2027-01-10",
  "place": "Germany",
  "tradition": "German folklore",
  "sceneIdea": "dark forest, tall half-timbered sorcerer's house with one lit window, a large key",
  "hook": "A sorcerer gives each of three sisters his keys and an egg to keep safe. He tells them exactly which door they must never open.",
  "alt": "An eye at a keyhole, a golden key and a grinning sorcerer",
  "shorts": [
   {
    "title": "She Wiped the Egg Clean. The Blood Came Back.",
    "url": "https://youtube.com/shorts/GTGphi_tZgc",
    "releaseDate": "2027-01-10",
    "alreadyPublic": false
   },
   {
    "title": "“I Can See You!” Who Was Watching Him in the Woods?",
    "url": "https://youtube.com/shorts/KYU8VvsY2EQ",
    "releaseDate": "2027-01-11",
    "alreadyPublic": false
   }
  ]
 },
 {
  "id": "talking-skull",
  "short": "The Talking Skull",
  "title": "A Hunter Brought a Witness",
  "url": "https://youtu.be/quw0zvNZfNU",
  "releaseDate": "2027-01-16",
  "place": "Nigeria",
  "tradition": "Nigerian folklore",
  "sceneIdea": "broad forest tree with roots, a skull among fallen leaves, shafts of light",
  "hook": "A hunter finds a skull beneath a tree and asks what killed it. The skull answers. Then the king wants a witness.",
  "alt": "A sweating man face to face with a skull among tree roots, a blade above him",
  "shorts": [
   {
    "title": "He Asked a Skull What Killed It",
    "url": "https://youtube.com/shorts/OMWNzV__jtU",
    "releaseDate": "2027-01-17",
    "alreadyPublic": false
   },
   {
    "title": "Only the Talking Skull Could Save Him",
    "url": "https://youtube.com/shorts/D61b_6a5B-Q",
    "releaseDate": "2027-01-16",
    "alreadyPublic": false
   }
  ]
 },
 {
  "id": "flying-canoe",
  "short": "The Flying Canoe",
  "title": "Eight Men Made a Deal With the Devil",
  "url": "https://youtu.be/fCRrRHq2uPY",
  "releaseDate": "2027-01-20",
  "place": "Canada",
  "tradition": "Canadian folklore",
  "sceneIdea": "winter night sky, a birchbark canoe of paddlers flying over pines, a distant steeple cross",
  "hook": "Joe wants one dance on New Year’s Eve, a hundred leagues from his logging camp. The devil can fly eight men there, if nobody speaks God’s name or touches a cross.",
  "alt": "A shouting man in a flying canoe heading toward a cross on a snowy summit",
  "shorts": [
   {
    "title": "One Prayer Could Cost Eight Men Their Souls",
    "url": "https://youtube.com/shorts/r6JSmNLi-T0",
    "releaseDate": "2027-01-20",
    "alreadyPublic": false
   },
   {
    "title": "He Swung a Paddle at Joe’s Head",
    "url": "https://youtube.com/shorts/BRorJM9a_eU",
    "releaseDate": "2027-01-24",
    "alreadyPublic": false
   }
  ]
 },
 {
  "id": "shroud",
  "short": "The Shroud",
  "title": "She Stole a Dead Man’s Shroud. He Came to Her Window.",
  "url": "https://youtu.be/Yz1FUhGWARs",
  "releaseDate": "2027-01-23",
  "place": "Russia",
  "tradition": "Russian folklore",
  "sceneIdea": "snowy village with onion-dome church, fence, graves, a frosted window frame",
  "hook": "At a spinning party, a young woman takes a dare. On her way home she pulls the burial cloth from a dead man sitting on a grave.",
  "alt": "A young woman recoiling from a dead man knocking at a frosted window",
  "shorts": [
   {
    "title": "The Dead Man Wanted His Shroud Back",
    "url": "https://youtube.com/shorts/pjixpNrX6WA",
    "releaseDate": "2027-01-23",
    "alreadyPublic": false
   },
   {
    "title": "She Stole His Burial Cloth",
    "url": "https://youtube.com/shorts/St9MyE3CjlA",
    "releaseDate": "2027-01-24",
    "alreadyPublic": false
   }
  ]
 },
 {
  "id": "painted-skin",
  "short": "The Painted Skin",
  "title": "He Found Her Face on His Bed",
  "url": "https://youtu.be/vQvOzr35QtY",
  "releaseDate": "2027-01-27",
  "place": "China",
  "tradition": "Chinese folklore",
  "sceneIdea": "lattice study window, bamboo, tiled roof, hanging lantern, a brush",
  "hook": "Wang offered a stranger a place to hide in his study. Now he looks through the window and sees who is holding the brush.",
  "alt": "A woman’s painted face peeling to show a fanged green face beneath",
  "shorts": [
   {
    "title": "Who Was Painting Her Face on His Bed?",
    "url": "https://youtube.com/shorts/JWWcrt2xbDA",
    "releaseDate": "2027-01-27",
    "alreadyPublic": false
   },
   {
    "title": "She Heard Teeth Grinding Outside the Bedroom Door",
    "url": "https://youtube.com/shorts/CR4WYJaWdio",
    "releaseDate": "2027-01-28",
    "alreadyPublic": false
   }
  ]
 },
 {
  "id": "tselane",
  "short": "Tselane and the Giant",
  "title": "Tselane and the Giant Who Copied Her Mother’s Voice",
  "url": "https://youtu.be/8zsBqiskbzc",
  "releaseDate": "2027-01-30",
  "place": "South Africa",
  "tradition": "South African folklore",
  "sceneIdea": "round thatched house with lit door, thorn bushes, flat-topped trees, a huge sun",
  "hook": "Tselane knows her mother’s breakfast song by heart. Someone in the thorn bushes has been listening, too.",
  "alt": "A giant’s shadow reaching toward a girl in the doorway of a small house",
  "shorts": [
   {
    "title": "The Giant Got Her Mother’s Laugh Exactly Right",
    "url": "https://youtube.com/shorts/Te7nHcvAiKI",
    "releaseDate": "2027-01-30",
    "alreadyPublic": false
   },
   {
    "title": "Tselane Called for Her Mother",
    "url": "https://youtube.com/shorts/Kj_YO5mxtwE",
    "releaseDate": "2027-01-31",
    "alreadyPublic": false
   }
  ]
 },
 {
  "id": "sultans-cat",
  "short": "The Sultan’s Cat",
  "title": "The Sultan Let His Cat Eat People",
  "url": "https://youtu.be/SttgzonlG9Y",
  "releaseDate": "2027-02-03",
  "place": "Zanzibar",
  "tradition": "Tanzanian folklore",
  "sceneIdea": "Stone Town arches and crenellations, dhow, coconut palms, a water carrier with a yoke",
  "hook": "When the sultan’s cat eats a camel, he shrugs. Then a widow comes to tell him what the cat did to her husband.",
  "alt": "A giant fanged cat looming over a palace gate as a water carrier walks in",
  "shorts": [
   {
    "title": "The Sultan’s Cat Ate Her Husband",
    "url": "https://youtube.com/shorts/RHnNopYREos",
    "releaseDate": "2027-02-03",
    "alreadyPublic": false
   },
   {
    "title": "The Man-Eater Purred Like His Childhood Pet",
    "url": "https://youtube.com/shorts/76kBqnk-oXA",
    "releaseDate": "2027-02-04",
    "alreadyPublic": false
   }
  ]
 },
 {
  "id": "tiktik",
  "short": "The Tiktik",
  "title": "The Quieter It Got, the Closer the Tiktik Came",
  "url": "https://youtu.be/9EzFdLS_lPY",
  "releaseDate": "2027-02-07",
  "place": "Philippines",
  "tradition": "Philippine folklore",
  "sceneIdea": "rice paddies, nipa house on stilts, mango tree, palms, low moon",
  "hook": "When the ticking fades into the hills, a nine-year-old girl thinks she’s safe. That’s when her grandmother grabs her wrist.",
  "alt": "A grandmother and a girl walking apart on a moonlit path, a long-haired shadow between them",
  "shorts": [
   {
    "title": "If the Tiktik Sounds Far Away",
    "url": "https://youtube.com/shorts/GNq_D-fVSb8",
    "releaseDate": "2027-02-07",
    "alreadyPublic": false
   },
   {
    "title": "Whose Hand Was She Holding?",
    "url": "https://youtube.com/shorts/jCawvCmiixk",
    "releaseDate": "2027-02-10",
    "alreadyPublic": false
   }
  ]
 },
 {
  "id": "la-planchada",
  "short": "La Planchada",
  "title": "La Planchada, the Nurse Who Called from the Morgue",
  "url": "https://youtu.be/dplI7om0rG8",
  "releaseDate": "2027-02-11",
  "place": "Mexico",
  "tradition": "Mexican folklore",
  "sceneIdea": "old hospital corridor with arches, a hanging lamp, morgue drawers, a nurse in a pressed uniform seen from behind",
  "hook": "At 3:58 a.m., a nurse in Mexico City gets a call from the hospital morgue. Somewhere on the line, a man starts to scream.",
  "alt": "A startled nurse on the telephone while another nurse stands by the morgue drawers",
  "shorts": [
   {
    "title": "La Planchada Called from the Morgue",
    "url": "https://youtube.com/shorts/PtmF5kU7_v0",
    "releaseDate": "2027-02-11",
    "alreadyPublic": false
   },
   {
    "title": "He Was the Only One Alive",
    "url": "https://youtube.com/shorts/xbaPYByDivY",
    "releaseDate": "2027-02-13",
    "alreadyPublic": false
   }
  ]
 }
]
```
