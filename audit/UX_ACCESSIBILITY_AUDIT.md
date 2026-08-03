# UX and Accessibility Audit

## Dashboard

| Requirement | Implementation | Status |
|---|---|---|
| Resizable | ApplicationV2 resizable window | Pass |
| Movable | Positioned ApplicationV2 frame | Pass |
| Remember size and position | Client setting persisted on close | Pass |
| Survive monitor/layout changes | Saved geometry clamped to viewport | Pass |
| Reset layout | Explicit reset button | Pass |
| Scroll-safe | Internal dashboard overflow | Pass |
| Long actor lists | Search filter plus native scrollable select | Pass |
| Clear unavailable actions | Actor, install, and level-aware disabled buttons | Pass |
| Destructive safety | Confirmation dialogs and danger styling | Pass |
| Text padding | Inputs, panels, and controls use explicit spacing | Pass |
| Theme resilience | Foundry variables with fallback values | Pass |
| Localisation | All user-facing template labels use language keys | Pass |
| Language setting location | Foundry global settings only | Pass |
| Keyboard baseline | Native inputs, selects, buttons, and focus behavior | Pass |

## Limitations

A live accessibility-tree and screen-reader pass requires the licensed Foundry browser runtime and is included in the manual acceptance stage.
