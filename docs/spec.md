# Spec

What every implementation must build. All copy comes from [`i18n/`](../i18n/), all games from [`board-games/`](../board-games/) and all colors from [`themes/`](../themes/) and all seasonal decorations and their drawings from [`seasons/`](../seasons/), so every implementation shows the same thing.

## Home page (`/`)

| Feature               | Description                                                                               |
| --------------------- | ----------------------------------------------------------------------------------------- |
| **Header**            | "Hello, I'm Vitor Silva" greeting with a 👋 emoji                                         |
| **Animated text**     | Cycles through the roles in `home.roles`, using the framework's idiomatic animation approach |
| **GitHub link**       | Icon link to the GitHub profile, with an accessible name                                  |
| **Shelf easter egg**  | No visible link to the shelf (see [Easter eggs](#easter-eggs))                            |
| **Responsive layout** | Mobile-first, at least one `md:` breakpoint for font sizing; content never jumps while the text animates |

## Shelf page (`/shelf`)

| Feature         | Description                                                                         |
| --------------- | ----------------------------------------------------------------------------------- |
| **Games**       | Every game in `board-games.json`, in a random order on each visit: cover image and title |
| **Count**       | Number of games in a floating badge, top left                                       |
| **Grid**        | Full screen, edge to edge: 1 column on mobile; from `md:`, justified rows (see [Living mosaic](#living-mosaic)). Every cover keeps its real shape, never cropped |
| **Home button** | Floating home icon, top right, back to the home page in the same locale             |

## 404 page

Shows "404" and a link home. Hosts serve one static 404 page for every unknown URL, so it uses the default locale.

## On every page

| Feature    | Description                                                                                       |
| ---------- | ------------------------------------------------------------------------------------------------- |
| **Footer** | Copyright notice with the current year (kept current on the client), language switcher, theme controls |
| **i18n**   | Default locale at `/`, every other locale under `/<locale>/`; `<html lang>` matches the page      |
| **Themes** | Every theme in `themes.json`, each with `system`/`light`/`dark` modes                             |
| **Seasons** | Decorations for the current season from `seasons.json` (see [Seasons](#seasons))                 |

## Behavior details

### Easter eggs

Either one opens the shelf in the current locale:

- **Wave back:** 5 clicks or taps on the 👋, each within 800 ms of the previous one. Each click tilts the emoji, and the clicks must not select text.
- **Konami code:** ↑ ↑ ↓ ↓ ← → ← → B A. Extra ↑ at the start still count. Keys typed in a form control (such as the theme select) or with Ctrl, Alt or Cmd held don't count.

### Living mosaic

- Each visit shuffles the covers and splits them into justified rows: every row fills the full width and its covers share one height, so there are no gaps, last row included. Each row draws a random width between 3.5 and 6.5 square covers, so row heights vary. The layout is in place before the first paint.
- Each cover keeps its own aspect ratio, read from the image at build time.
- From `md:`, every 3 s two or three neighboring rows shuffle their covers and split into rows again, animated (View Transitions where supported).
- Paused while the tab is hidden or below `md:`; off with `prefers-reduced-motion: reduce`.
- Without JavaScript, the covers sit in a plain 5-column grid, in file order.

### Language switcher

- Lists every locale in `locales.json` and marks the current one.
- Keeps you on the same page: on `/pt/shelf`, "EN" leads to `/shelf`. On the 404 page it leads to the locale's home.

### Themes

- The theme select lists every theme; three buttons pick the mode, and the active one is marked.
- The choice is saved in `localStorage` under `theme` and `mode`, and applied before the first paint, so a saved theme never flashes the default one.
- In `system` mode the page follows the OS and switches live when the OS does.
- A choice made in another tab, or before the browser restores a page from its back/forward cache, is picked up.
- First visit: `defaultTheme` and `defaultMode` from `themes.json`.

### Seasons

- The season comes from the visitor's local date on the client, never the build date: the first entry in `seasons.json` whose `from`–`to` range holds today wins.
- Particles drift across the whole page, as described by the season's `particles`.
- On the home page, the season's `effects` (see [`seasons/`](../seasons/)) decorate the greeting text (the 👋 stays as it is) or the space around it. They never move the text: the greeting lays out the same with or without them, and stays selectable.
- Decorative only: hidden from assistive tech, never catches clicks, and stays under the shelf's floating badge and home button.
- `?season=<id>` previews a season; `?season=none` (or any unknown id) shows none.
- With `prefers-reduced-motion: reduce`, no particles; the greeting effects stay, still (lights stay on, the vine is already grown).
- Effects laid out along the text (lights, vine, swallows) are laid out again whenever the greeting reflows, such as when a resize wraps it onto more lines.
- Without JavaScript, no decorations.

### Accessibility

- Icon-only links and buttons have an accessible name.
- Shelf covers use an empty `alt`, because the visible caption already names the game.
