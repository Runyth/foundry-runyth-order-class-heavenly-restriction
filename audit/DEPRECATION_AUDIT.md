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

## Result

The version 1.0.0 runtime passes the static deprecation and private-API audit.
