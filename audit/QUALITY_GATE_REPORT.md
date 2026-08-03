# Quality Gate Report

## Release gates

| Gate | Command | Required result |
|---|---|---|
| Formatting | `npm run format:check` | No CRLF, tabs, trailing whitespace, missing final newline, or noncanonical JSON |
| Tests | `npm test` | All unit, content, integration, UI-contract, settings, security, and fidelity tests pass |
| Validation | `npm run validate` | Manifest, versions, dependencies, runtime templates, content, documentation, and localisation valid |
| API/security audit | `npm run audit` | No banned or private runtime patterns |
| Build | `npm run build` | Runtime tree generated from explicit allowlist |
| Release verification | `npm run verify:release` | Installer contains runtime files only and includes both templates |
| Aggregate | `npm run check` | Every gate passes in sequence |

## Patch-specific gates

- Actual Fighter, non-Fighter, custom-identifier, and multiclass profile resolution.
- Total character level kept distinct from Fighter progression level.
- Simple selector remains the default.
- Hierarchical picker, search, nesting, deterministic order, and scroll contract.
- Regex, folder, and recursion filtering, including invalid and deleted configuration behavior.
- Dependent setting disabled state.
- Getting Started action, template, localisation, and Arcane Interference choice explanation.

## CI

GitHub Actions runs the aggregate gate on Node.js 22 and 24 for pushes and pull requests targeting `master`.

## Release status

Version 1.0.1 completed 32 of 32 automated tests with 92.98% line, 82.49% branch, and 88.69% function coverage in the pre-release test run. The final packaging run repeats every gate and records its output, Git history, archive inventories, and checksums in the documentation bundle.
