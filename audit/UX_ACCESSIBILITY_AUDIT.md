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
| Default actor workflow | Original searchable native select remains default | Pass |
| Accurate actor labels | Real class summary, total level, Fighter level, and installation state | Pass |
| Large actor lists | Optional searchable and scrollable hierarchical folder picker | Pass |
| Actor visibility controls | Regex, folder, and optional recursion settings | Pass |
| Conditional settings | Dependent filters visibly disabled until hierarchy opt-in | Pass |
| Onboarding | Bottom-aligned Getting Started button and localised guide dialog | Pass |
| Ability-choice clarity | Persistent hint and detailed Strength/Dexterity explanation | Pass |
| Clear unavailable actions | Actor, install, and level-aware disabled buttons | Pass |
| Destructive safety | Confirmation dialogs and danger styling | Pass |
| Text padding | Inputs, panels, picker rows, and controls use explicit spacing | Pass |
| Theme resilience | Foundry variables with fallback values | Pass |
| Localisation | Both dashboard templates use language keys | Pass |
| Language setting location | Foundry global settings only | Pass |
| Keyboard baseline | Native inputs, selects, radios, details, buttons, and focus behavior | Pass |

## Failure behavior

- Invalid regular expressions produce a visible warning and do not prevent dashboard rendering.
- A deleted configured Actor folder produces a visible warning and no selectable Actors, preventing accidental scope broadening.
- Disabling recursion predictably excludes nested folders such as familiar collections.

## Limitations

A live accessibility-tree and screen-reader pass requires the licensed Foundry browser runtime and is included in the manual acceptance stage.
