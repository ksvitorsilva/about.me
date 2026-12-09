# about.me

A monorepo for comparing frontend frameworks. Each implementation builds the **same profile page** with a different framework, which makes it easy to compare approaches, ergonomics and bundle output.

## Implementations

| Framework | Folder           | Stack                                   | Status  |
| --------- | ---------------- | --------------------------------------- | ------- |
| Astro     | [astro/](astro/) | Astro 7 + Tailwind 4 + typed.js + Vite+ | ✅ Done |

## Quick start

```sh
pnpm install
pnpm --filter about-me-astro dev
```

Each implementation's own README lists its commands.

## Repo layout

| Folder                         | What it holds                                                                |
| ------------------------------ | ---------------------------------------------------------------------------- |
| `astro/`, …                    | One self-contained project per framework                                     |
| [`i18n/`](i18n/)               | Shared translations: the locale list and one message file per locale         |
| [`board-games/`](board-games/) | Shared board-game shelf data                                                 |
| [`themes/`](themes/)           | Shared color themes (Night Owl, GitHub, Catppuccin, Dracula), light and dark |
| [`seasons/`](seasons/)         | Shared seasonal decorations: which effects each season uses, and the drawings |
| [`docs/`](docs/)               | The spec and the how-tos below                                               |

Implementations share no code, on purpose: each one should feel idiomatic to its framework. The shared packages hold data only (JSON, plus SVG drawings in `seasons/assets/`), and each implementation loads them its own way.

## Docs

- [Spec](docs/spec.md): what every implementation must build.
- [Adding an implementation](docs/adding-an-implementation.md): steps for a new framework.
- [Deploying](docs/deploying.md): Cloudflare Workers setup.
