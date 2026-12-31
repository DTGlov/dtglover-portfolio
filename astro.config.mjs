import { defineConfig } from "astro/config";
export default defineConfig({
  output: "static",
  redirects: { "/work/swellbound": "/work/tidal-fiasco/" },
});
