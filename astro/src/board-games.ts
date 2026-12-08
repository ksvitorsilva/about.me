import { inferRemoteSize } from "astro:assets";
import boardGames from "@about-me/board-games/board-games.json";

export interface BoardGame {
  title: string;
  img: string;
  width: number;
  height: number;
}

// Each cover's real size, read from the image itself at build time (only its
// first bytes are fetched), so the shelf can show every cover uncropped without
// anyone keeping sizes in board-games.json. Top-level await: once per build,
// shared by every locale's page. A cover that can't be read counts as square.
export const games: BoardGame[] = await Promise.all(
  boardGames.map(async ({ title, img }) => {
    try {
      const { width, height } = await inferRemoteSize(img);

      return { title, img, width, height };
    } catch (error) {
      console.warn(`Could not read the cover size of ${title}; showing it square.`, error);

      return { title, img, width: 1, height: 1 };
    }
  }),
);
