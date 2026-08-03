# Test Results

## Final automated result

| Metric | Result |
|---|---:|
| Test files | 7 |
| Tests | 22 |
| Passed | 22 |
| Failed | 0 |
| Overall line coverage | 88.36% |
| Overall branch coverage | 84.43% |
| Overall function coverage | 84.14% |
| Runtime modules scanned | 9 |
| Formatting/validation files scanned | 63 |

## Quality gates

| Gate | Result |
|---|---|
| Formatting | Pass |
| Unit and integration tests | Pass |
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

The final local release run used Node.js 22.16.0 and npm 10.9.2. GitHub Actions independently defines quality runs for Node.js 22 and 24.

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

A licensed Foundry VTT browser runtime was not available in the build container. The release therefore distinguishes automated API/schema verification from the included live manual smoke-test protocol.
