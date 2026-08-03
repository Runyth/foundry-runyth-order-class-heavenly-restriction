# Changelog

All notable changes to **Runyth Order: Class Heavenly Restriction** are documented here.

## [1.0.0] - 2026-08-03

### Added

- Added the complete Heavenly Restriction Fighter subclass with seven level-gated feature records at levels 3, 7, 10, 15, and 18.
- Added a Foundry v13 `ApplicationV2` dashboard for content, actor, resource, import/export, health, and operation-log workflows.
- Added idempotent world import/update for seven feature Items and one subclass Item.
- Added deterministic Item Grant advancements that reference the imported world Items.
- Added actor installation, repeatable synchronisation, missing-subclass restoration, level-down cleanup, removal, and long-rest resource restoration.
- Added Arcane Interference DC calculation using the selected Strength or Dexterity modifier.
- Added Perfect Parry rolling through the public namespaced Foundry Roll API.
- Added a timed Absolute Restriction Active Effect for movement-speed doubling and explicit chat guidance for contextual clauses.
- Added Arcane Void activity prevention for spells, Spell Scrolls, and explicitly Spellcaster-gated activities.
- Added Superhuman Physique and Heavenly Awareness transferable Active Effects for safely representable bonuses.
- Added validated JSON export/import with source schema, module identity, and content validation.
- Added canonical `flags.runyth-order.source` provenance metadata and Runyth Order provider registration.
- Added Foundry-standard English localisation structured for additional language files.
- Added world settings for content folder naming, destructive confirmations, Arcane Void warnings, actor auto-synchronisation, and client debug logging.
- Added a bounded world operation log and a client-specific remembered dashboard layout.
- Added GitHub Actions quality and tagged-release workflows for Node.js 22 and 24.
- Added repository, architecture, operations, compatibility, security, UX, localisation, testing, release, and source-fidelity documentation.

### Security

- Restricted world import, deletion, and export operations to Game Masters.
- Enforced actor ownership or Game Master access for actor mutations and feature controls.
- Enforced installed subclass, installed feature Item, Fighter level, and remaining-resource checks before feature execution.
- Restored consumed resources automatically when a roll, chat, or effect workflow fails before successful completion.
- Added canonical Runyth Order provenance fallback so updates recognise managed documents even when legacy local flags are absent.
- Added destructive-action confirmation and installer-purity verification.
- Avoided dynamic code evaluation, direct `innerHTML` assignment, private Foundry API calls, and legacy ApplicationV1 classes.

### Quality

- Added source-fidelity tests for every supplied feature, restriction, formula, range, duration, and level.
- Added unit tests for proficiency, DC, resource, level-unlock, and immutable resource-consumption rules.
- Added mocked Foundry integration tests for idempotent imports, actor lifecycle operations, migration fallback, transactional rollback, security boundaries, and feature gates.
- Added manifest, dependency, localisation, content-schema, deprecation, private-API, build, and release-layout audits.
- Added a recorded initial failing test phase to demonstrate the red-green test-driven workflow.

### UX

- Added resizable, minimisable, scroll-safe dashboard behavior.
- Added remembered size and position with viewport clamping and a reset control.
- Added searchable actor selection and disabled unavailable actor or feature actions.
- Added clear system-health, import-completeness, action-result, and recent-operation feedback.
- Kept language selection in Foundry's global language configuration rather than consuming dashboard space.
