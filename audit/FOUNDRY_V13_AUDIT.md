# Foundry VTT v13 Compatibility Audit

## Result

**Pass with documented live-runtime verification boundary.** The patch was reviewed against the current Foundry v13 API documentation and build 13.350 contract.

## Reviewed surfaces

| Surface | Implementation | Status |
|---|---|---|
| Application framework | `ApplicationV2` with `HandlebarsApplicationMixin` | Pass |
| Dialogs | `foundry.applications.api.DialogV2` | Pass |
| Template rendering | `foundry.applications.handlebars.renderTemplate` | Pass |
| Documents | Namespaced Folder, Item, and ChatMessage classes | Pass |
| Actor folders | Public folder collection, IDs, parent relationships, and document folder references | Pass |
| Dice | `foundry.dice.Roll` with `evaluate()` and `toMessage()` | Pass |
| Settings | `game.settings.register` and `registerMenu` | Pass |
| Hooks | Foundry lifecycle plus documented D&D 5e hooks | Pass |
| Embedded documents | Public actor create/delete operations | Pass |
| Flags | Public get/set/update flag paths | Pass |
| Rendering | Object render options; no legacy `render(true)` | Pass |
| Private APIs | Static audit denies unsupported underscore access | Pass |

## Actor-picker review

- The native select remains the default and preserves existing behavior.
- The optional hierarchical picker is rendered within ApplicationV2 and uses native search/radio controls.
- Folder and regex filters are read-only selection constraints and do not mutate Actor documents.
- Dependent settings are disabled through the rendered settings form without bypassing Foundry setting persistence.
- Deleted folder references fail closed instead of reverting to an unrestricted actor list.

## Deprecated patterns rejected

- `FormApplication`
- ApplicationV1 `Dialog`
- `Dialog.confirm`
- `mergeObject`
- `duplicate`
- `render(true)`
- retired `runyth-rules-core` identity
- dynamic evaluation
- direct `innerHTML` assignment

## References

- https://foundryvtt.com/api/v13/
- https://foundryvtt.com/api/v13/classes/foundry.applications.api.ApplicationV2.html
- https://foundryvtt.com/api/v13/classes/foundry.applications.api.DialogV2.html
- https://foundryvtt.com/article/module-development/
