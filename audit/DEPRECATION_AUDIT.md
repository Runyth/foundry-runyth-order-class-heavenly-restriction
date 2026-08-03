# Deprecation Audit

## Result

Pass for all module runtime files.

Version 1.0.2 uses Foundry v13 namespaced ApplicationV2, DialogV2, Handlebars, document, dice, and chat APIs. The performance changes use browser-standard scheduling and DOM APIs and do not introduce compatibility aliases or private Foundry access.

The supplied world log contains deprecated global `FilePicker`, global `loadTemplates`, and V1 Application warnings, but the displayed stacks identify other packages. It also contains a `getSceneControlButtons` contract failure attributed to another package. Those entries are not silently assigned to Heavenly Restriction.

The module-specific log entry is Runyth Order rejecting the v1.0.1 provider descriptor because `provider.coreApi` was absent. Version 1.0.2 supplies the required object and isolates registration exceptions.

The static gate scans every runtime module and rejects known deprecated or private patterns before packaging.
