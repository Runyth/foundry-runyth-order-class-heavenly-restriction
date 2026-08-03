# Test Strategy

## Test-driven patch workflow

The patch begins with failing contracts reproducing the reported resize and integration risks. Implementation commits follow only after the red evidence is recorded.

## Automated layers

| Layer | Coverage |
|---|---|
| Source fidelity | All supplied restrictions, formulas, levels, ranges, durations, and resources. |
| Pure unit tests | Class identity, levels, resources, filters, folder traversal, cache helpers, and performance primitives. |
| Mocked Foundry integration | Import idempotency, bulk writes, Actor lifecycle, permissions, rollback, cache invalidation, and feature workflows. |
| UI contract tests | Default selector, lazy hierarchy, delegated events, onboarding, ability guidance, and dashboard reuse. |
| Provider tests | Required API compatibility object, naming metadata, capabilities, and failure isolation. |
| Static audit | Deprecated/private APIs, injection risks, eager picker rendering, per-row listeners, and unfinished markers. |
| Build/release | Runtime-only installer, source Git history, documentation evidence, archive roots, extraction, JSON parsing, and checksums. |

## Scalability tests

Instrumented hierarchy tests count folder-property reads. They fail when row or setting-choice construction regresses toward repeated full scans.

The release benchmark uses a deterministic synthetic world containing 5,000 character Actors and 500 Actor folders. It measures filtering, hierarchy-row construction, and setting-choice generation. The aggregate threshold is intentionally generous enough for shared CI runners while still detecting severe algorithmic regressions.

## Responsiveness contracts

Tests verify:

- cooperative chunk processing yields at bounded intervals;
- stale work can be cancelled with an AbortSignal;
- rapid search input is coalesced to the latest animation frame;
- dashboard context is reused until explicit invalidation;
- an already rendered dashboard is focused rather than rerendered;
- world content writes are batched.

## Evidence

Red-phase evidence is retained in:

- `initial-v1.0.2-test-failure.txt`;
- `batch-red.txt`.

Final quality and benchmark output is generated into `test-results` during release packaging.
