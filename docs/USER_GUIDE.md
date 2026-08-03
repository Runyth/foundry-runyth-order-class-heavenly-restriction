# User Guide

## Actor prerequisites

A selectable actor must be a D&D 5e character that the current user can control. Installing Heavenly Restriction additionally requires at least three Fighter levels. The module reads the D&D 5e class Item's public `identifier` and level data, then uses compatibility fallbacks only for older or custom class Items.

The dashboard shows the real class composition and total character level. A multiclass character may therefore appear as, for example, `Fighter 7 / Rogue 3 · Character Level 10` while Heavenly Restriction progression still uses the seven Fighter levels.

## First use

1. Ask a Game Master to open the dashboard and select **Import or Update Content**.
2. Select the character in **Actor Installation**.
3. Choose Strength or Dexterity for Arcane Interference.
4. Select **Install or Update**.
5. Use the dashboard's feature controls when their triggering conditions occur.
6. Select **Getting Started** at the dashboard bottom whenever the guided explanation is needed.

## Actor selectors

The default selector remains a simple searchable drop-down containing all controllable character actors.

A Game Master may enable **Use Hierarchical Actor Picker** in global Module Settings. That alternative presents a scrollable folder tree and can be limited by:

- A case-insensitive regular expression matched against actor names.
- One Actor folder.
- Inclusion or exclusion of that folder's subfolders.

These filters affect only which characters can be selected in this module's dashboard. They do not move, modify, or delete Actors.

## Feature progression

| Fighter level | Feature | Module assistance |
|---:|---|---|
| 3 | Arcane Void | Blocks spell, Spell Scroll, and explicit Spellcaster-gated activity use |
| 3 | Superhuman Physique | Adds walking speed and skill advantage effects; preserves jump rules in text |
| 3 | Arcane Interference | Tracks proficiency-based uses and posts the calculated save DC |
| 7 | Arcane Rejection | Preserves resistance and movement trigger in feature text |
| 10 | Perfect Parry | Tracks uses and rolls the reduction formula |
| 15 | Heavenly Awareness | Applies blindsight and Perception advantage; preserves contextual senses rules in text |
| 18 | Absolute Restriction | Applies timed movement doubling and posts all remaining clauses to chat |

## Arcane Interference ability

The selected ability changes only the ability modifier in the save DC:

`8 + Proficiency Bonus + selected ability modifier`

- **Strength** uses the actor's Strength modifier. Choose it for a Strength-focused character or whenever that modifier is higher.
- **Dexterity** uses the actor's Dexterity modifier. Choose it for a Dexterity-focused character or whenever that modifier is higher.

The actor's proficiency bonus is identical for both choices. Choosing Dexterity does not make the save a Dexterity save: the caster still makes the Constitution saving throw required by the subclass. A Game Master can change the selection later by choosing the other ability and selecting **Install or Update** again.

The player or Game Master still confirms visibility, 30-foot range, spell level, reaction availability, and the caster's Constitution saving throw.

## Perfect Parry

The dashboard rolls:

`1d10 + Proficiency Bonus + Strength modifier`

Apply the result to the triggering melee weapon attack. When the result reduces damage to zero, the immediate melee weapon attack remains a contextual combat decision.

## Absolute Restriction

The dashboard creates a one-minute Active Effect that doubles configured movement modes. The chat card lists the additional reaction, Difficult Terrain, vertical and liquid movement, Opportunity Attack, and Action Surge clauses so they remain visible without unsafe approximation.

## Long rests

A completed D&D 5e long rest restores Arcane Interference, Perfect Parry, and Absolute Restriction resources according to the actor's current Fighter level and proficiency bonus.
