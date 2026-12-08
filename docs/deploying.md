# Deploying

Each implementation deploys to Cloudflare Workers as its own static site, named `about-me-<folder>`. Its `wrangler.jsonc` serves the build output, and pushing to `main` deploys it through Workers Builds (Cloudflare's Git integration).

## Astro (`about-me`)

`astro/wrangler.jsonc` serves `astro/dist/`. Unknown URLs get Astro's `404.html` with a 404 status.

The Worker in Cloudflare is named `about-me` (<https://about-me.ksvitorsilva.workers.dev>), not `about-me-astro` as `wrangler.jsonc` says: it was created before the naming rule. Workers Builds deploys to the connected Worker whatever the config says, so Git deploys work. A deploy by hand must pass `--name about-me`, or Wrangler creates a new `about-me-astro` Worker.

The build also reads each shelf cover's size from `cf.geekdo-images.com`. If BoardGameGeek can't be reached, the build still passes: it warns "Could not read the cover size" and shows those covers square.

Workers Builds settings (Worker → Settings → Build):

| Setting           | Value                                                    |
| ----------------- | -------------------------------------------------------- |
| Root directory    | `/` (the repo root, so the pnpm workspace installs)      |
| Build command     | `pnpm --filter about-me-astro build`                     |
| Deploy command    | `pnpm dlx wrangler deploy --config astro/wrangler.jsonc` |
| Build watch paths | `astro/*`, `i18n/*`, `board-games/*`, `themes/*`, `package.json`, `pnpm-lock.yaml`, `pnpm-workspace.yaml`, `.node-version` |

Pushes to other branches (such as a PR) build a Preview with its own URL. Those use the "Previews Base" tab of the same settings:

| Setting        | Value                                                                              |
| -------------- | ---------------------------------------------------------------------------------- |
| Build command  | `pnpm --filter about-me-astro build`                                               |
| Deploy command | `pnpm dlx wrangler preview --config astro/wrangler.jsonc --worker-name about-me`   |

`wrangler preview` needs the `previews` block in `wrangler.jsonc`; it can stay empty.

- Both commands go through pnpm: the repo pins it in `packageManager`.
- `.node-version` pins Node 24, because Vite+ needs Node 22.18 or newer.
- The watch paths skip the build when only another implementation changes.

To deploy by hand from the repo root, after `wrangler login`:

```sh
pnpm --filter about-me-astro build
pnpm dlx wrangler deploy --config astro/wrangler.jsonc --name about-me
```

Run both from the repo root: `--config` is relative to the current folder.

Add `--dry-run` to the deploy to check the config without publishing.

## When a push doesn't deploy

- Only pushes to `main` deploy, and only when they touch a build watch path. A docs-only change is skipped on purpose.
- If Worker → Settings → Build says "This project is disconnected from your Git account", Cloudflare no longer receives pushes. On GitHub, open Settings → Applications → Installed GitHub Apps → Cloudflare Workers and Pages → Configure, and give it access to this repo (or reinstall it through "Manage" in the Cloudflare dashboard). Reconnecting doesn't build the last commit: push again or deploy by hand.
- A failed build doesn't show in the deployments list; check the Worker's builds. `pnpm dlx wrangler deployments list --name about-me` lists what actually went live.

## Adding an implementation

1. Add `<folder>/wrangler.jsonc` with `"name": "about-me-<folder>"` and `assets.directory` pointing at its build output. Use `"not_found_handling": "404-page"` for a static site with a `404.html`, or `"single-page-application"` for a client-routed app.
2. Create a Worker in Cloudflare connected to this repo, with the settings above for that folder.
