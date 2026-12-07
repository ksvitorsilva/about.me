# @about-me/i18n

Shared translations for every implementation in this repo. It holds data only, no code: each framework loads these files with its own idiomatic i18n approach.

- `locales.json`: the default locale and every supported locale, mapped to its name in its own language.
- `messages/<locale>.json`: one file per locale, all with the same keys.

## Message format

- Placeholders use ICU syntax: `{name}`, `{year}`.
- Rich text uses `<strong>` tags. Render it as HTML or map it to an ICU rich-text tag.

## Adding a locale

1. Add it to `locales.json`.
2. Copy `messages/en.json` to `messages/<locale>.json` and translate every value. Keep the keys.
