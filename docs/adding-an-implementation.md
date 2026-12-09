# Adding an implementation

1. Create a folder named after the framework (for example `next/`) and scaffold the project inside it.
2. Name its package `about-me-<folder>` and add the folder to `pnpm-workspace.yaml`.
3. Add the shared packages to its dependencies:

   ```json
   "@about-me/board-games": "workspace:*",
   "@about-me/i18n": "workspace:*",
   "@about-me/seasons": "workspace:*",
   "@about-me/themes": "workspace:*"
   ```

4. Build everything in the [spec](spec.md), taking all copy, games, colors and seasons from the shared packages. Use the framework's own i18n, routing and styling approach; don't share code with other implementations.
5. Replace the scaffold's README with one that lists the folder's commands and anything specific to this implementation.
6. Add a row to the **Implementations** table in the root README.
7. Add a `wrangler.jsonc` and a Cloudflare Worker for it, as in [Deploying](deploying.md).
