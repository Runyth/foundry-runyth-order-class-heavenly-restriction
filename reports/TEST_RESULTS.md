# Test Results

## Final automated result

| Metric | Result |
|---|---:|
| Test files | 10 |
| Tests | 32 |
| Passed | 32 |
| Failed | 0 |
| Overall line coverage | 92.98% |
| Overall branch coverage | 82.49% |
| Overall function coverage | 88.69% |
| Runtime modules scanned | 10 |
| Formatting/validation files scanned | 69 |

## Patch regression coverage

| Area | Result |
|---|---|
| Public D&D 5e class identifier | Pass |
| Safe class-identity fallbacks | Pass |
| Real class and total-level labels | Pass |
| Multiclass Fighter progression | Pass |
| Default simple actor selector | Pass |
| Hierarchical folder rows | Pass |
| Regex filtering and invalid regex | Pass |
| Folder restriction and recursion | Pass |
| Deleted-folder fail-closed behavior | Pass |
| Dependent world settings | Pass |
| Getting Started dialog contract | Pass |
| Strength/Dexterity guidance | Pass |

## Quality gates

| Gate | Result |
|---|---|
| Formatting | Pass |
| Unit and integration tests | Pass |
| Dashboard and settings contract tests | Pass |
| Source-fidelity tests | Pass |
| Permission and feature-gate tests | Pass |
| Migration and transactional rollback tests | Pass |
| Manifest, content, localisation, documentation, and dependency validation | Pass |
| Deprecated/private API and security audit | Pass |
| Runtime build | Pass |
| Installer purity | Pass |
| Source archive structure and extraction | Pass |
| Installer archive structure and extraction | Pass |
| Documentation archive structure and extraction | Pass |
| Archived JSON parsing | Pass |

## Environment

The final local release run used Node.js 22.16.0 and npm 10.9.2 and records operating-system, Git-revision, and archive evidence under `test-results`. GitHub Actions independently defines quality runs for Node.js 22 and 24.

## Evidence files

The documentation archive includes:

- `test-results/quality-gates.txt`
- `test-results/environment.txt`
- `test-results/git-status.txt`
- `test-results/git-history.txt`
- `test-results/git-revision.txt`
- `test-results/source-archive-inventory.txt`
- `test-results/install-archive-inventory.txt`
- `test-results/pre-documentation-checksums.txt`

## Verification boundary

A licensed Foundry VTT browser runtime was not available in the build container. The release therefore distinguishes automated API/schema verification from the expanded live manual smoke-test protocol.
