// Mock data. Titles, hooks and Short titles come from the release packages.
// Release dates are not set yet, so none are shown.
const STORIES = [
  {
    id: "h", scene: "japan", place: "Japan", tradition: "Japanese folklore", short: "The Blind Musician",
    title: "The Blind Musician Who Played for the Dead", status: "Out now",
    hook: "Hōichi can hear hundreds of people settling down to listen. Then two men burst in. What can they see that he can’t?",
    shorts: ["The Priest Told Him to Stay Silent. Then the Samurai Called His Name.", "He Played to a Packed Hall. His Friends Saw Only Graves."],
    alt: ["Hōichi plays the biwa before a faceless audience", "Hōichi alone among graves and floating flames", "A samurai’s shadow behind a paper screen", "War boats under a low sun"],
  },
  {
    id: "m", scene: "fen", place: "England", tradition: "Lincolnshire fens", short: "The Buried Moon",
    title: "They Buried the Moon Alive", status: "Coming soon",
    hook: "Tom could see the way home perfectly. The Moon was out. His wife puts down the jug. There wasn’t a moon that night.",
    shorts: ["She Grabbed a Dead Tree. It Grabbed Her Back.", "He Knew Her Voice. Who Was Calling From the Reeds?"],
    alt: ["The Moon as a pale-haired woman surrounded by creatures", "The Moon in a black cloak at the water’s edge", "Creatures hiding in the reeds", "A path through the fen at first light"],
  },
  {
    id: "g", scene: "ireland", place: "Ireland", tradition: "County Leitrim", short: "Five Graveyards",
    title: "Five Graveyards. One Corpse on His Back.", status: "Coming soon",
    hook: "Teig O’Kane has eight hours to bury the dead man on his back. At the first graveyard, the church door is locked.",
    shorts: ["She Was Screaming. He Couldn’t Hear a Sound.", "He Asked a Dead Man to Share His Grave"],
    alt: ["A dead man whispering in Teig’s ear", "Teig carrying the corpse along a moonlit lane", "A churchyard gate and a ruined chapel", "The dead lined up behind a graveyard wall"],
  },
  {
    id: "j", scene: "moat", place: "Japan", tradition: "Tokyo", short: "The Crying Woman",
    title: "Never Approach a Crying Woman After Dark", status: "Coming soon",
    hook: "An old merchant runs up a dark road, drops to his knees at a noodle stall and asks the price of a bowl. Then he asks again.",
    shorts: ["He Asked Her to Look at Him. She Did.", "He Escaped the Woman by the Moat. Then the Seller Said It Too."],
    alt: ["A woman with no face beside a terrified merchant", "A lantern-lit road above the moat", "The woman with no face among the grass", "The city along the moat at night"],
  },
  {
    id: "t", scene: "island", place: "Trinidad", tradition: "Trinidadian folklore", short: "The Soucouyant",
    title: "She Took Off Her Skin Every Night", status: "Coming soon",
    hook: "Every evening, an old woman leaves her skin on a chair. At two in the morning, a farmer hears a bucket knocking.",
    shorts: ["He Found Her Skin on a Chair", "Something Was Feeding on His Cow. Then It Swallowed."],
    alt: ["A man lifting an empty skin from a chair", "An old woman beside her chair by lamplight", "Houses and a bridge under the moon", "A barrel floating on the pond"],
  },
];
const art = (s, k) => `art/${s.id}-${k}.webp`;

/* Cut-paper scenery, drawn in code. viewBox 1600 x 600, standing on the bottom edge. */
const Scenery = (() => {
  let seed = 7;
  const rnd = (a = 0, b = 1) => a + ((seed = (seed * 16807) % 2147483647) / 2147483647) * (b - a);
  const p = (d, extra = "") => `<path d="${d}" ${extra}/>`;
  const hill = (y, amp) => {
    let d = `M0 600V${y}`;
    for (let x = 0; x < 1600; x += 320) d += `Q${x + 160} ${y + rnd(-amp, amp)} ${x + 320} ${y + rnd(-amp / 3, amp / 3)}`;
    return p(d + "V600Z");
  };
  const reeds = (x0, x1, n, h) => {
    let d = "";
    for (let i = 0; i < n; i++) {
      const x = rnd(x0, x1), t = rnd(h * 0.45, h), lean = rnd(-34, 34);
      d += `M${x - 5} 600Q${x + lean * 0.2} ${600 - t * 0.6} ${x + lean} ${600 - t}Q${x + lean * 0.35} ${600 - t * 0.55} ${x + 5} 600Z`;
    }
    return p(d);
  };
  const leaf = (x, y, r, a) =>
    p(`M0 ${-r}L${r * 0.24} ${-r * 0.3}L${r * 0.9} ${-r * 0.45}L${r * 0.45} ${r * 0.12}L${r * 0.7} ${r * 0.65}L0 ${r * 0.3}L${-r * 0.7} ${r * 0.65}L${-r * 0.45} ${r * 0.12}L${-r * 0.9} ${-r * 0.45}L${-r * 0.24} ${-r * 0.3}Z`, `transform="translate(${x} ${y}) rotate(${a})"`);
  const branch = (x, y, dir, color) => {
    let out = p(`M${x} ${y - 14}Q${x + dir * 200} ${y + 10} ${x + dir * 420} ${y + 95}Q${x + dir * 200} ${y + 40} ${x} ${y + 26}Z`);
    for (let i = 0; i < 46; i++) out += `<g fill="${color}">${leaf(x + dir * rnd(10, 430), y + rnd(-30, 125), rnd(13, 30), rnd(0, 360))}</g>`;
    return `<g class="branch">${out}</g>`;
  };
  const tree = (x, y, len, ang, depth) => {
    const x2 = x + Math.sin(ang) * len, y2 = y - Math.cos(ang) * len;
    let s = `<path d="M${x} ${y}L${x2} ${y2}" stroke="currentColor" stroke-width="${depth * depth * 0.9 + 1.5}" stroke-linecap="round" fill="none"/>`;
    if (depth > 1) for (const t of [-0.55, 0.1, 0.62]) s += tree(x2, y2, len * rnd(0.66, 0.8), ang + t + rnd(-0.2, 0.2), depth - 1);
    return s;
  };
  const pagoda = (x, y, w, tiers) => {
    let s = "";
    for (let i = 0; i < tiers; i++) {
      const ww = w * (1 - i * 0.17), yy = y - i * 52;
      s += p(`M${x - ww / 2 - 34} ${yy - 30}Q${x - ww / 2} ${yy - 28} ${x - ww / 2 + 16} ${yy - 58}H${x + ww / 2 - 16}Q${x + ww / 2} ${yy - 28} ${x + ww / 2 + 34} ${yy - 30}L${x + ww / 2} ${yy - 24}H${x + ww / 2 - 14}V${yy + 4}H${x - ww / 2 + 14}V${yy - 24}H${x - ww / 2}Z`);
    }
    return s + p(`M${x - 4} ${y - tiers * 52}h8v-34h-8Z`);
  };
  const torii = (x, y, w) =>
    p(`M${x - w / 2 - 40} ${y - w}q${w / 2 + 40} 26 ${w + 80} 0l-8 28h-${w + 64}ZM${x - w / 2} ${y - w + 56}h${w}v18h-${w}ZM${x - w / 2 + 14} ${y - w + 24}h24V${y}h-24ZM${x + w / 2 - 38} ${y - w + 24}h24V${y}h-24Z`);
  const cross = (x, y, h) =>
    p(`M${x - 9} ${y}V${y - h}h18V${y}ZM${x - h * 0.3} ${y - h * 0.76}h${h * 0.6}v15h-${h * 0.6}Z`) +
    `<circle cx="${x}" cy="${y - h * 0.72}" r="${h * 0.19}" fill="none" stroke="currentColor" stroke-width="8"/>`;
  const stone = (x, y, w, h) => p(`M${x} ${y}v-${h}a${w / 2} ${w / 2} 0 0 1 ${w} 0v${h}Z`, `transform="rotate(${rnd(-8, 8)} ${x} ${y})"`);
  const ruin = (x, y) =>
    p(`M${x} ${y}V${y - 190}L${x + 30} ${y - 215}L${x + 44} ${y - 180}L${x + 95} ${y - 290}L${x + 150} ${y - 205}L${x + 170} ${y - 230}L${x + 200} ${y - 150}V${y}ZM${x + 68} ${y - 70}v-85q27-55 54 0v85Z`, 'fill-rule="evenodd"');
  const windmill = (x, y) => {
    let s = p(`M${x - 42} ${y}L${x - 24} ${y - 150}H${x + 24}L${x + 42} ${y}ZM${x - 30} ${y - 150}q30-42 60 0Z`);
    for (const a of [20, 110, 200, 290]) s += p(`M0-4L130-30L138-6L0 4Z`, `transform="translate(${x} ${y - 160}) rotate(${a})"`);
    return s;
  };
  const castle = (y) => {
    let s = p(`M0 ${y}V${y - 70}Q800 ${y - 150} 1600 ${y - 90}V${y}Z`);
    for (let x = 40; x < 1600; x += 135) s += p(`M${x} ${y - 100}l18-28h70l18 28ZM${x + 22} ${y - 100}h60v40h-60Z`);
    return s;
  };
  const palm = (x, y, h, lean) => {
    let s = p(`M${x - 12} ${y}Q${x + lean * 0.2} ${y - h * 0.6} ${x + lean} ${y - h}Q${x + lean * 0.35} ${y - h * 0.55} ${x + 14} ${y}Z`);
    for (const [dx, dy] of [[-150, -10], [-115, -75], [-20, -110], [95, -80], [150, 0], [60, 55], [-75, 60]]) {
      const cx = x + lean, cy = y - h;
      s += p(`M${cx} ${cy}Q${cx + dx * 0.5} ${cy + dy - 40} ${cx + dx} ${cy + dy + 20}Q${cx + dx * 0.45} ${cy + dy + 6} ${cx} ${cy}Z`);
    }
    return s;
  };
  const house = (x, y) =>
    p(`M${x - 100} ${y - 130}L${x} ${y - 200}L${x + 100} ${y - 130}H${x + 82}V${y - 40}H${x + 66}V${y}h-14V${y - 40}H${x - 52}V${y}h-14V${y - 40}H${x - 82}V${y - 130}ZM${x - 50} ${y - 112}v44h36v-44ZM${x + 16} ${y - 112}v44h36v-44Z`, 'fill-rule="evenodd"');
  const lantern = (x, y, r) =>
    `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 1.3}"/><path d="M${x} ${y - r * 1.3}V0" stroke="currentColor" stroke-width="3"/>`;

  const scenes = {
    japan: {
      far: () => hill(430, 60) + pagoda(1230, 420, 150, 4) + pagoda(330, 440, 110, 2),
      mid: () => hill(520, 30) + torii(790, 540, 200) + pagoda(1430, 540, 190, 2),
      near: () => hill(538, 26) + reeds(0, 340, 80, 250) + reeds(1280, 1600, 80, 260) + branch(0, 30, 1, "#9c2c14") + branch(1600, 0, -1, "#9c2c14"),
    },
    fen: {
      far: () => hill(440, 24) + windmill(1160, 446) + tree(300, 450, 46, -0.1, 4) + tree(520, 448, 32, 0.1, 4),
      mid: () => hill(520, 20) + tree(1340, 540, 96, -0.2, 5) + reeds(60, 620, 90, 130) + reeds(980, 1200, 40, 120),
      near: () => hill(542, 20) + reeds(0, 440, 130, 250) + reeds(1180, 1600, 120, 260) + reeds(440, 1180, 60, 80) + tree(30, 580, 130, 0.35, 5),
    },
    ireland: {
      far: () => hill(420, 80) + ruin(1100, 418) + tree(250, 440, 55, 0, 4),
      mid: () => { let s = hill(505, 45); for (let i = 0; i < 9; i++) s += stone(rnd(260, 700), 520 + rnd(-8, 14), rnd(30, 46), rnd(30, 70)); return s + cross(560, 515, 150) + cross(1330, 525, 112) + tree(1520, 540, 90, -0.3, 5); },
      near: () => { let s = hill(542, 20); for (let x = -10; x < 1600; x += 56) if (x < 460 || x > 1120) s += `<ellipse cx="${x}" cy="${rnd(562, 582)}" rx="${rnd(28, 42)}" ry="${rnd(17, 27)}"/>`; return s + reeds(0, 520, 60, 120) + reeds(1080, 1600, 60, 130) + tree(20, 570, 120, 0.4, 5); },
    },
    moat: {
      far: () => hill(450, 30) + pagoda(1180, 400, 190, 3) + castle(470),
      mid: () => { let s = hill(525, 16); for (const x of [380, 620, 1010]) s += p(`M${x} 540v-70h10v70ZM${x - 14} 470h38l-8-30h-22Z`); return s + p("M1250 540V440h-24l20-34h150l20 34h-24v100h-12V440h-118v100Z"); },
      near: () => hill(542, 20) + reeds(0, 420, 110, 210) + reeds(1220, 1600, 100, 220) + branch(1600, 20, -1, "#9c2c14") + lantern(110, 190, 34),
    },
    island: {
      far: () => hill(410, 90) + hill(470, 40) + palm(1330, 480, 150, 26) + palm(1390, 484, 110, -20),
      mid: () => hill(525, 24) + house(1100, 540) + palm(300, 540, 270, 70) + palm(210, 545, 190, -36),
      near: () => { let s = hill(542, 20) + reeds(0, 340, 90, 280) + reeds(1280, 1600, 90, 290); for (let i = 0; i < 24; i++) s += `<g fill="currentColor">${leaf(rnd(1380, 1600), rnd(0, 120), rnd(30, 62), rnd(0, 360))}</g>`; return s + palm(1560, 590, 330, -90); },
    },
  };
  return {
    svg(kind, layer, cls = "") {
      seed = 1000 + kind.length * 97 + layer.length * 13;
      return `<svg class="${cls}" viewBox="0 0 1600 600" preserveAspectRatio="xMidYMax slice" fill="currentColor" aria-hidden="true">${scenes[kind][layer]()}</svg>`;
    },
  };
})();

/* Theme + mock switcher shared by all three. Light is amber dusk, dark is blue night. */
function mountBar(current) {
  const root = document.documentElement;
  const still = location.search.includes("night");
  root.dataset.theme = still ? "dark" : "light";
  const bar = document.createElement("header");
  bar.className = "bar";
  bar.innerHTML = `<b>Faya Side Studios</b><nav aria-label="Mocks">${[["theatre", "1 · Theatre"], ["road", "2 · Night road"], ["popup", "3 · Pop-up book"]]
    .map(([k, t]) => `<a href="${k}.html" ${k === current ? 'aria-current="page"' : ""}>${t}</a>`).join("")}</nav><button type="button" class="theme"></button>`;
  document.body.prepend(bar);
  const b = bar.querySelector(".theme");
  const label = () => (b.textContent = root.dataset.theme === "dark" ? "☀ Dusk" : "☾ Night");
  b.onclick = () => { root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark"; label(); };
  label();
}

const shortsHTML = (s) => s.shorts.map((t, i) => `<figure class="short"><img src="${art(s, "s" + (i + 1))}" alt="Cover of the Short: ${t}" loading="lazy"><figcaption>${t}</figcaption></figure>`).join("");
