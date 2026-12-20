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
  assert.equal(times.length, 28);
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
  ]);
  const afterAll = new Date("2027-01-31T00:00:00Z");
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

test("dist guard allows exactly the seven approved episode URLs plus the confirmed live Short, nothing else", () => {
  const approved = [
    "https://youtu.be/9QhW_kqJn1k",
    "https://youtu.be/K3QxGHDY4yc",
    "https://youtu.be/_PLEcPhpsLk",
    "https://youtu.be/rL4Hz8Kz8VA",
    "https://youtu.be/wgq51KE0iOc",
    "https://youtu.be/YKUDpKP9hrY",
    "https://youtu.be/jP81qyYhAbQ",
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
  const keys = ["heist", "cash-out", "75-cents", "cryptoqueen", "banco-rio"];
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
