# Manual Foundry Smoke-Test Protocol

Use a disposable backup copy of a D&D 5e world.

## Environment

Record:

- Foundry build number.
- D&D 5e system version.
- Runyth Order version.
- Browser and operating system.

## Installation and startup

1. Install the runtime ZIP under the exact module ID directory.
2. Enable Runyth Order and this module.
3. Reload the world.
4. Confirm no module error appears in the console.
5. Confirm all settings labels are localised.

## Dashboard UX and onboarding

1. Open the dashboard from Module Settings.
2. Select **Getting Started** and confirm the dialog explains prerequisites, import, actor installation, synchronisation, feature controls, resources, Arcane Void, and the Strength/Dexterity choice.
3. Resize and move the dashboard.
4. Close and reopen it; confirm geometry is restored.
5. Move it partly beyond a secondary monitor, close Foundry, remove the monitor, and reopen; confirm geometry is clamped on-screen.
6. Use the reset control.
7. Confirm feature actions disable according to actor installation and level.

## Actor identity regression

Create or use:

- A level-5 Fighter.
- A level-4 Rogue with no Fighter levels.
- A Fighter 7 / Rogue 3 multiclass character.
- A character using a custom Fighter class Item whose public identifier remains `fighter`.

Confirm the simple selector reports the real class summary and total level for every actor. Confirm Heavenly Restriction accepts the Fighter and multiclass Fighter, rejects the Rogue, and uses Fighter level 7 rather than total level 10 for subclass progression.

## Simple and hierarchical selectors

1. Leave **Use Hierarchical Actor Picker** disabled and confirm the original searchable drop-down remains active.
2. Enable it and confirm the dependent regex, folder, and recursion settings become enabled.
3. Create enough nested Actor folders and characters to require vertical scrolling; confirm the picker remains usable.
4. Enter a valid regex and confirm only matching character names appear.
5. Enter an invalid regex and confirm the dashboard warns without failing to render.
6. Select an Actor folder with recursion enabled and confirm nested characters appear.
7. Disable recursion and confirm only direct characters remain.
8. Put a familiar in a nested folder and confirm it is excluded when recursion is disabled.
9. Delete the configured folder and confirm no unintended Actors appear; then repair the setting.
10. Confirm non-character Actor types never appear.

## World content

1. Import content and confirm eight Items.
2. Import again and confirm no duplicates.
3. Inspect subclass advancement grants at levels 3, 7, 10, 15, and 18.
4. Export JSON.
5. Delete imported content.
6. Re-import the JSON and confirm eight Items.
7. Attempt import/export as a player and confirm rejection.

## Actor lifecycle

Test Fighters at levels 3, 7, 10, 15, and 18.

1. Install with Strength and inspect flags and Items.
2. Reinstall and confirm no duplicate managed Items.
3. Change to Dexterity and install/update; confirm the selected ability flag changes.
4. Confirm the Arcane Interference DC changes only by the difference between the Strength and Dexterity modifiers.
5. Raise and lower Fighter level, synchronise, and inspect feature additions/removals.
6. Delete a managed feature manually and confirm the feature action rejects until synchronised.
7. Remove from actor and confirm managed Items, effects, resources, and flags are removed.

## Feature workflows

1. Attempt a spell, Spell Scroll, and explicitly Spellcaster-gated activity with an installed actor; confirm Arcane Void blocks them.
2. Confirm a non-Spellcaster-gated magic item remains usable.
3. Use Arcane Interference and verify DC and remaining uses.
4. Complete a long rest and verify restoration.
5. Use Perfect Parry and verify formula and chat output.
6. Activate Absolute Restriction and verify movement values, duration, resource, and chat reminder.
7. Confirm lower-level actors cannot invoke higher-level controls through UI or API.

## Completion criteria

Record every failure with console output, screenshots, actor export, exact versions, and reproduction steps. Do not mark the live smoke test complete until all critical and high-severity failures are resolved.
