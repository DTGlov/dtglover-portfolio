// Sky, horizon, sunlight, shallows, deep water and crest.
const coasts = [
  ["Golden Horizon", "#573579", "#ff8954", "#fff2ae", "#167d91", "#061537", "#7dfff4"],
  ["Emerald Shores", "#0676ae", "#95f8ee", "#ffffd4", "#08bdac", "#052749", "#cefff2"],
  ["Tempest Reach", "#111d39", "#9685aa", "#ffc6ab", "#326c86", "#09142d", "#b4efff"],
  ["Silver Tide", "#122346", "#639bc1", "#ecfbff", "#396ba4", "#04152c", "#aff0ff"],
  ["Starlight Cove", "#0d0a36", "#8f55b5", "#ffd1f9", "#454ab0", "#100a32", "#62faff"],
  ["Aurora Fjord", "#090e31", "#327590", "#dcfffd", "#155676", "#080f37", "#54ffcc"],
  ["Ember Caldera", "#341339", "#fa513d", "#ffce75", "#722952", "#160f28", "#ffb368"],
  ["Neon Harbour", "#160d44", "#e145a6", "#ffec9f", "#502384", "#0b0b30", "#21f6ff"],
];
const { sin, cos, PI } = Math;
const dolphin = new Path2D("M55 -5 Q55 -2 45 0 Q19 15 -3 6 Q-26 0 -43 9 Q-50 19 -63 17 L-53 8 L-66 1 Q-54 -4 -44 4 Q-31 -6 -12 -10 Q-13 -17 -22 -21 Q-9 -23 2 -12 Q34 -17 44 -6 Z M17 4 Q15 15 -1 18 L6 4");
const belly = new Path2D("M44 0 Q21 12 3 6 Q-18 -1 -31 3 Q-11 -5 8 1 Q22 5 44 0");
const fish = new Path2D("M12 0 Q4 -8 -7 -2 L-14 -6 L-13 6 L-7 2 Q4 8 12 0");

function draw(c: CanvasRenderingContext2D, index: number, time: number) {
  const [, sky, horizon, sun, sea, deep, foam] = coasts[index];
  const h = 900, w = h * c.canvas.width / c.canvas.height;
  const compact = w < 800;
  const x = w * (compact ? .77 : .72);
  const y = compact ? 518 : 407 + sin(index * 2) * 46;
  const radius = compact ? 54 : 83;
  const shore = 587;
  c.setTransform(c.canvas.height / h, 0, 0, c.canvas.height / h, 0, 0);

  function gradient(top: number, bottom: number, ...colors: string[]) {
    const g = c.createLinearGradient(0, top, 0, bottom);
    colors.forEach((color, i) => g.addColorStop(i / (colors.length - 1), color));
    return g;
  }
  function dot(a: number, b: number, r: number, color: string) {
    c.beginPath();
    c.arc(a, b, r, 0, PI * 2);
    c.fillStyle = color;
    c.fill();
  }
  function shape(path: string, color: string) {
    c.fillStyle = color;
    c.fill(new Path2D(path));
  }
  function ridge(height: (a: number) => number, color: string | CanvasGradient, edge?: string) {
    c.beginPath();
    c.moveTo(-4, h);
    for (let a = -4; a <= w + 4; a += 4) c.lineTo(a, height(a));
    c.lineTo(w + 4, h);
    c.fillStyle = color;
    c.fill();
    if (edge) {
      c.lineWidth = 3;
      c.strokeStyle = edge;
      c.stroke();
    }
  }

  c.fillStyle = gradient(0, shore, sky, horizon, sun);
  c.fillRect(0, 0, w, h);
  if (index >= 3) {
    for (let i = 1; i < 150; i++) {
      c.globalAlpha = .55 + .4 * sin(i + time * 2);
      dot(w * (i * .618 % 1), i * i % 487, 1 + i % 3 * .32, "#fff");
    }
    c.globalAlpha = 1;
  }
  if (index === 5) {
    for (let a = 0; a < w; a += 4) {
      const b = 212 + 64 * sin(a / 134 + time * .4) + 26 * cos(a / 55 + time);
      c.fillStyle = gradient(b - 205, b, "#b563ff00", "#56ffca18", "#56ffca99");
      c.fillRect(a, b - 205, 4, 205);
    }
  }
  const glow = c.createRadialGradient(x, y, radius, x, y, radius * 3.8);
  glow.addColorStop(0, sun + "aa");
  glow.addColorStop(1, sun + "00");
  c.fillStyle = glow;
  c.fillRect(0, 0, w, shore);
  dot(x, y, radius, sun);
  for (let i = 0; i < 13; i++) {
    c.save();
    c.translate((i * 383 + time * (4 + i % 5)) % (w + 480) - 230, 166 + i * 113 % 353);
    c.scale(.5 + i % 4 * .32, index === 2 ? 2 : .7);
    shape("M-184 0 Q-161 -4 -96 -7 Q-50 -39 3 -23 Q52 -90 112 -21 Q166 -18 181 -2 Z", index === 2 ? deep + "88" : sun + "40");
    c.restore();
  }

  for (let layer = 0; layer < 3; layer++) {
    const peak = (a: number) => {
      const slope = Math.min(1, Math.abs(a - x) / (w * .27));
      return 584 - slope * (121 - layer * 38 + 33 * sin(a / 71 + layer * 9)
        + 14 * cos(a / 24) + 4 * sin(a / 6)) * (index === 5 ? 2 : 1);
    };
    if (index === 5 && !layer) ridge(a => peak(a) - 23, "#dcffffaa");
    ridge(peak, deep + ["40", "77", "cc"][layer]);
  }
  c.save();
  c.translate(w * .9, shore);
  shape("M-130 0 L-87 -10 L-74 -17 L-53 -19 L-33 -33 L14 -35 L27 -30 L42 -17 L81 -12 L110 0 Z", deep);
  if (compact) c.scale(.71, .71);
  c.fillStyle = deep;
  if (index === 7) {
    for (let i = 0; i < 36; i++) {
      const a = w * (.55 * i / 36 - .44);
      const height = 30 + i * 73 % 155;
      c.fillStyle = deep;
      c.fillRect(a, -height, w / 67, height);
      c.fillStyle = i % 2 ? foam : horizon;
      for (let j = 0; j < height - 10; j += 13) c.fillRect(a + 2, j - height, w / 99, 2);
    }
  } else if (index === 6) {
    shape("M-300 0 Q-95 -55 -42 -198 L8 -198 Q74 -60 210 0", deep);
    shape("M-42 -198 L8 -198 L28 -145 L0 -173 L6 -99 L-19 -180 L-92 -95 Z", horizon);
    for (let i = 0; i < 45; i++) {
      const t = (time * .55 + i * .137) % 1;
      dot(-20 + sin(i * 31) * t * 98, -198 - 350 * t * (1 - t), 3 - t * 2, sun);
    }
  } else if (index === 1 || index === 4) {
    for (const scale of [1, -.68]) {
      c.save();
      c.scale(scale, Math.abs(scale));
      shape("M0 0 Q14 -70 -31 -128 Q24 -77 13 0", deep);
      c.translate(-31, -128);
      c.rotate(-4.25);
      for (let i = 0; i < 7; i++) {
        c.rotate(.75);
        shape("M0 0 Q38 -34 86 10 Q57 0 44 3 L36 0 L39 5 Q13 0 0 0", deep);
      }
      c.restore();
    }
  } else if (index !== 5) {
    shape("M-23 -22 L-12 -123 H12 L23 -22 M-19 -124 L0 -144 L19 -124 Z", deep);
    c.fillRect(-17, -105, 34, 5);
    c.fillRect(-3, -156, 6, 18);
    c.fillStyle = sun;
    c.fillRect(-9, -121, 18, 13);
    c.globalAlpha = .14 + .12 * sin(time);
    shape("M0 -116 L-390 -174 V-62 Z", sun);
    c.globalAlpha = 1;
  }
  c.restore();

  c.fillStyle = gradient(shore, h, horizon, sea, deep);
  c.fillRect(0, shore, w, h - shore);
  for (let i = 0; i < 80; i++) {
    c.fillStyle = sun + "aa";
    c.fillRect(x + sin(i * 17 + time) * (35 + i) - 19, shore + i * 1.5, 24 + 22 * cos(i + time), 2);
  }
  if (index === 2) {
    c.fillStyle = "#c2eaff66";
    for (let i = 0; i < 160; i++) {
      const b = (i * 319 + time * 530) % 680;
      c.fillRect((i * 117 % (w + 200)) - b * .25, b, 1, 13);
    }
  } else {
    for (let i = 0; i < 5; i++) {
      c.save();
      c.translate(w * .54 + sin(time * .2) * 59 + i * 26, y - 64 + 17 * cos(i));
      c.scale(.8, .6 + sin(time * 3 + i) * .35);
      shape("M-14 -5 Q-7 -7 0 0 Q7 -7 14 -5 Q4 -3 0 5 Q-4 -3 -14 -5", deep);
      c.restore();
    }
  }
  const wave = (a: number) => 706 + 19 * sin(a / 112 - time * 1.3) + 8 * sin(a / 58 - time);
  ridge(a => 644 + 15 * sin(a / 91 - time), sea + "b0", foam + "88");
  for (let i = 0; i < 2; i++) {
    const t = ((time + 2 - i * .7) % 9) / 4;
    if (t > 1) continue;
    const a = w * (.42 + t * .53);
    const b = 755 - 622 * t * (1 - t);
    const size = (compact ? .64 : 1) * (i ? .74 : 1);
    c.save();
    c.translate(a, b);
    c.rotate(Math.atan2(622 * (2 * t - 1), w * .53));
    c.scale(size, size);
    c.fillStyle = deep;
    c.fill(dolphin);
    c.fillStyle = foam;
    c.fill(belly);
    c.restore();
    if (Math.abs(b - wave(a)) < 57) {
      for (let j = 0; j < 22; j++) {
        dot(a + sin(j * 8) * j * 2, wave(a) - (j * 19 + time * 150) % 42, 2, foam);
      }
    }
  }
  // Alternate the wildlife breach with one rider crossing the same swell.
  const run = ((time + 2) % 9 - 4.5) / 4.5;
  if (run >= 0) {
    const riderX = run * (w + 300) - 130;
    const jump = Math.max(0, 1 - ((riderX / w - .65) / .23) ** 2);
    const riderY = wave(riderX) - jump * 148;
    for (let i = -2; i <= 2; i++) {
      const ringX = w * (.65 + i * .067);
      if (ringX < riderX) continue;
      c.beginPath();
      c.arc(ringX, 530 + i * i * 14, compact ? 9 : 13, 0, PI * 2);
      c.strokeStyle = "#ffda62";
      c.lineWidth = 4;
      c.stroke();
    }
    c.save();
    c.translate(riderX, riderY);
    c.rotate(jump ? (riderX / w - .65) * 2 : -.12);
    if (compact) c.scale(.68, .68);
    if (!jump) {
      for (let i = 0; i < 55; i++) {
        const d = (i * 39 + time * 240) % 158;
        dot(-42 - d, -(sin(i * 17) ** 2) * d * .35, 1 + i % 3, foam);
      }
    }
    // Short planing hull, stepped saddle and raised nose fairing.
    const ink = "#081732";
    shape("M-52 -10 L-39 -18 L5 -18 L22 -33 Q44 -36 59 -22 Q54 -6 35 0 L-44 2 Z", ink);
    shape("M-50 -10 L-38 -16 H7 L23 -31 Q45 -33 57 -22 Q45 -12 25 -10 L-46 -6 Z", "#ff782b");
    shape("M15 -14 L29 -28 Q45 -30 55 -22 Q43 -15 24 -13 Z", "#ffdd8d");
    shape("M-47 -6 L25 -10 Q45 -12 56 -20 L50 -12 Q42 -7 30 -5 L-44 -3 Z", "#fff7d7");
    shape("M-41 -17 Q-41 -24 -31 -24 L-12 -21 L9 -22 L5 -16 Z", ink);
    shape("M24 -30 L16 -42 H24 L35 -30 Z M12 -45 H26 V-40 H12 Z", ink);

    // Seated rider with a bent knee, boot on the footwell and hands on the bars.
    shape("M-27 -27 Q-22 -34 -14 -32 L3 -28 Q8 -27 6 -22 L3 -14 L10 -12 L9 -9 H-6 L-4 -21 L-22 -20 Q-28 -20 -27 -27", ink);
    shape("M-27 -28 Q-29 -44 -17 -59 L-6 -55 L-13 -32 Z", ink);
    shape("M-25 -44 L-12 -40 L-13 -36 L-26 -39 Z M-20 -53 L-9 -49 L-10 -45 L-22 -49 Z", "#ff652b");
    shape("M-13 -55 Q-8 -57 -5 -51 L1 -44 L18 -46 L20 -40 L-3 -38 L-16 -49 Z", ink);
    dot(-10, -65, 10, ink);
    shape("M-13 -66 L1 -67 L-2 -61 L-9 -61 Z", "#7ae5f2");
    shape("M-9 -56 L-18 -59 Q-34 -62 -53 -44 Q-39 -51 -33 -50 L-44 -43 Q-30 -45 -19 -54 Z", "#ffbf4b");
    c.restore();
  }
  ridge(wave, gradient(675, h, foam, sea, deep, deep), foam);
  for (let i = 0; i < 14; i++) {
    const a = w * (i / 14);
    c.save();
    c.translate(a, wave(a) + 4);
    c.fillStyle = gradient(0, 182, foam + "38", foam + "00");
    c.transform(1, 0, -.42, 1, 0, 0);
    c.fillRect(0, 0, 9 + i % 4 * 9, 182);
    c.restore();
  }
  for (let i = 0; i < 26; i++) {
    c.save();
    c.translate((w * .68 + time * 48 + sin(i * 7) * 133 + w) % w, 806 + 30 * cos(i) + 9 * sin(time + i));
    c.scale(.76 + .2 * sin(i + time * 5), .8);
    c.fillStyle = i % 4 ? "#061a39aa" : foam + "aa";
    c.fill(fish);
    c.restore();
  }
}

export function mountOcean(host: HTMLElement) {
  const canvas = host.querySelector("canvas")!;
  const context = canvas.getContext("2d");
  if (!context) return;
  const controls = host.parentElement!.querySelector<HTMLElement>(".coast-controls")!;
  const [previous, next, pause] = controls.querySelectorAll("button");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const listeners = new AbortController();
  const options = { signal: listeners.signal };
  let index = 0, time = 0, elapsed = 0, last = 0, frame = 0;
  let paused = false, still = false;
  let fade: HTMLCanvasElement | undefined;

  function paint() {
    draw(context!, index, time);
    if (fade) {
      context!.resetTransform();
      context!.globalAlpha = Math.max(0, 1 - elapsed / 1.25);
      context!.drawImage(fade, 0, 0, canvas.width, canvas.height);
      context!.globalAlpha = 1;
      if (elapsed >= 1.25) fade = undefined;
    }
  }

  function change(step: number) {
    if (!still && !paused && step) {
      fade = canvas.cloneNode() as HTMLCanvasElement;
      fade.getContext("2d")?.drawImage(canvas, 0, 0);
    } else {
      fade = undefined;
    }
    index = (index + step + coasts.length) % coasts.length;
    elapsed = 0;
    controls.querySelector("small")!.textContent =
      (index < 5 ? "Free" : "Premium") + " · 0" + (index + 1) + " / 08";
    controls.querySelector("b")!.textContent = coasts[index][0];
    paint();
  }

  function tick(now: number) {
    frame = requestAnimationFrame(tick);
    if (now - last < 32) return;
    const dt = Math.min(.08, (now - last) / 1000);
    last = now;
    time += dt;
    elapsed += dt;
    if (elapsed >= 11) change(1);
    else paint();
  }

  function sync() {
    cancelAnimationFrame(frame);
    still = reduced.matches || document.body.classList.contains("calm");
    pause.hidden = still;
    pause.setAttribute("aria-label", paused ? "Play scenery" : "Pause scenery");
    pause.textContent = paused ? "▶" : "Ⅱ";
    if (paused || still) {
      fade = undefined;
      paint();
    } else if (!document.hidden) {
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }
  }

  const resize = new ResizeObserver(() => {
    const scale = Math.min(devicePixelRatio, 1.5);
    canvas.width = Math.round(host.clientWidth * scale);
    canvas.height = Math.max(1, Math.round(host.clientHeight * scale));
    paint();
  });
  resize.observe(host);
  // Fragment navigation fires popstate, which dismisses the home page panel.
  const panel = host.closest(".project-panel");
  panel?.querySelector('a[href="#case-sections"]')?.addEventListener("click", (event) => {
    const target = panel.querySelector<HTMLElement>("#case-sections");
    if (!target) return;
    event.preventDefault();
    target.tabIndex = -1;
    target.focus({ preventScroll: true });
    target.scrollIntoView({ behavior: still || paused ? "instant" : "smooth" });
  }, options);
  previous.addEventListener("click", () => change(-1), options);
  next.addEventListener("click", () => change(1), options);
  pause.addEventListener("click", () => { paused = !paused; sync(); }, options);
  reduced.addEventListener("change", sync, options);
  document.addEventListener("portfolio:preferences", sync, options);
  document.addEventListener("visibilitychange", sync, options);
  controls.hidden = false;
  change(0);
  sync();
  return () => {
    cancelAnimationFrame(frame);
    resize.disconnect();
    listeners.abort();
  };
}
