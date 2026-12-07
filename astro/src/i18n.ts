import config from "@about-me/i18n/locales.json";
import en from "@about-me/i18n/messages/en.json";
import pt from "@about-me/i18n/messages/pt.json";

export type Messages = typeof en;
export type Locale = keyof typeof config.locales;

// Typed against `Locale` and `Messages`: a locale added to locales.json, or a
// key missing from a translation, fails `astro check`.
const messages: Record<Locale, Messages> = { en, pt };

export const locales = config.locales;
export const defaultLocale = config.defaultLocale as Locale;

export function isLocale(value: string | undefined): value is Locale {
  return value !== undefined && Object.hasOwn(messages, value);
}

export function getMessages(locale: string | undefined): Messages {
  return messages[isLocale(locale) ? locale : defaultLocale];
}

/** Replaces ICU-style `{name}` placeholders. Unknown placeholders are left as is. */
export function format(message: string, values: Record<string, string | number>): string {
  return message.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  );
}

/** `getStaticPaths` result for a page under `src/pages/[...lang]/`: the default locale at the root, every other locale under `/<locale>/`. */
export function localeStaticPaths() {
  return Object.keys(locales).map((locale) => ({
    params: { lang: locale === defaultLocale ? undefined : locale },
  }));
}
