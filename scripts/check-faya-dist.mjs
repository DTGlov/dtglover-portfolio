import { readdir, readFile } from "node:fs/promises";
import { resolve, relative } from "node:path";
import { pathToFileURL } from "node:url";
import {
  episodes,
  directYoutubeUrl,
  validPublishAt,
} from "../src/data/faya-breach.ts";

import { stories } from "../src/data/faya-side.ts";

// Explicit approval list: catalogue edits alone cannot authorise another video.
const authorisedEpisodeUrls = new Set([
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
  // Faya Side Studios
  "https://youtu.be/ZAed0gW2Ktg",
  "https://youtu.be/axlWgDO1SRg",
  "https://youtu.be/Dmn55oDVqu4",
  "https://youtu.be/p5OtQJxw_sk",
  "https://youtu.be/nfw-8EyIh4E",
  // Shorts, added once each is confirmed public.
  "https://youtube.com/shorts/pGiQdkw6gCM",
]);

export function inspectOutput(text, filename, items) {
  const failures = [];
  const forbidden = /\/Volumes\/|file:\/\/|faya-breach-local/i;
  // AppleDouble files start with "._". Match file names only: bundler hashes
  // can legitimately begin with an underscore inside minified code or names.
  const appleDouble = /(?:^|\/)\._[^/]*$/;
  if (
    forbidden.test(text) ||
    forbidden.test(filename) ||
    appleDouble.test(filename)
  )
    failures.push("private path or local preview marker");
  const eligible = (item) =>
    item.status !== "in-production" &&
    (item.verifiedPublic ||
      (item.autoRelease && validPublishAt(item.publishAt)));
  const allowed = new Set(
    items
      .filter(eligible)
      .map((item) => directYoutubeUrl(item.youtubeUrl))
      .filter((url) => authorisedEpisodeUrls.has(url)),
  );
  // This exact channel page is approved independently of video release dates.
  allowed.add("https://www.youtube.com/@FayaSideStudios");
  for (const match of text.matchAll(
    /https?:\/\/(?:[\w-]+\.)?(?:youtube\.com|youtu\.be)(?:[/?#][^\s"'<>]*)?/gi,
  )) {
    const url = match[0].replaceAll("&amp;", "&");
    if (!allowed.has(url))
      failures.push("video URL without an authorised release item");
  }
  for (const item of items) {
    const url = directYoutubeUrl(item.youtubeUrl);
    if (!url || eligible(item)) continue;
    const parsed = new URL(url);
    const id =
      parsed.searchParams.get("v") ?? parsed.pathname.split("/").at(-1);
    if (id && text.includes(id))
      failures.push(`${item.id}: unpublished video ID`);
  }
  return failures;
}

async function checkDist() {
  const root = resolve("dist");
  const items = [
    ...episodes.flatMap((episode) => [episode, ...episode.shorts]),
    ...stories,
  ];
  let count = 0;
  async function walk(directory) {
    for (const entry of await readdir(directory, { withFileTypes: true })) {
      const path = resolve(directory, entry.name);
      if (entry.isDirectory()) {
        await walk(path);
        continue;
      }
      const filename = relative(root, path);
      const content = /\.(?:html|css|js|json|map|txt|xml|svg)$/i.test(filename)
        ? await readFile(path, "utf8")
        : "";
      const errors = inspectOutput(content, filename, items);
      if (errors.length) throw new Error(`${filename}: ${errors.join(", ")}`);
      count++;
    }
  }
  await walk(root);
  console.log(
    `Faya dist guard passed: ${count} files; no local preview assets or unauthorised video URLs.`,
  );
}
if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(resolve(process.argv[1])).href
)
  await checkDist();
