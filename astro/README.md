# about.me: Astro

The [spec](../docs/spec.md) built with Astro 7, Tailwind 4 and typed.js, on the Vite+ toolchain.

## Commands

Run from this folder, after `pnpm install` at the repo root:

| Command        | Action                                                          |
| -------------- | --------------------------------------------------------------- |
| `pnpm dev`     | Dev server at http://localhost:4321                             |
| `pnpm build`   | Type-check (`astro check`) and build the static site to `dist/` |
| `pnpm preview` | Serve the built `dist/`                                         |
| `pnpm check`   | Format, lint and type check (`vp check`), without changes       |
| `pnpm fix`     | Same, fixing what it can (`vp check --fix`)                     |

Vite+ needs Node 22.18, 24.11 or 26 and newer.

## How it maps the spec

| Concern      | Where                                                                                                                                                       |
| ------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Pages        | `src/pages/[...lang]/index.astro` and `shelf.astro` generate one page per locale (`localeStaticPaths`); `src/pages/404.astro`                               |
| i18n         | Astro's i18n routing in `astro.config.mjs`; `src/i18n.ts` loads the messages, typed so a missing key fails `astro check`                                    |
| Themes       | `src/theme.ts` turns `themes.json` into CSS variables; `Head.astro` applies the saved theme before paint; `Footer.astro` has the controls                   |
| Colors       | Tailwind tokens `bg`, `fg`, `accent`, `glow`, `selection`, mapped to the theme variables in `src/styles/global.css`                                         |
| Easter eggs  | The `<script>` in `src/pages/[...lang]/index.astro`                                                                                                         |
| Shelf mosaic | The inline `<script>` in `src/pages/[...lang]/shelf.astro`: justified rows before paint, then the living mosaic; cover sizes come from `src/board-games.ts` |

## Tooling

- `vite.config.ts` configures `vp check` only: Oxfmt (with `.astro` support and Tailwind class sorting) and Oxlint. Astro builds through `astro.config.mjs` and doesn't read it.
- The root `package.json` overrides `vite` with Vite+'s build of it (`@voidzero-dev/vite-plus-core`).
- VS Code: install the recommended extensions; the Vite+ extension formats and fixes on save.

## Deploying

`wrangler.jsonc` deploys `dist/` to the `about-me-astro` Cloudflare Worker. See [Deploying](../docs/deploying.md).
