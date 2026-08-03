# Test Strategy

## Test pyramid

| Layer | Coverage |
|---|---|
| Pure unit tests | Proficiency, DC, resources, synchronisation, unlocks, validation |
| Content tests | Feature count, levels, descriptions, source flags, Item sources, advancements |
| Integration tests | Mocked world import/update, actor install/sync/remove, permission and level gates |
| Contract tests | Manifest, dependencies, localisation, source fidelity, runtime file references |
| Static audit | Deprecated APIs, private APIs, dynamic evaluation, direct HTML injection, identity drift |
| Release tests | Runtime-only build tree and installer-purity allowlist |
| Manual acceptance | Foundry v13 and D&D 5e 5.2/5.3 browser protocol |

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

- `initial-test-failure.txt` records the first intentional failing test phase.
- Git history separates test-contract commits from their corresponding implementation commits for key workflows.
- Feature-level and security hardening were also introduced through failing tests before implementation.

## Coverage interpretation

Coverage is reported by Node's built-in test runner. Runtime modules that depend heavily on browser and Foundry globals are exercised through document mocks and contract audits. Line coverage is not treated as a substitute for source-fidelity, security, installer, and manual acceptance checks.
