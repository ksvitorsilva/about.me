import config from "@about-me/themes/themes.json";

export type ThemeId = keyof typeof config.themes;
export type Mode = "system" | "light" | "dark";
export type Scheme = "light" | "dark";

export const themes = config.themes;
export const themeIds = Object.keys(themes) as ThemeId[];
export const modes = config.modes as Mode[];
export const defaultTheme = config.defaultTheme as ThemeId;
export const defaultMode = config.defaultMode as Mode;

/** localStorage keys. The inline script in Head.astro reads the same keys. */
export const storageKeys = { theme: "theme", mode: "mode" } as const;

/**
 * CSS custom properties (`--theme-<token>`) for every theme variant. The variant is
 * picked by `data-theme` and `data-scheme` on <html>; until those are set, :root uses
 * the default theme and follows the OS preference.
 */
export function themeCss(): string {
  const block = (colors: Record<string, string>, scheme: Scheme) =>
    `${Object.entries(colors)
      .map(([token, value]) => `--theme-${token}: ${value};`)
      .join(" ")} color-scheme: ${scheme};`;
  const fallback = themes[defaultTheme];
  const rules = [
    `:root { ${block(fallback.light.colors, "light")} }`,
    `@media (prefers-color-scheme: dark) { :root { ${block(fallback.dark.colors, "dark")} } }`,
  ];
  for (const id of themeIds) {
    for (const scheme of ["light", "dark"] as const) {
      rules.push(
        `:root[data-theme="${id}"][data-scheme="${scheme}"] { ${block(themes[id][scheme].colors, scheme)} }`,
      );
    }
  }
  return rules.join("\n");
}

// Browser-only helpers, used by the theme controls in Footer.astro.

const darkQuery = () => window.matchMedia("(prefers-color-scheme: dark)");

function isThemeId(value: string | null): value is ThemeId {
  return value !== null && Object.hasOwn(themes, value);
}

function isMode(value: string | null): value is Mode {
  return value !== null && (modes as string[]).includes(value);
}

export function readPreference(): { theme: ThemeId; mode: Mode } {
  const root = document.documentElement;
  const theme = root.dataset.theme ?? null;
  const mode = root.dataset.mode ?? null;
  return {
    theme: isThemeId(theme) ? theme : defaultTheme,
    mode: isMode(mode) ? mode : defaultMode,
  };
}

export function applyPreference(theme: ThemeId, mode: Mode): void {
  const root = document.documentElement;
  root.dataset.theme = theme;
  root.dataset.mode = mode;
  root.dataset.scheme = mode === "system" ? (darkQuery().matches ? "dark" : "light") : mode;
}

/** The choice saved in localStorage, or the defaults. Mirrors the inline script in Head.astro. */
export function loadSavedPreference(): { theme: ThemeId; mode: Mode } {
  let theme: string | null = null;
  let mode: string | null = null;
  try {
    theme = localStorage.getItem(storageKeys.theme);
    mode = localStorage.getItem(storageKeys.mode);
  } catch {
    // Storage blocked: fall back to the defaults.
  }
  return {
    theme: isThemeId(theme) ? theme : defaultTheme,
    mode: isMode(mode) ? mode : defaultMode,
  };
}

export function savePreference(theme: ThemeId, mode: Mode): void {
  applyPreference(theme, mode);
  try {
    localStorage.setItem(storageKeys.theme, theme);
    localStorage.setItem(storageKeys.mode, mode);
  } catch {
    // Storage can be blocked (private mode, disabled cookies): the choice lasts for this page only.
  }
}

/** Re-applies the theme when the OS switches between light and dark while in "system" mode. */
export function followSystemScheme(): void {
  darkQuery().addEventListener("change", () => {
    const { theme, mode } = readPreference();
    if (mode === "system") applyPreference(theme, mode);
  });
}

export { isMode, isThemeId };
