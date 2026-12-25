// Build-time cut-paper scenery ported from the approved Shadow theatre mock.
import type { Scene } from "../data/faya-side";
export const Scenery = (() => {
  let seed = 7;
  const rnd = (a = 0, b = 1) =>
    a + ((seed = (seed * 16807) % 2147483647) / 2147483647) * (b - a);
  const p = (d: string, extra = "") => `<path d="${d}" ${extra}/>`;
  const hill = (y: number, amp: number) => {
    let d = `M0 600V${y}`;
    for (let x = 0; x < 1600; x += 320)
      d += `Q${x + 160} ${y + rnd(-amp, amp)} ${x + 320} ${y + rnd(-amp / 3, amp / 3)}`;
    return p(d + "V600Z");
  };
  const reeds = (x0: number, x1: number, n: number, h: number) => {
    let d = "";
    for (let i = 0; i < n; i++) {
      const x = rnd(x0, x1),
        t = rnd(h * 0.45, h),
        lean = rnd(-34, 34);
      d += `M${x - 5} 600Q${x + lean * 0.2} ${600 - t * 0.6} ${x + lean} ${600 - t}Q${x + lean * 0.35} ${600 - t * 0.55} ${x + 5} 600Z`;
    }
    return p(d);
  };
  const leaf = (x: number, y: number, r: number, a: number) =>
    p(
      `M0 ${-r}L${r * 0.24} ${-r * 0.3}L${r * 0.9} ${-r * 0.45}L${r * 0.45} ${r * 0.12}L${r * 0.7} ${r * 0.65}L0 ${r * 0.3}L${-r * 0.7} ${r * 0.65}L${-r * 0.45} ${r * 0.12}L${-r * 0.9} ${-r * 0.45}L${-r * 0.24} ${-r * 0.3}Z`,
      `transform="translate(${x} ${y}) rotate(${a})"`,
    );
  const branch = (x: number, y: number, dir: number, color: string) => {
    let out = p(
      `M${x} ${y - 14}Q${x + dir * 200} ${y + 10} ${x + dir * 420} ${y + 95}Q${x + dir * 200} ${y + 40} ${x} ${y + 26}Z`,
    );
    for (let i = 0; i < 46; i++)
      out += `<g fill="${color}">${leaf(x + dir * rnd(10, 430), y + rnd(-30, 125), rnd(13, 30), rnd(0, 360))}</g>`;
    return `<g class="branch">${out}</g>`;
  };
  const tree = (
    x: number,
    y: number,
    len: number,
    ang: number,
    depth: number,
  ): string => {
    const x2 = x + Math.sin(ang) * len,
      y2 = y - Math.cos(ang) * len;
    let s = `<path d="M${x} ${y}L${x2} ${y2}" stroke="currentColor" stroke-width="${depth * depth * 0.9 + 1.5}" stroke-linecap="round" fill="none"/>`;
    if (depth > 1)
      for (const t of [-0.55, 0.1, 0.62])
        s += tree(
          x2,
          y2,
          len * rnd(0.66, 0.8),
          ang + t + rnd(-0.2, 0.2),
          depth - 1,
        );
    return s;
  };
  const pagoda = (x: number, y: number, w: number, tiers: number) => {
    let s = "";
    for (let i = 0; i < tiers; i++) {
      const ww = w * (1 - i * 0.17),
        yy = y - i * 52;
      s += p(
        `M${x - ww / 2 - 34} ${yy - 30}Q${x - ww / 2} ${yy - 28} ${x - ww / 2 + 16} ${yy - 58}H${x + ww / 2 - 16}Q${x + ww / 2} ${yy - 28} ${x + ww / 2 + 34} ${yy - 30}L${x + ww / 2} ${yy - 24}H${x + ww / 2 - 14}V${yy + 4}H${x - ww / 2 + 14}V${yy - 24}H${x - ww / 2}Z`,
      );
    }
    return s + p(`M${x - 4} ${y - tiers * 52}h8v-34h-8Z`);
  };
  const torii = (x: number, y: number, w: number) =>
    p(
      `M${x - w / 2 - 40} ${y - w}q${w / 2 + 40} 26 ${w + 80} 0l-8 28h-${w + 64}ZM${x - w / 2} ${y - w + 56}h${w}v18h-${w}ZM${x - w / 2 + 14} ${y - w + 24}h24V${y}h-24ZM${x + w / 2 - 38} ${y - w + 24}h24V${y}h-24Z`,
    );
  const cross = (x: number, y: number, h: number) =>
    p(
      `M${x - 9} ${y}V${y - h}h18V${y}ZM${x - h * 0.3} ${y - h * 0.76}h${h * 0.6}v15h-${h * 0.6}Z`,
    ) +
    `<circle cx="${x}" cy="${y - h * 0.72}" r="${h * 0.19}" fill="none" stroke="currentColor" stroke-width="8"/>`;
  const stone = (x: number, y: number, w: number, h: number) =>
    p(
      `M${x} ${y}v-${h}a${w / 2} ${w / 2} 0 0 1 ${w} 0v${h}Z`,
      `transform="rotate(${rnd(-8, 8)} ${x} ${y})"`,
    );
  const ruin = (x: number, y: number) =>
    p(
      `M${x} ${y}V${y - 190}L${x + 30} ${y - 215}L${x + 44} ${y - 180}L${x + 95} ${y - 290}L${x + 150} ${y - 205}L${x + 170} ${y - 230}L${x + 200} ${y - 150}V${y}ZM${x + 68} ${y - 70}v-85q27-55 54 0v85Z`,
      'fill-rule="evenodd"',
    );
  const windmill = (x: number, y: number) => {
    let s = p(
      `M${x - 42} ${y}L${x - 24} ${y - 150}H${x + 24}L${x + 42} ${y}ZM${x - 30} ${y - 150}q30-42 60 0Z`,
    );
    for (const a of [20, 110, 200, 290])
      s += p(
        `M0-4L130-30L138-6L0 4Z`,
        `transform="translate(${x} ${y - 160}) rotate(${a})"`,
      );
    return s;
  };
  const castle = (y: number) => {
    let s = p(`M0 ${y}V${y - 70}Q800 ${y - 150} 1600 ${y - 90}V${y}Z`);
    for (let x = 40; x < 1600; x += 135)
      s += p(
        `M${x} ${y - 100}l18-28h70l18 28ZM${x + 22} ${y - 100}h60v40h-60Z`,
      );
    return s;
  };
  const palm = (x: number, y: number, h: number, lean: number) => {
    let s = p(
      `M${x - 12} ${y}Q${x + lean * 0.2} ${y - h * 0.6} ${x + lean} ${y - h}Q${x + lean * 0.35} ${y - h * 0.55} ${x + 14} ${y}Z`,
    );
    for (const [dx, dy] of [
      [-150, -10],
      [-115, -75],
      [-20, -110],
      [95, -80],
      [150, 0],
      [60, 55],
      [-75, 60],
    ]) {
      const cx = x + lean,
        cy = y - h;
      s += p(
        `M${cx} ${cy}Q${cx + dx * 0.5} ${cy + dy - 40} ${cx + dx} ${cy + dy + 20}Q${cx + dx * 0.45} ${cy + dy + 6} ${cx} ${cy}Z`,
      );
    }
    return s;
  };
  const house = (x: number, y: number) =>
    p(
      `M${x - 100} ${y - 130}L${x} ${y - 200}L${x + 100} ${y - 130}H${x + 82}V${y - 40}H${x + 66}V${y}h-14V${y - 40}H${x - 52}V${y}h-14V${y - 40}H${x - 82}V${y - 130}ZM${x - 50} ${y - 112}v44h36v-44ZM${x + 16} ${y - 112}v44h36v-44Z`,
      'fill-rule="evenodd"',
    );
  const lantern = (x: number, y: number, r: number) =>
    `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 1.3}"/><path d="M${x} ${y - r * 1.3}V0" stroke="currentColor" stroke-width="3"/>`;

  // New scenes share plant silhouettes within each SVG, keeping dense framing
  // under the page budget. Original scenery and its random sequence stay intact.
  let sceneNumber = 0;
  let motifPrefix = "";
  const motifs = new Map<string, string>();
  const motif = (key: string, draw: () => string, transform: string) => {
    // The mid layer is rendered twice (scenery and cast shadow). Inline its
    // shapes so those two SVGs cannot introduce duplicate fragment IDs.
    if (motifPrefix.endsWith("-mid"))
      return `<g transform="${transform}">${draw()}</g>`;
    let id = motifs.get(key);
    let shape: string;
    if (id) shape = `<use href="#${id}"/>`;
    else {
      id = `${motifPrefix}-${motifs.size}`;
      motifs.set(key, id);
      shape = `<g id="${id}">${draw()}</g>`;
    }
    return `<g transform="${transform}">${shape}</g>`;
  };
  const landscape = (
    far: () => string,
    mid: () => string,
    near: () => string,
  ) => {
    const scene = sceneNumber++;
    const compact = (draw: () => string, layer: string) => () => {
      motifPrefix = `scenery-${scene}-${layer}`;
      motifs.clear();
      // Round path coordinates, never transform scales or other attributes.
      return draw().replace(/d="([^"]*)"/g, (attribute) =>
        attribute.replace(/-?\d+\.\d+/g, (n) => String(Math.round(Number(n)))),
      );
    };
    return {
      far: compact(far, "far"),
      mid: compact(mid, "mid"),
      near: compact(near, "near"),
    };
  };
  const wood = (
    x: number,
    y: number,
    len: number,
    ang: number,
    depth: number,
  ) =>
    motif(
      `wood-${depth}`,
      () => {
        const boughs = new Map<string, string>();
        for (const match of tree(0, 0, 100, 0, depth).matchAll(
          /<path d="([^"]*)" ([^>]*)\/>/g,
        ))
          boughs.set(match[2], (boughs.get(match[2]) ?? "") + match[1]);
        return [...boughs].map(([attrs, d]) => p(d, attrs)).join("");
      },
      `translate(${x} ${y}) rotate(${Math.round((ang * 180) / Math.PI)}) scale(${(len / 100).toFixed(2)})`,
    );
  const scaled = (x: number, y: number, scale: number, shape: string) =>
    `<g transform="translate(${x} ${y}) scale(${scale})">${shape}</g>`;
  const glow = (d: string) => p(d, 'fill="#dba75a"');

  // Each bough has its own drooping, torn edge, rather than stacked triangles.
  const firShape = () => {
    const x = 0,
      y = 0,
      h = 300;
    let d = `M${x - 5} ${y}L${x - 2} ${y - h}L${x + 3} ${y - h}L${x + 8} ${y}Z`;
    for (let tier = 1; tier <= 12; tier++) {
      const top = y - h + (tier * h) / 15;
      const spread = h * (0.025 + tier * 0.019);
      for (const dir of [-1, 1]) {
        d += `M${x} ${top - 17}Q${x + dir * spread * 0.5} ${top} ${x + dir * spread} ${top + rnd(14, 25)}`;
        for (let j = 4; j >= 1; j--)
          d += `L${x + (dir * spread * j) / 5} ${top + rnd(9, 26)}l${-dir * rnd(2, 7)} ${-rnd(3, 10)}`;
        d += `L${x} ${top + 9}Z`;
      }
    }
    return p(d);
  };
  const fir = (x: number, y: number, h: number) =>
    motif(
      "fir",
      firShape,
      `translate(${Math.round(x)} ${Math.round(y)}) scale(${(h / 300).toFixed(2)})`,
    );
  const firs = (xs: number[], y: number, h: number) =>
    xs.map((x) => fir(x, y + rnd(-8, 8), h * rnd(0.7, 1.12))).join("");
  const grassPatch = (x: number, width: number, h: number, mirror = false) =>
    motif(
      "grass",
      () => reeds(0, 220, 65, 320),
      `translate(${x + (mirror ? width : 0)} 600) scale(${((width / 220) * (mirror ? -1 : 1)).toFixed(2)} ${(h / 320).toFixed(2)}) translate(0 -600)`,
    );
  const grasses = (h = 320) =>
    grassPatch(90, 220, h) +
    grassPatch(1290, 220, h + 20, true) +
    grassPatch(310, 310, 65) +
    grassPatch(1010, 280, 70, true);
  const birches = () =>
    wood(166, 598, 112, 0.12, 4) +
    wood(1430, 600, 118, -0.15, 4) +
    wood(125, 170, 80, 1.1, 3) +
    wood(1470, 140, 85, -1.1, 3);
  const forestFrame = () =>
    hill(589, 8) +
    firs([110, 203, 1395, 1500], 607, 380) +
    grasses(185) +
    wood(90, 120, 90, 1.4, 3) +
    wood(1510, 100, 90, -1.4, 3);

  // Long pointed leaves give mango and bamboo a different silhouette to maple.
  const lance = (x: number, y: number, dx: number, dy: number, w: number) =>
    p(
      `M${x} ${y}Q${x + dx / 2 - w} ${y + dy / 2 + w} ${x + dx} ${y + dy}Q${x + dx / 2 + w} ${y + dy / 2 - w} ${x} ${y}Z`,
    );
  const mangoShape = () => {
    const x = 0,
      dir = 1;
    let s = wood(x, 610, 158, dir * 0.2, 4);
    s += p(
      `M${x - 12} 0Q${x + dir * 130} 85 ${x + dir * 330} 50Q${x + dir * 130} 112 ${x + 20} 25Z`,
    );
    for (let i = 0; i < 48; i++) {
      const xx = x + dir * rnd(-60, 335),
        yy = rnd(15, 115);
      s += lance(xx, yy, dir * rnd(-50, 60), rnd(25, 85), rnd(7, 14));
    }
    return s;
  };
  const mango = (x: number, dir: number) =>
    motif("mango", mangoShape, `translate(${x} 0) scale(${dir} 1)`);
  const banana = (x: number, dir: number) => {
    const cy = 265;
    let s = p(
      `M${x - 9} 600Q${x + 24} 390 ${x} ${cy}Q${x + 43} 390 ${x + 12} 600Z`,
    );
    for (let i = 0; i < 9; i++) {
      const dx = dir * rnd(-125, 160),
        dy = rnd(-130, 130);
      s += lance(x, cy, dx, dy, rnd(20, 36));
      // Split tips and narrow secondary leaves break up the broad blades.
      s += lance(
        x + dx * 0.55,
        cy + dy * 0.55,
        dx * 0.45 + 12,
        dy * 0.45 + 20,
        7,
      );
    }
    return s;
  };
  const bambooShape = () => {
    const x = 0,
      dir = 1;
    let s = "";
    for (let i = 0; i < 4; i++) {
      const xx = x + i * 20,
        top = rnd(45, 160);
      s += p(`M${xx} 600L${xx + dir * 22} ${top}h7L${xx + 9} 600Z`);
      for (let yy = top + 45; yy < 560; yy += 70) {
        s += p(`M${xx - 3} ${yy}h18v4h-18Z`);
        for (let j = 0; j < 3; j++)
          s += lance(xx + 8, yy, dir * rnd(-80, 110), rnd(-75, 45), rnd(3, 7));
      }
    }
    return s;
  };
  const bamboo = (x: number, dir: number) =>
    motif("bamboo", bambooShape, `translate(${x} 0) scale(${dir} 1)`);
  const palmShape = () => {
    const x = 0,
      y = 0,
      h = 300,
      lean = 30;
    let s = palm(x, y, h, lean);
    for (const dir of [-1, 1])
      for (let i = 0; i < 12; i++) {
        const t = i / 12;
        s += lance(
          x + lean + dir * t * 145,
          y - h - Math.sin(t * Math.PI) * 45,
          dir * rnd(12, 35),
          rnd(30, 68),
          4,
        );
      }
    return s;
  };
  const coastalPalm = (x: number, y: number, h: number, lean: number) =>
    motif(
      "palm",
      palmShape,
      `translate(${x} ${y}) scale(${((h / 300) * Math.sign(lean)).toFixed(2)} ${(h / 300).toFixed(2)})`,
    );
  const thornFrame = () =>
    hill(590, 10) +
    wood(160, 600, 105, 0.3, 4) +
    wood(1440, 600, 108, -0.3, 4) +
    grasses(310);
  const cottage = (x: number, y: number, scale = 1) =>
    scaled(
      x,
      y,
      scale,
      p(
        "M-70 0v-56H70V0ZM-88-53L-8-105 88-53 74-46-8-91-73-46ZM40-75v-36h15v47Z",
      ) + glow("M-42-39h17v22h-17ZM25-39h17v22H25ZM-9 0v-38h18V0Z"),
    );
  const church = (x: number, y: number, scale = 1, stave = false) =>
    scaled(
      x,
      y,
      scale,
      p(
        "M-62 0v-56H62V0ZM-78-53L0-100 78-53ZM-18-65v-68h36v68ZM-27-129L0-184 27-129ZM-3-179v-23h6v23ZM-13-195h26v5h-26Z",
      ) +
        (stave ? p("M-55-89L0-139 55-89ZM-34-126L0-165 34-126Z") : "") +
        glow("M-43-39h13v21h-13ZM30-39h13v21H30ZM-8 0v-30q8-14 16 0V0Z"),
    );
  const rondavel = (x: number, y: number, scale = 1) =>
    scaled(
      x,
      y,
      scale,
      p(
        "M-63 0v-52q63-12 126 0V0ZM-85-49Q-35-72 0-112Q38-73 85-49L64-43 40-47 20-44 0-48-20-44-42-47-65-43Z",
      ) + glow("M-11 0v-32q11-12 22 0V0Z"),
    );
  const arcade = (x: number, y: number, count: number, size = 1) => {
    let d = `M0 0v-95h${count * 65}V0Z`;
    for (let i = 0; i < count; i++) d += `M${i * 65 + 12} 0v-48q20-43 41 0V0Z`;
    return scaled(
      x,
      y,
      size,
      p(d, 'fill-rule="evenodd"') + p(`M-5-96h${count * 65 + 10}v8H-5Z`),
    );
  };
  const lowHouse = (x: number, y: number, scale = 0.5) =>
    scaled(x, y, scale, house(0, 0));

  const scenes = {
    "christmas-service": landscape(
      () => hill(455, 30) + firs([170, 420, 1030, 1430], 480, 180),
      () =>
        hill(558, 14) +
        church(700, 556, 0.52, true) +
        church(1396, 549, 0.85, true) +
        p("M620 600Q655 564 695 550H710Q680 575 675 600Z", 'fill="#b5844c"'),
      () => forestFrame(),
    ),
    deacon: landscape(
      () =>
        p(
          "M0 600V370L180 170 310 310 450 200 630 415 820 270 1010 380 1190 140 1430 300 1600 230V600Z",
        ) + hill(490, 25),
      () =>
        hill(548, 18) +
        p(
          "M655 600Q820 548 760 496Q705 470 695 450H715Q745 478 795 489Q890 535 765 600Z",
          'fill="#8a9eac"',
        ) +
        church(925, 551, 0.43) +
        cottage(1394, 540, 0.6) +
        cottage(683, 530, 0.33),
      () => hill(591, 8) + birches() + grasses(285),
    ),
    "ghostly-wife": landscape(
      () =>
        hill(478, 30) + lowHouse(1400, 500, 0.7) + wood(220, 500, 105, 0.1, 4),
      () =>
        hill(553, 22) +
        p(
          "M370 564Q720 476 1100 533Q1230 565 1110 584Q740 542 370 587Z",
          'fill="#7c9490"',
        ) +
        lowHouse(820, 547, 0.36) +
        lowHouse(690, 535, 0.3) +
        p("M750 551h180v5H750ZM758 555v21h5v-21ZM915 555v17h5v-17Z"),
      () =>
        hill(592, 8) +
        banana(180, 1) +
        banana(1420, -1) +
        grasses(300) +
        mango(80, 1) +
        mango(1520, -1),
    ),
    "fitchers-bird": landscape(
      () => hill(485, 40) + firs([200, 490, 1050, 1400], 510, 240),
      () =>
        hill(564, 18) +
        cottage(800, 559, 0.65) +
        cottage(1390, 545, 0.8) +
        p(
          "M763 500v57h5v-54ZM828 502v55h5v-57ZM760 533h76v5h-76ZM772 511l23 21 4-4-23-21Z",
        ),
      () => forestFrame(),
    ),
    "talking-skull": landscape(
      () =>
        hill(492, 35) +
        wood(230, 540, 155, 0.1, 4) +
        wood(1370, 530, 165, -0.1, 4),
      () =>
        hill(560, 20) +
        wood(695, 552, 155, 0.05, 4) +
        p(
          "M695 510Q668 541 610 554L666 551 695 534 720 557 760 562 726 545 786 552 733 534Z",
        ) +
        rondavel(912, 556, 0.38),
      () => hill(592, 9) + grasses(330) + mango(140, 1) + mango(1460, -1),
    ),
    "flying-canoe": landscape(
      () => hill(472, 65) + firs([180, 440, 1090, 1410], 510, 230),
      () =>
        hill(557, 22) +
        p(
          "M380 588Q690 514 1140 546L1280 579Q800 547 570 600Z",
          'fill="#8a9eac"',
        ) +
        church(693, 548, 0.46) +
        cottage(835, 552, 0.34) +
        cottage(945, 559, 0.28),
      () => forestFrame(),
    ),
    shroud: landscape(
      () => hill(496, 20) + cottage(1370, 514, 0.7) + birches(),
      () =>
        hill(561, 14) +
        scaled(
          695,
          551,
          0.6,
          p(
            "M-37 0v-85h74V0ZM-43-87Q-62-112-22-140L0-166 22-140Q62-112 43-87ZM-3-160v-30h6v30ZM-12-180h24v5h-24Z",
          ) + glow("M-9 0v-35q9-15 18 0V0Z"),
        ) +
        cottage(850, 557, 0.4) +
        p("M560 564v-14h400v14h-7v-10H567v10Z"),
      () =>
        hill(592, 10) +
        birches() +
        grasses(230) +
        p("M90 35L430 0H90ZM1170 0l340 35V0Z"),
    ),
    "painted-skin": landscape(
      () => hill(490, 20) + pagoda(1405, 525, 105, 3),
      () =>
        hill(563, 12) +
        scaled(825, 556, 0.5, pagoda(0, 0, 260, 1)) +
        p(
          "M755 557v-49h7v49ZM800 557v-49h7v49ZM845 557v-49h7v49ZM885 557v-49h7v49ZM752 505h143v5H752ZM748 557h151v5H748Z",
        ) +
        scaled(686, 543, 0.35, pagoda(0, 0, 120, 2)),
      () =>
        hill(591, 9) +
        bamboo(120, 1) +
        bamboo(1370, -1) +
        grasses(165) +
        wood(120, 60, 95, 1.3, 3) +
        wood(1480, 60, 95, -1.3, 3),
    ),
    tselane: landscape(
      () =>
        hill(477, 35) +
        wood(210, 490, 85, 0.1, 4) +
        wood(1390, 485, 100, -0.2, 4),
      () =>
        hill(560, 26) +
        rondavel(790, 556, 0.65) +
        rondavel(937, 550, 0.44) +
        rondavel(685, 532, 0.34) +
        p("M735 600Q743 567 785 549H800Q779 576 785 600Z", 'fill="#b5844c"'),
      () =>
        thornFrame() +
        wood(100, 100, 70, 1.45, 3) +
        wood(1500, 90, 70, -1.45, 3),
    ),
    "sultans-cat": landscape(
      () =>
        hill(496, 14) +
        coastalPalm(1395, 514, 270, -30) +
        arcade(155, 523, 3, 0.8),
      () =>
        hill(566, 13) +
        arcade(660, 562, 3, 0.9) +
        p(
          "M929 551Q970 568 1018 549L1006 565H943ZM967 550v-70h4v70ZM974 484L1009 544H974Z",
        ) +
        p("M886 580h190v4H886ZM902 580v20h5v-20ZM1055 580v20h5v-20Z"),
      () =>
        hill(594, 7) +
        coastalPalm(170, 600, 345, 35) +
        coastalPalm(1440, 600, 365, -35) +
        grasses(270) +
        coastalPalm(95, 250, 220, 60) +
        coastalPalm(1515, 240, 220, -60),
    ),
    tiktik: landscape(
      () =>
        hill(487, 35) +
        coastalPalm(1390, 515, 250, -25) +
        lowHouse(210, 520, 0.55),
      () =>
        hill(569, 12) +
        p(
          "M350 577Q800 501 1260 561M400 596Q800 530 1220 580",
          'fill="none" stroke="#8a9e89" stroke-width="6"',
        ) +
        lowHouse(800, 562, 0.43) +
        lowHouse(958, 550, 0.32) +
        p("M838 540l38 35h-7l-36-33ZM847 550h14v4h-14ZM855 559h16v4h-16Z"),
      () =>
        hill(593, 7) +
        banana(180, 1) +
        banana(1420, -1) +
        grasses(335) +
        coastalPalm(100, 280, 250, 85) +
        coastalPalm(1520, 280, 260, -85),
    ),
    "la-planchada": landscape(
      () =>
        hill(535, 8) + arcade(120, 548, 4, 1.15) + arcade(1240, 548, 4, 1.15),
      () =>
        arcade(635, 563, 5, 1) +
        p("M595 563h410v9H595ZM578 579h444v7H578ZM610 465h385v6H610Z") +
        p("M660 0h8v565h-8ZM1370 0h16v565h-16ZM120 35h1360v12H120Z"),
      () =>
        hill(595, 3) +
        wood(160, 600, 110, 0.1, 4) +
        wood(1440, 600, 110, -0.1, 4) +
        grasses(265) +
        mango(80, 1) +
        mango(1520, -1) +
        p("M90 0h1420v25H90ZM90 25h180v12H90ZM1330 25h180v12h-180Z"),
    ),

    japan: {
      far: () =>
        hill(430, 60) + pagoda(1230, 420, 150, 4) + pagoda(330, 440, 110, 2),
      mid: () =>
        hill(520, 30) + torii(790, 540, 200) + pagoda(1430, 540, 190, 2),
      near: () =>
        hill(538, 26) +
        reeds(0, 340, 80, 250) +
        reeds(1280, 1600, 80, 260) +
        branch(0, 30, 1, "#9c2c14") +
        branch(1600, 0, -1, "#9c2c14"),
    },
    fen: {
      far: () =>
        hill(440, 24) +
        windmill(1160, 446) +
        tree(300, 450, 46, -0.1, 4) +
        tree(520, 448, 32, 0.1, 4),
      mid: () =>
        hill(520, 20) +
        tree(1340, 540, 96, -0.2, 5) +
        reeds(60, 620, 90, 130) +
        reeds(980, 1200, 40, 120),
      near: () =>
        hill(542, 20) +
        reeds(0, 440, 130, 250) +
        reeds(1180, 1600, 120, 260) +
        reeds(440, 1180, 60, 80) +
        tree(30, 580, 130, 0.35, 5),
    },
    ireland: {
      far: () => hill(420, 80) + ruin(1100, 418) + tree(250, 440, 55, 0, 4),
      mid: () => {
        let s = hill(505, 45);
        for (let i = 0; i < 9; i++)
          s += stone(
            rnd(260, 700),
            520 + rnd(-8, 14),
            rnd(30, 46),
            rnd(30, 70),
          );
        return (
          s +
          cross(560, 515, 150) +
          cross(1330, 525, 112) +
          tree(1520, 540, 90, -0.3, 5)
        );
      },
      near: () => {
        let s = hill(542, 20);
        for (let x = -10; x < 1600; x += 56)
          if (x < 460 || x > 1120)
            s += `<ellipse cx="${x}" cy="${rnd(562, 582)}" rx="${rnd(28, 42)}" ry="${rnd(17, 27)}"/>`;
        return (
          s +
          reeds(0, 520, 60, 120) +
          reeds(1080, 1600, 60, 130) +
          tree(20, 570, 120, 0.4, 5)
        );
      },
    },
    moat: {
      far: () => hill(450, 30) + pagoda(1180, 400, 190, 3) + castle(470),
      mid: () => {
        let s = hill(525, 16);
        for (const x of [380, 620, 1010])
          s += p(`M${x} 540v-70h10v70ZM${x - 14} 470h38l-8-30h-22Z`);
        return (
          s + p("M1250 540V440h-24l20-34h150l20 34h-24v100h-12V440h-118v100Z")
        );
      },
      near: () =>
        hill(542, 20) +
        reeds(0, 420, 110, 210) +
        reeds(1220, 1600, 100, 220) +
        branch(1600, 20, -1, "#9c2c14") +
        lantern(110, 190, 34),
    },
    island: {
      far: () =>
        hill(410, 90) +
        hill(470, 40) +
        palm(1330, 480, 150, 26) +
        palm(1390, 484, 110, -20),
      mid: () =>
        hill(525, 24) +
        house(1100, 540) +
        palm(300, 540, 270, 70) +
        palm(210, 545, 190, -36),
      near: () => {
        let s =
          hill(542, 20) + reeds(0, 340, 90, 280) + reeds(1280, 1600, 90, 290);
        for (let i = 0; i < 24; i++)
          s += `<g fill="currentColor">${leaf(rnd(1380, 1600), rnd(0, 120), rnd(30, 62), rnd(0, 360))}</g>`;
        return s + palm(1560, 590, 330, -90);
      },
    },
  };
  return {
    svg(kind: Scene, layer: "far" | "mid" | "near", cls = "") {
      seed = 1000 + kind.length * 97 + layer.length * 13;
      return `<svg class="${cls}" viewBox="0 0 1600 600" preserveAspectRatio="xMidYMax slice" fill="currentColor" aria-hidden="true">${scenes[kind][layer]()}</svg>`;
    },
  };
})();
