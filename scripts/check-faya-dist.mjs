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
  // Faya Side Studios: explicitly approved films and Shorts.
  "https://youtu.be/ZAed0gW2Ktg",
  "https://youtube.com/shorts/tVl3rR20u8A",
  "https://youtube.com/shorts/2T8R-8fBBd4",
  "https://youtu.be/axlWgDO1SRg",
  "https://youtube.com/shorts/BOudlammDk8",
  "https://youtube.com/shorts/0ZXKwg-4q2k",
  "https://youtu.be/c1Z8n4wPGqc",
  "https://youtube.com/shorts/TBRF1vr3U7E",
  "https://youtube.com/shorts/zz94C-BDVlw",
  "https://youtu.be/lZRiRHEqDUo",
  "https://youtube.com/shorts/MJ2mMk_Umko",
  "https://youtube.com/shorts/rHviRJUtkc0",
  "https://youtu.be/r6VHtXGIreU",
  "https://youtube.com/shorts/BGMdTpQatjY",
  "https://youtube.com/shorts/B0UR9v1uV_U",
  "https://youtu.be/1MPFLIuhh-k",
  "https://youtube.com/shorts/Ohq98F0s4V4",
  "https://youtube.com/shorts/xqUtDNdwEs8",
  "https://youtu.be/uDnVDePu5rc",
  "https://youtube.com/shorts/fyy5AeZ4b3E",
  "https://youtube.com/shorts/RHhy8WSllP8",
  "https://youtu.be/gsfsepvkMEs",
  "https://youtube.com/shorts/tkwwviuwFzw",
  "https://youtube.com/shorts/Ts0I_q0qz_U",
  "https://youtu.be/ja4k96EI7EE",
  "https://youtube.com/shorts/GTGphi_tZgc",
  "https://youtube.com/shorts/KYU8VvsY2EQ",
  "https://youtu.be/quw0zvNZfNU",
  "https://youtube.com/shorts/OMWNzV__jtU",
  "https://youtube.com/shorts/D61b_6a5B-Q",
  "https://youtu.be/fCRrRHq2uPY",
  "https://youtube.com/shorts/r6JSmNLi-T0",
  "https://youtube.com/shorts/BRorJM9a_eU",
  "https://youtu.be/Yz1FUhGWARs",
  "https://youtube.com/shorts/pjixpNrX6WA",
  "https://youtube.com/shorts/St9MyE3CjlA",
  "https://youtu.be/vQvOzr35QtY",
  "https://youtube.com/shorts/JWWcrt2xbDA",
  "https://youtube.com/shorts/CR4WYJaWdio",
  "https://youtu.be/8zsBqiskbzc",
  "https://youtube.com/shorts/Te7nHcvAiKI",
  "https://youtube.com/shorts/Kj_YO5mxtwE",
  "https://youtu.be/SttgzonlG9Y",
  "https://youtube.com/shorts/RHnNopYREos",
  "https://youtube.com/shorts/76kBqnk-oXA",
  "https://youtu.be/9EzFdLS_lPY",
  "https://youtube.com/shorts/GNq_D-fVSb8",
  "https://youtube.com/shorts/jCawvCmiixk",
  "https://youtu.be/dplI7om0rG8",
  "https://youtube.com/shorts/PtmF5kU7_v0",
  "https://youtube.com/shorts/xbaPYByDivY",
  // Faya Breach Shorts, added once each is confirmed public.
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
    ...stories.flatMap((story) => [story, ...story.shorts]),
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
