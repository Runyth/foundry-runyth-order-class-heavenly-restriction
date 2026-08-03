# Performance Audit

## Reported symptom

After enabling the hierarchical Actor picker, restricting it to a specific folder, and disabling recursion, the dashboard initially resized with lag and later became fluid.

## Root-cause assessment

No dashboard stack trace accompanied the symptom. Code review identified a combination of startup costs capable of producing the observed transient behavior:

1. repeated folder scans and ancestry walks;
2. duplicate Actor class-profile construction;
3. eager creation and layout participation of the full hierarchy;
4. one event listener per Actor row;
5. synchronous Actor-folder choice rebuilding;
6. repeated full dashboard rendering on launcher use;
7. sequential world Item writes.

## Corrections

| Area | Version 1.0.2 design |
|---|---|
| Folder lookup | ID and parent indexes built once per snapshot. |
| Folder paths | Memoised instead of recomputed in sort comparisons. |
| Actor profiles | Computed once and shared by select and hierarchy models. |
| Dashboard data | Cached until explicit relevant invalidation. |
| Picker model | Created only when the hierarchy is first opened. |
| Picker DOM | Built off-DOM in bounded abortable chunks. |
| Events | One delegated change listener. |
| Search | Coalesced to animation frames. |
| Settings choices | Debounced and scheduled during idle time. |
| Layout | Closed picker removed from layout; containment limits invalidation. |
| Relaunch | Existing rendered ApplicationV2 is focused. |
| Imports | World Item creates and updates are batched. |

## Benchmark gate

The deterministic benchmark fixture contains 5,000 Actors and 500 Actor folders. It executes Actor filtering, hierarchy construction, and folder-choice generation and fails above a 2,000 ms aggregate threshold. The benchmark is part of `npm run check` and release evidence.

The threshold is a regression alarm, not a claim about browser frame time. Manual Foundry testing verifies actual resize and interaction fluidity.

## Complexity gate

Instrumented tests additionally bound folder-property reads for 320 folders and Actors, making a quadratic regression fail independently of machine speed.
