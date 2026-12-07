# @about-me/themes

The color themes every implementation offers. It holds data only, no code.

`themes.json` has:

- `themes`: each theme has a display `name` and a `light` and a `dark` variant. Each variant has its own `name`, the `source` its colors come from, and five `colors`.
- `modes`: `system` follows the OS preference (`prefers-color-scheme`); `light` and `dark` force a variant.
- `defaultTheme` and `defaultMode`: what a first visit gets.

## Colors

| Token        | Used for                                                       |
| ------------ | -------------------------------------------------------------- |
| `background` | Page background                                                |
| `foreground` | Text. Secondary text and icons use it at reduced opacity.     |
| `accent`     | Hover and active states of links and controls                  |
| `glow`       | The soft shadow under the home page heading                    |
| `selection`  | Text selection, and placeholders while images load             |

Background, foreground and selection come straight from each variant's terminal palette on [terminalcolors.com](https://terminalcolors.com/). Accent and glow are picked from the same palette's ANSI colors. Dracula has no light variant there, so its light variant is Alucard, from the official [Dracula spec](https://draculatheme.com/spec).

## Adding a theme

Add an entry under `themes` with both variants and all five colors. Every implementation should pick it up without code changes.
