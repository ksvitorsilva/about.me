# Spec

What every implementation must build. All copy comes from [`i18n/`](../i18n/), all games from [`board-games/`](../board-games/) and all colors from [`themes/`](../themes/), so every implementation shows the same thing.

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
| **Games**       | Every game in `board-games.json`, in order: cover image and title                   |
| **Count**       | Number of games in a floating badge, top left                                       |
| **Grid**        | Full screen, edge to edge: 1 square column on mobile; 5 square columns from `md:`, tiles spanning their `cols`/`rows` |
| **Home button** | Floating home icon, top right, back to the home page in the same locale             |

## 404 page

Shows "404" and a link home. Hosts serve one static 404 page for every unknown URL, so it uses the default locale.

## On every page

| Feature    | Description                                                                                       |
| ---------- | ------------------------------------------------------------------------------------------------- |
| **Footer** | Copyright notice with the current year (kept current on the client), language switcher, theme controls |
| **i18n**   | Default locale at `/`, every other locale under `/<locale>/`; `<html lang>` matches the page      |
| **Themes** | Every theme in `themes.json`, each with `system`/`light`/`dark` modes                             |

## Behavior details

### Easter eggs

Either one opens the shelf in the current locale:

- **Wave back:** 5 clicks or taps on the 👋, each within 800 ms of the previous one. Each click tilts the emoji, and the clicks must not select text.
- **Konami code:** ↑ ↑ ↓ ↓ ← → ← → B A. Extra ↑ at the start still count. Keys typed in a form control (such as the theme select) or with Ctrl, Alt or Cmd held don't count.

### Language switcher

- Lists every locale in `locales.json` and marks the current one.
- Keeps you on the same page: on `/pt/shelf`, "EN" leads to `/shelf`. On the 404 page it leads to the locale's home.

### Themes

- The theme select lists every theme; three buttons pick the mode, and the active one is marked.
- The choice is saved in `localStorage` under `theme` and `mode`, and applied before the first paint, so a saved theme never flashes the default one.
- In `system` mode the page follows the OS and switches live when the OS does.
- A choice made in another tab, or before the browser restores a page from its back/forward cache, is picked up.
- First visit: `defaultTheme` and `defaultMode` from `themes.json`.

### Accessibility

- Icon-only links and buttons have an accessible name.
- Shelf covers use an empty `alt`, because the visible caption already names the game.
