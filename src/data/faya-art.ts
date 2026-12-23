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
import lab from "../assets/faya-breach/ep05/lab.webp";
import printer from "../assets/faya-breach/ep05/printer.webp";
import ledger from "../assets/faya-breach/ep05/ledger.webp";
import clerk from "../assets/faya-breach/ep05/clerk.webp";
import cover5 from "../assets/faya-breach/ep05/thumbnail.jpg";
import s51 from "../assets/faya-breach/ep05/shorts/short-1.jpg";
import s52 from "../assets/faya-breach/ep05/shorts/short-2.jpg";
import s53 from "../assets/faya-breach/ep05/shorts/short-3.jpg";
import s54 from "../assets/faya-breach/ep05/shorts/short-4.jpg";
import gate from "../assets/faya-breach/ep06/gate.webp";
import kitchen from "../assets/faya-breach/ep06/kitchen.webp";
import laptop from "../assets/faya-breach/ep06/laptop.webp";
import queenEyes from "../assets/faya-breach/ep06/eyes.webp";
import cover6 from "../assets/faya-breach/ep06/thumbnail.jpg";
import s61 from "../assets/faya-breach/ep06/shorts/short-1.jpg";
import s62 from "../assets/faya-breach/ep06/shorts/short-2.jpg";
import s63 from "../assets/faya-breach/ep06/shorts/short-3.jpg";
import s64 from "../assets/faya-breach/ep06/shorts/short-4.jpg";
import bank from "../assets/faya-breach/ep07/bank.webp";
import empty from "../assets/faya-breach/ep07/empty.webp";
import bankPhone from "../assets/faya-breach/ep07/phone.webp";
import bankEyes from "../assets/faya-breach/ep07/eyes.webp";
import cover7 from "../assets/faya-breach/ep07/thumbnail.jpg";
import s71 from "../assets/faya-breach/ep07/shorts/short-1.jpg";
import s72 from "../assets/faya-breach/ep07/shorts/short-2.jpg";
import s73 from "../assets/faya-breach/ep07/shorts/short-3.jpg";
import s74 from "../assets/faya-breach/ep07/shorts/short-4.jpg";
import tampa from "../assets/faya-breach/ep08/tampa.webp";
import chair from "../assets/faya-breach/ep08/chair.webp";
import offer from "../assets/faya-breach/ep08/offer.webp";
import keys from "../assets/faya-breach/ep08/keys.webp";
import cover8 from "../assets/faya-breach/ep08/thumbnail.jpg";
import s81 from "../assets/faya-breach/ep08/shorts/short-1.jpg";
import s82 from "../assets/faya-breach/ep08/shorts/short-2.jpg";
import s83 from "../assets/faya-breach/ep08/shorts/short-3.jpg";
import s84 from "../assets/faya-breach/ep08/shorts/short-4.jpg";
import house from "../assets/faya-breach/ep09/house.webp";
import lens from "../assets/faya-breach/ep09/lens.webp";
import tvWait from "../assets/faya-breach/ep09/room.webp";
import press from "../assets/faya-breach/ep09/press.webp";
import cover9 from "../assets/faya-breach/ep09/thumbnail.jpg";
import s91 from "../assets/faya-breach/ep09/shorts/short-1.jpg";
import s92 from "../assets/faya-breach/ep09/shorts/short-2.jpg";
import s93 from "../assets/faya-breach/ep09/shorts/short-3.jpg";
import s94 from "../assets/faya-breach/ep09/shorts/short-4.jpg";
import litter from "../assets/faya-breach/ep10/litter.webp";
import vault from "../assets/faya-breach/ep10/vault.webp";
import antwerpPaper from "../assets/faya-breach/ep10/paper.webp";
import antwerpPhone from "../assets/faya-breach/ep10/phone.webp";
import cover10 from "../assets/faya-breach/ep10/thumbnail.jpg";
import s101 from "../assets/faya-breach/ep10/shorts/short-1.jpg";
import s102 from "../assets/faya-breach/ep10/shorts/short-2.jpg";
import s103 from "../assets/faya-breach/ep10/shorts/short-3.jpg";
import s104 from "../assets/faya-breach/ep10/shorts/short-4.jpg";
import knightFloor from "../assets/faya-breach/ep11/floor.webp";
import knightAnalyst from "../assets/faya-breach/ep11/analyst.webp";
import knightCustomer from "../assets/faya-breach/ep11/customer.webp";
import knightRack from "../assets/faya-breach/ep11/rack.webp";
import cover11 from "../assets/faya-breach/ep11/thumbnail.jpg";
import s111 from "../assets/faya-breach/ep11/shorts/short-1.jpg";
import s112 from "../assets/faya-breach/ep11/shorts/short-2.jpg";
import s113 from "../assets/faya-breach/ep11/shorts/short-3.jpg";
import s114 from "../assets/faya-breach/ep11/shorts/short-4.jpg";
import callerBooth from "../assets/faya-breach/ep12/booth.webp";
import callerCar from "../assets/faya-breach/ep12/car.webp";
import callerListener from "../assets/faya-breach/ep12/listener.webp";
import callerLights from "../assets/faya-breach/ep12/lights.webp";
import cover12 from "../assets/faya-breach/ep12/thumbnail.jpg";
import s121 from "../assets/faya-breach/ep12/shorts/short-1.jpg";
import s122 from "../assets/faya-breach/ep12/shorts/short-2.jpg";
import s123 from "../assets/faya-breach/ep12/shorts/short-3.jpg";
import s124 from "../assets/faya-breach/ep12/shorts/short-4.jpg";
import norcoChase from "../assets/faya-breach/ep13/chase.webp";
import norcoDamage from "../assets/faya-breach/ep13/damage.webp";
import norcoPilot from "../assets/faya-breach/ep13/pilot.webp";
import norcoTruck from "../assets/faya-breach/ep13/truck.webp";
import cover13 from "../assets/faya-breach/ep13/thumbnail.jpg";
import s131 from "../assets/faya-breach/ep13/shorts/short-1.jpg";
import s132 from "../assets/faya-breach/ep13/shorts/short-2.jpg";
import s133 from "../assets/faya-breach/ep13/shorts/short-3.jpg";
import s134 from "../assets/faya-breach/ep13/shorts/short-4.jpg";
import mackleFord from "../assets/faya-breach/ep14/ford.webp";
import mackleKnock from "../assets/faya-breach/ep14/knock.webp";
import mackleRansom from "../assets/faya-breach/ep14/ransom.webp";
import mackleSearch from "../assets/faya-breach/ep14/search.webp";
import cover14 from "../assets/faya-breach/ep14/thumbnail.jpg";
import s141 from "../assets/faya-breach/ep14/shorts/short-1.jpg";
import s142 from "../assets/faya-breach/ep14/shorts/short-2.jpg";
import s143 from "../assets/faya-breach/ep14/shorts/short-3.jpg";
import s144 from "../assets/faya-breach/ep14/shorts/short-4.jpg";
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
  {
    key: "75-cents",
    number: "05",
    label: "The 75 cents",
    base: lab,
    baseAlt:
      "An empty computer lab with green-screen terminals and red chairs at dusk.",
    clue: printer,
    clueAlt: "A dot-matrix printer feeding a long fold of green-bar paper.",
    inset: ledger,
    insetAlt:
      "A blank sheet of fanfold paper with a red pencil and a few lines of tiny figures.",
    strip: clerk,
    stripAlt:
      "A dark-haired man in round glasses studies a printout in front of a green terminal.",
    before: "Find the missing 75 cents.",
    after: "Who was the bill for?",
    // On the glowing terminal screen: the clue the printer then explains.
    hotspot: [0.31, 0.47],
  },
  {
    key: "cryptoqueen",
    number: "06",
    label: "The Cryptoqueen",
    base: gate,
    baseAlt:
      "A bright Sofia airport lounge: rows of empty blue seats, one red seat, an airliner on the apron.",
    clue: kitchen,
    clueAlt:
      "A rainy Scottish kitchen: a laptop open on a wooden table beside a red mug and a framed photo.",
    inset: laptop,
    insetAlt: "A laptop with a blank teal screen on a kitchen table.",
    strip: queenEyes,
    stripAlt:
      "A woman in red-framed glasses studies a green screen, her eyes tense.",
    before: "She left. The price didn’t.",
    after: "Who was setting it?",
    hotspot: [0.57, 0.47],
  },
  {
    key: "banco-rio",
    number: "07",
    label: "Banco Río",
    base: bank,
    baseAlt:
      "Police tape and patrol cars outside Banco Río on a sunny street in San Isidro.",
    clue: empty,
    clueAlt:
      "The bank’s empty banking hall: a toppled chair, queue posts and silent counters.",
    inset: bankPhone,
    insetAlt:
      "A hand holds a small mobile phone in front of police cars outside the bank.",
    strip: bankEyes,
    stripAlt: "A man’s watchful eye as he holds a phone to his ear.",
    before: "Hundreds outside.",
    after: "Who was still inside?",
    // Plate coordinates: the glass front remains clear of inset and caption.
    hotspot: [0.45, 0.42],
  },
  {
    key: "twitter-heist",
    number: "08",
    label: "The Twitter heist",
    base: tampa,
    baseAlt:
      "A quiet Tampa street at dusk: palm trees, stucco houses and a storm building over the skyline.",
    clue: chair,
    clueAlt:
      "A dark bedroom: an empty desk chair facing a glowing monitor, a backpack against the desk.",
    inset: offer,
    insetAlt:
      "A phone on a wooden desk shows a post with a large Bitcoin coin.",
    strip: keys,
    stripAlt: "A typist’s hands on a keyboard in blue light.",
    before: "Three real accounts.",
    after: "Who was typing?",
    // Plate coordinates: the cyan window of the middle house.
    hotspot: [0.41, 0.68],
  },
  {
    key: "mirai",
    number: "09",
    label: "Mirai",
    base: house,
    baseAlt:
      "An autumn street: a blue house with a red front door and a tree shedding yellow leaves.",
    clue: lens,
    clueAlt:
      "A security camera under the eaves, its dark lens glinting beside the red door.",
    inset: tvWait,
    insetAlt: "A television showing a loading spinner over a desert sunset.",
    strip: press,
    stripAlt: "A hand pressing play on a remote control on a yellow sofa.",
    before: "Looks like any house.",
    after: "What was it sending?",
    // Plate coordinates: the red front door.
    hotspot: [0.5, 0.45],
  },
  {
    key: "antwerp",
    number: "10",
    label: "Antwerp",
    base: litter,
    baseAlt:
      "A torn black bin bag spills envelopes and a bottle across frosty leaves beside a motorway.",
    clue: vault,
    clueAlt:
      "A steel vault door with a six-spoke wheel and a red alarm button.",
    inset: antwerpPaper,
    insetAlt: "A gloved hand picks up a cream envelope from the frosty leaves.",
    strip: antwerpPhone,
    stripAlt: "A dark desk phone on a wooden counter beside a jug of apples.",
    before: "Just rubbish.",
    after: "What was inside?",
    // Plate coordinates: the torn mouth of the bin bag.
    hotspot: [0.32, 0.45],
  },
  {
    key: "knight-capital",
    number: "11",
    label: "Knight Capital",
    base: knightFloor,
    baseAlt:
      "A crowded trading floor of traders at screens full of falling red charts; one man in a white shirt leans over a desk.",
    clue: knightAnalyst,
    clueAlt:
      "A sweating man in glasses, screens reflected in his lenses, on a busy trading floor.",
    inset: knightCustomer,
    insetAlt:
      "A woman in a teal blouse watches a stock chart on her monitor beside a red mug.",
    strip: knightRack,
    stripAlt:
      "A close view of black server racks with handles and green indicator lights.",
    before: "Buy 100 shares.",
    after: "Who pays for the rest?",
    // Plate coordinates: over the trading floor crowd and screens.
    hotspot: [0.5, 0.4],
  },
  {
    key: "caller-102",
    number: "12",
    label: "Caller 102",
    base: callerBooth,
    baseAlt:
      "A radio host in headphones works a mixing desk with a row of cream telephones above a Los Angeles skyline.",
    clue: callerCar,
    clueAlt: "A red convertible sports car parked on a palm-lined street.",
    inset: callerListener,
    insetAlt:
      "A woman in a yellow shirt holds a cream phone to her ear in a green kitchen.",
    strip: callerLights,
    stripAlt:
      "A row of lit red and amber studio phone buttons beside a microphone.",
    before: "You’re caller 101.",
    after: "Who controls the lines?",
    // Plate coordinates: over the row of phones on the desk.
    hotspot: [0.35, 0.55],
  },
  {
    key: "norco",
    number: "13",
    label: "Norco",
    base: norcoChase,
    baseAlt:
      "Police cars chase a yellow pickup along a highway toward dry mountains.",
    clue: norcoDamage,
    clueAlt:
      "A cracked side mirror on a green van reflects two figures in a car park.",
    inset: norcoPilot,
    insetAlt:
      "A sheriff's pilot in a helmet and mirrored glasses looks out from a helicopter cockpit.",
    strip: norcoTruck,
    stripAlt:
      "A yellow pickup kicks up dust with two armed silhouettes in its bed.",
    before: "Stop the pickup.",
    after: "Who is firing?",
    // Plate coordinates: over the police cars, inside the visible crop.
    hotspot: [0.55, 0.5],
  },
  {
    key: "mackle",
    number: "14",
    label: "Mackle",
    base: mackleFord,
    baseAlt:
      "A white sedan parked outside a brick motel at dusk, one window lit.",
    clue: mackleKnock,
    clueAlt: "A hand in a dark suit knocks on a green motel door.",
    inset: mackleRansom,
    insetAlt: "An open brown suitcase packed with bundles of banknotes.",
    strip: mackleSearch,
    stripAlt:
      "Men in shirts and ties search a pine forest among orange leaves.",
    before: "A knock at the door.",
    after: "Where is Barbara?",
    // Plate coordinates: on the front of the car, inside the visible crop.
    hotspot: [0.55, 0.5],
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
  {
    label: "The 75 cents",
    cover: cover5,
    shorts: [s51, s52, s53, s54],
    shortAlts: [
      "Illustrated cover: a man on the telephone above an FBI agent. The FBI call, over 75 cents?",
      "Illustrated cover: a dot-matrix printer above a man at a green terminal. The printer trap, how do you catch a hacker?",
      "Illustrated cover: a pager beside a coffee mug above a woman in a yellow jumper. The pager, what kept him online?",
      "Illustrated cover: an envelope in a letterbox above a typewriter. The letter, who was it for?",
    ],
  },
  {
    label: "The Cryptoqueen",
    cover: cover6,
    shorts: [s61, s62, s63, s64],
    shortAlts: [
      "Illustrated cover: an airliner at a boarding bridge above a woman’s tense eyes. She vanished, what kept going up?",
      "Illustrated cover: two concert tickets above a crowd facing a stage. £100 to £1,000, did you make £900?",
      "Illustrated cover: a green spreadsheet cell reading Mined coins (real) with question marks above a woman’s eyes. Two words in OneCoin’s file.",
      "Illustrated cover: an email from Ignatova to Greenwood above an airliner. The exit plan, what did she write?",
    ],
  },
  {
    label: "Banco Río",
    cover: cover7,
    shorts: [s71, s72, s73, s74],
    shortAlts: [
      "Illustrated cover: a man in a grey suit on the phone, legs crossed in an armchair, above a close-up of his eyes. The bank robber, why so calm?",
      "Illustrated cover: a delivery man holding stacked pizza boxes above the same man at a desk. The pizza order, who ate it?",
      "Illustrated cover: a woman at a window watching a television with a dog beside it. She knew that bag, what did she see on TV?",
      "Illustrated cover: a hand holding a mobile phone outside Banco Río above masked police in a patrol car. The guard called, how did they get out?",
    ],
  },

  {
    label: "The Twitter heist",
    cover: cover8,
    coverAlt:
      "Illustrated cover: the words Who typed it? beside a laptop listing Elon Musk, Bill Gates and Barack Obama with blue verified ticks, above a typist’s hands.",
    shorts: [s81, s82, s83, s84],
    shortAlts: [
      "Illustrated cover: a phone showing a Bitcoin coin above a typist’s hands. Three real accounts, who was typing?",
      "Illustrated cover: a storm cloud over a cornfield and a silo, a laptop at the edge of the frame. Tornado warning, why couldn’t they tweet?",
      "Illustrated cover: a single letter W on a card beside a coffee cup. One letter, worth thousands?",
      "Illustrated cover: a blue verified tick on a profile, above a man in a red shirt looking at his phone. The blue tick, what did it prove?",
    ],
  },

  {
    label: "Mirai",
    cover: cover9,
    coverAlt:
      "Illustrated cover: a man’s glasses and worried eyes beside an unplugged power cord and the words Evidence gone?",
    shorts: [s91, s92, s93, s94],
    shortAlts: [
      "Illustrated cover: a figure in a dark coat carrying a parcel down an office corridor above a small plane over an Alaskan river. The FBI had it, why did it disappear?",
      "Illustrated cover: a game controller on a bed above a remote control on a sofa. The target was PlayStation, so why did Netflix fail?",
      "Illustrated cover: two players at monitors showing a blocky village above a quiet fountain square. 100 players on Friday, gone by Monday?",
      "Illustrated cover: a close-up of a security camera lens above a house with a red door. Your security camera, what was it sending?",
    ],
  },
  {
    label: "Antwerp",
    cover: cover10,
    coverAlt:
      "Illustrated cover: an open bank vault with a red jewellery box and a glittering diamond on the floor beside the words $100 million gone",
    shorts: [s101, s102, s103, s104],
    shortAlts: [
      "Illustrated cover: an angry man in a flat cap and red scarf above a torn bag spilling envelopes. A $100 million heist, he called about rubbish.",
      "Illustrated cover: a smiling man in glasses glancing sideways in a bank lobby above two men talking. Keep him talking until the police arrive.",
      "Illustrated cover: a grey-haired man in a dark coat in profile in a bank lobby above rows of safe deposit boxes. The thief was a tenant, why rent a box?",
      "Illustrated cover: fluorescent ceiling lights above a vault door. The lights were on, what did the guard find?",
    ],
  },
  {
    label: "Knight Capital",
    cover: cover11,
    coverAlt:
      "Illustrated cover: a sweating man in glasses with trading screens reflected in his lenses beside the words $460M gone",
    shorts: [s111, s112, s113, s114],
    shortAlts: [
      "Illustrated cover: a close-up of a sweating trader in glasses above a trading floor. 212 orders, 4 million trades.",
      "Illustrated cover: a wide-eyed sweating man in glasses above a desk with a keyboard and email window. 97 emails before the bell.",
      "Illustrated cover: a woman in profile by a window above a scrolling table of trades. 100 shares, why is it still buying?",
      "Illustrated cover: a worried woman and a man with his hand at his chin above rows of server racks. One missed update, the fix made it worse.",
    ],
  },
  {
    label: "Caller 102",
    cover: cover12,
    coverAlt:
      "Illustrated cover: a figure in an FBI jacket seen from behind beside a red convertible under palm trees, beneath the words He won. Now what?",
    shorts: [s121, s122, s123, s124],
    shortAlts: [
      "Illustrated cover: a worried woman in a yellow shirt on a kitchen phone above a red sports car. Caller 101, one call from a Porsche.",
      "Illustrated cover: a red convertible on a palm-lined street above a tied manila envelope. He won a Porsche, the FBI wanted him.",
      "Illustrated cover: a record turntable above a red sports car. Three songs, one Porsche.",
      "Illustrated cover: a tense man in a white shirt and teal tie above a supermarket entrance. He got away, then he came back.",
    ],
  },
  {
    label: "Norco",
    cover: cover13,
    coverAlt:
      "Illustrated cover: a masked gunman in the bed of a yellow pickup aims a rifle at a police helicopter beside the words $20,000 heist",
    shorts: [s131, s132, s133, s134],
    shortAlts: [
      "Illustrated cover: a yellow pickup above stacks of banknotes on a bank counter. Where's the $20,000?",
      "Illustrated cover: a worried woman on a cream telephone above a small bank beneath mountains. She saw the robbery, how could she call?",
      "Illustrated cover: a sheriff's helicopter above a yellow pickup kicking up dust. They hit the chopper, but why?",
      "Illustrated cover: a cracked van mirror showing two figures, above a man glancing sideways at the wheel. A broken mirror, a stolen van.",
    ],
  },
  {
    label: "Mackle",
    cover: cover14,
    coverAlt:
      "Illustrated cover: a young woman in a red collar lies looking up at a shaft of light between wooden boards beside the words 3 days underground",
    shorts: [s141, s142, s143, s144],
    shortAlts: [
      "Illustrated cover: a close view of a wide hazel eye above wooden boards. Buried alive, why did it get quieter?",
      "Illustrated cover: a white sedan outside a lit motel above a worried woman. The white Ford, why she opened the door.",
      "Illustrated cover: a young woman in profile looking upward above a red dirt road through pine woods. $500,000 recovered, where was Barbara?",
      "Illustrated cover: a face looking up in blue shadow above fallen oak leaves. After three days, she had one question.",
    ],
  },
];
