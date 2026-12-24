// Server/build catalogue only. Never import this module from client scripts.
import { getReleaseState, type ReleaseItem } from "./faya-breach.ts";
export const channelUrl = "https://www.youtube.com/@FayaSideStudios";
export type Scene = "japan" | "fen" | "ireland" | "moat" | "island";
export interface Story extends ReleaseItem {
  scene: Scene;
  place: string;
  tradition: string;
  short: string;
  hook: string;
  alt: string;
  publishedDate: string | null;
  shorts: { title: string; youtubeUrl: string; alt: string }[];
}
export const stories: Story[] = [
  {
    id: "hoichi",
    scene: "japan",
    place: "Japan",
    tradition: "Japanese folklore",
    short: "The Blind Musician",
    title: "The Blind Musician Who Played for the Dead",
    hook: "Hōichi can hear hundreds of people settling down to listen. Then two men burst in. What can they see that he can’t?",
    alt: "Hōichi plays the biwa before a faceless audience",
    status: "public",
    youtubeUrl: "https://youtu.be/ZAed0gW2Ktg",
    publishAt: null,
    publishedDate: "2026-12-23",
    verifiedPublic: true,
    autoRelease: false,
    shorts: [
      {
        title:
          "The Priest Told Him to Stay Silent. Then the Samurai Called His Name.",
        youtubeUrl: "https://www.youtube.com/@FayaSideStudios",
        alt: "Cover of the Short: The Priest Told Him to Stay Silent. Then the Samurai Called His Name.",
      },
      {
        title: "He Played to a Packed Hall. His Friends Saw Only Graves.",
        youtubeUrl: "https://www.youtube.com/@FayaSideStudios",
        alt: "Cover of the Short: He Played to a Packed Hall. His Friends Saw Only Graves.",
      },
    ],
  },
  {
    id: "buried-moon",
    scene: "fen",
    place: "England",
    tradition: "Lincolnshire fens",
    short: "The Buried Moon",
    title: "They Buried the Moon Alive",
    hook: "Tom could see the way home perfectly. The Moon was out. His wife puts down the jug. There wasn’t a moon that night.",
    alt: "The Moon as a pale-haired woman surrounded by creatures",
    status: "scheduled",
    youtubeUrl: "https://youtu.be/axlWgDO1SRg",
    publishAt: "2026-12-27T00:00:00+00:00",
    publishedDate: null,
    verifiedPublic: false,
    autoRelease: true,
    shorts: [
      {
        title: "She Grabbed a Dead Tree. It Grabbed Her Back.",
        youtubeUrl: "https://www.youtube.com/@FayaSideStudios",
        alt: "Cover of the Short: She Grabbed a Dead Tree. It Grabbed Her Back.",
      },
      {
        title: "He Knew Her Voice. Who Was Calling From the Reeds?",
        youtubeUrl: "https://www.youtube.com/@FayaSideStudios",
        alt: "Cover of the Short: He Knew Her Voice. Who Was Calling From the Reeds?",
      },
    ],
  },
  {
    id: "five-graveyards",
    scene: "ireland",
    place: "Ireland",
    tradition: "County Leitrim",
    short: "Five Graveyards",
    title: "Five Graveyards. One Corpse on His Back.",
    hook: "Teig O’Kane has eight hours to bury the dead man on his back. At the first graveyard, the church door is locked.",
    alt: "A dead man whispering in Teig’s ear",
    status: "scheduled",
    youtubeUrl: "https://youtu.be/Dmn55oDVqu4",
    publishAt: "2026-12-30T00:00:00+00:00",
    publishedDate: null,
    verifiedPublic: false,
    autoRelease: true,
    shorts: [
      {
        title: "She Was Screaming. He Couldn’t Hear a Sound.",
        youtubeUrl: "https://www.youtube.com/@FayaSideStudios",
        alt: "Cover of the Short: She Was Screaming. He Couldn’t Hear a Sound.",
      },
      {
        title: "He Asked a Dead Man to Share His Grave",
        youtubeUrl: "https://www.youtube.com/@FayaSideStudios",
        alt: "Cover of the Short: He Asked a Dead Man to Share His Grave",
      },
    ],
  },
  {
    id: "crying-woman",
    scene: "moat",
    place: "Japan",
    tradition: "Tokyo",
    short: "The Crying Woman",
    title: "Never Approach a Crying Woman After Dark",
    hook: "An old merchant runs up a dark road, drops to his knees at a noodle stall and asks the price of a bowl. Then he asks again.",
    alt: "A woman with no face beside a terrified merchant",
    status: "scheduled",
    youtubeUrl: "https://youtu.be/p5OtQJxw_sk",
    publishAt: "2027-01-02T00:00:00+00:00",
    publishedDate: null,
    verifiedPublic: false,
    autoRelease: true,
    shorts: [
      {
        title: "He Asked Her to Look at Him. She Did.",
        youtubeUrl: "https://www.youtube.com/@FayaSideStudios",
        alt: "Cover of the Short: He Asked Her to Look at Him. She Did.",
      },
      {
        title: "He Escaped the Woman by the Moat. Then the Seller Said It Too.",
        youtubeUrl: "https://www.youtube.com/@FayaSideStudios",
        alt: "Cover of the Short: He Escaped the Woman by the Moat. Then the Seller Said It Too.",
      },
    ],
  },
  {
    id: "soucouyant",
    scene: "island",
    place: "Trinidad",
    tradition: "Trinidadian folklore",
    short: "The Soucouyant",
    title: "She Took Off Her Skin Every Night",
    hook: "Every evening, an old woman leaves her skin on a chair. At two in the morning, a farmer hears a bucket knocking.",
    alt: "A man lifting an empty skin from a chair",
    status: "scheduled",
    youtubeUrl: "https://youtu.be/nfw-8EyIh4E",
    publishAt: "2027-01-04T00:00:00+00:00",
    publishedDate: null,
    verifiedPublic: false,
    autoRelease: true,
    shorts: [
      {
        title: "He Found Her Skin on a Chair",
        youtubeUrl: "https://www.youtube.com/@FayaSideStudios",
        alt: "Cover of the Short: He Found Her Skin on a Chair",
      },
      {
        title: "Something Was Feeding on His Cow. Then It Swallowed.",
        youtubeUrl: "https://www.youtube.com/@FayaSideStudios",
        alt: "Cover of the Short: Something Was Feeding on His Cow. Then It Swallowed.",
      },
    ],
  },
];
export function publicStories(now = new Date()) {
  return stories.map((story) => ({
    ...story,
    release: getReleaseState(story, now),
  }));
}
