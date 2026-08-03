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

## Dashboard UX

1. Open the dashboard from Module Settings.
2. Resize and move it.
3. Close and reopen it; confirm geometry is restored.
4. Move it partly beyond a secondary monitor, close Foundry, remove the monitor, and reopen; confirm geometry is clamped on-screen.
5. Use the reset control.
6. Filter a long actor list and confirm selection remains usable.
7. Confirm feature actions disable according to actor installation and level.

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
4. Raise and lower Fighter level, synchronise, and inspect feature additions/removals.
5. Delete a managed feature manually and confirm the feature action rejects until synchronised.
6. Remove from actor and confirm managed Items, effects, resources, and flags are removed.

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
