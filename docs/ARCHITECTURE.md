# Architecture

## Runtime layers

| Layer | Responsibility |
|---|---|
| `scripts/content.mjs` | Immutable canonical subclass and feature sources. |
| `scripts/actor-selection.mjs` | Pure class-profile, Actor filtering, folder indexing, and hierarchy construction. |
| `scripts/performance.mjs` | Cooperative yielding, chunk processing, animation-frame throttling, and idle scheduling. |
| `scripts/services/foundry-service.mjs` | Permissions, imports, Actor lifecycle, resources, feature workflows, and cached dashboard data. |
| `scripts/apps/dashboard.mjs` | Foundry v13 ApplicationV2 dashboard and lazy interactive Actor picker. |
| `scripts/settings.mjs` | World/client settings and deferred Actor-folder choice maintenance. |
| `scripts/main.mjs` | Hooks, public API, provider registration, cache invalidation, and application launch. |

## Performance model

Version 1.0.2 treats dashboard preparation, DOM construction, and persistent document writes as separate workloads.

1. A dashboard snapshot computes Actor visibility, class profiles, filter results, import health, and the operation log once.
2. Relevant Actor, Item, Folder, setting, or module operations explicitly invalidate that snapshot.
3. The hierarchical picker row model is computed only when requested and is cached with the snapshot.
4. The actual picker DOM is not present while the `<details>` control remains closed.
5. Opening the picker assembles rows in a `DocumentFragment`, yields between bounded chunks, and aborts stale work after rerender or close.
6. Search input is coalesced to one update per animation frame.
7. Actor-folder setting choices are regenerated through a debounced idle task.
8. Reopening an already rendered dashboard focuses the existing ApplicationV2 instance rather than rerendering it.

Folder relationships use ID-indexed maps and memoised paths. No large-world path depends on repeatedly scanning all folders from inside another Actor or folder loop.

## Data-write model

World content import separates feature Items from the subclass Item because the subclass Advancement references the feature UUIDs. Within each phase, creations and updates use Foundry's public bulk document methods. Actor installation and synchronisation similarly batch embedded Item creation where the operation permits it.

## Cache invalidation

Dashboard state is invalidated after:

- Actor creation, update, or deletion;
- world or embedded Item creation, update, or deletion;
- Actor-folder creation, update, or deletion;
- hierarchical picker setting changes;
- import, deletion, installation, synchronisation, removal, resource, or feature operations that change displayed state.

The cache never replaces Foundry documents. It stores only derived read models and is recreated from current public data after invalidation.

## Automation boundary

Context-dependent tabletop rulings remain visible guidance rather than speculative automation. Performance work does not change subclass rules, feature levels, resources, permissions, or source provenance.
