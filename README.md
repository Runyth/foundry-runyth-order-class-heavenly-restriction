# Runyth Order: Class Heavenly Restriction

A complementary Foundry Virtual Tabletop module for **Runyth Order** that implements the **Heavenly Restriction** Fighter subclass for the D&D 5e 2024 rules line.

## Release identity

| Field | Value |
|---|---|
| Display name | Runyth Order: Class Heavenly Restriction |
| Module ID | `runyth-order-class-heavenly-restriction` |
| Version | `1.0.4` |
| Default branch | `master` |
| Foundry VTT | 13 |
| D&D 5e system | 5.2.0–5.3.99; verified against 5.3.3 |
| Required module | Runyth Order 1.0.3 or newer |
| Public repository | `foundry-runyth-order-class-heavenly-restriction` |

## Included subclass features

| Fighter level | Feature |
|---:|---|
| 3 | Arcane Void |
| 3 | Superhuman Physique |
| 3 | Arcane Interference |
| 7 | Arcane Rejection |
| 10 | Perfect Parry |
| 15 | Heavenly Awareness |
| 18 | Absolute Restriction |

The module preserves the supplied homebrew rules text. It does not silently rebalance or reinterpret the subclass.

## Main capabilities

- Foundry v13 `ApplicationV2` dashboard with resizing, minimisation, remembered size and position, viewport-safe restoration, accurate class/level summaries, actor filtering, and unavailable-action disabling.
- Simple actor drop-down by default, with an optional lazily rendered, scrollable hierarchical picker, regular-expression filtering, folder scoping, and configurable subfolder recursion.
- Built-in **Getting Started** guide explaining prerequisites, installation workflow, feature use, and the Strength-versus-Dexterity Arcane Interference choice.
- Idempotent, batched world import/update for one subclass Item and seven feature Items.
- Deterministic D&D 5e Item Grant advancements by Fighter level.
- Actor installation, synchronisation, removal, and long-rest resource reset.
- Validated JSON export/import with schema and module identity checks.
- Arcane Void activity blocking for spells, Spell Scrolls, and explicitly Spellcaster-gated activities.
- Controlled workflows for Arcane Interference, Perfect Parry, and Absolute Restriction.
- Canonical `flags.runyth-order.source` provenance metadata.
- English default interface using Foundry's standard localisation mechanism, with no custom language selector.
- Restricted world operations, actor ownership checks, destructive-action confirmation, and a bounded operation log.
- Cached dashboard snapshots, indexed folder traversal, delegated events, animation-frame search throttling, cooperative rendering yields, idle settings refreshes, and CSS layout containment for responsive large-world use.
- Node-based unit, integration, source-fidelity, validation, deprecation, security, performance-benchmark, build, and installer-purity gates.

## Installation

When the release is published, paste this manifest URL into Foundry's **Add-on Modules → Install Module** dialog:

```text
https://github.com/Runyth/foundry-runyth-order-class-heavenly-restriction/releases/latest/download/module.json
```

Manual installation:

1. Install and activate Foundry VTT 13, D&D 5e 5.2.x or 5.3.x, and Runyth Order 1.0.3 or newer.
2. Extract the install ZIP into the Foundry `Data/modules` directory.
3. Confirm the directory is named exactly `runyth-order-class-heavenly-restriction`.
4. Enable **Runyth Order: Class Heavenly Restriction** in the world.
5. Open **Configure Settings → Module Settings → Heavenly Restriction Dashboard**.
6. Select **Import or Update Content**.
7. Select **Getting Started** at the dashboard bottom for the actor installation and feature-use walkthrough.

See [Installation](docs/INSTALLATION.md) and [GM Guide](docs/GM_GUIDE.md) for the complete workflow.

## Automation boundary

The module automates only behavior that can be applied reliably without inventing combat context. Situational clauses such as visibility, range, a successful save against a spell, damage provenance, surprise adjudication, vertical-surface endpoints, Opportunity Attack qualification, and Action Surge timing remain explicit in Item text or chat guidance when the D&D 5e v13 system does not expose a safe deterministic hook.

See [Content Mapping](docs/CONTENT_MAPPING.md) for every rule and its implementation status.

## Development

Requirements:

- Node.js 22.13.0 through 26.x
- npm
- `zip` and `unzip` for local release packaging
- Git

```bash
npm ci
npm run check
npm run package:release
```

The repository uses test-driven commits, a protected `master` workflow, and capitalised Conventional Commit types, including `Prog:` for engineering progress.

## Documentation index

- [Installation](docs/INSTALLATION.md)
- [User Guide](docs/USER_GUIDE.md)
- [GM Guide](docs/GM_GUIDE.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Content Mapping](docs/CONTENT_MAPPING.md)
- [Import and Export](docs/IMPORT_EXPORT.md)
- [Localisation](docs/LOCALISATION.md)
- [Compatibility](docs/COMPATIBILITY.md)
- [Public API](docs/PUBLIC_API.md)
- [Test Strategy](docs/TEST_STRATEGY.md)
- [Manual Smoke Test](docs/MANUAL_SMOKE_TEST.md)
- [Release Process](docs/RELEASE_PROCESS.md)
- [Known Limitations](docs/KNOWN_LIMITATIONS.md)
- [Canonical Content Package](source/CANONICAL_CONTENT_PACKAGE.json)
- [D&D 5e Item Source Snapshot](source/ITEM_SOURCE_SNAPSHOT.json)
- [Export Envelope Example](source/EXPORT_ENVELOPE_EXAMPLE.json)
- [Foundry v13 Audit](audit/FOUNDRY_V13_AUDIT.md)
- [Performance Audit](audit/PERFORMANCE_AUDIT.md)
- [Quality Gate Report](audit/QUALITY_GATE_REPORT.md)
- [Runtime Log Analysis](reports/RUNTIME_LOG_ANALYSIS.md)

## Upstream references

- Foundry VTT v13 API: https://foundryvtt.com/api/v13/
- Foundry ApplicationV2: https://foundryvtt.com/api/v13/classes/foundry.applications.api.ApplicationV2.html
- Foundry module development: https://foundryvtt.com/article/module-development/
- D&D 5e hooks: https://github.com/foundryvtt/dnd5e/wiki/Hooks
- D&D 5e 5.3.x Fighter source: https://github.com/foundryvtt/dnd5e/tree/5.3.x/packs/_source/classes24/fighter

## Licence
Copyright © 2026  [Daniel Braniewski](https://brani.dev/)

This program is free software: you can redistribute it and/or modify
it under the terms of the GNU Affero General Public License as published by
the Free Software Foundation, either version 3 of the License, or
(at your option) any later version.

This program is distributed in the hope that it will be useful,
but WITHOUT ANY WARRANTY; without even the implied warranty of
MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
GNU Affero General Public License for more details.

You should have received a copy of the GNU Affero General Public License
along with this program.  If not, see <https://www.gnu.org/licenses/>.

The supplied homebrew subclass content is licensed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
