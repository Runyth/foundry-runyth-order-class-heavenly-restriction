# Localisation

## Strategy

The module uses Foundry's native language-file mechanism declared in `module.json`. English is the built-in default interface and content language.

No language selector appears in the dashboard. Language selection remains part of Foundry's global configuration.

## Adding a language

1. Copy `lang/en.json` to a BCP 47 language file such as `lang/de.json`.
2. Preserve the complete key hierarchy.
3. Translate string values only.
4. Add the language entry to `module.json`:

```json
{
  "lang": "de",
  "name": "Deutsch",
  "path": "lang/de.json"
}
```

5. Run `npm run check`.
6. Verify the dashboard, settings, confirmations, errors, notifications, and chat cards in Foundry.

## Content language

Version 1.0.0 preserves the supplied subclass text in English. A future content translation should be delivered as a deliberate language-aware content migration so existing world Items are not silently overwritten with an unintended language.
