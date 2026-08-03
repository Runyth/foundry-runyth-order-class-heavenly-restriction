# Compatibility

## Declared matrix

| Component | Minimum | Verified contract | Maximum |
|---|---:|---:|---:|
| Foundry VTT | 13 | 13 | 13 |
| D&D 5e | 5.2.0 | 5.3.0 | 5.3.99 |
| Runyth Order | 1.0.3 | API feature detection | Not pinned |
| Node.js development | 22.13.0 | 22 and 24 in CI | Below 27 |

## Foundry v13 basis

The implementation uses:

- `foundry.applications.api.ApplicationV2`
- `foundry.applications.api.HandlebarsApplicationMixin`
- `foundry.applications.api.DialogV2`
- `foundry.documents.Folder`
- `foundry.documents.Item`
- `foundry.documents.ChatMessage`
- `foundry.dice.Roll`
- `game.settings.register` and `game.settings.registerMenu`
- Public Document create, update, delete, flag, and embedded-document operations

Reference: https://foundryvtt.com/api/v13/

## D&D 5e basis

The module targets the Foundry v13-compatible 5.2 and 5.3 system line. It uses the public activity and rest hook surfaces and models subclass and feature Items against the 5.3.x source layouts.

References:

- https://github.com/foundryvtt/dnd5e/wiki/Hooks
- https://github.com/foundryvtt/dnd5e/tree/5.3.x/packs/_source/classes24/fighter

## Verification boundary

The repository contains executable Node tests with mocked Foundry documents and static contract checks. A licensed Foundry runtime was not available in the build container, so version 1.0.0 is not represented as having completed a live browser smoke test in that environment. The included manual smoke-test protocol is the final in-application acceptance procedure.
