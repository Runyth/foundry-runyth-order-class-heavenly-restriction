# Installation

## Requirements

| Component | Required version |
|---|---|
| Foundry VTT | 13 |
| D&D 5e | 5.2.0–5.3.99 |
| Runyth Order | 1.0.3 or newer |

The module deliberately declares a maximum D&D 5e version of 5.3.99 because the v14-compatible system line can change data models and hooks independently of the Foundry v13 target.

## Foundry manifest installation

When the release is published, paste this manifest URL into Foundry's **Add-on Modules → Install Module** dialog:

```text
https://github.com/Runyth/foundry-runyth-order-class-heavenly-restriction/releases/latest/download/module.json
```

## Manual installation

1. Stop the Foundry server.
2. Extract `runyth-order-class-heavenly-restriction-v1.0.5-mod.zip` into `<Foundry Data>/modules`.
3. Verify this exact path exists:

   `Data/modules/runyth-order-class-heavenly-restriction/module.json`

4. Start Foundry VTT.
5. Open the target D&D 5e world.
6. Enable **Runyth Order** and **Runyth Order: Class Heavenly Restriction** under **Manage Modules**.
7. Reload the world when Foundry requests it.

## First-time world setup

1. Open **Configure Settings**.
2. Open **Module Settings**.
3. Find **Heavenly Restriction Dashboard**.
4. Select **Open Dashboard**.
5. Confirm the health panel reports Foundry 13, D&D 5e 5.2.x or 5.3.x, and active Runyth Order.
6. Select **Import or Update Content**.
7. Confirm the dashboard reports `8 / 8 · Complete`.
8. Select **Getting Started** at the bottom of the dashboard and follow the actor-installation walkthrough.

The import creates or updates a root Item folder named **Runyth Order: Heavenly Restriction** unless the GM changes the setting.

## Upgrade installation

1. Back up the world.
2. Replace the module directory with the new install archive.
3. Enable the module and reload the world.
4. Open the dashboard.
5. Select **Import or Update Content** to apply updated canonical Item sources idempotently.
6. Synchronise installed actors when an upgrade changes actor-embedded Items.

## Removal

Before disabling the module:

1. Use **Remove from Actor** for every actor that should no longer retain managed Items and flags.
2. Use **Delete Imported Content** to remove world Items created by this module.
3. Disable the module.
4. Stop Foundry and delete the module directory when permanent removal is intended.
