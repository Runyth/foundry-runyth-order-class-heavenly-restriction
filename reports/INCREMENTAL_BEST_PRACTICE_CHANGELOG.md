# Incremental Best-Practice Changelog

1. Preserved the accepted v1.0.1 source and created failing performance, provider, cache, lazy-rendering, dashboard-reuse, and bulk-write contracts.
2. Replaced repeated Actor-folder scans with ID and parent indexes.
3. Memoised folder paths and depths used by settings choices.
4. Shared Actor class-profile results between the dashboard select and hierarchical rows.
5. Added revision-based derived-data caching with explicit document and setting invalidation.
6. Removed eager hierarchical rows from Handlebars and initial dashboard layout.
7. Added off-DOM row assembly with `DocumentFragment`.
8. Added abortable cooperative chunking so large trees yield to rendering and input.
9. Replaced per-row listeners with delegated selection handling.
10. Coalesced simple and hierarchical search work to animation frames.
11. Debounced and idle-scheduled Actor-folder setting-choice regeneration.
12. Added layout/style/paint containment and row content visibility.
13. Reused and focused an existing rendered dashboard instead of rerendering it.
14. Completed the Runyth Order API 1.0.0 provider descriptor and isolated registration failure.
15. Replaced sequential world Item writes with public bulk document operations.
16. Added a 5,000-Actor/500-folder benchmark to the standard quality gate.
17. Extended static audits, release archive contracts, documentation evidence, and manual Foundry acceptance checks.
