# Implementation Report

## Patch objective

Deliver a focused patch without altering the established subclass content or feature workflows:

1. Correct actor class and level reporting.
2. Add concise in-dashboard onboarding.
3. Explain the Arcane Interference Strength/Dexterity selection.
4. Preserve the simple selector by default while adding an opt-in scalable actor picker.
5. Add regex, folder, and recursion controls for large worlds.
6. Extend compatibility, functionality, localisation, and release tests.

## Root cause

Version 1.0.0 read only `item.system.identifier` when identifying Fighter class Items. D&D 5e 5.3 exposes the canonical class identifier through the public Item `identifier` property. The resulting mismatch caused every dashboard entry to fall back to Fighter level zero.

## Delivered patch architecture

- Pure actor-selection utilities for class identity, class levels, class summaries, folder ancestry, regex filters, and deterministic hierarchy rows.
- Public-identifier-first D&D 5e class resolution with compatibility fallbacks.
- Separate total character level and Fighter level semantics.
- Original simple searchable drop-down retained as the default.
- Optional scrollable folder-tree picker controlled through world settings.
- Regex, folder, and recursion filters applied only when hierarchy mode is enabled.
- Safe invalid-regex and missing-folder outcomes.
- Localised Getting Started DialogV2 workflow and persistent ability-choice hint.
- Updated validation and packaging contracts requiring the onboarding template.

## Scope protection

The canonical subclass package, feature descriptions, source fidelity, import/export envelope schema, actor feature automation, security checks, and resource behavior were not redesigned. Source snapshots changed only where the patch version provenance changed.

## Verification statement

Automated checks run in Node with mocked Foundry document behavior and official API/schema contracts. The repository does not claim a licensed live Foundry execution in the build container. The expanded manual smoke-test protocol covers the exact actor identity and picker regression matrix.
