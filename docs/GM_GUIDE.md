# GM Guide

## Dashboard access

The dashboard is registered under Foundry's global module settings and is restricted to Game Masters. Runyth Order provider integration uses the same guarded opener.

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
2. Choose Strength or Dexterity for Arcane Interference.
3. Select **Install or Update**.
4. Use **Synchronise Features** after manual class edits when auto-synchronisation is disabled.
5. Use **Reset Long-Rest Resources** only when a manual reset is necessary.
6. Use **Remove from Actor** to delete managed Items, managed effects, and module flags.

Actor feature Items are added and removed according to current Fighter level. Downgrading a Fighter level and synchronising removes features that are no longer unlocked.

## Settings

| Setting | Scope | Default | Purpose |
|---|---|---:|---|
| Imported Content Folder | World | Runyth Order: Heavenly Restriction | Root Item folder name |
| Confirm Destructive Actions | World | On | Confirms content deletion and actor removal |
| Show Arcane Void Warnings | World | On | Displays blocked-use feedback |
| Automatically Sync Actor Features | World | On | Synchronises after managed class/subclass updates |
| Enable Debug Logging | Client | Off | Adds diagnostic console output |

## Troubleshooting

- **Actor not listed:** Confirm it is a character and the current user can control it.
- **Install rejected:** Confirm the actor has at least three Fighter levels.
- **Feature button disabled:** Confirm the subclass is installed and the required Fighter level is reached.
- **Feature Item missing:** Select **Synchronise Features**.
- **World import incomplete:** Run **Import or Update Content** again and inspect the browser console with debug logging enabled.
- **Window restored off-screen:** Use **Reset Window Position and Size**; restoration also clamps saved geometry to the current viewport.
