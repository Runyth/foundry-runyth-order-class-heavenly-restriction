# D&D 5e 5.2–5.3 Schema Audit

## Result

**Pass for the declared Foundry v13 system line.** The manifest contract is verified against D&D 5e 5.3.3 and remains bounded to 5.2.0–5.3.99.

## Item source review

| Item type | Reviewed fields |
|---|---|
| `subclass` | description, source, identifier, classIdentifier, advancement, spellcasting |
| `feat` | description, source, identifier, type, prerequisites, requirements, uses, activities, effects |
| Active Effect | name, image, transfer, disabled, changes, flags, duration |
| Actor class resolution | public Item `identifier`, `system.levels`, prepared total character level, compatibility fallbacks |

Subclass advancements use `ItemGrant` records with deterministic 16-character IDs and imported Item UUID references.

## Actor class and level patch

Patch 1.0.1 corrects the actor-selection regression by resolving each class Item through its public `identifier` first. It separately records:

- Every actual class and class level for display.
- Total character level for display.
- Fighter level for subclass prerequisites and progression.

This distinction prevents non-Fighters from being mislabeled and prevents multiclass total level from incorrectly unlocking Fighter subclass features.

## Hook review

- `dnd5e.preUseActivity` returns `false` to prevent Arcane Void-prohibited activity use.
- `dnd5e.restCompleted` restores module resources only for completed long rests.
- `updateItem` debounces actor feature synchronisation after managed Fighter class/subclass changes.

## Compatibility boundary

The manifest caps D&D 5e at 5.3.99. A future system line requires a dedicated migration and live verification rather than assuming schema compatibility.

## References

- https://github.com/foundryvtt/dnd5e/wiki/Hooks
- https://github.com/foundryvtt/dnd5e/tree/5.3.x/packs/_source/classes24/fighter
- https://github.com/foundryvtt/dnd5e/releases/tag/release-5.3.3
