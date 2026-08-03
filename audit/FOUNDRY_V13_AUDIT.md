# Foundry VTT v13 API Audit

## Result

Pass for the module runtime.

## Public surfaces used

- `foundry.applications.api.ApplicationV2` and `HandlebarsApplicationMixin`;
- `foundry.applications.api.DialogV2`;
- `foundry.applications.handlebars.renderTemplate`;
- `foundry.documents.Item.createDocuments` and `Item.updateDocuments` for batched world content;
- public Actor embedded-document methods;
- `foundry.documents.ChatMessage` and `foundry.dice.Roll`;
- public hooks, settings, collections, flags, ownership, and document properties.

## Performance-specific review

- The closed hierarchical picker has no eagerly rendered Actor rows.
- Folder and Actor hierarchy work uses indexed maps rather than private directory tree internals.
- DOM assembly uses browser-standard fragments and abortable cooperative chunks.
- Dashboard instance reuse calls public ApplicationV2 `rendered` and `bringToFront` members.
- Cache invalidation is driven by public Foundry hooks and module operations.

## Rejected patterns

The static audit rejects V1 application classes, legacy dialogs, deprecated merge/duplicate helpers, boolean rendering, retired module identities, private members, direct `innerHTML` assignment, dynamic code evaluation, and unfinished markers.

No compatibility warning in the supplied runtime log names this module for deprecated Foundry API use. The module-specific logged failure was a provider descriptor validation error, addressed separately in version 1.0.2.
