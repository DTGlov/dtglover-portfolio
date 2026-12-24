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

  const scenes = {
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
