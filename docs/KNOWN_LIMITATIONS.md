# Known Limitations

## Context-sensitive automation

The following rules are retained exactly in Item descriptions or chat guidance but are not automatically adjudicated:

- Visibility and range for Arcane Interference.
- Constitution saving throw resolution and spell-slot expenditure.
- Spell-damage provenance for Arcane Rejection.
- Movement after a successful saving throw against a spell.
- Perfect Parry's zero-damage counterattack trigger.
- Invisible-creature, illusion, consciousness, and surprise context.
- Additional reactions, Difficult Terrain, surface/liquid endpoint validation, Opportunity Attack qualification, and Action Surge timing during Absolute Restriction.

Automating these without reliable system context would create broader or incorrect effects.

## Arcane Void structured prerequisite detection

The module blocks activities when the Item or activity source identifies a Spellcaster prerequisite in the supported requirement fields. Foundry cannot reliably infer every passive benefit or free-form description that a third-party module may introduce. GMs should audit unusually structured homebrew or automation-module items.

## Live runtime verification

The automated build environment did not contain a licensed Foundry VTT browser runtime. Compatibility is therefore established through official v13 API contracts, the D&D 5e 5.3.x source schema, mocked document integration tests, static audits, and a supplied manual smoke-test procedure rather than a claimed in-container live test.
