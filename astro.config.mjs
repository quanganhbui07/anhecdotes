import { defineConfig } from "astro/config";
import { fileURLToPath } from "node:url";
import { optimize } from "./scripts/images.mjs";

export default defineConfig({
  output: "static",
  build: { format: "file" },
  integrations: [
    {
      name: "portfolio-prints",
      hooks: { "astro:build:done": ({ dir }) => optimize(fileURLToPath(dir)) },
    },
  ],
});
