# Deploying

Each implementation deploys to Cloudflare Workers as its own static site, named `about-me-<folder>`. Its `wrangler.jsonc` serves the build output, and pushing to `main` deploys it through Workers Builds (Cloudflare's Git integration).

## Astro (`about-me-astro`)

`astro/wrangler.jsonc` serves `astro/dist/`. Unknown URLs get Astro's `404.html` with a 404 status.

Workers Builds settings (Worker → Settings → Build):

| Setting           | Value                                                    |
| ----------------- | -------------------------------------------------------- |
| Root directory    | `/` (the repo root, so the pnpm workspace installs)      |
| Build command     | `pnpm --filter about-me-astro build`                     |
| Deploy command    | `pnpm dlx wrangler deploy --config astro/wrangler.jsonc` |
| Build watch paths | `astro/*`, `i18n/*`, `board-games/*`, `themes/*`, `package.json`, `pnpm-lock.yaml`, `pnpm-workspace.yaml`, `.node-version` |

- Both commands go through pnpm: the repo pins it in `packageManager`.
- `.node-version` pins Node 24, because Vite+ needs Node 22.18 or newer.
- The watch paths skip the build when only another implementation changes.

To deploy by hand from the repo root, after `wrangler login`:

```sh
pnpm --filter about-me-astro build
pnpm dlx wrangler deploy --config astro/wrangler.jsonc
```

Add `--dry-run` to the deploy to check the config without publishing.

## Adding an implementation

1. Add `<folder>/wrangler.jsonc` with `"name": "about-me-<folder>"` and `assets.directory` pointing at its build output. Use `"not_found_handling": "404-page"` for a static site with a `404.html`, or `"single-page-application"` for a client-routed app.
2. Create a Worker in Cloudflare connected to this repo, with the settings above for that folder.
