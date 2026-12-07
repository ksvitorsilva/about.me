// Vite+ toolchain config for `vp check` (Oxfmt + Oxlint).
// Astro builds through astro.config.mjs; it does not read this file.
import { defineConfig } from "vite-plus";

export default defineConfig({
  fmt: {
    astro: true,
    sortTailwindcss: { stylesheet: "./src/styles/global.css" },
    ignorePatterns: ["dist/**", ".astro/**"],
  },
  lint: {
    ignorePatterns: ["dist/**", ".astro/**"],
  },
});
