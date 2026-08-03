# Compatibility

## Declared matrix

| Component | Minimum | Verified contract | Maximum |
|---|---:|---:|---:|
| Foundry VTT | 13 | 13.350 API contract | 13 |
| D&D 5e | 5.2.0 | 5.3.3 | 5.3.99 |
| Runyth Order | 1.0.3 | API feature detection | Not pinned |
| Node.js development | 22.13.0 | 22 and 24 in CI | Below 27 |

## Foundry v13 basis

The implementation uses:

- `foundry.applications.api.ApplicationV2`
- `foundry.applications.api.HandlebarsApplicationMixin`
- `foundry.applications.api.DialogV2`
- `foundry.applications.handlebars.renderTemplate`
- `foundry.documents.Folder`
- `foundry.documents.Item`
- `foundry.documents.ChatMessage`
- `foundry.dice.Roll`
- `game.settings.register` and `game.settings.registerMenu`
- Public Document create, update, delete, flag, and embedded-document operations

Reference: https://foundryvtt.com/api/v13/

## D&D 5e basis

The module targets the Foundry v13-compatible 5.2 and 5.3 system line. It uses the public activity and rest hook surfaces and models subclass and feature Items against the 5.3.x source layouts.

Patch 1.0.1 resolves class identity through the public D&D 5e Item `identifier` property first, with `system.identifier` and normalised Item names retained only as compatibility fallbacks. Levels are read from public class Item data, and total character level uses prepared actor details when available.

References:

- https://github.com/foundryvtt/dnd5e/wiki/Hooks
- https://github.com/foundryvtt/dnd5e/tree/5.3.x/packs/_source/classes24/fighter
- https://github.com/foundryvtt/dnd5e/releases/tag/release-5.3.3

## Actor-picker compatibility

The original HTML select remains the default. The optional hierarchical picker uses Foundry Actor folders, standard form inputs, ApplicationV2 rendering, and world settings. Regex matching is performed locally against character names and does not mutate Foundry documents.

## Verification boundary

The repository contains executable Node tests with mocked Foundry documents and static contract checks. A licensed Foundry runtime was not available in the build container, so version 1.0.1 is not represented as having completed a live browser smoke test in that environment. The included manual smoke-test protocol is the final in-application acceptance procedure.
