# @about-me/board-games

The board-game shelf shown on every implementation's shelf page. It holds data only, no code.

`board-games.json` is a list of games, in display order:

| Field   | Type   | Description                                              |
| ------- | ------ | -------------------------------------------------------- |
| `title` | string | Game name, used as the caption and the image's alt text. |
| `img`   | string | Cover image URL (BoardGameGeek CDN).                     |
| `cols`  | number | Optional. Grid columns the tile spans. Defaults to 1.    |
| `rows`  | number | Optional. Grid rows the tile spans. Defaults to 1.       |

`cols` and `rows` only apply on wide screens, where the grid has 5 columns. On narrow screens every tile is one square column.
