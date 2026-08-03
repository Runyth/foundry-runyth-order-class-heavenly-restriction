# Incremental Best-Practice Changelog

This engineering log records quality improvements in implementation order rather than user-facing release categories.

1. Established canonical module identity, v13-only manifest bounds, D&D 5e 5.2–5.3 bounds, and Runyth Order dependency.
2. Added failing source, manifest, localisation, and content contracts before runtime implementation.
3. Added immutable subclass and feature content sources with deterministic advancements.
4. Added idempotent world import/update, validated JSON import/export, and actor lifecycle workflows.
5. Replaced broad globals and legacy patterns with namespaced v13 document, dice, dialog, and application APIs.
6. Added Runyth Order provider registration and canonical provenance flags.
7. Added ApplicationV2 dashboard with responsive panels, operation visibility, actor search, and persisted geometry.
8. Added static deprecation, private-API, injection, identity, and unfinished-marker auditing.
9. Added mocked Foundry integration tests for repeatable imports and actor lifecycle behavior.
10. Added failing tests for level-aware resources and feature controls.
11. Enforced feature levels in service code and preserved spent uses during resource-max changes.
12. Added failing tests for Game Master, ownership, and installed-feature boundaries.
13. Enforced world privilege, actor control, and managed Item presence checks.
14. Added viewport-safe window restoration and actor/level-aware disabled dashboard actions.
15. Added repository, operator, compatibility, security, UX, source-fidelity, testing, release, and known-limitation documentation.
16. Added canonical provenance migration fallback, missing subclass restoration, precise Fighter/subclass sync triggers, and transactional feature-resource rollback.
17. Added reproducible three-archive packaging, archive extraction verification, inventories, checksums, and release evidence.
