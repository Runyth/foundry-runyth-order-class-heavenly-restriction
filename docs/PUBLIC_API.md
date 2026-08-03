# Public API

After the `ready` hook, the module exposes an immutable API at:

```javascript
game.modules.get("runyth-order-class-heavenly-restriction").api
```

## Members

| Member | Purpose |
|---|---|
| `version` | Module version |
| `content` | Canonical immutable content package |
| `openDashboard()` | Opens the GM-only dashboard |
| `importWorldContent(content?)` | Validates and idempotently imports content; GM only |
| `deleteWorldContent()` | Deletes managed world Items; GM only |
| `createWorldExport()` | Creates an export envelope; GM only |
| `importExportEnvelope(envelope)` | Validates and imports an export; GM only |
| `installOnActor(actor, ability)` | Installs the subclass on a controlled actor |
| `syncActorFeatures(actor)` | Reconciles managed feature Items and resources |
| `uninstallFromActor(actor)` | Removes managed Items, effects, and flags |
| `resetActorResources(actor)` | Restores level-appropriate resources |
| `useArcaneInterference(actor)` | Consumes a use and posts the current DC |
| `usePerfectParry(actor)` | Consumes a use and rolls the reduction formula |
| `activateAbsoluteRestriction(actor)` | Consumes the use and creates the timed effect |

## Ready hook

The module emits:

```text
runyth-order-class-heavenly-restriction.ready
```

The second argument is the exposed API object.

## Stability

The API is versioned with the module. Consumers should feature-detect members and avoid reading internal module flags except the documented `flags.runyth-order.source` provenance contract.
