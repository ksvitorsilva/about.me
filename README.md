# about.me

A monorepo for testing frontend frameworks.
Each implementation builds the **same profile page** using a different framework, making it easy to compare approaches, ergonomics, and bundle outputs.

---

## The Profile Page Spec

Every implementation must include:

| Feature               | Description                                                                               |
| --------------------- | ----------------------------------------------------------------------------------------- |
| **Header**            | "Hello, I'm Vitor Silva" greeting with an emoji                                           |
| **Animated text**     | Cycles through roles/interests using the framework's idiomatic animation approach         |
| **Roles/interests**   | `I am a Backend Engineer`, `[ Automation, Gadget, Self-sustaining ] fanatic`, `Dog lover` |
| **GitHub link**       | Icon link to the GitHub profile                                                           |
| **Shelf easter egg**  | No visible link: 5 quick clicks/taps on the 👋, or the Konami code, open the shelf page   |
| **Footer**            | Copyright notice with the current year (dynamic)                                          |
| **Responsive layout** | Mobile-first, at least one `md:` breakpoint for font sizing                               |
| **Themes**            | Every theme in [`themes/`](themes/), each with `system`/`light`/`dark` modes; choice saved, no flash on load |
| **i18n**              | Every locale in [`i18n/`](i18n/), default at `/`, others at `/<locale>/`, with a switcher |

All copy comes from the shared [`i18n/`](i18n/) package, so every implementation shows the same text.

### Shelf page (`/shelf`)

| Feature         | Description                                                                          |
| --------------- | ------------------------------------------------------------------------------------ |
| **Games**       | Every game in [`board-games/`](board-games/), in order: cover image and title |
| **Count**       | Number of games in a floating badge, top left                                        |
| **Grid**        | Full screen, edge to edge: 1 square column on mobile; 5 square columns from `md:`, tiles spanning their `cols`/`rows` |
| **Home button** | Floating home icon, top right, back to the home page in the same locale              |

---

## Implementations

| Framework | Folder           | Stack                                   | Status  |
| --------- | ---------------- | --------------------------------------- | ------- |
| Astro     | [astro/](astro/) | Astro 7 + Tailwind 4 + typed.js + Vite+ | ✅ Done |

---

## Running an implementation

Each folder is a fully self-contained project. From the repo root with pnpm workspaces:

```sh
# Run a specific implementation
pnpm --filter about-me-astro dev

# Or go into the folder directly
cd astro && pnpm install && pnpm dev
```

There is no shared code between implementations — that's intentional. Each one should feel idiomatic to its framework.

The only shared packages hold data, never code. Each implementation loads them its own way:

- [`i18n/`](i18n/): the locale list and one JSON message file per locale.
- [`board-games/`](board-games/): the board-game shelf.
- [`themes/`](themes/): the color themes (Night Owl, GitHub, Catppuccin, Dracula), each with a light and a dark variant.

---

## Deploying

Each implementation deploys to Cloudflare Workers as its own static site. See [docs/deploying.md](docs/deploying.md) for the build settings and how to add one.

---

## Adding a new implementation

1. Create a new folder with the framework name (e.g. `remix/`)
2. Scaffold the project inside it
3. Add `"@about-me/i18n": "workspace:*"`, `"@about-me/board-games": "workspace:*"` and `"@about-me/themes": "workspace:*"` to its dependencies, and take all copy and data from them
4. Implement the spec above
5. Add a row to the **Implementations** table
6. Add the folder name to `pnpm-workspace.yaml`
7. Add a `wrangler.jsonc` and a Worker for it, as in [docs/deploying.md](docs/deploying.md)
