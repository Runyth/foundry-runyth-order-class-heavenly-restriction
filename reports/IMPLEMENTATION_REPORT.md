# Implementation Report

## Objective

Create a production-oriented complementary Runyth Order module for the supplied Heavenly Restriction Fighter subclass, with Foundry v13 compatibility, modular localisation, actor and content workflows, defensive UX, tests, audits, Git history, and three release archives.

## Delivered architecture

- Immutable canonical content package.
- D&D 5e world Item source generation.
- Idempotent import and deletion scope.
- Actor install, sync, resource, feature, and removal services.
- ApplicationV2 GM dashboard.
- Native Foundry settings and language infrastructure.
- Runyth Order provider and provenance integration.
- Public module API.
- CI and release workflows.
- Reproducible local packaging.

## Engineering decisions

- Context-sensitive rules are preserved in text/chat rather than represented with overbroad permanent effects.
- World content is keyed by source flags, not names.
- Resource synchronisation preserves the number of spent uses when maxima increase and unlocks new feature resources at full value.
- Dashboard controls are advisory UX; service-layer permission, installation, feature, level, and resource checks remain authoritative.
- D&D 5e compatibility is capped at the v13-aligned 5.3 line.

## Verification statement

Automated checks run in Node with mocked Foundry document behavior and official API/schema contracts. The repository does not claim a licensed live Foundry execution in the build container. A complete manual smoke-test protocol is included.
