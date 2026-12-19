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

test("all three episodes release in sequence using a fixed clock", () => {
  assert.deepEqual(
    episodes.map((item) => getReleaseState(item, before).kind),
    ["scheduled", "scheduled", "scheduled"],
  );
  assert.deepEqual(
    episodes.map((item) => getReleaseState(item, exact).kind),
    ["watch", "scheduled", "scheduled"],
  );
  assert.deepEqual(
    episodes.map((item) => getReleaseState(item, after).kind),
    ["watch", "watch", "scheduled"],
  );
});
test("Episode 3 unlocks only at its authorised instant", () => {
  const third = episodes[2];
  assert.equal(third.id, "FBR-003");
  assert.equal(third.publishAt, "2026-12-25T16:00:00+00:00");
  assert.equal(third.autoRelease, true);
  assert.equal(third.verifiedPublic, false);
  const scheduled = getReleaseState(
    third,
    new Date("2026-12-25T15:59:59.999Z"),
  );
  assert.equal(scheduled.kind, "scheduled");
  assert.equal(scheduled.timedUrl, "https://youtu.be/_PLEcPhpsLk");
  for (const now of ["2026-12-25T16:00:00Z", "2027-01-31T00:00:00Z"])
    assert.deepEqual(
      episodes.map((item) => getReleaseState(item, new Date(now)).kind),
      ["watch", "watch", "watch"],
    );
  assert.deepEqual(
    third.shorts.map((short) => short.id),
    ["FBR-003-S1", "FBR-003-S2", "FBR-003-S3", "FBR-003-S4"],
  );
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
    assert.notEqual(getReleaseState(item, after).kind, "watch");
  const short = {
    ...first.shorts[0],
    youtubeUrl: "https://youtube.com/shorts/abcdefghijk",
    publishAt: "2026-12-22T16:00:00Z",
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
  ]);
  const afterAll = new Date("2027-01-31T00:00:00Z");
  for (const ep of episodes) {
    for (const short of ep.shorts) {
      assert.equal(short.youtubeUrl, null);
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

test("dist guard allows exactly the three approved episode URLs, never Shorts or other videos", () => {
  const approved = [
    "https://youtu.be/9QhW_kqJn1k",
    "https://youtu.be/K3QxGHDY4yc",
    "https://youtu.be/_PLEcPhpsLk",
  ];
  assert.deepEqual(
    episodes.map((episode) => episode.youtubeUrl),
    approved,
  );
  assert.deepEqual(
    inspectOutput(approved.join(" "), "faya-breach/index.html", episodes),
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
