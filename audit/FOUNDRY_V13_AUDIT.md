# Foundry VTT v13 Compatibility Audit

## Result

**Pass with documented live-runtime verification boundary.**

## Reviewed surfaces

| Surface | Implementation | Status |
|---|---|---|
| Application framework | `ApplicationV2` with `HandlebarsApplicationMixin` | Pass |
| Dialogs | `foundry.applications.api.DialogV2.confirm` | Pass |
| Documents | Namespaced Folder, Item, and ChatMessage classes | Pass |
| Dice | `foundry.dice.Roll` with `evaluate()` and `toMessage()` | Pass |
| Settings | `game.settings.register` and `registerMenu` | Pass |
| Hooks | Foundry lifecycle plus documented D&D 5e hooks | Pass |
| Embedded documents | Public actor create/delete operations | Pass |
| Flags | Public get/set/update flag paths | Pass |
| Rendering | Object render options; no legacy `render(true)` | Pass |
| Private APIs | Static audit denies unsupported underscore access | Pass |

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
- https://foundryvtt.com/article/module-development/
