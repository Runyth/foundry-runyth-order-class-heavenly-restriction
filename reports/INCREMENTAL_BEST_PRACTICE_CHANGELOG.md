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
18. Added failing actor-profile and picker-setting tests reproducing the Fighter-level-zero defect before implementation.
19. Replaced system-field-only class detection with public D&D 5e Item identifier resolution and safe legacy/custom fallbacks.
20. Separated actual class summaries, total character level, and Fighter level so multiclass display and subclass progression remain independently correct.
21. Added deterministic actor filtering by regular expression, folder scope, and optional recursive descendants with explicit invalid-input behavior.
22. Preserved the simple actor select as the default and added the scalable hierarchical picker only through an opt-in world setting.
23. Disabled dependent picker settings until the opt-in setting is active, reducing configuration ambiguity.
24. Added localised in-dashboard onboarding and explicit Strength-versus-Dexterity Arcane Interference guidance.
25. Extended mocked service, settings, dashboard contract, localisation, runtime-build, and installer-content tests for patch workflows.
26. Updated Foundry v13 and D&D 5e 5.3.3 compatibility audits without broadening the declared version boundary.
