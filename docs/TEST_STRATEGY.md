# Test Strategy

## Test pyramid

| Layer | Coverage |
|---|---|
| Pure unit tests | Proficiency, DC, resources, class profiles, actor filters, folder recursion, synchronisation, unlocks, validation |
| Content tests | Feature count, levels, descriptions, source flags, Item sources, advancements |
| Integration tests | Mocked world import/update, actor install/sync/remove, real class-level resolution, filtered dashboard context, permission and level gates |
| UI contract tests | Default selector retention, hierarchical selector markup, onboarding action/template, ability-choice guidance |
| Settings tests | Opt-in defaults, dependent settings, choices, and disabled-state behavior |
| Contract tests | Manifest, dependencies, localisation, source fidelity, runtime file references |
| Static audit | Deprecated APIs, private APIs, dynamic evaluation, direct HTML injection, identity drift |
| Release tests | Runtime-only build tree, required onboarding template, and installer-purity allowlist |
| Manual acceptance | Foundry v13 and D&D 5e 5.2/5.3 browser protocol |

## Patch regression matrix

| Regression | Automated assertion |
|---|---|
| Every actor shown as Fighter 0 | Public `item.identifier`, class levels, prepared total level, and multiclass summaries |
| Non-Fighters mislabeled | Actual class summary retained; Fighter level remains independently zero |
| Large Actor worlds | Stable nested rows, deterministic sorting, bounded scroll container |
| Regex failure | Invalid expression reported without exception |
| Folder overexposure | Missing folder fails closed; recursion can be disabled |
| Unclear setup | Getting Started action, template, localisation keys, and ability explanation required by contracts |
| Settings discoverability | Simple picker defaults on; dependent fields disable until opt-in |

## Commands

```bash
npm run format:check
npm test
npm run validate
npm run audit
npm run build
npm run verify:release
npm run check
```

## Test-driven evidence

- `initial-test-failure.txt` records the original release's first intentional failing test phase.
- `initial-patch-test-failure.txt` records patch 1.0.1's failing actor-selection and settings contracts before implementation.
- Git history separates test-contract commits from their corresponding implementation commits for key workflows.
- Feature-level and security hardening were also introduced through failing tests before implementation.

## Coverage interpretation

Coverage is reported by Node's built-in test runner. Runtime modules that depend heavily on browser and Foundry globals are exercised through document mocks and contract audits. Line coverage is not treated as a substitute for source-fidelity, security, installer, and manual acceptance checks.
