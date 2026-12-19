import type { ImageMetadata } from "astro";
import eyes from "../assets/faya-breach/ep01/eyes.webp";
import tray from "../assets/faya-breach/ep01/tray.webp";
import paper from "../assets/faya-breach/ep01/paper.webp";
import lift from "../assets/faya-breach/ep02/lift.webp";
import latch from "../assets/faya-breach/ep02/latch.webp";
import dark from "../assets/faya-breach/ep02/dark.webp";
import worker from "../assets/faya-breach/ep02/worker.webp";
import cover1 from "../assets/faya-breach/ep01/thumbnail.jpg";
import cover2 from "../assets/faya-breach/ep02/thumbnail.jpg";
import s11 from "../assets/faya-breach/ep01/shorts/short-1.jpg";
import s12 from "../assets/faya-breach/ep01/shorts/short-2.jpg";
import s13 from "../assets/faya-breach/ep01/shorts/short-3.jpg";
import s14 from "../assets/faya-breach/ep01/shorts/short-4.jpg";
import s21 from "../assets/faya-breach/ep02/shorts/short-1.jpg";
import s22 from "../assets/faya-breach/ep02/shorts/short-2.jpg";
import s23 from "../assets/faya-breach/ep02/shorts/short-3.jpg";
import s24 from "../assets/faya-breach/ep02/shorts/short-4.jpg";
import glass from "../assets/faya-breach/ep03/glass.webp";
import room from "../assets/faya-breach/ep03/room.webp";
import officer from "../assets/faya-breach/ep03/officer.webp";
import cover3 from "../assets/faya-breach/ep03/thumbnail.jpg";
import s31 from "../assets/faya-breach/ep03/shorts/short-1.jpg";
import s32 from "../assets/faya-breach/ep03/shorts/short-2.jpg";
import s33 from "../assets/faya-breach/ep03/shorts/short-3.jpg";
import s34 from "../assets/faya-breach/ep03/shorts/short-4.jpg";
import first from "../assets/faya-breach/ep04/first.webp";
import second from "../assets/faya-breach/ep04/second.webp";
import slot from "../assets/faya-breach/ep04/slot.webp";
import last from "../assets/faya-breach/ep04/last.webp";
import cover4 from "../assets/faya-breach/ep04/thumbnail.jpg";
import s41 from "../assets/faya-breach/ep04/shorts/short-1.jpg";
import s42 from "../assets/faya-breach/ep04/shorts/short-2.jpg";
import s43 from "../assets/faya-breach/ep04/shorts/short-3.jpg";
import s44 from "../assets/faya-breach/ep04/shorts/short-4.jpg";
export interface Scene {
  key: string;
  number: string;
  label: string;
  base: ImageMetadata;
  baseAlt: string;
  clue: ImageMetadata;
  clueAlt: string;
  inset: ImageMetadata;
  insetAlt: string;
  strip?: ImageMetadata;
  stripAlt?: string;
  macro?: ImageMetadata;
  macroAlt?: string;
  before: string;
  after: string;
  hotspot: [number, number];
}
export const scenes: Scene[] = [
  {
    key: "heist",
    number: "01",
    label: "The heist",
    base: eyes,
    baseAlt: "A bank official looks down through rectangular glasses.",
    clue: paper,
    clueAlt: "A thick stack of payment records curls out of the bank printer.",
    inset: tray,
    insetAlt: "The cream printer’s empty black tray and teal paper guide.",
    before: "Friday. Nothing.",
    after: "Saturday. 35 instructions.",
    hotspot: [0.58, 0.57],
  },
  {
    key: "cyberattack",
    number: "02",
    label: "The cyberattack",
    base: lift,
    baseAlt:
      "A blue gantry crane holds an orange container above a waiting white lorry.",
    clue: dark,
    clueAlt: "A dark server room overlooks cranes at the port.",
    inset: worker,
    insetAlt: "A hard-hat worker looks up at the container.",
    macro: latch,
    macroAlt: "Silver bolts on the container door latch.",
    before: "7,500 containers.",
    after: "7,500 containers. Where do they go?",
    hotspot: [0.69, 0.49],
  },
  {
    key: "undercover",
    number: "03",
    label: "Undercover",
    base: glass,
    baseAlt: "Rain-lit glasses reflect a screen.",
    clue: room,
    clueAlt: "Daylight falls into a police office.",
    inset: officer,
    insetAlt: "An officer in the daylight office.",
    before: "Who is answering?",
    after: "Look behind the screen.",
    hotspot: [0.52, 0.48],
  },
  {
    key: "cash-out",
    number: "04",
    label: "The cash-out",
    base: first,
    baseAlt: "A man in a dark cap and a flat backpack stands at a daytime ATM.",
    clue: second,
    clueAlt:
      "The same man at dusk; the backpack is fuller and the ATM screen glows turquoise.",
    inset: slot,
    insetAlt: "A stack of twenty-dollar notes in an ATM tray.",
    strip: last,
    stripAlt:
      "A man with a bulging black backpack leans towards an ATM at night.",
    before: "Watch the bag.",
    after: "What changed?",
    hotspot: [0.36, 0.62],
  },
];
export const episodeArt = [
  { label: "The heist", cover: cover1, shorts: [s11, s12, s13, s14] },
  { label: "The cyberattack", cover: cover2, shorts: [s21, s22, s23, s24] },
  {
    label: "The takeover",
    cover: cover3,
    coverAlt:
      "Illustrated cover: a police officer wearing a headset at a screen beside the words Customer support?",
    shorts: [s31, s32, s33, s34],
    shortAlts: [
      "Illustrated cover: a parcel on a conveyor belt and an empty doorstep. Missing drugs, who do you call?",
      "Illustrated cover: a man’s glasses reflect a screen above a security key on a desk. He got a promotion, then he quit.",
      "Illustrated cover: officers at computers and stacks of paperwork. New members ×8, who was watching?",
      "Illustrated cover: a man wearing headphones above an apartment intercom. Don’t send the cops; he was talking to them.",
    ],
  },
  {
    label: "The cash-out",
    cover: cover4,
    coverAlt:
      "Illustrated cover: a man at an ATM with cash in his backpack beside the words Watch the bag.",
    shorts: [s41, s42, s43, s44],
    shortAlts: [
      "Illustrated cover: a backpack at an ATM. Watch the bag, what changed?",
      "Illustrated cover: a twenty-dollar note. The ATM said yes, who approved it?",
      "Illustrated cover: stacks of cash. $2.4 million, how many account numbers?",
      "Illustrated cover: cash in a suitcase on a phone. The $800,000 photo, who took it?",
    ],
  },
];
