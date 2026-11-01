# Compatibility

## Supported baseline

| Component | Declared range | Verified target |
|---|---:|---:|
| Foundry VTT | 13 only | 13.351 contract |
| D&D 5e | 5.2.0–5.3.99 | 5.3.3 |
| Runyth Order | 1.0.3 or newer compatible patch | 1.0.5 |
| Runyth Order public API | 1.0.0 | 1.0.0 |

## Foundry v13 contract

The runtime uses ApplicationV2, DialogV2, namespaced Handlebars rendering, public document collections, namespaced Roll and ChatMessage APIs, and public bulk Item creation/update methods. Static auditing rejects V1 applications, legacy dialog calls, deprecated utility globals, private Foundry members, and direct HTML injection.

The dashboard's performance path uses browser-standard `AbortController`, `DocumentFragment`, animation frames, and idle callbacks with safe timer fallbacks. These helpers do not depend on undocumented Foundry internals.

## D&D 5e contract

Class recognition prefers the public D&D 5e Item `identifier`, then retains documented-data fallbacks for custom or older class Items. Total character level and Fighter level remain distinct so multiclass Actors display correctly and subclass feature gates use only Fighter progression.

The module listens only to the supported activity and completed-rest hooks used by its automation. Content and advancement structures remain validated against the existing D&D 5e 5.3.3 source snapshot.

## Runyth Order provider contract

Version 1.0.2 registers a complete complementary-provider descriptor containing:

- provider and module ID;
- display title and release version;
- canonical naming metadata;
- `coreApi.minimum` and `coreApi.maximum` set to API 1.0.0;
- the `content.subclasses` capability;
- the dashboard launcher.

Registration failures are caught and reported without interrupting the module's own ready lifecycle. The dashboard and standalone API remain available even when the foundation integration cannot register.

## Verification boundary

Node tests, static contracts, deterministic builds, archived JSON parsing, and synthetic large-world benchmarks are automated. A licensed Foundry browser runtime was unavailable in the build environment, so live resize feel, focus order, and interaction with a production module set remain covered by the manual smoke-test checklist rather than claimed as automated browser validation.
