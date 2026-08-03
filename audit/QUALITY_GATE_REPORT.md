# Quality Gate Report

## Release gates

| Gate | Command | Required result |
|---|---|---|
| Formatting | `npm run format:check` | No CRLF, tabs, trailing whitespace, missing final newline, or noncanonical JSON |
| Tests | `npm test` | All unit, content, integration, security, and fidelity tests pass |
| Validation | `npm run validate` | Manifest, versions, dependencies, files, content, and localisation valid |
| API/security audit | `npm run audit` | No banned or private runtime patterns |
| Build | `npm run build` | Runtime tree generated from explicit allowlist |
| Release verification | `npm run verify:release` | Installer contains runtime files only |
| Aggregate | `npm run check` | Every gate passes in sequence |

## CI

GitHub Actions runs the aggregate gate on Node.js 22 and 24 for pushes and pull requests targeting `master`.

## Release status

Version 1.0.0 completed 22 of 22 automated tests with 88.36% line, 84.43% branch, and 84.14% function coverage. The final command output, Git history, archive inventory, and checksums are included in the documentation bundle.
