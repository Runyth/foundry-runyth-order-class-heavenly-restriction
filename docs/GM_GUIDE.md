# GM Guide

## Dashboard access

The dashboard is registered under Foundry's global module settings and is restricted to Game Masters. Runyth Order provider integration uses the same guarded opener. The **Getting Started** button at the dashboard bottom opens an in-application installation and usage guide.

## World content

### Import or Update Content

Creates or updates:

- Seven feature Items.
- One Heavenly Restriction subclass Item.
- Level-based Item Grant advancement references from the subclass to the imported feature Items.

The operation is idempotent. Repeated imports update the same flagged documents rather than creating duplicates.

### Delete Imported Content

Deletes only world Items carrying this module's canonical Runyth Order source identity. It does not remove actor-embedded Items.

### Export JSON

Exports the canonical content package plus environment metadata and a summary of imported world Items and actor installations. The export contains no actor statistics beyond actor ID, actor name, and detected Fighter level.

### Import JSON

Accepts only an export matching the module ID and supported schema. Valid content is passed through the same idempotent import workflow.

## Actor management

1. Search for and select a character.
2. Confirm the displayed class composition and character level.
3. Choose Strength or Dexterity for Arcane Interference.
4. Select **Install or Update**.
5. Use **Synchronise Features** after manual class edits when auto-synchronisation is disabled.
6. Use **Reset Long-Rest Resources** only when a manual reset is necessary.
7. Use **Remove from Actor** to delete managed Items, managed effects, and module flags.

Actor feature Items are added and removed according to current Fighter level. Downgrading a Fighter level and synchronising removes features that are no longer unlocked.

## Actor-picker configuration

The simple searchable drop-down is the default and requires no configuration.

Enable **Use Hierarchical Actor Picker** only when a world benefits from a folder-based, scrollable selector. Enabling it activates three dependent settings:

| Setting | Effect |
|---|---|
| Actor Name Regular Expression | Shows only character Actors whose names match the case-insensitive expression; blank shows all names |
| Actor Folder | Restricts selection to the chosen Actor folder; blank permits all Actor folders |
| Include Actor Subfolders | When on, includes descendants of the selected folder; when off, includes only direct Actor contents |

Examples:

- `^(Alice|Borin)$` allows exactly Alice or Borin.
- `^PC - ` allows Actors whose names begin with `PC - `.
- Choosing a `Player Characters` folder with recursion disabled excludes Actors in nested folders such as `Familiars`.

An invalid regular expression is reported in the dashboard and ignored rather than crashing selection. A configured folder that has been deleted fails closed and presents no selectable Actors until the setting is corrected.

## Arcane Interference choice

The save DC is `8 + Proficiency Bonus + chosen ability modifier`.

- Choose **Strength** to use the actor's Strength modifier.
- Choose **Dexterity** to use the actor's Dexterity modifier.

The caster always makes a Constitution saving throw. The selected ability does not change the saving-throw ability; it changes only the DC modifier. Re-running **Install or Update** stores a changed selection without duplicating managed Items.

## Settings

| Setting | Scope | Default | Purpose |
|---|---|---:|---|
| Imported Content Folder | World | Runyth Order: Heavenly Restriction | Root Item folder name |
| Confirm Destructive Actions | World | On | Confirms content deletion and actor removal |
| Show Arcane Void Warnings | World | On | Displays blocked-use feedback |
| Automatically Sync Actor Features | World | On | Synchronises after managed class/subclass updates |
| Use Hierarchical Actor Picker | World | Off | Replaces the simple actor drop-down with the scalable tree picker |
| Actor Name Regular Expression | World | Blank | Filters names only when the hierarchical picker is enabled |
| Actor Folder | World | All | Limits the hierarchical picker to one Actor folder |
| Include Actor Subfolders | World | On | Includes descendants of the selected Actor folder |
| Enable Debug Logging | Client | Off | Adds diagnostic console output |

The dependent filter settings are visibly disabled in Configure Settings until the hierarchical picker is enabled.

## Troubleshooting

- **Actor not listed:** Confirm it is a character and the current user can control it. When the hierarchical picker is enabled, also inspect the regex, folder, and recursion settings.
- **All actors disappeared after deleting a folder:** Select an existing Actor folder or restore the setting to **All Actor Folders**.
- **Regex warning shown:** Correct the regular expression or clear it. Invalid expressions are not applied.
- **Install rejected:** Confirm the actor has at least three Fighter levels.
- **Class or level looks wrong:** Confirm the actor has valid D&D 5e class Items and refresh the dashboard after changing them.
- **Feature button disabled:** Confirm the subclass is installed and the required Fighter level is reached.
- **Feature Item missing:** Select **Synchronise Features**.
- **World import incomplete:** Run **Import or Update Content** again and inspect the browser console with debug logging enabled.
- **Window restored off-screen:** Use **Reset Window Position and Size**; restoration also clamps saved geometry to the current viewport.
