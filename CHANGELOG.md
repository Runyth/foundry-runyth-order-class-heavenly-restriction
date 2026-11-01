# Changelog

## [1.0.5] - 2026-11-01

### Fixed

- Attributed the source licence headers to the same holder the README Licence chapter names so every module surface carries the same copyright holder.

All notable changes to **Runyth Order: Class Heavenly Restriction** are documented here.

## [1.0.4] - 2026-10-31

### Publication

- Renamed the release archives to `runyth-order-class-heavenly-restriction-v1.0.4-mod.zip`, `-src.zip`, and `-doc.zip`.
- Pointed the Foundry download URL at the `-mod` archive.

## [1.0.3] - 2026-10-31

### Publication

- Pointed the public repository, manifest, and download URLs at `foundry-runyth-order-class-heavenly-restriction`.
- Published `module.json` and `runyth-order-class-heavenly-restriction-v1.0.3.zip` on the GitHub release so Foundry can install from the manifest URL.
- Release source archives now replace developer Git configuration with a credential-free config.
- Removed obsolete red-phase test logs.
- Licensed the homebrew subclass content under CC BY-SA 4.0.
- Licensed the source code under AGPL-3.0-or-later.

## [1.0.2] - 2026-08-03

### Fixed

- Fixed initial dashboard resize stutter after enabling the hierarchical Actor picker with a filtered folder and disabled recursion.
- Fixed the complementary-provider descriptor by supplying the required Runyth Order API compatibility object, naming metadata, module ID, and capability declaration.
- Isolated provider-registration failures so an integration problem cannot abort the module's Foundry `ready` hook or disable standalone dashboard functions.
- Reused and focused an already rendered dashboard instead of forcing an unnecessary full rerender on every launcher invocation.

### Performance

- Replaced repeated folder scans and ancestry recomputation with indexed maps, memoised paths, and near-linear hierarchy traversal.
- Cached dashboard Actor profiles, filtering results, import health, and operation-log context until a relevant Actor, Item, Folder, setting, or module operation invalidates the snapshot.
- Deferred hierarchical Actor row creation until the picker is opened, keeping the closed picker out of resize layout and paint work.
- Built large picker trees off-DOM with `DocumentFragment`, inserted rows in cooperative chunks, and cancelled stale work when the dashboard rerenders or closes.
- Replaced per-Actor event listeners with delegated selection handling and throttled both picker search modes to animation frames.
- Scheduled Actor-folder setting-choice regeneration as a debounced idle task instead of performing it synchronously during unrelated interaction.
- Added CSS containment and `content-visibility` to reduce layout, style, and paint work for large dashboard sections and Actor lists.
- Batched world Item creation and update operations through public Foundry document APIs instead of awaiting one write per record.

### Testing and Compatibility

- Added scalability tests that instrument folder-property access and fail on quadratic hierarchy behavior.
- Added cooperative-yield, cancellation, animation-frame coalescing, dashboard cache, lazy-rendering, dashboard-reuse, provider-contract, and batched-import tests.
- Added a repeatable synthetic benchmark covering 5,000 Actors and 500 Actor folders to the standard quality and release gates.
- Added a focused runtime-log analysis separating the module-specific provider error from unrelated third-party warnings and failures.
- Preserved the subclass content, actor eligibility rules, simple picker default, hierarchical filter semantics, automation, import/export schema, and security boundaries.

## [1.0.1] - 2026-08-03

### Fixed

- Fixed D&D 5e class detection by preferring the public class Item `identifier` property while retaining safe fallbacks for older or custom class Items.
- Fixed every character being presented as **Fighter level 0** in actor installation controls.
- Fixed actor labels so they now show the actor's actual class composition, total character level, detected Fighter level, and installation state.
- Fixed multiclass display and Fighter-level extraction without relying solely on an Item name.

### Added

- Added a small **Getting Started** button at the bottom of the dashboard.
- Added a localised onboarding dialog covering system and actor requirements, world-content import, actor installation, synchronisation, feature controls, long-rest resources, and Arcane Void behavior.
- Added a persistent dashboard explanation of the Arcane Interference ability choice: Strength uses the actor's Strength modifier, Dexterity uses the actor's Dexterity modifier, and both use the same proficiency bonus in `8 + Proficiency Bonus + chosen modifier`.
- Added an opt-in **Hierarchical Actor Picker** world setting; the original simple actor drop-down remains the default.
- Added dependent world settings for case-insensitive regular-expression actor-name filtering, Actor-folder restriction, and optional recursive inclusion of subfolders.
- Added a scrollable, searchable folder tree designed for worlds containing large actor collections.
- Added safe handling for invalid regular expressions and deleted configured folders without crashing the dashboard or exposing unintended actors.
- Added automated actor-profile, multiclass, picker hierarchy, regex, folder, recursion, settings dependency, dashboard contract, and Foundry service tests.
- Added a recorded red-phase test result for the patch's test-driven implementation.

### Compatibility and Quality

- Verified the manifest contract against D&D 5e 5.3.3 while retaining the declared Foundry v13-compatible 5.2.0–5.3.99 range.
- Extended localisation and release validation to include the new Getting Started template.
- Extended installer verification so the onboarding template is mandatory in the runtime archive.
- Preserved all subclass content, actor automation, import/export behavior, security boundaries, and existing dashboard workflows outside the requested patch scope.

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
