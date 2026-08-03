# Test Results

## Final pre-documentation run

| Metric | Result |
|---|---:|
| Test files | 12 |
| Tests | 41 |
| Passed | 41 |
| Failed | 0 |
| Overall line coverage | 92.60% |
| Overall branch coverage | 84.28% |
| Overall function coverage | 87.45% |

The final release packaging run repeats the complete gate and stores its exact output under `test-results`.

## Performance coverage

| Contract | Result |
|---|---|
| Near-linear hierarchy construction | Pass |
| Memoised folder-choice paths | Pass |
| Cached dashboard Actor profiles | Pass |
| Explicit cache invalidation | Pass |
| Lazy hierarchy DOM | Pass |
| Cooperative yielding and cancellation | Pass |
| Animation-frame input coalescing | Pass |
| Delegated picker events | Pass |
| Existing dashboard reuse | Pass |
| Batched world Item writes | Pass |
| 5,000 Actor / 500 folder benchmark | Pass |

## Other quality gates

Formatting, source fidelity, permissions, transactional rollback, manifest and localisation validation, deprecated/private API scanning, runtime build, installer purity, source archive Git history, documentation inventory, extraction, archived JSON parsing, and checksums are all mandatory release gates.

## Evidence files

The documentation archive contains:

- `initial-v1.0.2-test-failure.txt`;
- `batch-red.txt`;
- `test-results/quality-gates.txt`;
- `test-results/performance-benchmark.txt`;
- environment, Git revision/history/status, inventories, and checksums.

## Verification boundary

The build environment did not contain a licensed Foundry browser runtime. The exact resize and interaction scenarios are retained in `docs/MANUAL_SMOKE_TEST.md`.
