# D&D 5e 5.2–5.3 Schema Audit

## Result

**Pass for the declared Foundry v13 system line.**

## Item source review

| Item type | Reviewed fields |
|---|---|
| `subclass` | description, source, identifier, classIdentifier, advancement, spellcasting |
| `feat` | description, source, identifier, type, prerequisites, requirements, uses, activities, effects |
| Active Effect | name, image, transfer, disabled, changes, flags, duration |

Subclass advancements use `ItemGrant` records with deterministic 16-character IDs and imported Item UUID references.

## Hook review

- `dnd5e.preUseActivity` returns `false` to prevent Arcane Void-prohibited activity use.
- `dnd5e.restCompleted` restores module resources only for completed long rests.
- `updateItem` debounces actor feature synchronisation after managed class/subclass changes.

## Compatibility boundary

The manifest caps D&D 5e at 5.3.99. A future system line requires a dedicated migration and live verification rather than assuming schema compatibility.

## References

- https://github.com/foundryvtt/dnd5e/wiki/Hooks
- https://github.com/foundryvtt/dnd5e/tree/5.3.x/packs/_source/classes24/fighter
