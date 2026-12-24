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

const now = new Date("2026-12-24T00:00:00Z");
const scheduled = [
  ["buried-moon", "axlWgDO1SRg", "2026-12-27"],
  ["five-graveyards", "Dmn55oDVqu4", "2026-12-30"],
  ["crying-woman", "p5OtQJxw_sk", "2027-01-02"],
  ["soucouyant", "nfw-8EyIh4E", "2027-01-04"],
];
test("Hōichi is public; the other four switch on at 00:00 GMT on their dates", () => {
  assert.deepEqual(
    stories.map((s) => s.id),
    ["hoichi", ...scheduled.map(([id]) => id)],
  );
  assert.equal(stories[0].publishedDate, "2026-12-23");
  assert.equal(stories[0].publishAt, null);
  assert.deepEqual(
    publicStories(now).map((s) => s.release.kind),
    ["watch", ...Array(4).fill("scheduled")],
  );
  scheduled.forEach(([id, video, date], i) => {
    const story = stories[i + 1];
    const at = Date.parse(`${date}T00:00:00Z`);
    assert.equal(story.id, id);
    assert.equal(getReleaseState(story, new Date(at - 1)).kind, "scheduled");
    assert.deepEqual(getReleaseState(story, new Date(at)), {
      kind: "watch",
      url: `https://youtu.be/${video}`,
    });
  });
});
test("adding an approved URL, timestamp and autoRelease enables the shared timed behaviour", () => {
  const item = {
    ...stories[1],
    youtubeUrl: stories[0].youtubeUrl,
    publishAt: "2027-01-01T16:00:00Z",
    autoRelease: true,
  };
  const before = getReleaseState(item, new Date("2027-01-01T15:59:59Z"));
  assert.equal(before.kind, "scheduled");
  assert.equal(before.timedUrl, item.youtubeUrl);
  assert.equal(getReleaseState(item, new Date(item.publishAt)).kind, "watch");
  assert.equal(
    getReleaseState({ ...item, autoRelease: false }, new Date(item.publishAt))
      .kind,
    "scheduled",
  );
});
test("every Short links only to the channel, with no release status or date", () => {
  assert.equal(channelUrl, "https://www.youtube.com/@FayaSideStudios");
  assert.equal(stories.flatMap((s) => s.shorts).length, 10);
  for (const short of stories.flatMap((s) => s.shorts)) {
    assert.equal(short.youtubeUrl, channelUrl);
    for (const key of ["publishAt", "publishedDate", "status"])
      assert.equal(key in short, false);
    assert.ok(short.title && short.alt);
  }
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
    [5],
  );
});
test("keyboard navigation crosses strings, wraps and supports Home/End", () => {
  for (const [index, key, expected] of [
    [9, "ArrowRight", 10],
    [10, "ArrowLeft", 9],
    [20, "ArrowRight", 0],
    [0, "ArrowLeft", 20],
    [15, "Home", 0],
    [3, "End", 20],
  ]) {
    assert.equal(storyIndex(index, 21, key), expected);
  }
  assert.equal(storyIndex(0, 0, "End"), -1);
  assert.equal(storyIndex(0, 1, "ArrowRight"), 0);
});
test("hashes select only known story folders", () => {
  const ids = stories.map((s) => s.id);
  assert.equal(hashIndex("#story-hoichi", ids), 0);
  assert.equal(hashIndex("#story-buried%2Dmoon", ids), 1);
  for (const hash of ["", "#story-missing", "#story-%ZZ", "#film-hoichi"])
    assert.equal(hashIndex(hash, ids), -1);
});
test("guard accepts the approved film and exact channel, and rejects other URLs", () => {
  assert.deepEqual(
    inspectOutput(
      `${stories[0].youtubeUrl} ${channelUrl}`,
      "faya-side/index.html",
      stories,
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
