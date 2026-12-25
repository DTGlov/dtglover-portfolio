import test from "node:test";
import assert from "node:assert/strict";
import { stories, channelUrl, publicStories } from "../src/data/faya-side.ts";
import { getReleaseState } from "../src/data/faya-breach.ts";
import {
  chunkStrings,
  storyIndex,
  hashIndex,
} from "../src/scripts/faya-side-math.ts";
import { Scenery } from "../src/lib/faya-side-scenery.ts";
import { inspectOutput } from "../scripts/check-faya-dist.mjs";

// Explicit approved catalogue, in artwork order (not sorted by release date).
const expected = [
  [
    "hoichi",
    "https://youtu.be/ZAed0gW2Ktg",
    null,
    "2026-12-23",
    [
      ["https://youtube.com/shorts/tVl3rR20u8A", null, true],
      ["https://youtube.com/shorts/2T8R-8fBBd4", null, true],
    ],
  ],
  [
    "buried-moon",
    "https://youtu.be/axlWgDO1SRg",
    null,
    "2026-12-25",
    [
      ["https://youtube.com/shorts/BOudlammDk8", null, true],
      ["https://youtube.com/shorts/0ZXKwg-4q2k", "2026-12-26", false],
    ],
  ],
  [
    "christmas-service",
    "https://youtu.be/c1Z8n4wPGqc",
    null,
    "2026-12-25",
    [
      ["https://youtube.com/shorts/TBRF1vr3U7E", "2026-12-26", false],
      ["https://youtube.com/shorts/zz94C-BDVlw", null, true],
    ],
  ],
  [
    "five-graveyards",
    "https://youtu.be/lZRiRHEqDUo",
    "2026-12-27",
    null,
    [
      ["https://youtube.com/shorts/MJ2mMk_Umko", "2026-12-27", false],
      ["https://youtube.com/shorts/rHviRJUtkc0", "2026-12-28", false],
    ],
  ],
  [
    "crying-woman",
    "https://youtu.be/r6VHtXGIreU",
    "2026-12-30",
    null,
    [
      ["https://youtube.com/shorts/BGMdTpQatjY", "2026-12-31", false],
      ["https://youtube.com/shorts/B0UR9v1uV_U", "2026-12-30", false],
    ],
  ],
  [
    "soucouyant",
    "https://youtu.be/1MPFLIuhh-k",
    "2027-01-01",
    null,
    [
      ["https://youtube.com/shorts/Ohq98F0s4V4", "2027-01-01", false],
      ["https://youtube.com/shorts/xqUtDNdwEs8", "2027-01-02", false],
    ],
  ],
  [
    "deacon",
    "https://youtu.be/uDnVDePu5rc",
    "2027-01-04",
    null,
    [
      ["https://youtube.com/shorts/fyy5AeZ4b3E", "2027-01-04", false],
      ["https://youtube.com/shorts/RHhy8WSllP8", "2027-01-05", false],
    ],
  ],
  [
    "ghostly-wife",
    "https://youtu.be/gsfsepvkMEs",
    "2027-01-07",
    null,
    [
      ["https://youtube.com/shorts/tkwwviuwFzw", "2027-01-07", false],
      ["https://youtube.com/shorts/Ts0I_q0qz_U", "2027-01-08", false],
    ],
  ],
  [
    "fitchers-bird",
    "https://youtu.be/ja4k96EI7EE",
    "2027-01-10",
    null,
    [
      ["https://youtube.com/shorts/GTGphi_tZgc", "2027-01-10", false],
      ["https://youtube.com/shorts/KYU8VvsY2EQ", "2027-01-11", false],
    ],
  ],
  [
    "talking-skull",
    "https://youtu.be/quw0zvNZfNU",
    "2027-01-16",
    null,
    [
      ["https://youtube.com/shorts/OMWNzV__jtU", "2027-01-17", false],
      ["https://youtube.com/shorts/D61b_6a5B-Q", "2027-01-16", false],
    ],
  ],
  [
    "flying-canoe",
    "https://youtu.be/fCRrRHq2uPY",
    "2027-01-20",
    null,
    [
      ["https://youtube.com/shorts/r6JSmNLi-T0", "2027-01-20", false],
      ["https://youtube.com/shorts/BRorJM9a_eU", "2027-01-24", false],
    ],
  ],
  [
    "shroud",
    "https://youtu.be/Yz1FUhGWARs",
    "2027-01-23",
    null,
    [
      ["https://youtube.com/shorts/pjixpNrX6WA", "2027-01-23", false],
      ["https://youtube.com/shorts/St9MyE3CjlA", "2027-01-24", false],
    ],
  ],
  [
    "painted-skin",
    "https://youtu.be/vQvOzr35QtY",
    "2027-01-27",
    null,
    [
      ["https://youtube.com/shorts/JWWcrt2xbDA", "2027-01-27", false],
      ["https://youtube.com/shorts/CR4WYJaWdio", "2027-01-28", false],
    ],
  ],
  [
    "tselane",
    "https://youtu.be/8zsBqiskbzc",
    "2027-01-30",
    null,
    [
      ["https://youtube.com/shorts/Te7nHcvAiKI", "2027-01-30", false],
      ["https://youtube.com/shorts/Kj_YO5mxtwE", "2027-01-31", false],
    ],
  ],
  [
    "sultans-cat",
    "https://youtu.be/SttgzonlG9Y",
    "2027-02-03",
    null,
    [
      ["https://youtube.com/shorts/RHnNopYREos", "2027-02-03", false],
      ["https://youtube.com/shorts/76kBqnk-oXA", "2027-02-04", false],
    ],
  ],
  [
    "tiktik",
    "https://youtu.be/9EzFdLS_lPY",
    "2027-02-07",
    null,
    [
      ["https://youtube.com/shorts/GNq_D-fVSb8", "2027-02-07", false],
      ["https://youtube.com/shorts/jCawvCmiixk", "2027-02-10", false],
    ],
  ],
  [
    "la-planchada",
    "https://youtu.be/dplI7om0rG8",
    "2027-02-11",
    null,
    [
      ["https://youtube.com/shorts/PtmF5kU7_v0", "2027-02-11", false],
      ["https://youtube.com/shorts/xbaPYByDivY", "2027-02-13", false],
    ],
  ],
];
const items = stories.flatMap((story) => [story, ...story.shorts]);
test("all seventeen films and thirty-four Shorts match their approved URLs and dates", () => {
  assert.deepEqual(
    stories.map((s) => [
      s.id,
      s.youtubeUrl,
      s.publishAt?.slice(0, 10) ?? null,
      s.publishedDate,
      s.shorts.map((t) => [
        t.youtubeUrl,
        t.publishAt?.slice(0, 10) ?? null,
        t.verifiedPublic,
      ]),
    ]),
    expected,
  );
  assert.equal(stories[3].title, "Five Graveyards. One Corpse on His Back.");
  assert.equal(stories[3].short, "Five Graveyards");
  for (const item of items) {
    assert.equal(item.status, item.verifiedPublic ? "public" : "scheduled");
    assert.equal(item.autoRelease, !item.verifiedPublic);
    assert.ok(item.title && item.alt);
    if (item.verifiedPublic) {
      assert.equal(item.publishAt, null);
      assert.deepEqual(getReleaseState(item, new Date(0)), {
        kind: "watch",
        url: item.youtubeUrl,
      });
    } else {
      assert.match(item.publishAt, /T00:00:00\+00:00$/);
      const at = Date.parse(item.publishAt);
      assert.equal(getReleaseState(item, new Date(at - 1)).kind, "scheduled");
      for (const time of [at, at + 1])
        assert.deepEqual(getReleaseState(item, new Date(time)), {
          kind: "watch",
          url: item.youtubeUrl,
        });
    }
  }
});
test("Shorts keep direct URLs and share main-film release labels at midnight GMT", () => {
  for (const short of stories.flatMap((s) => s.shorts)) {
    const at = short.publishAt ? Date.parse(short.publishAt) : 0;
    const viewAt = (time) =>
      publicStories(new Date(time))
        .flatMap((s) => s.shorts)
        .find((s) => s.id === short.id);
    for (const time of [at - 1, at, at + 1]) {
      const view = viewAt(time);
      assert.equal(view.youtubeUrl, short.youtubeUrl);
      assert.deepEqual(view.release, getReleaseState(short, new Date(time)));
      if (!short.verifiedPublic && time < at) {
        assert.equal(view.release.kind, "scheduled");
        assert.equal(view.release.datetime, short.publishAt);
        assert.match(view.release.label, /00:00 GMT$/);
      } else {
        assert.equal(view.release.kind, "watch");
        assert.equal(view.release.label, undefined);
      }
    }
  }
});
// Render the actual card markup with Astro; omit only its unrelated image asset.
test("rendered Shorts and main films stay unlinked until their release instant", async () => {
  const { readFile } = await import("node:fs/promises");
  const { stripTypeScriptTypes } = await import("node:module");
  const { transform } = await import("@astrojs/compiler-rs");
  const { experimental_AstroContainer } = await import("astro/container");
  const container = await experimental_AstroContainer.create();
  const compile = async (source) => {
    const { code } = transform(source, {
      internalURL: import.meta.resolve("astro/compiler-runtime"),
      resolvePath: (specifier) => specifier,
    });
    return (
      await import(
        `data:text/javascript;base64,${Buffer.from(
          stripTypeScriptTypes(code),
        ).toString("base64")}`
      )
    ).default;
  };
  const page = await readFile(
    new URL("../src/pages/faya-side.astro", import.meta.url),
    "utf8",
  );
  const cardMarkup = page.match(
    /\{story\.shorts\.map\(\(short, i\) => \(\s*([\s\S]*?)\s*\)\)\}/,
  )[1];
  const Card = await compile(
    `---\nconst { short } = Astro.props;\n---\n${cardMarkup.replace(/<Image\b[\s\S]*?\/>/, "")}`,
  );
  const Main = await compile(
    await readFile(
      new URL("../src/components/faya/ReleaseLink.astro", import.meta.url),
      "utf8",
    ),
  );
  for (const [component, item] of [
    [Card, stories[1].shorts[1]],
    [Main, stories[3]],
  ]) {
    const at = Date.parse(item.publishAt);
    for (const autoRelease of [false, true]) {
      for (const time of [at - 1, at, at + 1]) {
        const release = getReleaseState(
          { ...item, autoRelease },
          new Date(time),
        );
        const html = await container.renderToString(component, {
          props: { release, short: { ...item, release } },
        });
        if (release.kind === "watch") {
          assert.match(html, new RegExp(`href="${item.youtubeUrl}"`));
          assert.match(html, /target="_blank"/);
          assert.match(html, /rel="noopener noreferrer"/);
          assert.doesNotMatch(html, /aria-disabled|Coming soon|<time/);
          if (component === Card) assert.match(html, /Watch the Short ↗/);
        } else {
          assert.doesNotMatch(html, /\s(?:href|target|rel|tabindex)=/);
          assert.match(html, /Coming soon/);
          assert.match(html, /<time datetime=/);
          if (component === Card) assert.match(html, /aria-disabled="true"/);
          if (autoRelease)
            assert.ok(html.includes(`data-watch-url="${item.youtubeUrl}"`));
          else assert.ok(!html.includes(item.youtubeUrl));
        }
      }
    }
  }
  const short = stories[0].shorts[0];
  const html = await container.renderToString(Card, {
    props: {
      short: { ...short, release: getReleaseState(short, new Date(0)) },
    },
  });
  assert.ok(html.includes(`href="${short.youtubeUrl}"`));
  assert.doesNotMatch(html, /aria-disabled|data-watch-url|Coming soon/);
});

test("strings have at most ten lanterns and preserve every story in order", () => {
  for (const count of [0, 1, 5, 10, 11, 20, 21, 105]) {
    const items = Array.from({ length: count }, (_, i) => i);
    const strings = chunkStrings(items);
    assert.deepEqual(strings.flat(), items);
    assert.equal(strings.length, Math.ceil(count / 10));
    assert.ok(strings.every((s) => s.length > 0 && s.length <= 10));
  }
  assert.deepEqual(
    chunkStrings(stories).map((s) => s.length),
    [10, 7],
  );
});
test("keyboard navigation crosses strings, wraps and supports Home/End", () => {
  for (const [index, key, expected] of [
    [9, "ArrowRight", 10],
    [10, "ArrowLeft", 9],
    [16, "ArrowRight", 0],
    [0, "ArrowLeft", 16],
    [15, "Home", 0],
    [3, "End", 16],
  ]) {
    assert.equal(storyIndex(index, 17, key), expected);
  }
  assert.equal(storyIndex(0, 0, "End"), -1);
  assert.equal(storyIndex(0, 1, "ArrowRight"), 0);
});
test("hashes select only known story folders", () => {
  const ids = stories.map((s) => s.id);
  assert.equal(hashIndex("#story-hoichi", ids), 0);
  assert.equal(hashIndex("#story-buried%2Dmoon", ids), 1);
  assert.equal(hashIndex("#story-flying-canoe", ids), 10);
  assert.equal(hashIndex("#story-la-planchada", ids), 16);
  for (const hash of ["", "#story-missing", "#story-%ZZ", "#film-hoichi"])
    assert.equal(hashIndex(hash, ids), -1);
});
test("guard accepts the approved film and exact channel, and rejects other URLs", () => {
  assert.deepEqual(
    inspectOutput(
      `${items.map((item) => item.youtubeUrl).join(" ")} ${channelUrl}`,
      "faya-side/index.html",
      items,
    ),
    [],
  );
  for (const url of [
    "https://www.youtube.com/@OtherChannel",
    `${channelUrl}/videos`,
    `${channelUrl}?x=1`,
    "https://youtu.be/abcdefghijk",
    "https://youtube.com/shorts/abcdefghijk",
  ]) {
    assert.ok(
      inspectOutput(url, "index.html", [
        ...stories,
        { ...stories[0], youtubeUrl: url },
      ]).length,
      url,
    );
  }
  assert.ok(
    inspectOutput(stories[0].youtubeUrl, "index.html", [
      { ...stories[0], verifiedPublic: false },
    ]).length,
  );
});
test("build-time scenery is deterministic and distinct across traditions", () => {
  const scenes = stories.map((s) => Scenery.svg(s.scene, "near"));
  assert.equal(new Set(scenes).size, stories.length);
  stories.forEach((s, i) =>
    assert.equal(Scenery.svg(s.scene, "near"), scenes[i]),
  );
  assert.ok(
    scenes.every(
      (s) =>
        s.includes('aria-hidden="true"') &&
        s.includes('viewBox="0 0 1600 600"'),
    ),
  );
});
test("opaque text surfaces and action buttons exceed AA in dusk and night", () => {
  const luminance = (hex) =>
    hex
      .match(/\w{2}/g)
      .map((c) => parseInt(c, 16) / 255)
      .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
      .reduce((sum, c, i) => sum + c * [0.2126, 0.7152, 0.0722][i], 0);
  for (const [foreground, background] of [
    ["f8e6c0", "140d09"],
    ["eef0e6", "070b14"],
  ]) {
    const ratio =
      (luminance(foreground) + 0.05) / (luminance(background) + 0.05);
    assert.ok(ratio >= 4.5);
    console.log(`Faya Side ${foreground}/${background}: ${ratio.toFixed(2)}:1`);
  }
});

test("guard requires both approval and eligibility for every Short", () => {
  for (const short of stories.flatMap((s) => s.shorts)) {
    assert.deepEqual(
      inspectOutput(short.youtubeUrl, "index.html", [short]),
      [],
    );
    for (const change of [
      { verifiedPublic: false, autoRelease: false },
      { verifiedPublic: false, publishAt: "invalid" },
      { status: "in-production" },
      { youtubeUrl: "https://youtube.com/shorts/abcdefghijk" },
    ]) {
      const item = { ...short, ...change };
      assert.ok(inspectOutput(item.youtubeUrl, "index.html", [item]).length);
    }
  }
});
test("new scenes have three distinct, compact, deterministic layers", () => {
  for (const story of stories.filter(
    (s) => !["japan", "fen", "ireland", "moat", "island"].includes(s.scene),
  )) {
    const layers = ["far", "mid", "near"].map((layer) =>
      Scenery.svg(story.scene, layer),
    );
    assert.equal(new Set(layers).size, 3);
    assert.ok(layers.join("").length < 12000, story.id);
    for (const layer of ["far", "mid", "near"])
      assert.equal(
        Scenery.svg(story.scene, layer),
        Scenery.svg(story.scene, layer),
      );
  }
});

test("client timer enables Short links only at release and refreshes resumed tabs", async () => {
  const { readFile } = await import("node:fs/promises");
  const { stripTypeScriptTypes } = await import("node:module");
  const { runInNewContext } = await import("node:vm");
  const at = Date.parse("2026-12-26T00:00:00Z");
  let now = at - 1;
  let timer;
  const events = {};
  const label = { textContent: "Coming soon Sat 26 Dec, 00:00 GMT" };
  const card = {
    attributes: { "aria-disabled": "true" },
    removeAttribute(name) {
      delete this.attributes[name];
    },
    dataset: {
      watchUrl: stories[1].shorts[1].youtubeUrl,
      shortReleaseAt: new Date(at).toISOString(),
    },
    querySelector: () => label,
  };
  const code = stripTypeScriptTypes(
    await readFile(
      new URL("../src/scripts/faya-side-releases.ts", import.meta.url),
      "utf8",
    ),
  );
  runInNewContext(code, {
    Date: { now: () => now, parse: Date.parse },
    document: {
      querySelectorAll: (selector) =>
        selector.includes("data-short-release-at") ? [card] : [],
      addEventListener: (name, callback) => {
        events[name] = callback;
      },
    },
    window: {
      addEventListener: (name, callback) => {
        events[name] = callback;
      },
    },
    setTimeout: (callback, delay) => {
      timer = { callback, delay };
      return 1;
    },
    clearTimeout: () => {},
  });
  for (const attribute of ["href", "target", "rel"])
    assert.equal(card[attribute], undefined);
  assert.equal(card.attributes["aria-disabled"], "true");
  assert.match(label.textContent, /Coming soon.*GMT/);
  assert.equal(timer.delay, 1);
  now = at;
  timer.callback();
  assert.equal(card.href, stories[1].shorts[1].youtubeUrl);
  assert.equal(label.textContent, "Watch the Short ↗");
  assert.equal(card.dataset.shortReleaseAt, undefined);
  assert.equal(card.dataset.watchUrl, undefined);
  assert.equal(card.target, "_blank");
  assert.equal(card.rel, "noopener noreferrer");
  assert.equal(card.attributes["aria-disabled"], undefined);
  for (const event of ["pageshow", "visibilitychange"]) {
    label.textContent = "Coming soon Sat 26 Dec, 00:00 GMT";
    for (const attribute of ["href", "target", "rel"]) delete card[attribute];
    card.attributes["aria-disabled"] = "true";
    card.dataset = {
      shortReleaseAt: new Date(at).toISOString(),
      watchUrl: stories[1].shorts[1].youtubeUrl,
    };
    events[event]();
    assert.equal(label.textContent, "Watch the Short ↗");
    assert.equal(card.href, stories[1].shorts[1].youtubeUrl);
    assert.equal(card.target, "_blank");
    assert.equal(card.rel, "noopener noreferrer");
    assert.equal(card.attributes["aria-disabled"], undefined);
    assert.equal(card.dataset.watchUrl, undefined);
  }
  card.dataset = {
    shortReleaseAt: new Date(at + 3e9).toISOString(),
  };
  events.pageshow();
  assert.equal(timer.delay, 2147483647);
});

test("navigation selects second-string hashes, prev/next, arrows and Home/End", async () => {
  const { readFile } = await import("node:fs/promises");
  const { stripTypeScriptTypes } = await import("node:module");
  const { runInNewContext } = await import("node:vm");
  const element = () => ({
    dataset: {},
    attributes: {},
    events: {},
    hidden: false,
    scrollLeft: 0,
    clientWidth: 375,
    setAttribute(name, value) {
      this.attributes[name] = value;
    },
    removeAttribute(name) {
      delete this.attributes[name];
    },
    addEventListener(name, callback) {
      this.events[name] = callback;
    },
    querySelectorAll() {
      return [];
    },
    getBoundingClientRect() {
      return { left: 0, width: 100 };
    },
    focus() {
      this.focused = true;
    },
  });
  const tabs = stories.map((s) =>
    Object.assign(element(), {
      dataset: { storyTab: s.id },
      id: `tab-${s.id}`,
    }),
  );
  const panels = stories.map((s) =>
    Object.assign(element(), { id: `story-${s.id}` }),
  );
  const strings = [element(), element()];
  const controls = Object.fromEntries(
    [
      "data-tablist",
      "data-string-status",
      "data-string-controls",
      "data-string-prev",
      "data-string-next",
    ].map((key) => [`[${key}]`, element()]),
  );
  const root = {
    querySelectorAll: (selector) =>
      ({
        "[data-story-tab]": tabs,
        "[data-story-panel]": panels,
        "[data-string]": strings,
        ".stage": [],
      })[selector],
    querySelector: (selector) => controls[selector],
    classList: { add() {} },
  };
  const events = {};
  const location = { hash: "#story-la-planchada" };
  const source = (
    await readFile(
      new URL("../src/scripts/faya-side.ts", import.meta.url),
      "utf8",
    )
  ).replace(/^import .*;\n/gm, "");
  runInNewContext(stripTypeScriptTypes(source), {
    document: { querySelector: () => root, addEventListener() {} },
    window: {
      addEventListener: (name, callback) => {
        events[name] = callback;
      },
    },
    matchMedia: () => ({ matches: true, addEventListener() {} }),
    location,
    history: {
      replaceState: (_state, _title, hash) => {
        location.hash = hash;
      },
    },
    hashIndex,
    storyIndex,
  });
  const selected = (index) => {
    assert.equal(panels[index].hidden, false);
    assert.equal(panels.filter((p) => !p.hidden).length, 1);
    assert.equal(strings[Math.floor(index / 10)].hidden, false);
    assert.equal(tabs[index].tabIndex, 0);
  };
  selected(16);
  controls["[data-string-next]"].events.click();
  selected(0);
  controls["[data-string-prev]"].events.click();
  selected(10);
  const press = (index, key) =>
    tabs[index].events.keydown({ key, preventDefault() {} });
  press(10, "ArrowLeft");
  selected(9);
  press(9, "ArrowRight");
  selected(10);
  press(10, "End");
  selected(16);
  press(16, "Home");
  selected(0);
  location.hash = "#story-flying-canoe";
  events.hashchange();
  selected(10);
  assert.equal(controls["[data-string-status]"].textContent, "String 2 of 2");
});
