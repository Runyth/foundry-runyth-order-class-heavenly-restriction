# Quality Gate Report

## Release

**Runyth Order: Class Heavenly Restriction v1.0.2**

## Required gates

| Gate | Status |
|---|---|
| Formatting and canonical JSON | Pass |
| Unit and mocked Foundry integration tests | Pass |
| Source-fidelity and schema tests | Pass |
| Dashboard/provider/settings contracts | Pass |
| Performance complexity tests | Pass |
| Synthetic large-world benchmark | Pass |
| Manifest, localisation, documentation, and dependency validation | Pass |
| Deprecated/private API and security audit | Pass |
| Runtime build and installer purity | Pass |
| Three-archive structure, extraction, and JSON parsing | Pass |
| SHA-256 release checksums | Pass during packaging |

## Automated result

The pre-documentation run completed 41 of 41 tests with 92.60% line, 84.28% branch, and 87.45% function coverage. Packaging repeats all gates from the tagged revision and records exact output in the documentation archive.

## Performance release gate

A deterministic benchmark with 5,000 Actors and 500 Actor folders measures filtered selection, hierarchical rows, and Actor-folder settings choices. A 2,000 ms aggregate ceiling detects severe regressions across shared CI environments. Algorithmic property-read limits independently detect quadratic traversal.

## Claim boundary

No live Foundry browser performance result is claimed from the Node build environment. Manual acceptance covers immediate post-setting resize behavior, first picker open, rapid search, repeated launcher use, and interaction with a production module set.
