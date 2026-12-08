# @about-me/board-games

The board-game shelf shown on every implementation's shelf page. It holds data only, no code.

`board-games.json` is a list of games, in display order:

| Field   | Type   | Description                                              |
| ------- | ------ | -------------------------------------------------------- |
| `title` | string | Game name, used as the caption and the image's alt text. |
| `img`   | string | Cover image URL (BoardGameGeek CDN).                     |

Covers are not cropped to a fixed shape: implementations read each image's size (the Astro one at build time) and lay the shelf out from that, so adding a game needs only `title` and `img`.
