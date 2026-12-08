import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import i18n from "@about-me/i18n/locales.json";

// https://astro.build/config
export default defineConfig({
  i18n: {
    locales: Object.keys(i18n.locales),
    defaultLocale: i18n.defaultLocale,
    routing: { prefixDefaultLocale: false },
  },
  // The shelf reads each cover's size from BoardGameGeek at build time.
  image: {
    domains: ["cf.geekdo-images.com"],
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
