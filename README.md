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
| **Footer**            | Copyright notice with the current year (dynamic)                                          |
| **Responsive layout** | Mobile-first, at least one `md:` breakpoint for font sizing                               |
| **Dark mode**         | Adapts to the OS/system preference                                                        |

---

## Implementations

| Framework | Folder           | Stack                         | Status  |
| --------- | ---------------- | ----------------------------- | ------- |
| Astro     | [astro/](astro/) | Astro 4 + Tailwind + typed.js | ✅ Done |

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

---

## Adding a new implementation

1. Create a new folder with the framework name (e.g. `remix/`)
2. Scaffold the project inside it
3. Implement the spec above
4. Add a row to the **Implementations** table
5. Add the folder name to `pnpm-workspace.yaml`
