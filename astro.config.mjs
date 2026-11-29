import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://patricnilackshan.github.io",
  trailingSlash: "ignore",
  build: { inlineStylesheets: "auto" },
});
