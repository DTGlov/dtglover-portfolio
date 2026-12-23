// Server/build data only. Client code must never import this catalogue.
export interface ReleaseItem {
  id: string;
  title: string;
  status: "scheduled" | "public" | "in-production";
  youtubeUrl: string | null;
  publishAt: string | null;
  verifiedPublic: boolean;
  autoRelease: boolean;
}
export interface Episode extends ReleaseItem {
  number: string;
  hook: string;
  shorts: ReleaseItem[];
}
export type ReleaseState =
  | { kind: "coming-soon" }
  | { kind: "scheduled"; datetime: string; label: string; timedUrl?: string }
  | { kind: "watch"; url: string };

export function directYoutubeUrl(value: string | null): string | null {
  if (!value) return null;
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" || url.username || url.password || url.port)
      return null;
    const id =
      url.hostname === "youtu.be"
        ? url.pathname.slice(1)
        : ["youtube.com", "www.youtube.com"].includes(url.hostname)
          ? url.pathname === "/watch"
            ? url.searchParams.get("v")
            : /^\/shorts\/[^/]+$/.test(url.pathname)
              ? url.pathname.split("/")[2]
              : null
          : null;
    return id && /^[\w-]{11}$/.test(id) ? url.href : null;
  } catch {
    return null;
  }
}
export function validPublishAt(value: string | null): value is string {
  if (
    !value ||
    !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/.test(
      value,
    )
  )
    return false;
  return Number.isFinite(Date.parse(value));
}
// Only explicit autoRelease items may use the clock. No network or browser state.
export function getReleaseState(item: ReleaseItem, now: Date): ReleaseState {
  const url = directYoutubeUrl(item.youtubeUrl);
  if (item.youtubeUrl && !url) return { kind: "coming-soon" };
  if (
    url &&
    (item.verifiedPublic ||
      (item.autoRelease &&
        validPublishAt(item.publishAt) &&
        now.getTime() >= Date.parse(item.publishAt)))
  )
    return { kind: "watch", url };
  if (validPublishAt(item.publishAt))
    return {
      kind: "scheduled",
      datetime: item.publishAt,
      label:
        new Intl.DateTimeFormat("en-GB", {
          timeZone: "Africa/Accra",
          weekday: "short",
          day: "numeric",
          month: "short",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        })
          .format(new Date(item.publishAt))
          .replace(/^(\w+), /, "$1 ") + " GMT",
      ...(item.autoRelease && url ? { timedUrl: url } : {}),
    };
  return { kind: "coming-soon" };
}
export function releaseView(item: ReleaseItem, now: Date) {
  return {
    id: item.id,
    title: item.title,
    release: getReleaseState(item, now),
  };
}
const shorts = (
  prefix: string,
  items: [title: string, releaseDate: string, liveUrl?: string][],
): ReleaseItem[] =>
  items.map(([title, releaseDate, liveUrl], index) => ({
    id: `${prefix}-S${index + 1}`,
    title,
    status: "scheduled",
    // A URL is only supplied once David confirms the Short is public.
    youtubeUrl: liveUrl ?? null,
    publishAt: `${releaseDate}T16:00:00+00:00`,
    verifiedPublic: Boolean(liveUrl),
    autoRelease: Boolean(liveUrl),
  }));
export const channelUrl: string | null = null;
export const episodes: Episode[] = [
  {
    id: "FBR-001",
    number: "01",
    title: "How Hackers Stole $81 Million from Bangladesh Bank",
    hook: "A bank official went to collect the overnight payment records. The printer tray was empty.",
    status: "scheduled",
    youtubeUrl: "https://youtu.be/9QhW_kqJn1k",
    publishAt: "2026-12-19T16:00:00+00:00",
    verifiedPublic: false,
    autoRelease: true,
    shorts: shorts("FBR-001", [
      [
        "$81 Million Moved. Why Was the Printer Silent?",
        "2026-12-19",
        "https://youtube.com/shorts/pGiQdkw6gCM",
      ],
      [
        "Five Payments Went Through. Why Did $20 Million Come Back?",
        "2026-12-22",
      ],
      ["The Bank Called New York. Why Didn’t Anyone Answer?", "2026-12-25"],
      ["The Evidence Was Supposed to Disappear at 6 AM", "2026-12-29"],
    ]),
  },
  {
    id: "FBR-002",
    number: "02",
    title: "The Cyberattack That Cost Maersk Up to $300 Million",
    hook: "The containers were right in front of them. The system that said where to send them was gone.",
    status: "scheduled",
    youtubeUrl: "https://youtu.be/K3QxGHDY4yc",
    publishAt: "2026-12-20T16:00:00+00:00",
    verifiedPublic: false,
    autoRelease: true,
    shorts: shorts("FBR-002", [
      ["How Do You Lose 7,500 Containers in Plain Sight?", "2026-12-22"],
      ["How a Power Cut Saved a Copy of Maersk’s Directory", "2026-12-25"],
      ["Why Maersk Shipped Windows by Courier", "2026-12-28"],
      ["A $300 Demand. A $250–300 Million Hit.", "2026-12-30"],
    ]),
  },
  {
    id: "FBR-003",
    number: "03",
    title: "How Police Secretly Took Over the Dark Web",
    hook: "When AlphaBay disappeared, customers moved to Hansa. Customer support answered. Who was on the other side of the screen?",
    status: "scheduled",
    youtubeUrl: "https://youtu.be/_PLEcPhpsLk",
    publishAt: "2026-12-25T16:00:00+00:00",
    verifiedPublic: false,
    autoRelease: true,
    shorts: shorts("FBR-003", [
      ["Your Drugs Never Arrived. Who Do You Complain To?", "2026-12-26"],
      ["He Got a Promotion. One Question Made Him Quit.", "2026-12-29"],
      ["Why Did Police Keep a Dark Web Market Open?", "2027-01-02"],
      ["“Please Don’t Send the Cops.” He Was Talking to Them.", "2027-01-06"],
    ]),
  },
  {
    id: "FBR-004",
    number: "04",
    title: "How Hackers Stole $40 Million From ATMs in Under 24 Hours",
    hook: "At 4:31 p.m., a man in a dark cap stops at an ATM on Broadway. By 5:28, something about his backpack has changed.",
    status: "scheduled",
    youtubeUrl: "https://youtu.be/rL4Hz8Kz8VA",
    publishAt: "2026-12-28T16:00:00+00:00",
    verifiedPublic: false,
    autoRelease: true,
    shorts: shorts("FBR-004", [
      ["Why Did His Backpack Keep Getting Heavier?", "2026-12-28"],
      ["Why Did the ATMs Keep Saying Yes?", "2026-12-30"],
      [
        "How Many Account Numbers Did It Take to Steal $2.4 Million?",
        "2027-01-03",
      ],
      ["Who Took the Photo of $800,000 in Cash?", "2027-01-05"],
    ]),
  },
  {
    id: "FBR-005",
    number: "05",
    title: "How 75 Cents Exposed a KGB Spy Ring",
    hook: "In 1986, a California research lab couldn’t account for 75 cents of computer time. Astronomer Cliff Stoll found the charge. What he couldn’t find was anyone to send the bill to.",
    status: "scheduled",
    youtubeUrl: "https://youtu.be/wgq51KE0iOc",
    publishAt: "2026-12-30T16:00:00+00:00",
    verifiedPublic: false,
    autoRelease: true,
    shorts: shorts("FBR-005", [
      ["Why Did an Astronomer Call the FBI Over 75 Cents?", "2026-12-31"],
      ["How Do You Catch a Hacker With a Printer?", "2027-01-02"],
      ["How a Pager Inspired a Trap for a Hacker", "2027-01-07"],
      ["The Letter Addressed to a Woman Who Never Existed", "2027-01-10"],
    ]),
  },
  {
    id: "FBR-006",
    number: "06",
    title: "The Cryptoqueen and the $4 Billion OneCoin Scam",
    hook: "Ruja Ignatova boarded a flight from Sofia to Athens in October 2017. She disappeared from public view. Back on OneCoin’s website, the price kept going up. Who was setting it?",
    status: "scheduled",
    youtubeUrl: "https://youtu.be/YKUDpKP9hrY",
    publishAt: "2027-01-02T16:00:00+00:00",
    verifiedPublic: false,
    autoRelease: true,
    shorts: shorts("FBR-006", [
      [
        "The Cryptoqueen Vanished. Why Did OneCoin’s Price Keep Rising?",
        "2027-01-02",
      ],
      ["Did You Just Make £900 on a Concert Ticket?", "2027-01-05"],
      ["The Two Words in OneCoin’s Spreadsheet", "2027-01-08"],
      [
        "What Did the Cryptoqueen Write Three Years Before She Vanished?",
        "2027-01-10",
      ],
    ]),
  },
  {
    id: "FBR-007",
    number: "07",
    title: "How 5 Bank Robbers Escaped Hundreds of Police Officers",
    hook: "Hundreds of police officers surrounded Banco Río. Then a security guard called from inside the bank. He said the robbers were gone.",
    status: "scheduled",
    youtubeUrl: "https://youtu.be/jP81qyYhAbQ",
    publishAt: "2027-01-05T16:00:00+00:00",
    verifiedPublic: false,
    autoRelease: true,
    shorts: shorts("FBR-007", [
      ["Why Was This Bank Robber So Calm?", "2027-01-05"],
      ["The Bank Robbers Ordered Pizza. Who Ate It?", "2027-01-08"],
      ["The Skateboard Bag That Gave a Bank Robber Away", "2027-01-11"],
      [
        "The Guard Called From Inside the Bank. The Robbers Were Gone.",
        "2027-01-14",
      ],
    ]),
  },
  {
    id: "FBR-008",
    number: "08",
    title: "How a 17-Year-Old Hacked Twitter’s Most Powerful Accounts",
    hook: "Elon Musk, Bill Gates and Barack Obama appeared to make the same offer on Twitter. Send Bitcoin and get twice as much back. The accounts were real. Who was writing the tweets?",
    status: "scheduled",
    youtubeUrl: "https://youtu.be/aNPIaxiV1lU",
    publishAt: "2027-01-08T16:00:00+00:00",
    verifiedPublic: false,
    autoRelease: true,
    shorts: shorts("FBR-008", [
      ["Who Was Tweeting From Musk, Gates and Obama’s Accounts?", "2027-01-08"],
      [
        "Why Couldn’t the Weather Service Tweet a Tornado Warning?",
        "2027-01-10",
      ],
      ["Why Were One-Letter Twitter Names Worth Thousands?", "2027-01-13"],
      ["The Blue Check Was Real. So Why Was It a Scam?", "2027-01-16"],
    ]),
  },
  {
    id: "FBR-009",
    number: "09",
    title: "How a Video Game Rivalry Broke the Internet",
    hook: "Someone wanted to knock the PlayStation Network offline. So why were people who didn’t even own a PlayStation struggling to watch Netflix?",
    status: "scheduled",
    youtubeUrl: "https://youtu.be/EBDHRowkvB0",
    publishAt: "2027-01-11T16:00:00+00:00",
    verifiedPublic: false,
    autoRelease: true,
    shorts: shorts("FBR-009", [
      ["Why Did the FBI’s Evidence Disappear in Alaska?", "2027-01-11"],
      ["How Did an Attack Aimed at PlayStation Disrupt Netflix?", "2027-01-13"],
      [
        "How Could You Steal a Minecraft Server’s Players in One Weekend?",
        "2027-01-17",
      ],
      ["What Was Your Security Camera Sending Out?", "2027-01-20"],
    ]),
  },
  {
    id: "FBR-010",
    number: "10",
    title: "How a Bag of Trash Exposed a $100 Million Diamond Heist",
    hook: "August Van Camp wanted to know who kept dumping rubbish on his land. On a Monday morning in Belgium, he found an envelope bearing three words. Antwerp Diamond Center.",
    status: "scheduled",
    youtubeUrl: "https://youtu.be/e2aGNCHZ8R8",
    publishAt: "2027-01-14T16:00:00+00:00",
    verifiedPublic: false,
    autoRelease: true,
    shorts: shorts("FBR-010", [
      [
        "How Did a Rubbish Complaint Help Crack a $100 Million Diamond Heist?",
        "2027-01-14",
      ],
      [
        "How Do You Keep a Diamond Heist Suspect Talking Until Police Arrive?",
        "2027-01-16",
      ],
      ["Why Did a Diamond Thief Rent His Own Safe Deposit Box?", "2027-01-19"],
      ["Why Were the Lights On Inside the Antwerp Vault?", "2027-01-21"],
    ]),
  },
  {
    id: "FBR-011",
    number: "11",
    title: "The $460 Million Mistake That Got Worse When They Tried to Fix It",
    hook: "Imagine buying 100 shares. Your broker confirms the purchase. Somewhere, a computer keeps buying. Who pays for the rest?",
    status: "scheduled",
    youtubeUrl: "https://youtu.be/zftWzS1kA5A",
    publishAt: "2027-01-17T16:00:00+00:00",
    verifiedPublic: false,
    autoRelease: true,
    shorts: shorts("FBR-011", [
      [
        "Why Couldn’t Knight Stop a $460 Million Loss by Switching Off the Computer?",
        "2027-01-17",
      ],
      ["What Was Hiding in 97 Emails Before the Market Opened?", "2027-01-19"],
      [
        "You Bought 100 Shares. Why Is the Computer Still Buying?",
        "2027-01-22",
      ],
      [
        "Why Did Rolling Back a Software Update Make Things Worse?",
        "2027-01-25",
      ],
    ]),
  },
  {
    id: "FBR-012",
    number: "12",
    title: "How a Hacker Made Sure He Was Caller 102",
    hook: "Imagine finally getting through to a radio station. You’re caller 101. Caller 102 wins a brand-new Porsche.",
    status: "scheduled",
    youtubeUrl: "https://youtu.be/ABtPGTJnOmM",
    publishAt: "2027-01-20T16:00:00+00:00",
    verifiedPublic: false,
    autoRelease: true,
    shorts: shorts("FBR-012", [
      ["How Did a Hacker Make Sure He Was Caller 102?", "2027-01-20"],
      [
        "He Won a Porsche. Why Was the FBI Already Looking for Him?",
        "2027-01-23",
      ],
      ["Which Three Songs Could Win You a Porsche?", "2027-01-26"],
      ["How Did a Supermarket Clerk Catch a Wanted Hacker?", "2027-01-30"],
    ]),
  },
  {
    id: "FBR-013",
    number: "13",
    title: "The Bank Robbery That Forced a Police Helicopter Down",
    hook: "On May 9, 1980, five men robbed a bank in Norco, California. Police chased a yellow pickup toward the mountains. Then the men in the truck opened fire on the helicopter tracking them.",
    status: "scheduled",
    youtubeUrl: "https://youtu.be/pguB1sEOqi8",
    publishAt: "2027-01-23T16:00:00+00:00",
    verifiedPublic: false,
    autoRelease: true,
    shorts: shorts("FBR-013", [
      ["Did the $20,000 Ever Make It Into the Getaway Truck?", "2027-01-23"],
      ["How Did a Bank Teller Call Police in Plain Sight?", "2027-01-25"],
      ["Why Did Bank Robbers Fire at a Police Helicopter?", "2027-01-27"],
      [
        "He Stopped to Fix a Mirror. How Did He End Up in a Bank Heist?",
        "2027-01-30",
      ],
    ]),
  },
  {
    id: "FBR-014",
    number: "14",
    title: "She Was Buried Alive. The FBI Had to Find Her.",
    hook: "Police recovered the entire $500,000 ransom. They still had no idea where Barbara Mackle was buried.",
    status: "scheduled",
    youtubeUrl: "https://youtu.be/q0doFVutCd4",
    publishAt: "2027-01-26T16:00:00+00:00",
    verifiedPublic: false,
    autoRelease: true,
    shorts: shorts("FBR-014", [
      ["Why Did It Get Quieter as They Buried Her Alive?", "2027-01-26"],
      ["Why Did a White Ford Make Her Mother Open the Door?", "2027-01-28"],
      ["Police Found the $500,000. Where Was Barbara?", "2027-01-30"],
      [
        "What Did Barbara Mackle Ask After Three Days Underground?",
        "2027-02-02",
      ],
    ]),
  },
];
export function releaseWarnings(items: ReleaseItem[]): string[] {
  return items.flatMap((item) => [
    ...(item.youtubeUrl && !directYoutubeUrl(item.youtubeUrl)
      ? [`${item.id}: invalid YouTube URL; showing Coming soon.`]
      : []),
    ...(item.publishAt && !validPublishAt(item.publishAt)
      ? [`${item.id}: publishAt must be an offset-aware ISO timestamp.`]
      : []),
  ]);
}
export function publicEpisodes(now: Date = new Date()) {
  const included = episodes.filter((item) => item.status !== "in-production");
  releaseWarnings(included.flatMap((item) => [item, ...item.shorts])).forEach(
    (warning) => console.warn(`[Faya Breach] ${warning}`),
  );
  return included.map((item) => ({
    ...releaseView(item, now),
    number: item.number,
    publishAt: item.publishAt,
    hook: item.hook,
    shorts: item.shorts
      .filter((short) => short.status !== "in-production")
      .map((short) => releaseView(short, now)),
  }));
}
