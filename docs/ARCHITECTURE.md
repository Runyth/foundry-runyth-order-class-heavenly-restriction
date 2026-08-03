# Architecture

## Runtime layers

| Layer | Files | Responsibility |
|---|---|---|
| Bootstrap | `scripts/main.mjs` | Hooks, API exposure, Runyth Order provider registration, activity and rest integration |
| Content model | `scripts/content.mjs` | Canonical subclass data, D&D 5e Item sources, advancements, provenance flags |
| Rules | `scripts/rules.mjs` | Pure proficiency, DC, resource, synchronisation, and level-unlock functions |
| Export schema | `scripts/export.mjs` | Deterministic export envelope creation and validation |
| Foundry service | `scripts/services/foundry-service.mjs` | Document import, actor lifecycle, permissions, feature workflows, operation log |
| Dashboard | `scripts/apps/dashboard.mjs` | ApplicationV2 rendering, actions, geometry, filtering, and control availability |
| Settings | `scripts/settings.mjs` | Foundry settings and dashboard menu registration |
| Presentation | `templates/dashboard.hbs`, `styles/module.css`, `lang/en.json` | Markup, responsive styling, and localisation |

## Identity contract

Every managed Item and effect includes:

```text
flags.runyth-order.source.moduleId
flags.runyth-order.source.providerId
flags.runyth-order.source.version
flags.runyth-order.source.schemaVersion
flags.runyth-order.source.contentId
```

The module also stores local content and installation flags under `flags.runyth-order-class-heavenly-restriction`.

## Import design

1. Validate the canonical content package.
2. Require Game Master privileges.
3. Resolve or create the configured root Item folder.
4. Index existing managed world Items by content ID.
5. Upsert feature Items.
6. Resolve their world UUIDs.
7. Upsert the subclass with deterministic Item Grant advancements.
8. Record a bounded operation-log entry.

## Actor design

Installation is an explicit copy workflow rather than a compendium drag dependency. Managed actor Items carry source flags and are safe to identify without coupling to translated display names.

Synchronisation calculates unlocked feature IDs from Fighter level, creates missing managed Items, deletes managed Items above the current level, and reconciles resource maxima while preserving spent uses.

## Public API policy

The module uses namespaced Foundry v13 classes and documented D&D 5e hooks. Protected ApplicationV2 lifecycle overrides are limited to the documented subclass extension points required by the framework. The static audit rejects other underscore-prefixed API access.

## Data flow

```text
source specification
  → CONTENT_PACKAGE
  → validated D&D 5e Item sources
  → world Item upserts
  → actor embedded Item copies
  → hook and dashboard workflows
  → bounded flags and operation log
```
