import config from "@about-me/seasons/seasons.json";

export type Season = (typeof config.seasons)[number] & {
  effects?: Effect[];
};

/** Decorations for the home page greeting; seasons/README.md describes each one. */
export type Effect =
  | "snow"
  | "fireside"
  | "lights"
  | "spooky"
  | "bats"
  | "witch"
  | "spring"
  | "vine"
  | "swallows"
  | "beach"
  | "palms"
  | "umbrella"
  | "floatie"
  | "autumn"
  | "trees";
export type Particles = Season["particles"];

export const seasons = config.seasons as Season[];

/** `MM-DD` for a date in the visitor's time zone, so it compares as a string. */
function monthDay(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

function contains({ from, to }: Season, day: string): boolean {
  return from <= to ? from <= day && day <= to : day >= from || day <= to;
}

/** The first season in seasons.json whose range holds the date, if any. */
export function seasonFor(date: Date): Season | undefined {
  const day = monthDay(date);
  return seasons.find((season) => contains(season, day));
}

/**
 * The season to show: `?season=<id>` previews one (`?season=none` shows nothing),
 * otherwise today's.
 */
export function activeSeason(url: URL, today: Date): Season | undefined {
  const preview = url.searchParams.get("season");
  if (preview !== null) return seasons.find((season) => season.id === preview);
  return seasonFor(today);
}

/** Picks one glyph, each as likely as its weight. */
export function pickGlyph(glyphs: Particles["glyphs"], random = Math.random): string {
  const total = glyphs.reduce((sum, { weight }) => sum + weight, 0);
  let roll = random() * total;
  for (const { glyph, weight } of glyphs) {
    roll -= weight;
    if (roll < 0) return glyph;
  }
  return glyphs[glyphs.length - 1].glyph;
}
