# Deprecation and Private-API Audit

## Automated gate

`tools/audit.mjs` scans every runtime `.mjs` file and fails on:

- ApplicationV1 classes and dialogs.
- Deprecated object utility calls.
- Boolean render invocation.
- Retired Runyth Rules Core naming.
- Dynamic evaluation.
- unfinished `TODO` or `FIXME` markers.
- direct `innerHTML` assignment.
- private underscore-prefixed API access outside the approved ApplicationV2 lifecycle overrides.

## Approved protected overrides

- `_prepareContext`
- `_onFirstRender`
- `_onRender`

These are framework extension points used only within the ApplicationV2 subclass.

## Patch review

Version 1.0.1 adds only public ApplicationV2, DialogV2, Handlebars template, settings, Actor-folder, and D&D 5e Item data surfaces. The actor resolver uses the public `item.identifier` accessor before compatibility fallbacks and introduces no private system access.

## Result

The version 1.0.1 runtime passes the static deprecation and private-API audit.
