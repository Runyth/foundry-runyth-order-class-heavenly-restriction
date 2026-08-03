# UX and Accessibility Audit

## Dashboard

| Requirement | Implementation | Status |
|---|---|---|
| Resizable and movable | Foundry v13 ApplicationV2 positioned window | Pass |
| Remember geometry | Client state persisted and viewport-clamped | Pass |
| Reopen efficiently | Existing rendered instance is focused | Pass |
| Default Actor workflow | Native searchable select remains default | Pass |
| Large worlds | Optional scrollable hierarchy rendered only on demand | Pass |
| Resize fluidity | Closed picker excluded from layout; sections contained | Pass |
| Progressive work | Localised busy state and cooperative row chunks | Pass |
| Search fluidity | Input work throttled to animation frames | Pass |
| Selection semantics | Native radios with one delegated change handler | Pass |
| Actor visibility controls | Regex, folder, and recursion settings | Pass |
| Failure clarity | Invalid regex and missing folder warnings | Pass |
| Onboarding | Bottom Getting Started action | Pass |
| Ability clarity | Strength/Dexterity formula guidance | Pass |
| Destructive safety | Confirmations and danger styling | Pass |
| Keyboard baseline | Native select, search, details, radios, and buttons | Pass |
| Localisation | Dashboard and loading states use language keys | Pass |

## Accessibility boundary

A live screen-reader and accessibility-tree pass requires the licensed browser runtime. The manual checklist includes focus, keyboard, loading-state, and large-list interaction checks.
