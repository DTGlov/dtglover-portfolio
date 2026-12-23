import test from "node:test";
import assert from "node:assert/strict";
import {
  episodes,
  getReleaseState,
  directYoutubeUrl,
  validPublishAt,
  releaseView,
  releaseWarnings,
} from "../src/data/faya-breach.ts";
import { inspectOutput } from "../scripts/check-faya-dist.mjs";
const before = new Date("2026-12-19T15:59:59Z");
const exact = new Date("2026-12-19T16:00:00Z");
const after = new Date("2026-12-21T16:00:00Z");
const first = episodes[0];

test("all episodes release in sequence using a fixed clock", () => {
  for (const episode of episodes) {
    const now = new Date(episode.publishAt);
    assert.deepEqual(
      episodes.map((item) => getReleaseState(item, now).kind),
      episodes.map((item) =>
        Date.parse(item.publishAt) <= now.getTime() ? "watch" : "scheduled",
      ),
    );
  }
});
test("every episode unlocks only at its authorised instant", () => {
  const approved = [
    ["FBR-001", "2026-12-19T16:00:00+00:00"],
    ["FBR-002", "2026-12-20T16:00:00+00:00"],
    ["FBR-003", "2026-12-25T16:00:00+00:00"],
    ["FBR-004", "2026-12-28T16:00:00+00:00"],
    ["FBR-005", "2026-12-30T16:00:00+00:00"],
    ["FBR-006", "2027-01-02T16:00:00+00:00"],
    ["FBR-007", "2027-01-05T16:00:00+00:00"],
    ["FBR-008", "2027-01-08T16:00:00+00:00"],
    ["FBR-009", "2027-01-11T16:00:00+00:00"],
    ["FBR-010", "2027-01-14T16:00:00+00:00"],
    ["FBR-011", "2027-01-17T16:00:00+00:00"],
    ["FBR-012", "2027-01-20T16:00:00+00:00"],
    ["FBR-013", "2027-01-23T16:00:00+00:00"],
    ["FBR-014", "2027-01-26T16:00:00+00:00"],
  ];
  assert.deepEqual(
    episodes.map((item) => [item.id, item.publishAt]),
    approved,
  );
  for (const episode of episodes) {
    assert.equal(episode.autoRelease, true);
    assert.equal(episode.verifiedPublic, false);
    const at = Date.parse(episode.publishAt);
    const scheduled = getReleaseState(episode, new Date(at - 1));
    assert.equal(scheduled.kind, "scheduled");
    assert.equal(scheduled.timedUrl, episode.youtubeUrl);
    for (const now of [new Date(at), new Date("2027-01-31T00:00:00Z")])
      assert.deepEqual(getReleaseState(episode, now), {
        kind: "watch",
        url: episode.youtubeUrl,
      });
    assert.deepEqual(
      episode.shorts.map((short) => short.id),
      Array.from({ length: 4 }, (_, i) => `${episode.id}-S${i + 1}`),
    );
  }
});
test("exact instant, after time and equivalent timezone offsets", () => {
  const equivalent = { ...first, publishAt: "2026-12-19T18:00:00+02:00" };
  assert.equal(getReleaseState(equivalent, before).kind, "scheduled");
  assert.equal(getReleaseState(equivalent, exact).kind, "watch");
  assert.equal(getReleaseState(equivalent, after).kind, "watch");
  assert.equal(
    getReleaseState(equivalent, before).label,
    "Sat 19 Dec, 16:00 GMT",
  );
});
test("strict items require verification even after the date", () => {
  const strict = { ...first, autoRelease: false };
  assert.equal(getReleaseState(strict, after).kind, "scheduled");
  assert.equal(
    getReleaseState({ ...strict, verifiedPublic: true }, before).kind,
    "watch",
  );
  assert.equal(
    getReleaseState(
      { ...strict, verifiedPublic: true, publishAt: null },
      before,
    ).kind,
    "watch",
  );
  assert.ok(
    !JSON.stringify(releaseView(strict, before)).includes("9QhW_kqJn1k"),
  );
});
test("Shorts without URLs never go live; a Short can go live independently later", () => {
  for (const item of episodes.flatMap((episode) => episode.shorts))
    if (!item.youtubeUrl)
      assert.notEqual(getReleaseState(item, after).kind, "watch");
  const short = {
    ...first.shorts[1],
    youtubeUrl: "https://youtube.com/shorts/abcdefghijk",
    publishAt: "2026-12-22T16:00:00Z",
    verifiedPublic: false,
    autoRelease: false,
  };
  assert.equal(getReleaseState(short, after).kind, "scheduled");
  assert.equal(
    getReleaseState({ ...short, verifiedPublic: true }, after).kind,
    "watch",
  );
  assert.equal(
    getReleaseState(
      { ...short, autoRelease: true },
      new Date("2026-12-22T16:00:00Z"),
    ).kind,
    "watch",
  );
});
test("missing URLs never produce Watch, invalid URLs produce Coming soon and a build warning", () => {
  assert.equal(
    getReleaseState({ ...first, youtubeUrl: null }, exact).kind,
    "scheduled",
  );
  for (const youtubeUrl of [
    "https://youtube.com.evil.test/watch?v=abcdefghijk",
    "http://youtu.be/abcdefghijk",
    "https://evil.test/abcdefghijk",
    "https://youtube.com/@channel",
    "https://user@youtu.be/abcdefghijk",
    "https://youtu.be/short",
    "javascript:alert(1)",
  ]) {
    const item = { ...first, youtubeUrl, verifiedPublic: true };
    assert.equal(directYoutubeUrl(youtubeUrl), null);
    assert.equal(getReleaseState(item, after).kind, "coming-soon");
    assert.equal(releaseWarnings([item]).length, 1);
  }
});
test("offset-aware timestamps are required; autoRelease without a date stays coming soon", () => {
  assert.ok(validPublishAt("2026-12-19T16:00:00Z"));
  assert.ok(validPublishAt("2026-12-19T18:00:00+02:00"));
  for (const publishAt of [
    null,
    "2026-12-19",
    "2026-12-19T16:00:00",
    "2026-13-19T16:00:00Z",
  ]) {
    assert.ok(!validPublishAt(publishAt));
    assert.equal(
      getReleaseState({ ...first, publishAt }, after).kind,
      "coming-soon",
    );
  }
});
test("render views expose only authorised timed URLs or verified Watch links", () => {
  assert.equal(releaseView(first, before).release.timedUrl, first.youtubeUrl);
  const privateItem = { ...first, autoRelease: false, publishAt: null };
  assert.ok(
    !JSON.stringify(releaseView(privateItem, before)).includes("9QhW_kqJn1k"),
  );
  assert.equal(
    inspectOutput(first.youtubeUrl, "index.html", [first]).length,
    0,
  );
  assert.ok(
    inspectOutput(first.youtubeUrl, "index.html", [privateItem]).length,
  );
  assert.ok(inspectOutput("9QhW_kqJn1k", "index.js", [privateItem]).length);
  assert.ok(
    inspectOutput("https://youtube.com/watch?v=abcdefghijk", "index.html", [
      first,
    ]).length,
  );
});
test("dist guard rejects private paths and AppleDouble filenames", () => {
  for (const value of [
    "/Volumes/drive",
    "file:///secret",
    "faya-breach-local",
  ]) {
    assert.ok(inspectOutput(value, "index.html", episodes).length);
  }
  assert.ok(inspectOutput("", "_astro/._image.webp", episodes).length);
  // A bundler hash that merely starts with an underscore is not an AppleDouble file.
  assert.equal(
    inspectOutput('import"./faya-breach._CuHCaZ1.js";', "_astro/x._Cu.js", [])
      .length,
    0,
  );
  for (const filename of ["_astro/officer.hash.webp", "_astro/glass.hash.webp"])
    assert.equal(inspectOutput("ep03 FBR-003", filename, episodes).length, 0);
});

test("Shorts carry their 16:00 GMT schedule but never unlock Watch without a URL", () => {
  const times = episodes.flatMap((ep) => ep.shorts.map((s) => s.publishAt));
  assert.equal(times.length, episodes.length * 4);
  assert.deepEqual(times, [
    "2026-12-19T16:00:00+00:00",
    "2026-12-22T16:00:00+00:00",
    "2026-12-25T16:00:00+00:00",
    "2026-12-29T16:00:00+00:00",
    "2026-12-22T16:00:00+00:00",
    "2026-12-25T16:00:00+00:00",
    "2026-12-28T16:00:00+00:00",
    "2026-12-30T16:00:00+00:00",
    "2026-12-26T16:00:00+00:00",
    "2026-12-29T16:00:00+00:00",
    "2027-01-02T16:00:00+00:00",
    "2027-01-06T16:00:00+00:00",
    "2026-12-28T16:00:00+00:00",
    "2026-12-30T16:00:00+00:00",
    "2027-01-03T16:00:00+00:00",
    "2027-01-05T16:00:00+00:00",
    "2026-12-31T16:00:00+00:00",
    "2027-01-02T16:00:00+00:00",
    "2027-01-07T16:00:00+00:00",
    "2027-01-10T16:00:00+00:00",
    "2027-01-02T16:00:00+00:00",
    "2027-01-05T16:00:00+00:00",
    "2027-01-08T16:00:00+00:00",
    "2027-01-10T16:00:00+00:00",
    "2027-01-05T16:00:00+00:00",
    "2027-01-08T16:00:00+00:00",
    "2027-01-11T16:00:00+00:00",
    "2027-01-14T16:00:00+00:00",
    "2027-01-08T16:00:00+00:00",
    "2027-01-10T16:00:00+00:00",
    "2027-01-13T16:00:00+00:00",
    "2027-01-16T16:00:00+00:00",
    "2027-01-11T16:00:00+00:00",
    "2027-01-13T16:00:00+00:00",
    "2027-01-17T16:00:00+00:00",
    "2027-01-20T16:00:00+00:00",
    "2027-01-14T16:00:00+00:00",
    "2027-01-16T16:00:00+00:00",
    "2027-01-19T16:00:00+00:00",
    "2027-01-21T16:00:00+00:00",
    "2027-01-17T16:00:00+00:00",
    "2027-01-19T16:00:00+00:00",
    "2027-01-22T16:00:00+00:00",
    "2027-01-25T16:00:00+00:00",
    "2027-01-20T16:00:00+00:00",
    "2027-01-23T16:00:00+00:00",
    "2027-01-26T16:00:00+00:00",
    "2027-01-30T16:00:00+00:00",
    "2027-01-23T16:00:00+00:00",
    "2027-01-25T16:00:00+00:00",
    "2027-01-27T16:00:00+00:00",
    "2027-01-30T16:00:00+00:00",
    "2027-01-26T16:00:00+00:00",
    "2027-01-28T16:00:00+00:00",
    "2027-01-30T16:00:00+00:00",
    "2027-02-02T16:00:00+00:00",
  ]);
  const afterAll = new Date(Math.max(...times.map(Date.parse)) + 1);
  // Only FBR-001-S1 has been confirmed live (David, 19 Dec 2026).
  const liveShorts = episodes
    .flatMap((ep) => ep.shorts)
    .filter((short) => short.youtubeUrl);
  assert.deepEqual(
    liveShorts.map((short) => [short.id, short.youtubeUrl]),
    [["FBR-001-S1", "https://youtube.com/shorts/pGiQdkw6gCM"]],
  );
  assert.deepEqual(getReleaseState(liveShorts[0], before), {
    kind: "watch",
    url: "https://youtube.com/shorts/pGiQdkw6gCM",
  });
  for (const ep of episodes) {
    for (const short of ep.shorts) {
      if (short.youtubeUrl) continue;
      assert.equal(short.autoRelease, false);
      assert.equal(getReleaseState(short, afterAll).timedUrl, undefined);
      assert.equal(getReleaseState(short, afterAll).kind, "scheduled");
    }
  }
  assert.equal(
    releaseView(episodes[0].shorts[1], before).release.label,
    "Tue 22 Dec, 16:00 GMT",
  );
  // Once David adds a URL and turns autoRelease on, the clock unlocks it.
  const live = {
    ...episodes[0].shorts[1],
    youtubeUrl: "https://youtu.be/abcdefghijk",
    autoRelease: true,
  };
  assert.equal(
    getReleaseState(live, new Date("2026-12-22T15:59:59Z")).kind,
    "scheduled",
  );
  assert.equal(
    getReleaseState(live, new Date("2026-12-22T16:00:00Z")).kind,
    "watch",
  );
});

const { followCutout, cutoutPolygon } =
  await import("../src/scripts/faya-cutout-math.ts");
test("cutout follows smoothly and clamps pointer targets to the page", () => {
  assert.equal(followCutout(0, 100, 200), 18);
  assert.equal(followCutout(100, -50, 200), 82);
  assert.equal(followCutout(100, 500, 200), 118);
  assert.equal(followCutout(100, 100, 200), 100);
});
test("comic windows have nine hard vertices and alternate silhouettes", () => {
  const first = cutoutPolygon(0);
  assert.equal(first.match(/var\(--mx\)/g).length, 9);
  assert.equal(first.match(/var\(--my\)/g).length, 9);
  assert.notEqual(first, cutoutPolygon(1));
  assert.equal(first, cutoutPolygon(2));
});

const { pagePoint } = await import("../src/scripts/faya-cutout-math.ts");
test("stationary viewport pointer tracks document scrolling and wrapper offsets", () => {
  assert.deepEqual(pagePoint(220, 300, 0, 20, 100), { x: 200, y: 200 });
  assert.deepEqual(pagePoint(220, 300, 600, 20, 100), { x: 200, y: 800 });
  assert.deepEqual(pagePoint(220, 300, 600, 20, 160), { x: 200, y: 740 });
});
test("velocity tilt is limited to six degrees and preserves the scissor vertices", () => {
  assert.equal(cutoutPolygon(0, 90), cutoutPolygon(0, 6));
  assert.equal(cutoutPolygon(0, -90), cutoutPolygon(0, -6));
  assert.notEqual(cutoutPolygon(0, 6), cutoutPolygon(0, -6));
  assert.equal(cutoutPolygon(0, 6).match(/var\(--mx\)/g).length, 9);
});

test("dist guard allows exactly the approved episode URLs plus the confirmed live Short, nothing else", () => {
  const approved = [
    "https://youtu.be/9QhW_kqJn1k",
    "https://youtu.be/K3QxGHDY4yc",
    "https://youtu.be/_PLEcPhpsLk",
    "https://youtu.be/rL4Hz8Kz8VA",
    "https://youtu.be/wgq51KE0iOc",
    "https://youtu.be/YKUDpKP9hrY",
    "https://youtu.be/jP81qyYhAbQ",
    "https://youtu.be/aNPIaxiV1lU",
    "https://youtu.be/EBDHRowkvB0",
    "https://youtu.be/e2aGNCHZ8R8",
    "https://youtu.be/zftWzS1kA5A",
    "https://youtu.be/ABtPGTJnOmM",
    "https://youtu.be/pguB1sEOqi8",
    "https://youtu.be/q0doFVutCd4",
  ];
  assert.deepEqual(
    episodes.map((episode) => episode.youtubeUrl),
    approved,
  );
  assert.deepEqual(
    inspectOutput(
      [...approved, "https://youtube.com/shorts/pGiQdkw6gCM"].join(" "),
      "faya-breach/index.html",
      episodes.flatMap((episode) => [episode, ...episode.shorts]),
    ),
    [],
  );
  for (const youtubeUrl of [
    "https://youtu.be/abcdefghijk",
    "https://youtube.com/shorts/abcdefghijk",
    "https://www.youtube.com/watch?v=_PLEcPhpsLk",
    "https://youtu.be/_PLEcPhpsLk?extra=1",
    "http://youtu.be/_PLEcPhpsLk",
    "https://m.youtube.com/watch?v=abcdefghijk",
    "https://youtube.com/embed/abcdefghijk",
  ]) {
    const unapproved = {
      ...first,
      id: "FBR-003-S1",
      youtubeUrl,
      verifiedPublic: true,
    };
    assert.ok(
      inspectOutput(youtubeUrl, "index.html", [...episodes, unapproved]).length,
      youtubeUrl,
    );
  }
});

const {
  defaultCaseIndex,
  rovingIndex,
  progressThumb,
  shouldShowArchive,
  parseFilmHash,
} = await import("../src/scripts/faya-board-math.ts");
test("case board defaults to newest Watch, otherwise earliest upcoming", () => {
  const cases = [
    { key: "later", publishAt: "2027-01-02T16:00:00Z", released: false },
    { key: "first", publishAt: "2026-12-19T16:00:00Z", released: false },
    { key: "middle", publishAt: "2026-12-25T16:00:00Z", released: false },
  ];
  assert.equal(defaultCaseIndex(cases), 1);
  assert.equal(
    defaultCaseIndex(cases.map((item) => ({ ...item, released: true }))),
    0,
  );
  assert.equal(
    defaultCaseIndex(cases.map((item, i) => ({ ...item, released: i > 0 }))),
    2,
  );
  assert.equal(defaultCaseIndex([]), -1);
  assert.equal(
    defaultCaseIndex([{ key: "undated", released: false }, ...cases]),
    2,
  );
  assert.equal(defaultCaseIndex([{ key: "unknown", released: false }]), 0);
  for (const now of [
    before,
    exact,
    after,
    new Date("2027-01-01T00:00:00Z"),
    new Date("2027-01-02T16:00:00Z"),
    new Date("2027-01-05T15:59:59Z"),
    new Date("2027-01-05T16:00:00Z"),
    new Date("2027-01-08T15:59:59Z"),
    new Date("2027-01-08T16:00:00Z"),
    new Date("2027-01-11T15:59:59Z"),
    new Date("2027-01-11T16:00:00Z"),
    new Date("2027-01-17T15:59:59Z"),
    new Date("2027-01-17T16:00:00Z"),
    new Date("2027-01-20T15:59:59Z"),
    new Date("2027-01-20T16:00:00Z"),
  ]) {
    const views = episodes.map((item) => ({
      key: item.id,
      publishAt: item.publishAt,
      released: getReleaseState(item, now).kind === "watch",
    }));
    assert.equal(
      defaultCaseIndex(views),
      Math.max(
        0,
        views.findLastIndex((item) => item.released),
      ),
    );
  }
});
test("tab navigation wraps in both directions, Home/End jump, activation stays", () => {
  for (const count of [4, episodes.length, 9]) {
    assert.equal(rovingIndex(0, count, "ArrowLeft"), count - 1);
    assert.equal(rovingIndex(count - 1, count, "ArrowRight"), 0);
    assert.equal(rovingIndex(1, count, "ArrowRight"), 2);
    assert.equal(rovingIndex(2, count, "ArrowLeft"), 1);
    assert.equal(rovingIndex(2, count, "Home"), 0);
    assert.equal(rovingIndex(0, count, "End"), count - 1);
    for (const key of ["Enter", " ", "Escape"])
      assert.equal(rovingIndex(2, count, key), 2);
  }
  assert.equal(rovingIndex(0, 1, "ArrowLeft"), 0);
  assert.equal(rovingIndex(0, 0, "End"), -1);
});
test("progress thumb describes the viewport and clamps elastic overscroll", () => {
  assert.deepEqual(progressThumb(0, 1000, 250), { start: 0, size: 0.25 });
  assert.deepEqual(progressThumb(500, 1000, 250), { start: 0.5, size: 0.25 });
  assert.deepEqual(progressThumb(900, 1000, 250), { start: 0.75, size: 0.25 });
  assert.deepEqual(progressThumb(-20, 1000, 250), { start: 0, size: 0.25 });
  assert.deepEqual(progressThumb(0, 200, 250), { start: 0, size: 1 });
  assert.deepEqual(progressThumb(0, 0, 0), { start: 0, size: 1 });
});
test("archive appears only above eight episodes", () => {
  for (const count of [0, 1, 4, 5, 6, 7, 8])
    assert.equal(shouldShowArchive(count), false);
  for (const count of [9, 20, 100])
    assert.equal(shouldShowArchive(count), true);
});
test("film hashes accept only known, correctly encoded keys", () => {
  const keys = [
    "heist",
    "cash-out",
    "75-cents",
    "cryptoqueen",
    "banco-rio",
    "twitter-heist",
    "mirai",
    "antwerp",
    "knight-capital",
    "caller-102",
    "norco",
  ];
  assert.equal(parseFilmHash("#film-norco", keys), "norco");
  assert.equal(parseFilmHash("#film-caller-102", keys), "caller-102");
  assert.equal(parseFilmHash("#film-knight-capital", keys), "knight-capital");
  assert.equal(parseFilmHash("#film-mirai", keys), "mirai");
  assert.equal(parseFilmHash("#film-banco-rio", keys), "banco-rio");
  assert.equal(parseFilmHash("#film-cryptoqueen", keys), "cryptoqueen");
  assert.equal(parseFilmHash("#film-75-cents", keys), "75-cents");
  assert.equal(parseFilmHash("#film-heist", keys), "heist");
  assert.equal(parseFilmHash("#film-cash%2Dout", keys), "cash-out");
  for (const hash of [
    "",
    "#featured",
    "#film-missing",
    "heist",
    "#film-%ZZ",
    "#film-heist/extra",
  ])
    assert.equal(parseFilmHash(hash, keys), null);
});

const {
  chunkBoards,
  boardLabels,
  boardIndex,
  boardRows,
  boardHeightFactor,
  slotGeometry,
  snakeOrder,
  pinPoint,
  stringSegments,
  hotSegments,
  boardKeyStep,
  CARD_WIDTH,
  CARD_SCALE,
  BOARD_BOTTOM_INSET,
  boardInnerHeight,
  cardHeight,
  slotTop,
} = await import("../src/scripts/faya-board-math.ts");
test("wide boards chunk without losing or reordering cases", () => {
  for (const [count, lengths] of [
    [7, [7]],
    [9, [9]],
    [12, [12]],
    [13, [12, 1]],
    [14, [12, 2]],
    [24, [12, 12]],
    [50, [12, 12, 12, 12, 2]],
  ]) {
    const cases = Array.from({ length: count }, (_, i) => i);
    const boards = chunkBoards(cases);
    assert.deepEqual(
      boards.map((b) => b.length),
      lengths,
    );
    assert.deepEqual(boards.flat(), cases);
    cases.forEach((i) => assert.equal(boards[boardIndex(i)][i % 12], i));
  }
  assert.deepEqual(chunkBoards([]), []);
  assert.equal(boardIndex(-1), -1);
});
test("wide slot geometry uses fixed offsets and fills one, two or three rows", () => {
  for (const n of [0, 1, 4]) {
    assert.equal(boardRows(n), 1);
    assert.equal(boardHeightFactor(n), 1 / 3);
  }
  for (const n of [5, 7, 8]) {
    assert.equal(boardRows(n), 2);
    assert.equal(boardHeightFactor(n), 2 / 3);
  }
  for (const n of [9, 10, 11, 12]) {
    assert.equal(boardRows(n), 3);
    assert.equal(boardHeightFactor(n), 1);
  }
  assert.deepEqual(slotGeometry(0, 12), { left: 3, top: 7, rotation: -3 });
  assert.deepEqual(slotGeometry(5, 12), {
    left: 28,
    top: 39.5,
    rotation: -2.5,
  });
  assert.deepEqual(slotGeometry(11, 12), {
    left: 75.5,
    top: 68,
    rotation: 1.5,
  });
  assert.equal(slotGeometry(5, 7).top, 59.25);
  for (let slot = 0; slot < 12; slot++) {
    const geometry = slotGeometry(slot, 12);
    assert.ok(geometry.left >= 0 && geometry.left + CARD_WIDTH < 100);
    assert.deepEqual(pinPoint(slot, 12), {
      x: geometry.left + CARD_WIDTH / 2,
      y: geometry.top,
    });
  }
});
test("string follows occupied snake slots, and highlights adjacent segments only", () => {
  assert.deepEqual(snakeOrder(7), [0, 1, 2, 3, 6, 5, 4]);
  assert.deepEqual(snakeOrder(9), [0, 1, 2, 3, 7, 6, 5, 4, 8]);
  assert.deepEqual(snakeOrder(10), [0, 1, 2, 3, 7, 6, 5, 4, 8, 9]);
  assert.deepEqual(snakeOrder(11), [0, 1, 2, 3, 7, 6, 5, 4, 8, 9, 10]);
  assert.deepEqual(snakeOrder(12), [0, 1, 2, 3, 7, 6, 5, 4, 8, 9, 10, 11]);
  assert.deepEqual(stringSegments(0), []);
  assert.deepEqual(stringSegments(1), []);
  assert.deepEqual(hotSegments(7, 0), [0]);
  assert.deepEqual(hotSegments(7, 3), [2, 3]);
  assert.deepEqual(hotSegments(7, 4), [5]);
  assert.deepEqual(hotSegments(7, 10), []);
  for (const n of [1, 7, 9, 10, 11, 12]) {
    const segments = stringSegments(n),
      order = snakeOrder(n);
    assert.equal(segments.length, n - 1);
    segments.forEach((segment, i) => {
      assert.equal(segment.from, order[i]);
      assert.equal(segment.to, order[i + 1]);
      const start = pinPoint(segment.from, n),
        end = pinPoint(segment.to, n);
      assert.ok(segment.d.startsWith(`M ${start.x} ${start.y} Q `));
      assert.ok(segment.d.endsWith(` ${end.x} ${end.y}`));
    });
  }
});
test("wide keyboard clamps arrows and crosses boards, with board-local Home/End", () => {
  for (const [index, count, key, expected] of [
    [0, 7, "ArrowLeft", 0],
    [6, 7, "ArrowRight", 6],
    [1, 7, "ArrowDown", 5],
    [3, 7, "ArrowDown", 6],
    [6, 7, "ArrowUp", 2],
    [1, 7, "ArrowUp", 0],
    [11, 24, "ArrowRight", 12],
    [12, 24, "ArrowLeft", 11],
    [9, 24, "ArrowDown", 13],
    [13, 24, "ArrowUp", 9],
    [17, 24, "Home", 12],
    [17, 24, "End", 23],
    [12, 13, "End", 12],
    [12, 13, "Home", 12],
    [11, 13, "ArrowRight", 12],
    [12, 13, "ArrowRight", 12],
    [12, 13, "ArrowLeft", 11],
    [8, 13, "ArrowDown", 12],
    [12, 13, "ArrowUp", 8],
    [11, 13, "Home", 0],
    [0, 13, "End", 11],
    [3, 7, "End", 6],
    [0, 0, "Home", -1],
    [1, 7, "Enter", 1],
  ])
    assert.equal(boardKeyStep(index, count, key), expected);
});

const { stringPairs, hotPairs, pixelPinPoint, lampCentre } =
  await import("../src/scripts/faya-board-math.ts");
test("noir web keeps the snake and adds only occupied cross-ties", () => {
  const expectedTies = new Map([
    [1, []],
    [3, []],
    [
      7,
      [
        [0, 5],
        [3, 6],
      ],
    ],
    [
      9,
      [
        [0, 5],
        [2, 7],
        [3, 6],
      ],
    ],
    [
      10,
      [
        [0, 5],
        [2, 7],
        [3, 6],
      ],
    ],
    [
      12,
      [
        [0, 5],
        [2, 7],
        [5, 10],
        [3, 6],
        [8, 11],
      ],
    ],
  ]);
  for (const [count, ties] of expectedTies) {
    const chain = stringSegments(count).map(({ from, to }) => ({ from, to }));
    const pairs = stringPairs(count);
    assert.deepEqual(pairs, [
      ...chain,
      ...ties.map(([from, to]) => ({ from, to })),
    ]);
    assert.ok(pairs.every(({ from, to }) => from < count && to < count));
    for (let selected = 0; selected < count; selected++) {
      assert.deepEqual(
        hotPairs(count, selected),
        pairs.filter(({ from, to }) => from === selected || to === selected),
      );
    }
    assert.deepEqual(hotPairs(count, -1), []);
    assert.deepEqual(hotPairs(count, count), []);
  }
  assert.deepEqual(stringPairs(0), []);
});
test("pixel pins retain their origin and the lamp follows the card centre", () => {
  for (const count of [1, 3, 7, 12]) {
    for (const [width, height] of [
      [1000, 500],
      [1280, 720],
    ]) {
      for (let slot = 0; slot < count; slot++) {
        const geometry = slotGeometry(slot, count);
        const point = pixelPinPoint(slot, count, width, height);
        assert.deepEqual(point, {
          x: ((geometry.left + CARD_WIDTH / 2) * width) / 100,
          y: slotTop(slot, count, height, width) + 9,
        });
        assert.deepEqual(lampCentre(slot, count, width, height), {
          x: (point.x / width) * 100,
          y:
            ((slotTop(slot, count, height, width) +
              9 +
              (cardHeight((width * CARD_WIDTH) / 100) / 2 - 9) * CARD_SCALE) /
              height) *
            100,
        });
      }
    }
  }
  assert.deepEqual(pixelPinPoint(0, 12, 1000, 500), {
    x: 135,
    y: slotTop(0, 12, 500, 1000) + 9,
  });
  assert.deepEqual(lampCentre(0, 12, 1000, 500), {
    x: 13.5,
    y:
      ((slotTop(0, 12, 500, 1000) +
        9 +
        (cardHeight(210) / 2 - 9) * CARD_SCALE) /
        500) *
      100,
  });
  assert.deepEqual(lampCentre(0, 12, 0, 0), { x: 50, y: 50 });
});

test("selected cards and their shadows stay inside the board and clear of neighbours", () => {
  assert.equal(BOARD_BOTTOM_INSET, 61);
  // The content has 5vw side padding, capped at 80px, and a 10px board frame.
  for (const viewport of [1100, 1280, 1440, 1920, 2560]) {
    const container =
      Math.min(viewport, 1440) - 2 * Math.min(viewport * 0.05, 80);
    const width = container - 20;
    for (let count = 1; count <= 12; count++) {
      const height = boardInnerHeight(container, count);
      assert.equal(height, boardInnerHeight(container, boardRows(count) * 4));
      const w = (width * CARD_WIDTH) / 100,
        h = cardHeight(w);
      const bounds = (slot, selected) => {
        const g = slotGeometry(slot, count);
        const angle = selected ? 0 : (g.rotation * Math.PI) / 180;
        const scale = selected ? CARD_SCALE : 1;
        const cx = ((g.left + CARD_WIDTH / 2) * width) / 100;
        const cy = slotTop(slot, count, height, width) + 9;
        const points = [-w / 2, w / 2].flatMap((x) =>
          [-9, h - 9].map((y) => ({
            x: cx + scale * (x * Math.cos(angle) - y * Math.sin(angle)),
            y: cy + scale * (x * Math.sin(angle) + y * Math.cos(angle)),
          })),
        );
        return {
          left: Math.min(...points.map((p) => p.x)),
          right: Math.max(...points.map((p) => p.x)),
          top: Math.min(...points.map((p) => p.y)),
          bottom: Math.max(...points.map((p) => p.y)),
        };
      };
      for (let selected = 0; selected < count; selected++) {
        const box = bounds(selected, true);
        // Include the ordinary shadow: 14px offset plus 1.5 times its 22px blur,
        // scaled with the card. The decorative glow may feather into the frame.
        const inset = height - box.bottom - CARD_SCALE * (14 + 1.5 * 22);
        assert.ok(
          inset >= 14 - 1e-9,
          `${viewport}px / ${count} cases / slot ${selected}: ${inset}px`,
        );
        assert.ok(
          box.top >= 40,
          `Selected card clears the chalk label: ${box.top}`,
        );
        assert.ok(box.left >= 0 && box.right <= width);
        for (let other = 0; other < count; other++) {
          if (other === selected) continue;
          const neighbour = bounds(other, false);
          assert.ok(
            box.right < neighbour.left ||
              box.left > neighbour.right ||
              box.bottom < neighbour.top ||
              box.top > neighbour.bottom,
            `${viewport}px / ${count} cases: ${selected} overlaps ${other}`,
          );
        }
      }
    }
  }
});

test("captions retain contrast on dim covers and throughout lamp animation", () => {
  const luminance = (rgb) =>
    rgb
      .map((c) => c / 255)
      .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
      .reduce((sum, c, i) => sum + c * [0.2126, 0.7152, 0.0722][i], 0);
  // Brightness filters affect images only; the pool is inside the photo and
  // the slate lamp is beneath every opaque card. Neither covers the caption.
  const contrast =
    (luminance([238, 230, 210]) + 0.05) / (luminance([33, 26, 20]) + 0.05);
  assert.ok(contrast >= 4.5);
  console.log(`Worst-case caption contrast: ${contrast.toFixed(2)}:1`);
});

test("board height grows only when episodes require another row", () => {
  for (const container of [990, 1152, 1296, 1280]) {
    const heights = [1, 4, 5, 8, 9, 12].map(
      (count) => boardInnerHeight(container, count) + 20,
    );
    assert.equal(heights[0], heights[1]);
    assert.equal(heights[2], heights[3]);
    assert.equal(heights[4], heights[5]);
    assert.ok(heights[0] < heights[2] && heights[2] < heights[4]);
  }
  for (const [count, expected] of [
    [1, 409.2],
    [5, 679.64],
    [9, 950.08],
    [10, 950.08],
  ]) {
    assert.equal(
      Number((boardInnerHeight(1296, count) + 20).toFixed(2)),
      expected,
    );
  }
  assert.equal(boardRows(13), 3);
});

test("single-case boards retain singular labels", () => {
  const boards = chunkBoards(episodes.slice(0, 13));
  assert.deepEqual(
    boards.map((board) => board.length),
    [12, 1],
  );
  assert.equal(boards[1][0].id, "FBR-013");
  assert.equal(boardRows(boards[1].length), 1);
  assert.deepEqual(stringPairs(boards[1].length), []);
  assert.ok(Number.isFinite(pinPoint(0, boards[1].length).x));
  assert.deepEqual(boardLabels(0, boards[0].length), {
    range: "01–12",
    label: "Cases 1 to 12",
    status: "Showing cases 1 to 12",
  });
  assert.deepEqual(boardLabels(1, boards[1].length), {
    range: "13",
    label: "Case 13",
    status: "Showing case 13",
  });
  for (const [now, expectedBoard] of [
    ["2027-01-23T15:59:59Z", 0],
    ["2027-01-23T16:00:00Z", 1],
  ]) {
    const selected = defaultCaseIndex(
      episodes.map((episode) => ({
        key: episode.id,
        publishAt: episode.publishAt,
        released: getReleaseState(episode, new Date(now)).kind === "watch",
      })),
    );
    assert.equal(boardIndex(selected), expectedBoard);
  }
});

test("Mackle joins Norco on board 2 with range labels and keyboard navigation", () => {
  const boards = chunkBoards(episodes);
  assert.deepEqual(
    boards.map((board) => board.length),
    [12, 2],
  );
  assert.deepEqual(
    boards[1].map((episode) => episode.id),
    ["FBR-013", "FBR-014"],
  );
  assert.equal(boardRows(boards[1].length), 1);
  assert.deepEqual(boardLabels(1, boards[1].length), {
    range: "13–14",
    label: "Cases 13 to 14",
    status: "Showing cases 13 to 14",
  });
  assert.deepEqual(stringPairs(2), [{ from: 0, to: 1 }]);
  assert.equal(boardKeyStep(11, 14, "ArrowRight"), 12);
  assert.equal(boardKeyStep(12, 14, "ArrowRight"), 13);
  assert.equal(boardKeyStep(13, 14, "ArrowRight"), 13);
  assert.equal(boardKeyStep(13, 14, "Home"), 12);
  assert.equal(boardKeyStep(12, 14, "End"), 13);
  assert.equal(parseFilmHash("#film-mackle", ["norco", "mackle"]), "mackle");
});

test("the February Short formats and sorts after January; shared dates remain intact", () => {
  const shorts = episodes.flatMap((episode) => episode.shorts);
  assert.equal(shorts.length, 56);
  const sorted = [...shorts].sort(
    (a, b) => Date.parse(a.publishAt) - Date.parse(b.publishAt),
  );
  assert.equal(sorted.at(-1).id, "FBR-014-S4");
  assert.equal(
    getReleaseState(sorted.at(-1), before).label,
    "Tue 2 Feb, 16:00 GMT",
  );
  assert.deepEqual(
    shorts
      .filter((short) => short.publishAt.startsWith("2027-01-30"))
      .map((short) => short.id),
    ["FBR-012-S4", "FBR-013-S4", "FBR-014-S3"],
  );
});
